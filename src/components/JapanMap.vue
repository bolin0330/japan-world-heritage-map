<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import HeritageDetailModal from './HeritageDetailModal.vue'
import HeritageIllustration from './HeritageIllustration.vue'
import HeritageMarker from './HeritageMarker.vue'
import HeritageTooltip from './HeritageTooltip.vue'
import SeaBackground from './SeaBackground.vue'
import { useElementSize } from '@/composables/useElementSize'
import { useHeritages } from '@/composables/useHeritages'
import { ILLUSTRATION_GAP, useIllustrationLayout } from '@/composables/useIllustrationLayout'
import { useLocalizedText } from '@/composables/useLocalizedText'
import { useMapZoom } from '@/composables/useMapZoom'
import { useProjection, type Rect } from '@/composables/useProjection'
import { isWebGLAvailable } from '@/composables/useShaderCanvas'
import { useHeritageStore } from '@/stores/heritage'

const props = withDefaults(
  defineProps<{
    /** 地圖上被其他介面（例如左上角標題）蓋住的區域，插圖要避開，單位 px。 */
    reserved?: Rect[]
  }>(),
  { reserved: () => [] },
)

const svg = ref<SVGSVGElement | null>(null)
const size = useElementSize(svg)
const { mainProjection, mainPaths, graticule, insets, project } = useProjection(size)
const { heritages } = useHeritages()
const { transform } = useMapZoom(svg, size, mainProjection)
const store = useHeritageStore()
const localize = useLocalizedText()
const { t, locale } = useI18n()

/** 詳情 Modal 顯示的遺產，由 store.selectedId 決定。 */
const selectedHeritage = computed(
  () => heritages.value.find(({ id }) => id === store.selectedId) ?? null,
)

/** 支援 WebGL 時，海面用 shader 畫；不支援時退回外層的 CSS 漸層。 */
const hasWebGL = isWebGLAvailable()

const isReady = computed(() => size.value.width > 0 && size.value.height > 0)

// 標點放在縮放的 <g> 外面，縮放時只有位置會跟著變，圓點大小不變。
// 插圖框固定不動，所以框內的標點不套用縮放。
const markers = computed(() =>
  heritages.value.map((heritage) => {
    const position = project(heritage.region, heritage.lng, heritage.lat)
    const [x, y] = heritage.region === 'main' ? transform.value.apply(position) : position
    return { heritage, id: heritage.id, label: localize(heritage.name), x, y }
  }),
)
const mainMarkers = computed(() => markers.value.filter((m) => m.heritage.region === 'main'))

// 主地圖的插圖一律顯示，擁擠時拉遠並用引線連回標點；沖繩、小笠原框內的插圖只在 hover 時出現
const { illustrationSize, boxes } = useIllustrationLayout(
  computed(() => mainMarkers.value.filter(({ heritage }) => heritage.illustration)),
  size,
  computed(() => [...insets.value.map(({ rect }) => rect), ...props.reserved]),
)
const mainIllustrations = computed(() =>
  mainMarkers.value.flatMap((marker) => {
    const box = boxes.value.get(marker.id)
    const href = marker.heritage.illustration
    return box && href ? [{ ...marker, box, href }] : []
  }),
)

/** 標點圖示放大後的半徑，tooltip 要避開，單位 px。 */
const MARKER_EXTENT = 9

