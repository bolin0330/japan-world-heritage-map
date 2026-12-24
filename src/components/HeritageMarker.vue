<script setup lang="ts">
import { NATURAL_MARKER_PATH } from './markerShape'
import { ILLUSTRATION_GAP } from '@/composables/useIllustrationLayout'
import type { HeritageCategory } from '@/types/heritage'

defineProps<{
  x: number
  y: number
  label: string
  category: HeritageCategory
  /** 有值時在標點正上方顯示插圖（沖繩、小笠原框內 hover 時用）。 */
  illustration?: string
  /** 插圖的邊長，單位 px。 */
  illustrationSize?: number
  active?: boolean
  /** 有值時播放開場的彈出動畫，數字是延遲的毫秒數。 */
  introDelay?: number
}>()
</script>

<template>
  <!-- 內容畫在原點，用 translate 移到位置，縮放動畫才會以標點為基準 -->
  <g
    class="marker cursor-pointer outline-none"
    :class="[category, { active }]"
    :transform="`translate(${x} ${y})`"
    role="button"
    tabindex="0"
    :aria-label="label"
  >
    <!-- 比標點大的透明範圍，手指比較容易點到 -->
    <circle class="hit-area" />

    <image
      v-if="illustration && illustrationSize"
      class="illustration"
      :href="illustration"
      :x="-illustrationSize / 2"
      :y="-illustrationSize - ILLUSTRATION_GAP"
      :width="illustrationSize"
      :height="illustrationSize"
      preserveAspectRatio="xMidYMax meet"
    />

    <!-- 選中時從標點往外擴散三圈波紋（Voice Ring），一圈接一圈 -->
    <template v-if="active">
      <circle v-for="n in 3" :key="n" class="wave" :class="`wave-${n}`" />
      <circle class="glow" />
    </template>
    <!-- 文化遺產：圓形；自然遺產：山形三角 -->
    <circle
      v-if="category === 'cultural'"
      class="shape"
      :class="{ intro: introDelay !== undefined }"
      :style="introDelay === undefined ? undefined : { animationDelay: `${introDelay}ms` }"
    />
    <path
      v-else
      class="shape"
      :class="{ intro: introDelay !== undefined }"
      :style="introDelay === undefined ? undefined : { animationDelay: `${introDelay}ms` }"
      :d="NATURAL_MARKER_PATH"
    />
  </g>
</template>

<style scoped>
@reference '../assets/main.css';

/* SVG 圓的半徑沒有對應的 Tailwind class，所以寫在這裡 */
.hit-area {
  r: 14px;
  @apply fill-transparent;
}

circle.shape {
  r: 6.5px;
}

.shape {
  transform-box: fill-box;
  transform-origin: center;
  @apply pointer-events-none stroke-white stroke-2 drop-shadow-sm motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out;
  stroke-linejoin: round;
}

/* 插圖以底部為基準彈出來 */
.illustration {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  @apply pointer-events-none drop-shadow-md motion-safe:animate-[pop_250ms_ease-out];
}

.cultural .shape {
  @apply fill-orange-500;
}

.natural .shape {
  @apply fill-emerald-500;
}

.marker:hover .shape,
.marker:focus-visible .shape,
.active .shape {
  @apply scale-125;
}

.glow {
  r: 12px;
  @apply pointer-events-none stroke-2;
}

.cultural .glow {
  @apply fill-orange-400/30 stroke-white;
}

.natural .glow {
  @apply fill-emerald-400/30 stroke-white;
}

/* Voice Ring：圓圈放大並淡出；線寬不跟著放大 */
.wave {
  r: 8px;
  transform-box: fill-box;
  transform-origin: center;
  vector-effect: non-scaling-stroke;
  @apply pointer-events-none fill-none stroke-2 opacity-0 motion-safe:animate-[wave_1.8s_ease-out_infinite];
}

/* 三圈錯開出發；延遲沒有對應的 Tailwind class */
.wave-2 {
  animation-delay: 600ms;
}

.wave-3 {
  animation-delay: 1200ms;
}

.cultural .wave {
  @apply stroke-orange-400;
}

.natural .wave {
  @apply stroke-emerald-400;
}

@keyframes wave {
  from {
    transform: scale(1);
    opacity: 0.9;
  }
  to {
    transform: scale(3.5);
    opacity: 0;
  }
}

/* 開場：標點從小彈出；backwards 讓延遲期間維持隱藏 */
.shape.intro {
  @apply motion-safe:animate-[intro-pop_450ms_cubic-bezier(0.34,1.56,0.64,1)_backwards];
}

@keyframes intro-pop {
  from {
    transform: scale(0);
    opacity: 0;
  }
}

@keyframes pop {
  from {
    transform: scale(0.6);
    opacity: 0;
  }
}
</style>
