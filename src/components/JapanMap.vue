<script setup lang="ts">
import { computed, ref } from 'vue'
import HeritageMarker from './HeritageMarker.vue'
import { useElementSize } from '@/composables/useElementSize'
import { useMapZoom } from '@/composables/useMapZoom'
import { useProjection, type Region } from '@/composables/useProjection'

// Phase 1 暫時用的測試點，Phase 3 會改用 Firestore 的資料取代。
const testPoints: { id: string; name: string; region: Region; lng: number; lat: number }[] = [
  // 來源：https://en.wikipedia.org/wiki/Shiretoko_National_Park
  // 已目視核對：https://whc.unesco.org/en/list/1193
  { id: 'shiretoko', name: '知床', region: 'main', lng: 145.183333, lat: 44.1 },
  // 來源：https://www.wikidata.org/wiki/Q874027
  // 已目視核對：https://whc.unesco.org/en/list/688
  { id: 'kyoto', name: '京都', region: 'main', lng: 135.752778, lat: 35.060278 },
  // 來源：https://www.wikidata.org/wiki/Q188754
  // 已目視核對：https://whc.unesco.org/en/list/661
  { id: 'himeji', name: '姬路城', region: 'main', lng: 134.693611, lat: 34.839444 },
  // 來源：https://en.wikipedia.org/wiki/Shuri_Castle
  // TODO: verify，需對照 https://whc.unesco.org/en/list/972
  { id: 'shuri', name: '首里城', region: 'ryukyu', lng: 127.719444, lat: 26.216944 },
  // 來源：https://en.wikipedia.org/wiki/Chichijima
  // TODO: verify，需對照 https://whc.unesco.org/en/list/1362
  { id: 'chichijima', name: '小笠原父島', region: 'ogasawara', lng: 142.208333, lat: 27.066667 },
]

const svg = ref<SVGSVGElement | null>(null)
const size = useElementSize(svg)
const { mainProjection, mainPaths, insets, project } = useProjection(size)
const { transform } = useMapZoom(svg, size, mainProjection)

const isReady = computed(() => size.value.width > 0 && size.value.height > 0)

// 標點放在縮放的 <g> 外面，縮放時只有位置會跟著變，圓點大小不變。
// 插圖框固定不動，所以框內的標點不套用縮放。
const markers = computed(() =>
  testPoints.map((point) => {
    const position = project(point.region, point.lng, point.lat)
    const [x, y] = point.region === 'main' ? transform.value.apply(position) : position
    return { id: point.id, name: point.name, region: point.region, x, y }
  }),
)
const mainMarkers = computed(() => markers.value.filter((marker) => marker.region === 'main'))
</script>

<template>
  <svg ref="svg" class="map">
    <template v-if="isReady">
      <g :transform="transform.toString()">
        <path
          v-for="prefecture in mainPaths"
          :key="prefecture.name"
          class="prefecture"
          :d="prefecture.d"
        />
      </g>
      <HeritageMarker
        v-for="marker in mainMarkers"
        :key="marker.id"
        :x="marker.x"
        :y="marker.y"
        :label="marker.name"
      />

      <!-- 在框內滾動或拖曳時，不要帶動主地圖 -->
      <g
        v-for="inset in insets"
        :key="inset.region"
        class="inset"
        @wheel.stop.prevent
        @mousedown.stop
        @dblclick.stop
        @touchstart.stop
      >
        <rect
          class="inset-frame"
          :x="inset.rect.x"
          :y="inset.rect.y"
          :width="inset.rect.width"
          :height="inset.rect.height"
        />
        <path
          v-for="prefecture in inset.paths"
          :key="prefecture.name"
          class="prefecture"
          :d="prefecture.d"
        />
        <HeritageMarker
          v-for="marker in markers.filter(({ region }) => region === inset.region)"
          :key="marker.id"
          :x="marker.x"
          :y="marker.y"
          :label="marker.name"
        />
      </g>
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

.inset {
  cursor: default;
}

.inset-frame {
  rx: var(--inset-radius);
  fill: var(--inset-background);
  stroke: var(--inset-border);
  stroke-width: var(--inset-border-width);
}

.prefecture {
  fill: var(--map-land);
  stroke: var(--map-border);
  stroke-width: var(--map-border-width);
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
</style>
