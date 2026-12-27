// 鎖住地區名的顯示規則（hover 永遠一行、詳情頁列出全部且由北到南），
// 以後改程式或改資料時，規則被改壞會在這裡失敗。
import { mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'
import { useHeritageLocation } from '../useHeritageLocation'
import en from '@/locales/en.json'
import zh from '@/locales/zh.json'
import type { Heritage } from '@/types/heritage'
import { heritageData } from '../../../scripts/heritage-data.ts'

/** useI18n 只能在元件的 setup 裡呼叫，所以掛載一個空元件取出函式。 */
function setup(locale: 'zh' | 'en' = 'zh') {
  let locationOf!: ReturnType<typeof useHeritageLocation>
  const i18n = createI18n({ legacy: false, locale, messages: { zh, en } })
  mount(
    defineComponent({
      setup() {
        locationOf = useHeritageLocation()
        return () => null
      },
    }),
    { global: { plugins: [i18n] } },
  )
  return locationOf
}

const heritage = (id: string) => heritageData.find((item) => item.id === id)!

describe('useHeritageLocation', () => {
  const locationOf = setup()

  it('writes Hokkaido once, since it is both a region and a prefecture', () => {
    expect(locationOf(heritage('shiretoko'), 'marker')).toEqual(['北海道'])
  })

  it('lists every prefecture when they share one region', () => {
    // 富士山：靜岡、山梨都在中部地方
    expect(locationOf(heritage('fujisan'), 'marker')).toEqual(['中部地方・靜岡縣、山梨縣'])
    // 白神山地：青森、秋田都在東北地方
    expect(locationOf(heritage('shirakami-sanchi'), 'marker')).toEqual(['東北地方・青森縣、秋田縣'])
  })

  it('shows only the marker prefecture on hover when regions differ', () => {
    // 明治產業革命遺產橫跨 8 縣、4 個地方，hover 只寫標點所在的山口縣
    expect(locationOf(heritage('meiji-industrial-revolution'), 'marker')).toEqual([
      '中國地方・山口縣',
    ])
    expect(locationOf(heritage('jomon'), 'marker')).toEqual(['東北地方・青森縣'])
  })

  it('lists every region from north to south in the detail view', () => {
    expect(locationOf(heritage('meiji-industrial-revolution'), 'all')).toEqual([
      '東北地方・岩手縣',
      '中部地方・靜岡縣',
      '中國地方・山口縣',
      '九州地方・福岡縣、佐賀縣、長崎縣、熊本縣、鹿兒島縣',
    ])
    expect(locationOf(heritage('jomon'), 'all')).toEqual([
      '北海道',
      '東北地方・青森縣、岩手縣、秋田縣',
    ])
  })

  it('always fits on one line on hover for every site', () => {
    for (const item of heritageData) expect(locationOf(item, 'marker')).toHaveLength(1)
  })

  it('skips unknown prefecture codes and handles missing data', () => {
    // Firestore 資料可以在 Console 手動編輯，打錯的代號不應讓畫面壞掉
    const edited = { ...heritage('fujisan'), prefectures: ['shizuoka', 'typo'] } as Heritage
    expect(locationOf(edited, 'all')).toEqual(['中部地方・靜岡縣'])
    const { prefectures: _, ...withoutPrefectures } = heritage('fujisan')
    expect(locationOf(withoutPrefectures, 'all')).toEqual([])
  })

  it('uses English names in the English UI', () => {
    const locationInEnglish = setup('en')
    expect(locationInEnglish(heritage('fujisan'), 'marker')).toEqual([
      'Chubu · Shizuoka, Yamanashi',
    ])
    expect(locationInEnglish(heritage('kyoto'), 'marker')).toEqual(['Kansai · Kyoto, Shiga'])
  })
})
