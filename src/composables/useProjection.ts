import { computed, type Ref } from 'vue'
import { geoBounds, geoGraticule, geoMercator, geoPath, type GeoProjection } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import ogasawaraJson from '@/assets/geo/ogasawara-islands.json'
import okinoshimaJson from '@/assets/geo/okinoshima.json'
import prefecturesJson from '@/assets/geo/japan-prefectures.json'
import { REGIONS, type Prefecture, type Region } from '@/types/heritage'

export interface Size {
  width: number
  height: number
}

export interface Rect extends Size {
  x: number
  y: number
}

export type InsetRegion = Exclude<Region, 'main'>

type RegionFeatures = GeoJSON.FeatureCollection<GeoJSON.MultiPolygon, { name: string }>

/** 整塊位於此緯度以南的島嶼（奄美、沖繩、小笠原）不畫在主地圖，改畫在插圖框。 */
const MAIN_REGION_MIN_LATITUDE = 30
/** 南方島嶼中，此經度以西屬於琉球，以東屬於小笠原。 */
const RYUKYU_MAX_LONGITUDE = 136

const PADDING_RATIO = 0.04

const GRATICULE = geoGraticule()
  .extent([
    [115, 15],
    [160, 55],
  ])
  .step([5, 5])()

/** 插圖框的版面設定，單位是 px。 */
const INSET_MARGIN = 16
const INSET_GAP = 8
const INSET_PADDING = 12
/** 插圖框頂端留給地名標籤的高度，島嶼畫在標籤下方。 */
const INSET_LABEL_HEIGHT = 18
const INSET_MIN_HEIGHT = 110
const INSET_MAX_HEIGHT = 180
const INSET_ASPECT_RATIO: Record<InsetRegion, number> = { ryukyu: 1.25, ogasawara: 0.65 }

// 地圖資料的來源與必須標示的出處：見 README.md 的「Map data」
const topology = prefecturesJson as unknown as Topology<{
  prefectures: GeometryCollection<{ N03_001: string }>
}>

const regionFeatures: Record<Region, RegionFeatures> = {
  main: withOkinoshima(extractRegion((_, north) => north >= MAIN_REGION_MIN_LATITUDE)),
  ryukyu: extractRegion(
    (west, north) => north < MAIN_REGION_MIN_LATITUDE && west < RYUKYU_MAX_LONGITUDE,
  ),
  // 父島、母島在全國版資料中只剩幾個頂點，所以另外使用精度較高的資料。
  ogasawara: {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: ogasawaraJson.properties.N03_001 },
        geometry: ogasawaraJson.geometry as GeoJSON.MultiPolygon,
      },
    ],
  },
}

/**
 * 沖之島（宗像・沖之島遺產）只有約 1 km，在全國版資料中被簡化掉了，
 * 所以另外補上較精細的輪廓，放大地圖時標點底下才會有陸地。
 */
function withOkinoshima(collection: RegionFeatures): RegionFeatures {
  return {
    type: 'FeatureCollection',
    features: [
      ...collection.features,
      {
        type: 'Feature',
        properties: { name: okinoshimaJson.properties.N03_001 },
        geometry: okinoshimaJson.geometry as GeoJSON.MultiPolygon,
      },
    ],
  }
}

