<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useHeritageLocation } from '@/composables/useHeritageLocation'
import { useLocalizedText } from '@/composables/useLocalizedText'
import type { Size } from '@/composables/useProjection'
import type { Heritage, HeritageCategory } from '@/types/heritage'

const props = defineProps<{
  heritage: Heritage
  /** 標點在地圖容器內的位置，單位 px。 */
  anchor: { x: number; y: number }
  /** 標點上方有插圖時，插圖頂端的 y；tooltip 放在上方時要避開插圖。 */
  anchorTop?: number
  /** 地圖容器的大小，用來判斷是否靠近邊緣。 */
  bounds: Size
  /** 觸控時固定顯示，可以點按鈕。 */
  interactive: boolean
}>()

defineEmits<{ viewDetails: [] }>()

const { t, locale } = useI18n()
const localize = useLocalizedText()
const locationOf = useHeritageLocation()

const CATEGORY_COLORS: Record<HeritageCategory, string> = {
  cultural: 'text-orange-700',
  natural: 'text-emerald-700',
}

/** 與標點的距離、與畫面邊緣的最小距離，單位 px。 */
const GAP = 14
const EDGE_MARGIN = 8

const tooltip = ref<HTMLElement | null>(null)
const position = ref<{ left: number; top: number } | null>(null)

// 先畫出來量尺寸，再決定位置：預設在標點上方，上方放不下就翻到下方，左右不超出畫面。
function updatePosition() {
  if (!tooltip.value) return
  const { offsetWidth: width, offsetHeight: height } = tooltip.value
  const { x, y } = props.anchor
  const top = props.anchorTop ?? y
  const maxLeft = props.bounds.width - width - EDGE_MARGIN
  const left = Math.max(EDGE_MARGIN, Math.min(x - width / 2, maxLeft))
  const fitsAbove = top - GAP - height >= EDGE_MARGIN
  position.value = { left, top: fitsAbove ? top - GAP - height : y + GAP }
}

onMounted(updatePosition)
// 切換語言會改變文字長度，也要重新定位
watch(
  () => [
    props.heritage.id,
    props.anchor.x,
    props.anchor.y,
    props.anchorTop,
    props.bounds,
    locale.value,
  ],
  updatePosition,
  {
    flush: 'post',
  },
)
</script>

<template>
  <div
    ref="tooltip"
    class="absolute w-max max-w-64 overflow-hidden rounded-2xl bg-white text-sky-950 shadow-xl ring-4 ring-white"
    :class="interactive ? 'pointer-events-auto' : 'pointer-events-none'"
    role="tooltip"
    :style="
      position ? { left: `${position.left}px`, top: `${position.top}px` } : { visibility: 'hidden' }
    "
  >
    <img
      v-if="heritage.images[0]"
      class="block h-30 w-full rounded-xl object-cover"
      :src="heritage.images[0].thumbnailUrl ?? heritage.images[0].url"
      :alt="localize(heritage.name)"
    />
    <div class="px-3 py-2">
      <p class="text-base leading-snug font-semibold">{{ localize(heritage.name) }}</p>
      <p class="mt-1 flex gap-2 text-xs tracking-wide text-slate-500">
        <span class="shrink-0 font-semibold" :class="CATEGORY_COLORS[heritage.category]">
          {{ t(`heritage.category.${heritage.category}`) }}
        </span>
        <!-- 跨多個地方時一個地方一行 -->
        <span>
          <span v-for="line in locationOf(heritage, 'marker')" :key="line" class="block">{{
            line
          }}</span>
        </span>
      </p>
      <button
        v-if="interactive"
        class="mt-2.5 cursor-pointer rounded-full bg-sky-600 px-3.5 py-1 text-xs font-bold tracking-wide text-white hover:bg-sky-700"
        type="button"
        @click="$emit('viewDetails')"
      >
        {{ t('heritage.viewDetails') }}
      </button>
    </div>
  </div>
</template>
