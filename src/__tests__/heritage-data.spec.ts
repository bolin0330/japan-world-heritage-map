// @vitest-environment node
// 檢查 scripts/heritage-data.ts（pnpm seed 匯入 Firestore 的資料）與 public/ 下的檔案是否一致。
// 這些錯誤畫面上不會報錯，只會悄悄破圖或標錯位置，所以在 seed 之前用測試擋下來。
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { geoContains, geoDistance } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { describe, expect, it } from 'vitest'
import ogasawaraJson from '@/assets/geo/ogasawara-islands.json'
import okinoshimaJson from '@/assets/geo/okinoshima.json'
import prefecturesJson from '@/assets/geo/japan-prefectures.json'
import { PREFECTURE_GEO_NAMES } from '@/composables/useProjection'
import { PREFECTURE_AREAS, REGIONS, type LocalizedText } from '@/types/heritage'
import { heritageData } from '../../scripts/heritage-data.ts'

// vitest 以專案根目錄為 root
const PUBLIC_DIR = resolve('public')
const publicFile = (path: string) => `${PUBLIC_DIR}${path}`

/** 資料裡出現過的授權；新增其他授權時要先確認它允許轉存與修改，再加進來。 */
const KNOWN_LICENSES = [
  'CC0',
  'Public domain',
  'CC BY 2.0',
  'CC BY 2.5',
  'CC BY 3.0',
  'CC BY 4.0',
  'CC BY-SA 2.0',
  'CC BY-SA 2.5',
  'CC BY-SA 3.0',
  'CC BY-SA 4.0',
  // 国土地理院コンテンツ利用規約（與 CC BY 4.0 相容）
  'Attribution',
]

/** 文化遺產只能用登錄基準 i～vi，自然遺產只能用 vii～x（日本沒有複合遺產）。 */
const CRITERIA = {
  cultural: ['i', 'ii', 'iii', 'iv', 'v', 'vi'],
  natural: ['vii', 'viii', 'ix', 'x'],
}

/** 標點不在縣界內時，容許離海岸多遠；簡化過的地圖會省略小島與細碎的海岸線。 */
const COAST_TOLERANCE_KM = 5
const EARTH_RADIUS_KM = 6371

type PrefectureFeature = Parameters<typeof geoContains>[0] & {
  geometry: unknown
  properties: { N03_001: string }
}
const topology = prefecturesJson as unknown as Topology<{
  prefectures: GeometryCollection<{ N03_001: string }>
}>
// 主地圖的縣界，加上另外收錄的小笠原與沖之島輪廓
const prefectureFeatures: PrefectureFeature[] = [
  ...(feature(topology, topology.objects.prefectures).features as PrefectureFeature[]),
  ogasawaraJson as unknown as PrefectureFeature,
  okinoshimaJson as unknown as PrefectureFeature,
]

/** 點到某縣輪廓（所有頂點）的最短距離，單位 km。 */
function distanceToPrefecture(name: string, point: [number, number]): number {
  let nearest = Infinity
  for (const { geometry, properties } of prefectureFeatures) {
    if (properties.N03_001 !== name) continue
    const positions = (JSON.stringify(geometry).match(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g) ?? []).map(
      (pair) => pair.split(',').map(Number),
    )
    for (const [lng = 0, lat = 0] of positions) {
      nearest = Math.min(nearest, geoDistance([lng, lat], point) * EARTH_RADIUS_KM)
    }
  }
  return nearest
}

function isFilled(text: LocalizedText | undefined) {
  return Boolean(text?.zh.trim() && text.en.trim())
}

const listFiles = (dir: string) => readdirSync(publicFile(dir)).map((file) => `${dir}/${file}`)

describe('heritage data', () => {
  it('has all 27 sites with unique ids and UNESCO numbers', () => {
    expect(heritageData).toHaveLength(27)
    expect(new Set(heritageData.map(({ id }) => id)).size).toBe(27)
    expect(new Set(heritageData.map(({ whcId }) => whcId)).size).toBe(27)
  })

  describe.each(heritageData)('$id', (heritage) => {
    it('has Chinese and English text', () => {
      expect(isFilled(heritage.name)).toBe(true)
      expect(isFilled(heritage.description)).toBe(true)
      // overview 可以省略（詳細頁改用 description），有寫就要兩種語言都有
      expect(heritage.overview === undefined || isFilled(heritage.overview)).toBe(true)
      for (const component of heritage.components) expect(isFilled(component)).toBe(true)
    })

    it('has valid UNESCO details', () => {
      expect(heritage.unescoUrl).toBe(`https://whc.unesco.org/en/list/${heritage.whcId}`)
      expect(heritage.inscribedYear).toBeGreaterThanOrEqual(1993)
      expect(heritage.inscribedYear).toBeLessThanOrEqual(new Date().getFullYear())
      expect(heritage.criteria.length).toBeGreaterThan(0)
      for (const criterion of heritage.criteria) {
        expect(CRITERIA[heritage.category]).toContain(criterion)
      }
    })

    it('lists known prefectures without duplicates', () => {
      const prefectures = heritage.prefectures ?? []
      expect(prefectures.length).toBeGreaterThan(0)
      expect(new Set(prefectures).size).toBe(prefectures.length)
      for (const prefecture of prefectures)
        expect(Object.keys(PREFECTURE_AREAS)).toContain(prefecture)
    })

    it('puts the marker in its first prefecture', () => {
      const name = PREFECTURE_GEO_NAMES[heritage.prefectures![0]!]
      const point: [number, number] = [heritage.lng, heritage.lat]
      const inside = prefectureFeatures.some(
        (prefecture) => prefecture.properties.N03_001 === name && geoContains(prefecture, point),
      )
      // 在縣界內就是 0；不在的話算到該縣海岸的距離
      const distance = inside ? 0 : distanceToPrefecture(name, point)
      expect(distance).toBeLessThan(COAST_TOLERANCE_KM)
    })

    it('uses the region that matches its location', () => {
      expect(REGIONS).toContain(heritage.region)
      // 小笠原在本州南方約 1000 km 的太平洋上；奄美、沖繩在九州西南方
      const expected =
        heritage.lat < 28 && heritage.lng > 140
          ? 'ogasawara'
          : heritage.lat < 29 && heritage.lng < 132
            ? 'ryukyu'
            : 'main'
      expect(heritage.region).toBe(expected)
    })

    it('has local photos with full credits', () => {
      expect(heritage.images.length).toBeGreaterThan(0)
      for (const image of heritage.images) {
        for (const path of [image.url, image.thumbnailUrl]) {
          expect(path).toMatch(/^\/photos\/.+\.webp$/)
          expect(existsSync(publicFile(path!)), `${path} is missing`).toBe(true)
        }
        expect(image.author.trim()).not.toBe('')
        expect(KNOWN_LICENSES).toContain(image.license)
        expect(image.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      }
    })

    it('has an illustration file', () => {
      expect(heritage.illustration).toMatch(/^\/illustrations\/.+\.webp$/)
      expect(existsSync(publicFile(heritage.illustration!))).toBe(true)
    })
  })

  // 換照片或插圖後留下的舊檔會隨網站部署，卻沒有人用到
  it('uses every file in public/photos and public/illustrations', () => {
    const used = new Set(
      heritageData.flatMap((heritage) => [
        heritage.illustration,
        ...heritage.images.flatMap(({ url, thumbnailUrl }) => [url, thumbnailUrl]),
      ]),
    )
    const unused = [...listFiles('/photos'), ...listFiles('/illustrations')].filter(
      (path) => !used.has(path),
    )
    expect(unused).toEqual([])
  })
})
