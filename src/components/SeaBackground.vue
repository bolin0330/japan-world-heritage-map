<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ZoomTransform } from 'd3-zoom'
import { useShaderCanvas } from '@/composables/useShaderCanvas'

/** 地圖目前的縮放平移；水面光紋跟著地圖移動，看起來像真的海面。 */
const props = defineProps<{ transform: ZoomTransform }>()

// 底色與原本 CSS 的放射漸層相同（Tailwind sky-100 → sky-200 → sky-300），
// 上面疊一層水平拉長的細碎閃光，像陽光灑在海面上，慢慢往一側飄。
// 雜訊函式是常見的 value noise 寫法，自行撰寫，沒有引用他人的 shader。
const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_time;
uniform vec3 u_transform;

// Tailwind 的 sky-100、sky-200、sky-300
const vec3 SKY_100 = vec3(0.878, 0.949, 0.996);
const vec3 SKY_200 = vec3(0.729, 0.902, 0.992);
const vec3 SKY_300 = vec3(0.490, 0.827, 0.988);

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  // 換成 CSS 像素、原點在左上，和 SVG 的座標一致
  vec2 size = u_resolution / u_pixelRatio;
  vec2 css = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y) / u_pixelRatio;

  // 底色：中心在 55% 40% 的放射漸層
  float d = length((css - size * vec2(0.55, 0.4)) / max(size.x, size.y)) * 1.6;
  vec3 color = mix(SKY_100, SKY_200, smoothstep(0.0, 0.5, d));
  color = mix(color, SKY_300, smoothstep(0.5, 1.0, d));

  // 波光的座標跟著地圖的縮放平移
  vec2 p = (css - u_transform.xy) / u_transform.z / 60.0;
  float t = u_time * 0.15;
  // 水平方向拉長（x 縮小、y 放大），閃光就會是一道道橫向的細線
  vec2 q = p * vec2(0.6, 3.2);
  // 輕微的波浪起伏，讓細線不是死板的直線
  q.y += 0.9 * noise(p * 0.5 + vec2(t * 0.4, 0.0));
  float n = 0.6 * noise(q + vec2(t, 0.0)) + 0.4 * noise(q * 2.1 - vec2(t * 1.3, t * 0.2) + 3.7);
  // 只留下較亮的部分變成閃光，最亮的峰值再多一點亮點，看起來會閃
  float glint = smoothstep(0.62, 0.88, n);
  float sparkle = smoothstep(0.84, 0.94, n);
  // 最暗的部分稍微壓深，和閃光形成對比
  float trough = smoothstep(0.35, 0.15, n);

  // 大範圍、很慢的明暗起伏
  float swell = noise(p * 0.1 + t * 0.2);
  // 海水的深色（Tailwind sky-500）
  const vec3 SKY_500 = vec3(0.0, 0.651, 0.957);

  // 波光明顯但不刺眼，不要搶走插圖的焦點
  color += glint * 0.1 + sparkle * 0.08 + (swell - 0.5) * 0.04;
  color = mix(color, SKY_500, trough * 0.06);
  gl_FragColor = vec4(color, 1.0);
}
`

const canvas = ref<HTMLCanvasElement | null>(null)
const { render } = useShaderCanvas(canvas, {
  fragment: FRAGMENT,
  resolutionScale: 0.5,
  maxFps: 30,
  uniforms: () => ({ u_transform: [props.transform.x, props.transform.y, props.transform.k] }),
})

// 靜態模式（減少動態效果）下，拖曳地圖時也要重畫
watch(() => props.transform, render)
</script>

<template>
  <canvas
    ref="canvas"
    class="pointer-events-none absolute inset-0 h-full w-full"
    aria-hidden="true"
  />
</template>
