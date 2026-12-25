<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { HTML_LANG, LOCALES } from '@/i18n'
import { useLocaleStore } from '@/stores/locale'

const { t } = useI18n()
const store = useLocaleStore()

// 選中的藍色膠囊是獨立的一塊，切換時滑到另一個按鈕底下；兩個按鈕寬度不同，所以量實際位置
const container = ref<HTMLElement | null>(null)
// v-for 的 ref 陣列不保證順序，所以用函式 ref 依語言存放
const buttons: Partial<Record<(typeof LOCALES)[number], HTMLButtonElement>> = {}
const pill = ref<{ left: number; width: number } | null>(null)

function measure() {
  const button = buttons[store.locale]
  if (button) pill.value = { left: button.offsetLeft, width: button.offsetWidth }
}

let observer: ResizeObserver | undefined
onMounted(() => {
  measure()
  // 字型載入後按鈕寬度會變
  document.fonts.ready.then(measure)
  observer = new ResizeObserver(measure)
  if (container.value) observer.observe(container.value)
})
onBeforeUnmount(() => observer?.disconnect())
watch(() => store.locale, measure, { flush: 'post' })
</script>

<template>
  <div
    ref="container"
    class="relative flex w-fit rounded-full bg-white/60 p-1 text-xs shadow-sm ring-2 ring-white backdrop-blur"
    role="group"
    :aria-label="t('language.label')"
  >
    <!-- 滑動的膠囊；量好位置前不顯示，避免一開始從左邊滑進來 -->
    <span
      v-if="pill"
      class="absolute inset-y-1 rounded-full bg-sky-600 shadow-sm motion-safe:transition-[left,width] motion-safe:duration-300 motion-safe:ease-out"
      :style="{ left: `${pill.left}px`, width: `${pill.width}px` }"
      aria-hidden="true"
    />
    <!-- 語言名稱用該語言本身的寫法，lang 屬性讓螢幕閱讀器正確發音 -->
    <button
      v-for="option in LOCALES"
      :key="option"
      :ref="(element) => (buttons[option] = element as HTMLButtonElement)"
      type="button"
      :lang="HTML_LANG[option]"
      :aria-pressed="store.locale === option"
      class="relative cursor-pointer rounded-full px-3.5 py-1 font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
      :class="
        store.locale === option
          ? 'text-white'
          : 'text-sky-900/70 hover:bg-white/60 hover:text-sky-950'
      "
      @click="store.setLocale(option)"
    >
      {{ t(`language.${option}`) }}
    </button>
  </div>
</template>
