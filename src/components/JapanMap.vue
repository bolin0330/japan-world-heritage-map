<script setup lang="ts">
import { computed, ref } from 'vue'
import HeritageMarker from './HeritageMarker.vue'
import { useElementSize } from '@/composables/useElementSize'
import { useHeritages } from '@/composables/useHeritages'
import { useMapZoom } from '@/composables/useMapZoom'
import { useProjection } from '@/composables/useProjection'

const svg = ref<SVGSVGElement | null>(null)
const size = useElementSize(svg)
const { mainProjection, mainPaths, insets, project } = useProjection(size)
const { heritages } = useHeritages()
const { transform } = useMapZoom(svg, size, mainProjection)

const isReady = computed(() => size.value.width > 0 && size.value.height > 0)

// 標點放在縮放的 <g> 外面，縮放時只有位置會跟著變，圓點大小不變。
// 插圖框固定不動，所以框內的標點不套用縮放。
const markers = computed(() =>
  heritages.value.map(({ id, name, region, lng, lat }) => {
    const position = project(region, lng, lat)
    const [x, y] = region === 'main' ? transform.value.apply(position) : position
    // TODO: Phase 6 改用目前語言取值
    return { id, name: name.zh, region, x, y }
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
