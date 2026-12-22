import { useI18n } from 'vue-i18n'
import { PREFECTURE_AREAS, type Area, type Heritage, type Prefecture } from '@/types/heritage'

/** 八大地方由北到南的順序，跨多個地方時依這個順序分行。 */
const AREA_ORDER = [...new Set(Object.values(PREFECTURE_AREAS))]

/**
 * 把遺產所在的都道府縣寫成「八大地方・都道府縣」。
 * scope 為 marker 時（hover 用）永遠只有一行：全部縣市在同一個地方就全部列出，
 * 跨多個地方只寫地圖標點所在的縣市；為 all 時寫出全部縣市（詳情頁用）。
 */
export function useHeritageLocation() {
  const { t } = useI18n()

  /** 每個地方一行，同一地方的都道府縣合併；資料沒有 prefectures 時回傳空陣列。 */
  return ({ prefectures = [] }: Heritage, scope: 'marker' | 'all'): string[] => {
    // 資料會在 Console 手動編輯，略過不認得的代號
    const known = prefectures.filter((prefecture) => prefecture in PREFECTURE_AREAS)
    const areas = new Set(known.map((prefecture) => PREFECTURE_AREAS[prefecture]))
    // 同一個地方內維持資料順序，標點所在的縣市排第一
    const shown = scope === 'marker' && areas.size > 1 ? known.slice(0, 1) : known

    const groups = new Map<Area, Prefecture[]>()
    for (const prefecture of shown) {
      const area = PREFECTURE_AREAS[prefecture]
      groups.set(area, [...(groups.get(area) ?? []), prefecture])
    }
    const sorted = [...groups].sort(([a], [b]) => AREA_ORDER.indexOf(a) - AREA_ORDER.indexOf(b))
    return sorted.map(([area, members]) => {
      // 北海道既是地方也是都道府縣，只寫一次
      if (area === 'hokkaido') return t('heritage.area.hokkaido')
      return t('heritage.location', {
        area: t(`heritage.area.${area}`),
        prefectures: members
          .map((prefecture) => t(`heritage.prefecture.${prefecture}`))
          .join(t('heritage.listSeparator')),
      })
    })
  }
}
