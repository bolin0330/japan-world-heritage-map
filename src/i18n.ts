import { watch } from 'vue'
import { createI18n } from 'vue-i18n'
import en from '@/locales/en.json'
import zh from '@/locales/zh.json'

export const LOCALES = ['zh', 'en'] as const
export type Locale = (typeof LOCALES)[number]

const DEFAULT_LOCALE: Locale = 'zh'
const STORAGE_KEY = 'locale'
/** 寫在 <html lang> 的語言代碼。 */
export const HTML_LANG: Record<Locale, string> = { zh: 'zh-Hant', en: 'en' }

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale)
}

/** 無痕模式或停用儲存時 localStorage 會丟錯，失敗就當作沒有記錄。 */
export function saveLocale(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // 不影響切換，只是重新整理後不會記得
  }
}

function readSavedLocale(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

/** 優先順序：網址的 ?lang= → localStorage → 預設中文。網址指定的語言也會記住。 */
function resolveInitialLocale(): Locale {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLocale(fromUrl)) {
    saveLocale(fromUrl)
    return fromUrl
  }
  const saved = readSavedLocale()
  return isLocale(saved) ? saved : DEFAULT_LOCALE
}

// 掛載前就決定語言，第一次畫面就是正確的語言，不會先閃中文
export const i18n = createI18n({
  legacy: false,
  locale: resolveInitialLocale(),
  fallbackLocale: 'en' satisfies Locale,
  messages: { zh, en },
})

// <html lang> 與分頁標題跟著語言變
watch(
  i18n.global.locale,
  (locale) => {
    if (!isLocale(locale)) return
    document.documentElement.lang = HTML_LANG[locale]
    document.title = i18n.global.t('app.title')
  },
  { immediate: true },
)
