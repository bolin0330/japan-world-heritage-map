<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import HeritageDetailModal from './HeritageDetailModal.vue'
import HeritageMarker from './HeritageMarker.vue'
import HeritageTooltip from './HeritageTooltip.vue'
import { useElementSize } from '@/composables/useElementSize'
import { useHeritages } from '@/composables/useHeritages'
import { useLocalizedText } from '@/composables/useLocalizedText'
import { useMapZoom } from '@/composables/useMapZoom'
import { useProjection } from '@/composables/useProjection'
import { useHeritageStore } from '@/stores/heritage'

const svg = ref<SVGSVGElement | null>(null)
const size = useElementSize(svg)
const { mainProjection, mainPaths, insets, project } = useProjection(size)
const { heritages } = useHeritages()
const { transform } = useMapZoom(svg, size, mainProjection)
const store = useHeritageStore()
const localize = useLocalizedText()

/** 詳情 Modal 顯示的遺產，由 store.selectedId 決定。 */
const selectedHeritage = computed(
  () => heritages.value.find(({ id }) => id === store.selectedId) ?? null,
)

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

/** 顯示 tooltip 的標點；拖曳到畫面外時不顯示。 */
const activeMarker = computed(() => {
  const marker = markers.value.find(({ id }) => id === store.activeId)
  if (!marker) return null
  const isVisible =
    marker.x >= 0 && marker.y >= 0 && marker.x <= size.value.width && marker.y <= size.value.height
  return isVisible ? marker : null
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

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="relative h-full w-full overflow-hidden">
    <!-- 點地圖空白處時收起觸控的 tooltip -->
    <svg
      ref="svg"
      class="block h-full w-full cursor-grab touch-none bg-slate-100 active:cursor-grabbing dark:bg-slate-900"
      @click="store.pinnedId = null"
    >
      <template v-if="isReady">
        <g :transform="transform.toString()">
          <path
            v-for="prefecture in mainPaths"
            :key="prefecture.name"
            class="prefecture"
            :d="prefecture.d"
          />
        </g>
        <HeritageMarker
          v-for="marker in mainMarkers"
          :key="marker.id"
          :x="marker.x"
          :y="marker.y"
          :label="marker.label"
          @pointerdown="onPointerDown"
          @pointerenter="onPointerEnter(marker.id, $event)"
          @pointerleave="onPointerLeave(marker.id, $event)"
          @click.stop="onMarkerClick(marker.id)"
          @focus="onFocus(marker.id, $event)"
          @blur="onBlur(marker.id)"
          @keydown.enter.space.prevent="store.select(marker.id)"
        />

        <!-- 在框內滾動或拖曳時，不要帶動主地圖 -->
        <g
          v-for="inset in insets"
          :key="inset.region"
          class="cursor-default"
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
            @pointerdown="onPointerDown"
            @pointerenter="onPointerEnter(marker.id, $event)"
            @pointerleave="onPointerLeave(marker.id, $event)"
            @click.stop="onMarkerClick(marker.id)"
            @focus="onFocus(marker.id, $event)"
            @blur="onBlur(marker.id)"
            @keydown.enter.space.prevent="store.select(marker.id)"
          />
        </g>

        <!-- 把目前的標點再畫一次在最上層，避免被重疊的標點蓋住；只負責顯示，不接收事件 -->
        <HeritageMarker
          v-if="activeMarker"
          class="pointer-events-none"
          :x="activeMarker.x"
          :y="activeMarker.y"
          :label="activeMarker.label"
          active
          aria-hidden="true"
          tabindex="-1"
        />
      </template>
    </svg>

    <HeritageTooltip
      v-if="activeMarker"
      :heritage="activeMarker.heritage"
      :anchor="activeMarker"
      :bounds="size"
      :interactive="store.pinnedId === activeMarker.id"
      @view-details="store.select(activeMarker.id)"
    />

    <HeritageDetailModal :heritage="selectedHeritage" @close="store.selectedId = null" />
  </div>
</template>

<style scoped>
@reference '../assets/main.css';

/* SVG 的填色、外框與圓角 */
.inset-frame {
  rx: 6px;
  @apply fill-slate-200 stroke-slate-500 stroke-[1.5] dark:fill-slate-800 dark:stroke-slate-400;
}

.prefecture {
  @apply fill-stone-50 stroke-slate-400 stroke-[0.75] dark:fill-slate-700 dark:stroke-slate-500;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
</style>