/** 取出符合條件的島嶼，條件依每塊多邊形的最西經度與最北緯度判斷。 */
function extractRegion(includes: (west: number, north: number) => boolean): RegionFeatures {
  const features = feature(topology, topology.objects.prefectures).features.flatMap(
    (prefecture) => {
      const geometry = prefecture.geometry as GeoJSON.Polygon | GeoJSON.MultiPolygon
      const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
      const coordinates = polygons.filter((polygon) => {
        const [[west], [, north]] = geoBounds({ type: 'Polygon', coordinates: polygon })
        return includes(west, north)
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

function fitRegion(region: Region, rect: Rect, padding: number): GeoProjection {
  const left = rect.x + padding
  const top = rect.y + padding
  return geoMercator().fitExtent(
    [
      [left, top],
      [
        Math.max(rect.x + rect.width - padding, left + 1),
        Math.max(rect.y + rect.height - padding, top + 1),
      ],
    ],
    regionFeatures[region],
  )
}

/** 兩個插圖框並排在右下角：琉球在左，小笠原在右。 */
function layoutInsets({ width, height }: Size): Record<InsetRegion, Rect> {
  const insetHeight = Math.min(
    INSET_MAX_HEIGHT,
    Math.max(INSET_MIN_HEIGHT, Math.min(width * 0.36, height * 0.24)),
  )
  const ryukyuWidth = insetHeight * INSET_ASPECT_RATIO.ryukyu
  const ogasawaraWidth = insetHeight * INSET_ASPECT_RATIO.ogasawara
  const y = height - INSET_MARGIN - insetHeight
  const ogasawaraX = width - INSET_MARGIN - ogasawaraWidth
  return {
    ryukyu: {
      x: ogasawaraX - INSET_GAP - ryukyuWidth,
      y,
      width: ryukyuWidth,
      height: insetHeight,
    },
    ogasawara: { x: ogasawaraX, y, width: ogasawaraWidth, height: insetHeight },
  }
}

/**
 * 主地圖優先使用整個畫面；若有陸地會被插圖框擋住，就改用框上方的空間。
 * 日本呈斜向，外框的右下角是海，所以要逐點檢查，不能只比對外框。
 */
function fitMain(size: Size, insets: Record<InsetRegion, Rect>): GeoProjection {
  const padding = Math.min(size.width, size.height) * PADDING_RATIO
  const full = fitRegion('main', { x: 0, y: 0, ...size }, padding)
  const left = insets.ryukyu.x - INSET_GAP
  const top = insets.ryukyu.y - INSET_GAP
  const isCovered = regionFeatures.main.features.some(({ geometry }) =>
    geometry.coordinates.flat(2).some((position) => {
      const point = full(position as [number, number])
      return point !== null && point[0] > left && point[1] > top
    }),
  )
  if (!isCovered) return full
  return fitRegion('main', { x: 0, y: 0, width: size.width, height: insets.ryukyu.y }, padding)
}

/** 插圖框扣掉頂端標籤區後，剩下用來畫島嶼的範圍。 */
function belowLabel(rect: Rect): Rect {
  return { ...rect, y: rect.y + INSET_LABEL_HEIGHT, height: rect.height - INSET_LABEL_HEIGHT }
}

function toPaths(region: Region, projection: GeoProjection) {
  const path = geoPath(projection)
  return regionFeatures[region].features.map((prefecture) => ({
    name: prefecture.properties.name,
    d: path(prefecture) ?? '',
  }))
}

/** 唯一負責把經緯度換算成 SVG 座標的地方。 */
export function useProjection(size: Ref<Size>) {
  const insetRects = computed(() => layoutInsets(size.value))

  const mainProjection = computed(() => fitMain(size.value, insetRects.value))

  const projections = computed<Record<Region, GeoProjection>>(() => ({
    main: mainProjection.value,
    ryukyu: fitRegion('ryukyu', belowLabel(insetRects.value.ryukyu), INSET_PADDING),
    ogasawara: fitRegion('ogasawara', belowLabel(insetRects.value.ogasawara), INSET_PADDING),
  }))

  const mainPaths = computed(() => toPaths('main', projections.value.main))

  /** 主地圖的經緯線，每 5 度一條，只畫日本周邊。 */
  const graticule = computed(() => geoPath(projections.value.main)(GRATICULE) ?? '')

  const insets = computed(() =>
    (['ryukyu', 'ogasawara'] as const).map((region) => ({
      region,
      rect: insetRects.value[region],
      /** 地名標籤文字的基線位置。 */
      label: {
        x: insetRects.value[region].x + INSET_PADDING,
        y: insetRects.value[region].y + INSET_PADDING + INSET_LABEL_HEIGHT / 2,
        /** 標籤可用的寬度（框寬扣掉左右內距），文字太長時要縮小。 */
        maxWidth: insetRects.value[region].width - INSET_PADDING * 2,
      },
      paths: toPaths(region, projections.value[region]),
    })),
  )

  /** 依 region 使用對應的投影；main 的結果尚未套用縮放。 */
  function project(region: Region, lng: number, lat: number): [number, number] {
    return projections.value[region]([lng, lat]) ?? [NaN, NaN]
  }

  return { mainProjection, mainPaths, graticule, insets, project }
}

const OVERVIEW_WIDTH = 280
const OVERVIEW_PADDING = 10

/** 遺產資料的都道府縣代號 → 地圖資料（國土數值資訊 N03_001）裡的縣名。 */
export const PREFECTURE_GEO_NAMES: Record<Prefecture, string> = {
  hokkaido: '北海道',
  aomori: '青森県',
  iwate: '岩手県',
  akita: '秋田県',
  tochigi: '栃木県',
  gunma: '群馬県',
  tokyo: '東京都',
  niigata: '新潟県',
  toyama: '富山県',
  yamanashi: '山梨県',
  gifu: '岐阜県',
  shizuoka: '静岡県',
  mie: '三重県',
  shiga: '滋賀県',
  kyoto: '京都府',
  osaka: '大阪府',
  hyogo: '兵庫県',
  nara: '奈良県',
  wakayama: '和歌山県',
  shimane: '島根県',
  hiroshima: '広島県',
  yamaguchi: '山口県',
  fukuoka: '福岡県',
  saga: '佐賀県',
  nagasaki: '長崎県',
  kumamoto: '熊本県',
  kagoshima: '鹿児島県',
  okinawa: '沖縄県',
}

export interface OverviewMap {
  /** 依陸地範圍算出的 viewBox，寬度固定，高度隨形狀而定。 */
  viewBox: string
  /**
   * name 是地圖資料裡的縣名，region 是這塊陸地屬於本土、琉球或小笠原，
   * 用來標出遺產所在的縣市（例如小笠原群島與東京本土同屬東京都，但要分開標）。
   */
  paths: { key: string; name: string; region: Region; d: string }[]
  project: (lng: number, lat: number) => [number, number]
}

let overviewMap: OverviewMap | null = null

/**
 * 詳細頁的位置小地圖：本土、琉球、小笠原畫在同一個投影的真實位置。
 * 尺寸固定、不會縮放，所以只計算一次。
 */
export function useOverviewMap(): OverviewMap {
  overviewMap ??= createOverviewMap()
  return overviewMap
}

function createOverviewMap(): OverviewMap {
  const tagged = REGIONS.flatMap((region) =>
    regionFeatures[region].features.map((prefecture) => ({ region, prefecture })),
  )
  const all: RegionFeatures = {
    type: 'FeatureCollection',
    features: tagged.map(({ prefecture }) => prefecture),
  }
  const projection = geoMercator().fitWidth(OVERVIEW_WIDTH, all)
  const path = geoPath(projection)
  const [[x0, y0], [x1, y1]] = path.bounds(all)
  return {
    viewBox: [
      x0 - OVERVIEW_PADDING,
      y0 - OVERVIEW_PADDING,
      x1 - x0 + OVERVIEW_PADDING * 2,
      y1 - y0 + OVERVIEW_PADDING * 2,
    ].join(' '),
    // 同一縣可能同時出現在本土與插圖區（例如東京、鹿兒島），所以用索引當 key
    paths: tagged.map(({ region, prefecture }, index) => ({
      key: String(index),
      name: prefecture.properties.name,
      region,
      d: path(prefecture) ?? '',
    })),
    project: (lng, lat) => projection([lng, lat]) ?? [NaN, NaN],
  }
}
