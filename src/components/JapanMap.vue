<script setup lang="ts">
import { computed, ref } from 'vue'
import HeritageMarker from './HeritageMarker.vue'
import { useElementSize } from '@/composables/useElementSize'
import { useMapZoom } from '@/composables/useMapZoom'
import { useProjection } from '@/composables/useProjection'

// Phase 1 暫時用的測試點，Phase 3 會改用 Firestore 的資料取代。
const testPoints = [
  // 來源：https://en.wikipedia.org/wiki/Shiretoko_National_Park
  // TODO: verify，需對照 https://whc.unesco.org/en/list/1193
  { id: 'shiretoko', name: '知床', lng: 145.183333, lat: 44.1 },
  // 來源：https://www.wikidata.org/wiki/Q874027
  // TODO: verify，需對照 https://whc.unesco.org/en/list/688
  { id: 'kyoto', name: '京都', lng: 135.752778, lat: 35.060278 },
  // 來源：https://www.wikidata.org/wiki/Q188754
  // TODO: verify，需對照 https://whc.unesco.org/en/list/661
  { id: 'himeji', name: '姬路城', lng: 134.693611, lat: 34.839444 },
]

const svg = ref<SVGSVGElement | null>(null)
const size = useElementSize(svg)
const { projection, prefecturePaths, project } = useProjection(size)
const { transform } = useMapZoom(svg, size, projection)

const isReady = computed(() => size.value.width > 0 && size.value.height > 0)

// 標點放在縮放的 <g> 外面，縮放時只有位置會跟著變，圓點大小不變。
const markers = computed(() =>
  testPoints.map((point) => {
    const [x, y] = transform.value.apply(project(point.lng, point.lat))
    return { id: point.id, name: point.name, x, y }
  }),
)
</script>

<template>
  <svg ref="svg" class="map">
    <template v-if="isReady">
      <g :transform="transform.toString()">
        <path
          v-for="prefecture in prefecturePaths"
          :key="prefecture.name"
          class="prefecture"
          :d="prefecture.d"
        />
      </g>
      <HeritageMarker
        v-for="marker in markers"
        :key="marker.id"
        :x="marker.x"
        :y="marker.y"
        :label="marker.name"
      />
    </template>
  </svg>
</template>

<style scoped>
.map {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--map-sea);
  cursor: grab;
  touch-action: none;
}

.map:active {
  cursor: grabbing;
}

.prefecture {
  fill: var(--map-land);
  stroke: var(--map-border);
  stroke-width: var(--map-border-width);
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
</style>
