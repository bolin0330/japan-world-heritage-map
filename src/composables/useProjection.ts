import { computed, type Ref } from 'vue'
import { geoBounds, geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import prefecturesJson from '@/assets/geo/japan-prefectures.json'

export interface Size {
  width: number
  height: number
}

/** 整塊位於此緯度以南的島嶼（奄美、沖繩、小笠原）不畫在主地圖，留給 Phase 2 的插圖框。 */
const MAIN_REGION_MIN_LATITUDE = 30
const PADDING_RATIO = 0.04

// 地圖資料的來源與必須標示的出處：見 README.md 的「Map data」
const topology = prefecturesJson as unknown as Topology<{
  prefectures: GeometryCollection<{ N03_001: string }>
}>

const mainRegion = extractMainRegion()

function extractMainRegion(): GeoJSON.FeatureCollection<GeoJSON.MultiPolygon, { name: string }> {
  const features = feature(topology, topology.objects.prefectures).features.flatMap(
    (prefecture) => {
      const geometry = prefecture.geometry as GeoJSON.Polygon | GeoJSON.MultiPolygon
      const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
      const coordinates = polygons.filter((polygon) => {
        const [, [, north]] = geoBounds({ type: 'Polygon', coordinates: polygon })
        return north >= MAIN_REGION_MIN_LATITUDE
      })
      if (coordinates.length === 0) return []
      return [
        {
          type: 'Feature' as const,
          properties: { name: prefecture.properties.N03_001 },
          geometry: { type: 'MultiPolygon' as const, coordinates },
        },
      ]
    },
  )
  return { type: 'FeatureCollection', features }
}

/** 唯一負責把經緯度換算成 SVG 座標的地方。 */
export function useProjection(size: Ref<Size>) {
  const projection = computed(() => {
    const { width, height } = size.value
    const padding = Math.min(width, height) * PADDING_RATIO
    return geoMercator().fitExtent(
      [
        [padding, padding],
        [Math.max(width - padding, padding + 1), Math.max(height - padding, padding + 1)],
      ],
      mainRegion,
    )
  })

  const prefecturePaths = computed(() => {
    const path = geoPath(projection.value)
    return mainRegion.features.map((prefecture) => ({
      name: prefecture.properties.name,
      d: path(prefecture) ?? '',
    }))
  })

  function project(lng: number, lat: number): [number, number] {
    return projection.value([lng, lat]) ?? [NaN, NaN]
  }

  return { projection, prefecturePaths, project }
}
