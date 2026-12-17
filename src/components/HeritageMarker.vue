<script setup lang="ts">
defineProps<{
  x: number
  y: number
  label: string
  active?: boolean
}>()
</script>

<template>
  <g
    class="marker cursor-pointer outline-none"
    :class="{ active }"
    role="button"
    tabindex="0"
    :aria-label="label"
  >
    <!-- 比圓點大的透明範圍，手指比較容易點到 -->
    <circle class="hit-area" :cx="x" :cy="y" />
    <circle class="dot" :cx="x" :cy="y" />
  </g>
</template>

<style scoped>
@reference '../assets/main.css';

/* SVG 圓的半徑沒有對應的 Tailwind class，所以寫在這裡 */
.hit-area {
  r: 14px;
  @apply fill-transparent;
}

.dot {
  r: 7px;
  @apply pointer-events-none fill-red-600 stroke-white stroke-2 transition-[r] duration-150 dark:fill-red-400 dark:stroke-slate-900;
}

.active .dot,
.marker:focus-visible .dot {
  r: 9px;
}
</style>
