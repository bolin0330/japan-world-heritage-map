<script setup lang="ts">
import { computed } from 'vue'
import { useOverviewMap } from '@/composables/useProjection'
import type { HeritageCategory } from '@/types/heritage'

const props = defineProps<{ lng: number; lat: number; label: string; category: HeritageCategory }>()

const { viewBox, paths, project } = useOverviewMap()
const point = computed(() => project(props.lng, props.lat))
</script>

<template>
  <!-- 只用來顯示位置，不能縮放或點擊 -->
  <svg
    class="block h-auto w-full"
    :class="category"
    :viewBox="viewBox"
    role="img"
    :aria-label="label"
  >
    <path
      v-for="prefecture in paths"
      :key="`coast-${prefecture.key}`"
      class="coast"
      :d="prefecture.d"
    />
    <path v-for="prefecture in paths" :key="prefecture.key" class="land" :d="prefecture.d" />
    <!-- 外圈讓小島上的位置也看得到；顏色與地圖標點的分類一致 -->
    <circle class="halo" :cx="point[0]" :cy="point[1]" />
    <circle class="dot" :cx="point[0]" :cy="point[1]" />
  </svg>
</template>

<style scoped>
@reference '../assets/main.css';

.coast {
  @apply fill-none stroke-white stroke-[2.5];
  stroke-linejoin: round;
}

.land {
  @apply fill-amber-50 stroke-amber-200 stroke-[0.3];
  stroke-linejoin: round;
}

.halo {
  r: 12px;
  @apply stroke-1;
}

.dot {
  r: 4.5px;
  @apply stroke-white stroke-[1.5];
}

.cultural .halo {
  @apply fill-orange-400/30 stroke-white;
}

.cultural .dot {
  @apply fill-orange-500;
}

.natural .halo {
  @apply fill-emerald-400/30 stroke-white;
}

.natural .dot {
  @apply fill-emerald-500;
}
</style>
