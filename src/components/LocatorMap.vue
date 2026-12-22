<script setup lang="ts">
import { computed } from 'vue'
import { PREFECTURE_GEO_NAMES, useOverviewMap } from '@/composables/useProjection'
import type { HeritageCategory, Prefecture, Region } from '@/types/heritage'

const props = defineProps<{
  lng: number
  lat: number
  label: string
  category: HeritageCategory
  /** 遺產所在的都道府縣，整個縣塗色；標點仍標在代表位置。 */
  prefectures: Prefecture[]
  /** 只塗這塊陸地上的縣，例如小笠原不要連東京本土一起塗。 */
  region: Region
}>()

const { viewBox, paths, project } = useOverviewMap()
const point = computed(() => project(props.lng, props.lat))

/** 要塗色的縣名；資料會在 Console 手動編輯，略過不認得的代號。 */
const highlighted = computed(
  () => new Set(props.prefectures.flatMap((prefecture) => PREFECTURE_GEO_NAMES[prefecture] ?? [])),
)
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
    <!-- 遺產所在的縣市塗上分類的顏色 -->
    <path
      v-for="prefecture in paths"
      :key="prefecture.key"
      class="land"
      :class="{
        highlighted: prefecture.region === region && highlighted.has(prefecture.name),
      }"
      :d="prefecture.d"
    />
    <!-- 塗色已經標出範圍，圖標只是小小的代表位置；離島塗色太小看不到，加一圈細外圈幫忙找 -->
    <circle v-if="region !== 'main'" class="halo" :cx="point[0]" :cy="point[1]" />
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

.cultural .highlighted {
  @apply fill-orange-300 stroke-orange-400;
}

.natural .highlighted {
  @apply fill-emerald-300 stroke-emerald-400;
}

.halo {
  r: 9px;
  @apply fill-none stroke-1;
}

.dot {
  r: 2.5px;
  @apply fill-white stroke-slate-700/60 stroke-1;
}

.cultural .halo {
  @apply stroke-orange-400;
}

.natural .halo {
  @apply stroke-emerald-500;
}
</style>
