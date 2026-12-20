<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { HTML_LANG, LOCALES } from '@/i18n'
import { useLocaleStore } from '@/stores/locale'

const { t } = useI18n()
const store = useLocaleStore()
</script>

<template>
  <div
    class="flex w-fit rounded-full bg-white/60 p-1 text-xs shadow-sm ring-2 ring-white backdrop-blur"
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
      class="cursor-pointer rounded-full px-3.5 py-1 font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
      :class="
        store.locale === option
          ? 'bg-sky-600 text-white shadow-sm'
          : 'text-sky-900/70 hover:text-sky-950'
      "
      @click="store.setLocale(option)"
    >
      {{ t(`language.${option}`) }}
    </button>
  </div>
</template>
