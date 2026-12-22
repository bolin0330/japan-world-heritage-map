export interface LocalizedText {
  zh: string
  en: string
  ja?: string
}

/** 決定標點使用哪個投影：main 是主地圖，其餘是插圖框。 */
export const REGIONS = ['main', 'ryukyu', 'ogasawara'] as const
export type Region = (typeof REGIONS)[number]

/** 有世界遺產的都道府縣，對應到八大地方（四國目前沒有）；名稱寫在語系檔。 */
export const PREFECTURE_AREAS = {
  hokkaido: 'hokkaido',
  aomori: 'tohoku',
  iwate: 'tohoku',
  akita: 'tohoku',
  tochigi: 'kanto',
  gunma: 'kanto',
  tokyo: 'kanto',
  niigata: 'chubu',
  toyama: 'chubu',
  yamanashi: 'chubu',
  gifu: 'chubu',
  shizuoka: 'chubu',
  mie: 'kinki',
  shiga: 'kinki',
  kyoto: 'kinki',
  osaka: 'kinki',
  hyogo: 'kinki',
  nara: 'kinki',
  wakayama: 'kinki',
  shimane: 'chugoku',
  hiroshima: 'chugoku',
  yamaguchi: 'chugoku',
  fukuoka: 'kyushu',
  saga: 'kyushu',
  nagasaki: 'kyushu',
  kumamoto: 'kyushu',
  kagoshima: 'kyushu',
  okinawa: 'kyushu',
} as const
export type Prefecture = keyof typeof PREFECTURE_AREAS
export type Area = (typeof PREFECTURE_AREAS)[Prefecture]

export type HeritageCategory = 'cultural' | 'natural'

export interface HeritageImage {
  /** 詳細頁用的大圖。 */
  url: string
  /** tooltip 用的小圖，沒有時改用 url。 */
  thumbnailUrl?: string
  author: string
  license: string
  /** 圖片原始頁面，用來標示出處。 */
  sourceUrl: string
}

/** Firestore `heritages` 集合的一筆文件，id 是文件 ID，不存在欄位裡。 */
export interface Heritage {
  id: string
  /** UNESCO 世界遺產編號。 */
  whcId: number
  name: LocalizedText
  /** tooltip 用的一句話摘要。 */
  description: LocalizedText
  /** 詳細頁的完整介紹，段落之間以空行分隔；沒有時改用 description。 */
  overview?: LocalizedText
  category: HeritageCategory
  region: Region
  /** 所在的都道府縣，第一個是地圖標點所在的縣市。 */
  prefectures?: Prefecture[]
  lat: number
  lng: number
  inscribedYear: number
  /** 登錄基準，例如 ['ii', 'iv']。 */
  criteria: string[]
  /** 構成資產；單一地點的遺產為空陣列。 */
  components: LocalizedText[]
  images: HeritageImage[]
  /** 地圖上的插圖路徑（public/illustrations/ 下的 WebP），沒有時只顯示標點。 */
  illustration?: string
  unescoUrl: string
}
