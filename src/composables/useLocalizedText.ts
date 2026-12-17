import { useI18n } from 'vue-i18n'
import type { Locale } from '@/i18n'
import type { LocalizedText } from '@/types/heritage'

/** 依目前語言從 LocalizedText 取值，沒有該語言時退回英文。 */
export function useLocalizedText() {
  const { locale } = useI18n()
  return (text: LocalizedText) => text[locale.value as Locale] || text.en
}
