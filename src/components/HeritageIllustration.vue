<script setup lang="ts">
import { computed, useId } from 'vue'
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
  /** 在插圖上疊一層流動的幻彩光澤（像鐳射貼紙），hover 時最上層的那張才開。 */
  shine?: boolean
  /** 有值時播放開場的彈出動畫，數字是延遲的毫秒數。 */
  introDelay?: number
  /** 不畫引線；沖繩、小笠原框內的插圖緊貼在標點正上方，不需要引線。 */
  hideLeader?: boolean
}>()

// 光澤只畫在插圖不透明的部分，用插圖本身當遮罩；每張插圖要有自己的 id
const maskId = `shine-${useId()}`

const introStyle = computed(() =>
  props.introDelay === undefined ? undefined : { animationDelay: `${props.introDelay}ms` },
)
const gradientId = `${maskId}-rainbow`
const glintId = `${maskId}-glint`

/** 光澤層比插圖大，斜放後往右移動；移動一個週期剛好是插圖的邊長，循環時不會跳。 */
const shineArea = computed(() => {
  const { x, y, size } = props.box
  return {
    x: x - size * 2,
    y: y - size,
    width: size * 4,
    height: size * 3,
    cx: x + size / 2,
    cy: y + size / 2,
  }
})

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
  <g class="cursor-pointer" :class="[category, { active, intro: introDelay !== undefined }]">
    <line
      v-if="!hideLeader"
      class="leader"
      :x1="x"
      :y1="y"
      :x2="leader.x2"
      :y2="leader.y2"
      :style="introStyle"
    />
    <!-- 插圖與光澤包在一起，hover 放大時一起縮放 -->
    <!-- 光澤層比插圖大，放大的基準點要明確指定在插圖中心，不能用整組的範圍 -->
    <g
      class="sticker"
      :style="{
        transformOrigin: `${box.x + box.size / 2}px ${box.y + box.size / 2}px`,
        ...introStyle,
      }"
    >
      <image
        class="illustration"
        :href="href"
        :x="box.x"
        :y="box.y"
        :width="box.size"
        :height="box.size"
        preserveAspectRatio="xMidYMid meet"
      />
      <template v-if="shine">
        <defs>
          <mask :id="maskId" class="shine-mask">
            <image
              :href="href"
              :x="box.x"
              :y="box.y"
              :width="box.size"
              :height="box.size"
              preserveAspectRatio="xMidYMid meet"
            />
          </mask>
          <!-- 淡彩虹：一個週期的寬度是插圖邊長（光澤層寬 4 倍，所以是 0.25），重複排列 -->
          <linearGradient :id="gradientId" x1="0" x2="0.25" y1="0" y2="0" spreadMethod="repeat">
            <stop offset="0" class="stop-pink" />
            <stop offset="0.2" class="stop-amber" />
            <stop offset="0.4" class="stop-lime" />
            <stop offset="0.6" class="stop-sky" />
            <stop offset="0.8" class="stop-violet" />
            <stop offset="1" class="stop-pink" />
          </linearGradient>
          <!-- 一道窄窄的白色高光，做出金屬反光感 -->
          <linearGradient :id="glintId" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0.42" class="stop-clear" />
            <stop offset="0.5" class="stop-white" />
            <stop offset="0.58" class="stop-clear" />
          </linearGradient>
        </defs>
        <g class="shine" :mask="`url(#${maskId})`">
          <g :transform="`rotate(-30 ${shineArea.cx} ${shineArea.cy})`">
            <rect
              class="rainbow"
              :x="shineArea.x"
              :y="shineArea.y"
              :width="shineArea.width"
              :height="shineArea.height"
              :fill="`url(#${gradientId})`"
            />
          </g>
        </g>
        <!-- 高光另外疊一層，用濾色混合才看得出反光 -->
        <g class="shine glint-layer" :mask="`url(#${maskId})`">
          <g :transform="`rotate(-30 ${shineArea.cx} ${shineArea.cy})`">
            <rect
              class="glint"
              :x="shineArea.x"
              :y="shineArea.y"
              :width="shineArea.width"
              :height="shineArea.height"
              :fill="`url(#${glintId})`"
            />
          </g>
        </g>
      </template>
    </g>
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

.sticker {
  transform-box: view-box;
  @apply motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out;
}

.illustration {
  @apply drop-shadow-md;
}

.active .sticker {
  @apply scale-120;
}

/* 開場：插圖從小彈出、引線淡入；backwards 讓延遲期間維持在起始狀態（隱藏） */
.intro .sticker {
  @apply motion-safe:animate-[intro-pop_500ms_cubic-bezier(0.34,1.56,0.64,1)_backwards];
}

.intro .leader {
  @apply motion-safe:animate-[intro-fade_400ms_ease-out_backwards];
}

@keyframes intro-pop {
  from {
    transform: scale(0);
    opacity: 0;
  }
}

@keyframes intro-fade {
  from {
    opacity: 0;
  }
}

/* 幻彩光澤：用插圖的透明度當遮罩，只亮在圖案上 */
.shine-mask {
  mask-type: alpha;
}

.shine {
  @apply pointer-events-none mix-blend-soft-light motion-safe:animate-[shine-in_400ms_ease-out];
}

.rainbow,
.glint {
  transform-box: fill-box;
}

/* 往右移動光澤層寬度的 1/4（剛好一個彩虹週期），無限循環 */
.rainbow {
  @apply opacity-60 motion-safe:animate-[shine-flow_2.4s_linear_infinite];
}

.glint-layer {
  @apply opacity-70 mix-blend-screen;
}

.glint {
  @apply motion-safe:animate-[shine-glint_1.8s_ease-in-out_infinite];
}

/* 漸層的顏色沒有對應的 Tailwind class，直接取 Tailwind 色票的值 */
.stop-pink {
  stop-color: --theme(--color-pink-300 inline);
}
.stop-amber {
  stop-color: --theme(--color-amber-200 inline);
}
.stop-lime {
  stop-color: --theme(--color-lime-200 inline);
}
.stop-sky {
  stop-color: --theme(--color-sky-300 inline);
}
.stop-violet {
  stop-color: --theme(--color-violet-300 inline);
}
.stop-white {
  stop-color: --theme(--color-white inline);
}
.stop-clear {
  stop-color: --theme(--color-white inline);
  stop-opacity: 0;
}

@keyframes shine-in {
  from {
    opacity: 0;
  }
}

@keyframes shine-flow {
  to {
    transform: translateX(25%);
  }
}

@keyframes shine-glint {
  from {
    transform: translateX(-30%);
  }
  to {
    transform: translateX(30%);
  }
}
</style>