/** 顯示 tooltip 的標點；標點與插圖都拖曳到畫面外時不顯示。 */
const activeMarker = computed(() => {
  const marker = markers.value.find(({ id }) => id === store.activeId)
  if (!marker) return null
  const { width, height } = size.value
  const isInset = marker.heritage.region !== 'main'
  const box = isInset ? undefined : boxes.value.get(marker.id)
  const illustration = marker.heritage.illustration

  // 標點被拖出畫面時，插圖仍會留在畫面邊緣，hover 插圖也要能看到 tooltip
  const markerVisible = marker.x >= 0 && marker.y >= 0 && marker.x <= width && marker.y <= height
  const boxVisible =
    box && box.x + box.size > 0 && box.y + box.size > 0 && box.x < width && box.y < height
  if (!markerVisible && !boxVisible) return null

  // tooltip 要避開的範圍：標點加上插圖（框內的插圖畫在標點正上方）
  let left = marker.x - MARKER_EXTENT
  let right = marker.x + MARKER_EXTENT
  let top = marker.y - MARKER_EXTENT
  let bottom = marker.y + MARKER_EXTENT
  if (isInset && illustration) {
    // hover 時插圖以中心放大 1.2 倍（見 HeritageIllustration 的 .active），範圍要跟著算大
    const size = illustrationSize.value
    const half = (size * 1.2) / 2
    const centerY = marker.y - ILLUSTRATION_GAP - size / 2
    left = Math.min(left, marker.x - half)
    right = Math.max(right, marker.x + half)
    top = centerY - half
  }
  if (box) {
    left = Math.min(left, box.x)
    right = Math.max(right, box.x + box.size)
    top = Math.min(top, box.y)
    bottom = Math.max(bottom, box.y + box.size)
  }
  const x = markerVisible || !box ? marker.x : box.x + box.size / 2
  // 框內的插圖沒有排版位置，固定畫在標點正上方
  const insetBox =
    isInset && illustration
      ? {
          x: marker.x - illustrationSize.value / 2,
          y: marker.y - ILLUSTRATION_GAP - illustrationSize.value,
          size: illustrationSize.value,
        }
      : undefined
  return {
    ...marker,
    box,
    insetBox,
    illustration,
    isInset,
    anchor: { x, left, right, top, bottom },
  }
})

// 滑鼠：移入顯示、移出隱藏、點擊開詳情。
// 觸控：第一次點顯示 tooltip，再點同一個標點或按「查看詳情」開詳情。
let lastPointerType = 'mouse'

function onPointerDown(event: PointerEvent) {
  lastPointerType = event.pointerType
}

function onPointerEnter(id: string, event: PointerEvent) {
  if (event.pointerType === 'mouse') store.hoveredId = id
}

function onPointerLeave(id: string, event: PointerEvent) {
  if (event.pointerType === 'mouse' && store.hoveredId === id) store.hoveredId = null
}

function onMarkerClick(id: string) {
  if (lastPointerType === 'mouse' || store.pinnedId === id) store.select(id)
  else store.pinnedId = id
}

/** 只有用鍵盤移動焦點時才顯示 tooltip，點擊造成的焦點交給點擊處理。 */
function onFocus(id: string, event: FocusEvent) {
  if ((event.target as Element).matches(':focus-visible')) store.hoveredId = id
}

function onBlur(id: string) {
  if (store.hoveredId === id) store.hoveredId = null
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    store.pinnedId = null
    store.hoveredId = null
  }
}

// 開場動畫：先畫海岸線，再由北到南一個個彈出遺產。
// 遺產資料從 Firestore 讀取，到的時間不固定，所以收到資料的那一刻才排定每一筆的延遲，之後不再變動
//（延遲一變，CSS 動畫可能會重播）。
// 總長約 2.1 秒：海岸描線 0.7 秒 + 27 個遺產每個間隔 0.035 秒 + 最後一個彈出 0.5 秒
const INTRO_MAP_DURATION = 700
const INTRO_STAGGER = 35
const mountedAt = performance.now()
const introDelays = ref(new Map<string, number>())

// 海岸線平常用 non-scaling-stroke 讓線寬不隨縮放改變，但這會讓 pathLength 失效、描線變成碎虛線，
// 所以只在開場描線時關掉（開場時還沒縮放，線寬一樣），畫完就恢復。
const isDrawingCoast = ref(true)
watch(isReady, (ready) => {
  if (ready) setTimeout(() => (isDrawingCoast.value = false), INTRO_MAP_DURATION)
})
watch(heritages, (all) => {
  if (introDelays.value.size > 0 || all.length === 0) return
  const start = Math.max(0, INTRO_MAP_DURATION - (performance.now() - mountedAt))
  const northToSouth = [...all].sort((a, b) => b.lat - a.lat)
  introDelays.value = new Map(
    northToSouth.map(({ id }, index) => [id, start + index * INTRO_STAGGER]),
  )
})

// 插圖框的地名標籤：英文（例如 OGASAWARA）在窄框裡會超出邊框，
// 畫出來後量實際寬度，超出時以標籤左端為基準等比例縮小到剛好放得下。
// v-for 的 ref 陣列不保證順序，所以用函式 ref 依框的順序存放
const insetLabelElements: SVGTextElement[] = []
const insetLabelScales = ref<number[]>([])
function measureInsetLabels() {
  insetLabelScales.value = insets.value.map(({ label }, index) => {
    const width = insetLabelElements[index]?.getComputedTextLength() ?? 0
    return width > label.maxWidth ? label.maxWidth / width : 1
  })
}
watch([insets, locale], () => nextTick(measureInsetLabels))
// 字型載入後寬度會變
onMounted(() => document.fonts.ready.then(measureInsetLabels))

