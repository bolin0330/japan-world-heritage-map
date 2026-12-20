<script setup lang="ts">
import { computed } from 'vue'
import type { IllustrationBox } from '@/composables/useIllustrationLayout'
import type { HeritageCategory } from '@/types/heritage'

const props = defineProps<{
  /** 標點的位置，引線從這裡拉出。 */
  x: number
  y: number
  box: IllustrationBox
  href: string
  category: HeritageCategory
  active?: boolean
}>()

/** 引線從標點拉到插圖中央附近就停，插圖是去背貼紙，線不要穿過圖案。 */
const leader = computed(() => {
  const { box } = props
  const cx = box.x + box.size / 2
  const cy = box.y + box.size / 2
  const length = Math.hypot(cx - props.x, cy - props.y)
  const stop = Math.max(0, length - box.size * 0.3)
  const ratio = length ? stop / length : 0
  return { x2: props.x + (cx - props.x) * ratio, y2: props.y + (cy - props.y) * ratio }
})
</script>

<template>
  <!-- 插圖只是標點的延伸，hover／點擊事件由外層綁定，與標點連動 -->
  <g class="cursor-pointer" :class="[category, { active }]">
    <line class="leader" :x1="x" :y1="y" :x2="leader.x2" :y2="leader.y2" />
    <image
      class="illustration"
      :href="href"
      :x="box.x"
      :y="box.y"
      :width="box.size"
      :height="box.size"
      preserveAspectRatio="xMidYMid meet"
    />
  </g>
</template>

<style scoped>
@reference '../assets/main.css';

.leader {
  stroke-dasharray: 2 4;
  @apply pointer-events-none stroke-sky-800/40 stroke-2;
  stroke-linecap: round;
}

.active .leader {
  stroke-dasharray: none;
}

.cultural.active .leader {
  @apply stroke-orange-500;
}

.natural.active .leader {
  @apply stroke-emerald-500;
}

.illustration {
  transform-box: fill-box;
  transform-origin: center;
  @apply drop-shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out;
}

.active .illustration {
  @apply scale-120;
}
</style>
