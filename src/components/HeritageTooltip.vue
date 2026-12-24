<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useElementSize } from '@/composables/useElementSize'
import { useHeritageLocation } from '@/composables/useHeritageLocation'
import { useLocalizedText } from '@/composables/useLocalizedText'
import type { Rect, Size } from '@/composables/useProjection'
import type { Heritage, HeritageCategory } from '@/types/heritage'

const props = defineProps<{
  heritage: Heritage
  /**
   * tooltip 要避開的範圍（標點加上插圖），在地圖容器內的座標，單位 px。
   * x 是 tooltip 放在上下方時水平置中的位置，left、right、top、bottom 是範圍的四個邊。
   */
  anchor: { x: number; left: number; right: number; top: number; bottom: number }
  /** 盡量不要蓋住的區域，例如左上角的標題與語言切換鈕；真的放不下才疊在上面。 */
  obstacles: Rect[]
  /** 地圖容器的大小，用來判斷是否靠近邊緣。 */
  bounds: Size
  /** 觸控時固定顯示，可以點按鈕。 */
  interactive: boolean
}>()

defineEmits<{ viewDetails: [] }>()

const { t, locale } = useI18n()
const localize = useLocalizedText()
const locationOf = useHeritageLocation()

/** 邊框光束的顏色，與分類一致。 */
const BEAM_COLORS: Record<HeritageCategory, string> = {
  cultural: 'via-orange-400 via-85%',
  natural: 'via-emerald-400 via-85%',
}

const CATEGORY_COLORS: Record<HeritageCategory, string> = {
  cultural: 'text-orange-700',
  natural: 'text-emerald-700',
}

/** 與標點的距離、與畫面邊緣的最小距離，單位 px。 */
const GAP = 14
const EDGE_MARGIN = 8

const tooltip = ref<HTMLElement | null>(null)
const position = ref<{ left: number; top: number } | null>(null)
/** 照片載入後 tooltip 會變寬，尺寸一變就重新定位，避免超出畫面。 */
const tooltipSize = useElementSize(tooltip)

interface Box {
  left: number
  top: number
  right: number
  bottom: number
}

const overlaps = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom

// 先畫出來量尺寸，再決定位置：依序試標點與插圖的上方、下方、右側、左側，
// 選第一個不碰到標題區、也不蓋住插圖的位置；都不行才放上方或下方，疊在標題區上面。
// 無論如何都不超出畫面。
function updatePosition() {
  if (!tooltip.value) return
  const { offsetWidth: width, offsetHeight: height } = tooltip.value
  const { anchor, bounds } = props
  const clampLeft = (left: number) =>
    Math.max(EDGE_MARGIN, Math.min(left, bounds.width - width - EDGE_MARGIN))
  const clampTop = (top: number) =>
    Math.max(EDGE_MARGIN, Math.min(top, bounds.height - height - EDGE_MARGIN))
  const toBox = (left: number, top: number): Box => ({
    left,
    top,
    right: left + width,
    bottom: top + height,
  })

  const centerX = anchor.x - width / 2
  const middleY = (anchor.top + anchor.bottom) / 2 - height / 2
  const candidates = [
    { left: centerX, top: anchor.top - GAP - height },
    { left: centerX, top: anchor.bottom + GAP },
    { left: anchor.right + GAP, top: middleY },
    { left: anchor.left - GAP - width, top: middleY },
  ].map(({ left, top }) => ({ left: clampLeft(left), top: clampTop(top) }))

  const blocked = props.obstacles.map(({ x, y, width: w, height: h }) => ({
    left: x,
    top: y,
    right: x + w,
    bottom: y + h,
  }))
  const fits = ({ left, top }: { left: number; top: number }) => {
    const box = toBox(left, top)
    return !overlaps(box, anchor) && !blocked.some((obstacle) => overlaps(box, obstacle))
  }
  const fallback = () => {
    // 上下都放不下時，放在空間較大的一側
    const above = anchor.top - GAP - height
    const below = anchor.bottom + GAP
    if (above >= EDGE_MARGIN) return candidates[0]!
    if (below <= bounds.height - height - EDGE_MARGIN) return candidates[1]!
    return {
      left: clampLeft(centerX),
      top: clampTop(anchor.top > bounds.height - anchor.bottom ? above : below),
    }
  }
  position.value = candidates.find(fits) ?? fallback()
}

onMounted(updatePosition)
// 切換語言會改變文字長度，也要重新定位
watch(
  () => [
    props.heritage.id,
    props.anchor.x,
    props.anchor.left,
    props.anchor.right,
    props.anchor.top,
    props.anchor.bottom,
    props.obstacles,
    props.bounds,
    locale.value,
    tooltipSize.value,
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
    class="absolute z-10 w-max max-w-64 overflow-hidden rounded-3xl bg-white p-1 text-sky-950 shadow-xl"
    :class="interactive ? 'pointer-events-auto' : 'pointer-events-none'"
    role="tooltip"
    :style="
      position ? { left: `${position.left}px`, top: `${position.top}px` } : { visibility: 'hidden' }
    "
  >
    <!-- Border Beam：一塊旋轉的錐形漸層墊在內容底下，只從 4px 的白邊露出來，看起來像光沿著邊框繞圈 -->
    <div
      class="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[250%] -translate-1/2 bg-conic from-transparent from-65% to-transparent to-95% motion-safe:animate-[spin_3s_linear_infinite]"
      :class="BEAM_COLORS[heritage.category]"
      aria-hidden="true"
    />
    <div class="relative overflow-hidden rounded-2xl bg-white">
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
  </div>
</template>
