<script setup lang="ts">
defineProps<{
  x: number
  y: number
  label: string
  active?: boolean
}>()
</script>

<template>
  <g class="marker" :class="{ active }" role="button" tabindex="0" :aria-label="label">
    <!-- 比圓點大的透明範圍，手指比較容易點到 -->
    <circle class="hit-area" :cx="x" :cy="y" />
    <circle class="dot" :cx="x" :cy="y" />
  </g>
</template>

<style scoped>
.marker {
  cursor: pointer;
  outline: none;
}

.hit-area {
  r: var(--marker-hit-radius);
  fill: transparent;
}

.dot {
  r: var(--marker-radius);
  fill: var(--marker-fill);
  stroke: var(--marker-stroke);
  stroke-width: var(--marker-stroke-width);
  pointer-events: none;
  transition: r var(--duration-fast);
}

.active .dot,
.marker:focus-visible .dot {
  r: var(--marker-radius-active);
}
</style>
