<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { HTML_LANG, LOCALES } from '@/i18n'
import { useLocaleStore } from '@/stores/locale'

const { t } = useI18n()
const store = useLocaleStore()
</script>

<template>
  <div
    class="flex rounded-full bg-white/90 p-1 text-sm shadow-md ring-1 ring-slate-900/10 backdrop-blur dark:bg-slate-800/90 dark:ring-white/10"
    role="group"
    :aria-label="t('language.label')"
  >
    <!-- 語言名稱用該語言本身的寫法，lang 屬性讓螢幕閱讀器正確發音 -->
    <button
      v-for="option in LOCALES"
      :key="option"
      type="button"
      :lang="HTML_LANG[option]"
      :aria-pressed="store.locale === option"
      class="cursor-pointer rounded-full px-3 py-1 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
      :class="
        store.locale === option
          ? 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900'
          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
      "
      @click="store.setLocale(option)"
    >
      {{ t(`language.${option}`) }}
    </button>
  </div>
</template>
