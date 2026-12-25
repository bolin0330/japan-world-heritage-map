<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import JapanMap from '@/components/JapanMap.vue'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import MapLegend from '@/components/MapLegend.vue'
import { useElementSize } from '@/composables/useElementSize'

const { t } = useI18n()

// 標題區蓋在地圖上，告訴地圖這塊不要放插圖
const header = ref<HTMLElement | null>(null)
const headerSize = useElementSize(header)
const reserved = computed(() => {
  const element = header.value
  if (!element || !headerSize.value.width) return []
  return [
    {
      x: element.offsetLeft,
      y: element.offsetTop,
      width: headerSize.value.width,
      height: headerSize.value.height,
    },
  ]
})
</script>

<template>
  <main class="relative h-dvh overflow-hidden">
    <JapanMap :reserved="reserved" />
    <!-- 左上角是日本海一側的空白海面；外層不接收事件，空隙處仍可拖曳地圖 -->
    <header
      ref="header"
      class="pointer-events-none absolute top-5 left-5 flex max-w-[calc(100%-2.5rem)] flex-col items-start gap-4 sm:top-8 sm:left-8"
    >
      <div>
        <p class="text-xs font-bold tracking-[0.3em] text-sky-700 uppercase">
          {{ t('app.subtitle') }}
        </p>
        <h1
          class="mt-2 text-2xl font-light tracking-[0.12em] text-balance text-sky-950 sm:text-4xl"
        >
          {{ t('app.title') }}
        </h1>
        <!-- 標題下的線與標題同寬；Tiffany 藍是經使用者同意的色票例外（Tailwind 預設沒有這個色） -->
        <div class="mt-3 h-1 w-full rounded-full bg-[#28C8C8]" />
      </div>
      <LanguageSwitcher class="pointer-events-auto" />
      <MapLegend />
    </header>
  </main>
</template>