/** 縮小標籤時以左端為基準，位置不動。 */
function insetLabelTransform(index: number, { x, y }: { x: number; y: number }) {
  const scale = insetLabelScales.value[index] ?? 1
  return scale === 1 ? undefined : `translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`
}

/** 標點與插圖共用的事件，hover 插圖等於 hover 標點。 */
function handlersFor(id: string) {
  return {
    pointerdown: onPointerDown,
    pointerenter: (event: PointerEvent) => onPointerEnter(id, event),
    pointerleave: (event: PointerEvent) => onPointerLeave(id, event),
    click: (event: MouseEvent) => {
      event.stopPropagation()
      onMarkerClick(id)
    },
  }
}

/** 只有標點能取得鍵盤焦點。 */
function keyboardHandlersFor(id: string) {
  return {
    focus: (event: FocusEvent) => onFocus(id, event),
    blur: () => onBlur(id),
    keydown: (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      store.select(id)
    },
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <!-- 海面：中央較亮的淺藍漸層 -->
  <div
    class="relative h-full w-full overflow-hidden bg-radial-[at_55%_40%] from-sky-100 via-sky-200 to-sky-300"
  >
    <!-- WebGL 海面：底色與外層的漸層相同，再加上流動的光紋；不支援 WebGL 時只看到外層漸層 -->
    <SeaBackground v-if="hasWebGL" :transform="transform" />

    <!-- 點地圖空白處時收起觸控的 tooltip；relative 讓 SVG 疊在海面 canvas 上面 -->
    <svg
      ref="svg"
      class="relative block h-full w-full cursor-grab touch-none active:cursor-grabbing"
      @click="store.pinnedId = null"
    >
      <template v-if="isReady">
        <g :transform="transform.toString()">
          <path class="graticule" :d="graticule" />
          <!-- 先畫兩層粗線當海岸（外圈淡藍、內圈白），像貼紙的白邊，再畫陸地與縣界 -->
          <path
            v-for="prefecture in mainPaths"
            :key="`shore-${prefecture.name}`"
            class="shore"
            :class="{ drawing: isDrawingCoast }"
            pathLength="1"
            :d="prefecture.d"
          />
          <path
            v-for="prefecture in mainPaths"
            :key="`coast-${prefecture.name}`"
            class="coast"
            :class="{ drawing: isDrawingCoast }"
            pathLength="1"
            :d="prefecture.d"
          />
          <path
            v-for="prefecture in mainPaths"
            :key="prefecture.name"
            class="prefecture"
            :d="prefecture.d"
          />
        </g>
        <!-- 插圖畫在標點下層，標點永遠露在最上面 -->
        <HeritageIllustration
          v-for="item in mainIllustrations"
          :key="`illustration-${item.id}`"
          :x="item.x"
          :y="item.y"
          :box="item.box"
          :href="item.href"
          :category="item.heritage.category"
          :active="store.activeId === item.id"
          :intro-delay="introDelays.get(item.id)"
          aria-hidden="true"
          v-on="handlersFor(item.id)"
        />
        <HeritageMarker
          v-for="marker in mainMarkers"
          :key="marker.id"
          :x="marker.x"
          :y="marker.y"
          :label="marker.label"
          :category="marker.heritage.category"
          :intro-delay="introDelays.get(marker.id)"
          v-on="{ ...handlersFor(marker.id), ...keyboardHandlersFor(marker.id) }"
        />

        <!-- 在框內滾動或拖曳時，不要帶動主地圖 -->
        <g
          v-for="(inset, index) in insets"
          :key="inset.region"
          class="inset cursor-default"
          @wheel.stop.prevent
          @mousedown.stop
          @dblclick.stop
          @touchstart.stop
        >
          <rect
            class="inset-frame"
            :x="inset.rect.x"
            :y="inset.rect.y"
            :width="inset.rect.width"
            :height="inset.rect.height"
          />
          <text
            :ref="(element) => (insetLabelElements[index] = element as SVGTextElement)"
            class="inset-label"
            :x="inset.label.x"
            :y="inset.label.y"
            :transform="insetLabelTransform(index, inset.label)"
          >
            {{ t(`map.inset.${inset.region}`) }}
          </text>
          <path
            v-for="prefecture in inset.paths"
            :key="`shore-${prefecture.name}`"
            class="shore"
            :class="{ drawing: isDrawingCoast }"
            pathLength="1"
            :d="prefecture.d"
          />
          <path
            v-for="prefecture in inset.paths"
            :key="`coast-${prefecture.name}`"
            class="coast"
            :class="{ drawing: isDrawingCoast }"
            pathLength="1"
            :d="prefecture.d"
          />
          <path
            v-for="prefecture in inset.paths"
            :key="prefecture.name"
            class="prefecture"
            :d="prefecture.d"
          />
          <HeritageMarker
            v-for="marker in markers.filter((m) => m.heritage.region === inset.region)"
            :key="marker.id"
            :x="marker.x"
            :y="marker.y"
            :label="marker.label"
            :category="marker.heritage.category"
            :intro-delay="introDelays.get(marker.id)"
            v-on="{ ...handlersFor(marker.id), ...keyboardHandlersFor(marker.id) }"
          />
        </g>

        <!-- 把目前的標點與插圖再畫一次在最上層，避免被蓋住；只負責顯示，不接收事件 -->
        <HeritageIllustration
          v-if="activeMarker?.box && activeMarker.illustration"
          class="pointer-events-none"
          :x="activeMarker.x"
          :y="activeMarker.y"
          :box="activeMarker.box"
          :href="activeMarker.illustration"
          :category="activeMarker.heritage.category"
          active
          shine
          aria-hidden="true"
        />
        <!-- 沖繩、小笠原框內的插圖平常不顯示，hover 時才畫在標點正上方，一樣加上光澤 -->
        <HeritageIllustration
          v-if="activeMarker?.insetBox && activeMarker.illustration"
          class="pointer-events-none"
          :x="activeMarker.x"
          :y="activeMarker.y"
          :box="activeMarker.insetBox"
          :href="activeMarker.illustration"
          :category="activeMarker.heritage.category"
          active
          shine
          hide-leader
          aria-hidden="true"
        />
        <HeritageMarker
          v-if="activeMarker"
          class="pointer-events-none"
          :x="activeMarker.x"
          :y="activeMarker.y"
          :label="activeMarker.label"
          :category="activeMarker.heritage.category"
          active
          aria-hidden="true"
          tabindex="-1"
        />
      </template>
    </svg>

    <Transition
      enter-active-class="motion-safe:transition motion-safe:duration-150 motion-safe:ease-out"
      enter-from-class="opacity-0 translate-y-1"
    >
      <HeritageTooltip
        v-if="activeMarker"
        :key="activeMarker.id"
        :heritage="activeMarker.heritage"
        :anchor="activeMarker.anchor"
        :obstacles="props.reserved"
        :bounds="size"
        :interactive="store.pinnedId === activeMarker.id"
        @view-details="store.select(activeMarker.id)"
      />
    </Transition>

    <HeritageDetailModal :heritage="selectedHeritage" @close="store.selectedId = null" />
  </div>
</template>

<style scoped>
@reference '../assets/main.css';

/* SVG 的填色、外框與圓角 */
.graticule {
  stroke-dasharray: 1 6;
  stroke-linecap: round;
  @apply pointer-events-none fill-none stroke-white/70 stroke-[1.5];
  vector-effect: non-scaling-stroke;
}

.inset-frame {
  rx: 16px;
  @apply fill-sky-50/50 stroke-white stroke-2;
}

.inset-label {
  dominant-baseline: middle;
  @apply fill-sky-800 text-xs font-bold tracking-[0.2em] uppercase select-none;
}

/* 開場：海岸線用描線的方式畫出來，陸地與插圖框隨後淡入 */
.shore.drawing,
.coast.drawing {
  vector-effect: none;
  stroke-dasharray: 1;
  @apply motion-safe:animate-[draw-coast_700ms_ease-in-out_backwards];
}

.prefecture {
  @apply motion-safe:animate-[intro-fade_400ms_ease-out_300ms_backwards];
}

.inset {
  @apply motion-safe:animate-[intro-fade_400ms_ease-out_400ms_backwards];
}

@keyframes draw-coast {
  from {
    stroke-dashoffset: 1;
  }
}

@keyframes intro-fade {
  from {
    opacity: 0;
  }
}

.shore {
  @apply fill-none stroke-sky-400/40 stroke-[8];
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.coast {
  @apply fill-none stroke-white stroke-[4];
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.prefecture {
  @apply fill-amber-50 stroke-amber-200 stroke-[0.75];
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
</style>
