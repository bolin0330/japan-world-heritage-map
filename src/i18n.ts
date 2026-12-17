import { createI18n } from 'vue-i18n'
import en from '@/locales/en.json'
import zh from '@/locales/zh.json'

export type Locale = 'zh' | 'en'

// 語言切換、記住語言等功能在 Phase 6 加入。
export const i18n = createI18n({
  legacy: false,
  locale: 'zh' satisfies Locale,
  fallbackLocale: 'en' satisfies Locale,
  messages: { zh, en },
})
