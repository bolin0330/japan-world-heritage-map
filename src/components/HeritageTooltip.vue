<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocalizedText } from '@/composables/useLocalizedText'
import type { Size } from '@/composables/useProjection'
import type { Heritage } from '@/types/heritage'

const props = defineProps<{
  heritage: Heritage
  /** 標點在地圖容器內的位置，單位 px。 */
  anchor: { x: number; y: number }
  /** 地圖容器的大小，用來判斷是否靠近邊緣。 */
  bounds: Size
  /** 觸控時固定顯示，可以點按鈕。 */
  interactive: boolean
}>()

defineEmits<{ viewDetails: [] }>()

const { t } = useI18n()
const localize = useLocalizedText()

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
  const maxLeft = props.bounds.width - width - EDGE_MARGIN
  const left = Math.max(EDGE_MARGIN, Math.min(x - width / 2, maxLeft))
  const fitsAbove = y - GAP - height >= EDGE_MARGIN
  position.value = { left, top: fitsAbove ? y - GAP - height : y + GAP }
}

onMounted(updatePosition)
watch(() => [props.heritage.id, props.anchor.x, props.anchor.y, props.bounds], updatePosition, {
  flush: 'post',
})
</script>

<template>
  <div
    ref="tooltip"
    class="tooltip"
    :class="{ interactive }"
    role="tooltip"
    :style="
      position ? { left: `${position.left}px`, top: `${position.top}px` } : { visibility: 'hidden' }
    "
  >
    <img
      v-if="heritage.images[0]"
      class="thumbnail"
      :src="heritage.images[0].url"
      :alt="localize(heritage.name)"
    />
    <div class="body">
      <p class="name">{{ localize(heritage.name) }}</p>
      <p class="meta">
        <span class="category" :class="heritage.category">
          {{ t(`heritage.category.${heritage.category}`) }}
        </span>
        <span>{{ t('heritage.inscribedYear', { year: heritage.inscribedYear }) }}</span>
      </p>
      <button v-if="interactive" class="details" type="button" @click="$emit('viewDetails')">
        {{ t('heritage.viewDetails') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.tooltip {
  position: absolute;
  width: max-content;
  max-width: var(--tooltip-max-width);
  overflow: hidden;
  border-radius: var(--tooltip-radius);
  background: var(--tooltip-background);
  color: var(--tooltip-text);
  box-shadow: var(--tooltip-shadow);
  /* 滑鼠模式下不攔截滑鼠，避免 tooltip 蓋住標點時反覆出現、消失 */
  pointer-events: none;
}

.tooltip.interactive {
  pointer-events: auto;
}

.thumbnail {
  display: block;
  width: 100%;
  height: var(--tooltip-thumbnail-height);
  object-fit: cover;
}

.body {
  padding: var(--space-2) var(--space-3);
}

.name {
  font-size: var(--font-size-md);
  font-weight: 600;
  line-height: var(--line-height-tight);
}

.meta {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-1);
  font-size: var(--font-size-sm);
  color: var(--tooltip-text-muted);
}

.category.cultural {
  color: var(--color-cultural);
}

.category.natural {
  color: var(--color-natural);
}

.details {
  margin-top: var(--space-2);
  padding: var(--space-1) var(--space-3);
  border: none;
  border-radius: var(--radius-sm);
  background: var(--button-background);
  color: var(--button-text);
  font: inherit;
  font-size: var(--font-size-sm);
  cursor: pointer;
}
</style>
