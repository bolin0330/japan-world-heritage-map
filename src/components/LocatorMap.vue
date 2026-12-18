<script setup lang="ts">
import { computed } from 'vue'
import { useOverviewMap } from '@/composables/useProjection'

const props = defineProps<{ lng: number; lat: number; label: string }>()

const { viewBox, paths, project } = useOverviewMap()
const point = computed(() => project(props.lng, props.lat))
</script>

<template>
  <!-- 只用來顯示位置，不能縮放或點擊 -->
  <svg class="block h-auto w-full" :viewBox="viewBox" role="img" :aria-label="label">
    <path v-for="prefecture in paths" :key="prefecture.key" class="land" :d="prefecture.d" />
    <!-- 外圈讓小島上的位置也看得到 -->
    <circle class="halo" :cx="point[0]" :cy="point[1]" />
    <circle class="dot" :cx="point[0]" :cy="point[1]" />
  </svg>
</template>

<style scoped>
@reference '../assets/main.css';

.land {
  @apply fill-stone-50 stroke-slate-400 stroke-[0.5] dark:fill-slate-700 dark:stroke-slate-500;
  stroke-linejoin: round;
}

.halo {
  r: 12px;
  @apply fill-red-600/15 stroke-red-600/60 stroke-1 dark:fill-red-400/20 dark:stroke-red-400/70;
}

.dot {
  r: 4.5px;
  @apply fill-red-600 stroke-white stroke-[1.5] dark:fill-red-400 dark:stroke-slate-900;
}
</style>
