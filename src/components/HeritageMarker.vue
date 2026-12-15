<script setup lang="ts">
defineProps<{
  x: number
  y: number
  label: string
}>()
</script>

<template>
  <circle class="marker" :cx="x" :cy="y">
    <title>{{ label }}</title>
  </circle>
</template>

<style scoped>
.marker {
  r: var(--marker-radius);
  fill: var(--marker-fill);
  stroke: var(--marker-stroke);
  stroke-width: var(--marker-stroke-width);
}
</style>
