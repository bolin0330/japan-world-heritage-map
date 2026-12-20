import { computed } from 'vue'
import { defineStore } from 'pinia'
import { i18n, saveLocale, type Locale } from '@/i18n'
import router from '@/router'

export const useLocaleStore = defineStore('locale', () => {
  const locale = computed(() => i18n.global.locale.value as Locale)

  /** 只切換語言，不重新載入頁面，Firestore 資料本身就包含各語言，不用重抓。 */
  function setLocale(next: Locale) {
    if (next === locale.value) return
    i18n.global.locale.value = next
    saveLocale(next)
    // 網址帶著 ?lang= 時一起更新，否則重新整理會被舊的參數蓋回去
    const { query } = router.currentRoute.value
    if (query.lang !== undefined) router.replace({ query: { ...query, lang: next } })
  }

  return { locale, setLocale }
})
