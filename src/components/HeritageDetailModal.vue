<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import LocatorMap from './LocatorMap.vue'
import { useHeritageLocation } from '@/composables/useHeritageLocation'
import { useLocalizedText } from '@/composables/useLocalizedText'
import type { Heritage, HeritageCategory } from '@/types/heritage'

/** heritage 不是 null 時開啟。 */
const props = defineProps<{ heritage: Heritage | null }>()
const emit = defineEmits<{ close: [] }>()

const { t, te } = useI18n()
const localize = useLocalizedText()
const locationOf = useHeritageLocation()
const dialog = ref<HTMLDialogElement | null>(null)

const CATEGORY_COLORS: Record<HeritageCategory, string> = {
  cultural: 'text-orange-700 ring-orange-700/30',
  natural: 'text-emerald-700 ring-emerald-700/30',
}

const name = computed(() => (props.heritage ? localize(props.heritage.name) : ''))

/** 日文名稱一律顯示在標題下方，與目前語言的名稱相同也照樣顯示，維持版面一致。 */
const japaneseName = computed(() => props.heritage?.name.ja ?? null)

const paragraphs = computed(() => {
  if (!props.heritage) return []
  const text = localize(props.heritage.overview ?? props.heritage.description)
  return text.split(/\n\s*\n/).filter((paragraph) => paragraph.trim())
})

const image = computed(() => props.heritage?.images[0] ?? null)

/** 登錄基準的說明寫在語系檔；資料裡出現不認得的代號時只顯示代號。 */
function describeCriterion(criterion: string) {
  const key = `heritage.criteria.${criterion.toLowerCase()}`
  return te(key) ? t(key) : ''
}

// 開關跟著 heritage 走；用原生 <dialog> 的 showModal()，Esc、焦點鎖定與背景遮罩由瀏覽器處理。
watch(
  [() => props.heritage, dialog],
  ([heritage, element]) => {
    if (!element) return
    if (heritage && !element.open) {
      element.showModal()
      element.scrollTop = 0
      lockScroll(true)
    } else if (!heritage && element.open) {
      element.close()
    }
  },
  { flush: 'post' },
)

// 換成另一筆遺產時回到頂端
watch(
  () => props.heritage?.id,
  () => {
    if (dialog.value) dialog.value.scrollTop = 0
  },
  { flush: 'post' },
)

function onClose() {
  lockScroll(false)
  emit('close')
}

// 只有按下與放開都在遮罩上才關閉，避免在內文選字拖出框外時誤關
let pressedOnBackdrop = false

function onPointerDown(event: PointerEvent) {
  pressedOnBackdrop = event.target === dialog.value
}

function onClick(event: MouseEvent) {
  if (pressedOnBackdrop && event.target === dialog.value) dialog.value?.close()
  pressedOnBackdrop = false
}

function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

onBeforeUnmount(() => lockScroll(false))
</script>

<template>
  <!-- dialog 本身沒有內距，內容填滿整個框，所以點到 dialog 本身就代表點在遮罩上 -->
  <dialog
    ref="dialog"
    class="m-auto h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-white text-sky-950 scheme-light backdrop:bg-sky-950/50 backdrop:backdrop-blur-sm sm:h-auto sm:max-h-[calc(100dvh-4rem)] sm:w-[calc(100%-3rem)] sm:max-w-3xl sm:rounded-3xl sm:shadow-2xl sm:ring-8 sm:ring-white"
    :aria-label="name"
    @close="onClose"
    @pointerdown="onPointerDown"
    @click="onClick"
  >
    <article v-if="heritage">
      <!-- 高度為 0 的 sticky 容器：關閉鈕跟著捲動停在右上角，又不佔版面 -->
      <div class="sticky top-0 z-10 flex h-0 justify-end">
        <button
          type="button"
          class="m-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md ring-1 ring-slate-900/10 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          :aria-label="t('heritage.detail.close')"
          @click="dialog?.close()"
        >
          <svg class="size-5" viewBox="0 0 20 20" aria-hidden="true">
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>

      <figure v-if="image">
        <img :src="image.url" :alt="name" class="aspect-video w-full bg-sky-100 object-cover" />
        <figcaption class="px-6 pt-2 text-right text-xs text-stone-500 sm:px-8">
          {{ t('heritage.detail.photoCredit', { author: image.author, license: image.license }) }}
          ·
          <a
            :href="image.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="underline underline-offset-2 hover:text-slate-700"
          >
            {{ t('heritage.detail.source') }}
          </a>
        </figcaption>
      </figure>

      <div class="space-y-8 px-6 pt-6 pb-8 sm:px-8" :class="{ 'pt-16': !image }">
        <header class="space-y-2">
          <div class="flex flex-wrap items-center gap-2 text-sm">
            <span
              class="rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ring-1"
              :class="CATEGORY_COLORS[heritage.category]"
            >
              {{ t(`heritage.category.${heritage.category}`) }}
            </span>
            <span class="text-xs tracking-wide text-stone-500">
              {{ t('heritage.inscribedYear', { year: heritage.inscribedYear }) }}
            </span>
          </div>
          <h2 class="text-2xl font-semibold tracking-wide text-balance sm:text-3xl">{{ name }}</h2>
          <p v-if="japaneseName" lang="ja" class="text-sm tracking-wider text-stone-500">
            {{ japaneseName }}
          </p>
        </header>

        <div class="grid gap-8 md:grid-cols-[1fr_14rem]">
          <div class="space-y-4 leading-loose text-pretty text-slate-700">
            <p v-for="(paragraph, index) in paragraphs" :key="index">{{ paragraph }}</p>
          </div>

          <aside class="space-y-6">
            <section>
              <div class="mb-3 flex items-baseline gap-2 text-xs">
                <h3 class="shrink-0 font-semibold tracking-[0.2em] text-stone-500 uppercase">
                  {{ t('heritage.detail.location') }}
                </h3>
                <!-- 跨多個地方時一個地方一行 -->
                <p class="text-slate-700">
                  <span v-for="line in locationOf(heritage, 'all')" :key="line" class="block">
                    {{ line }}
                  </span>
                </p>
              </div>
              <div
                class="mx-auto max-w-56 rounded-2xl bg-radial-[at_55%_40%] from-sky-100 to-sky-300 p-3"
              >
                <LocatorMap
                  :category="heritage.category"
                  :lng="heritage.lng"
                  :lat="heritage.lat"
                  :prefectures="heritage.prefectures ?? []"
                  :region="heritage.region"
                  :label="t('heritage.detail.locationLabel', { name })"
                />
              </div>
            </section>

            <section v-if="heritage.criteria.length > 0">
              <h3 class="mb-3 text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
                {{ t('heritage.detail.criteria') }}
              </h3>
              <dl class="space-y-2 text-sm">
                <div v-for="criterion in heritage.criteria" :key="criterion" class="flex gap-2">
                  <dt class="w-10 shrink-0 font-semibold text-stone-500">({{ criterion }})</dt>
                  <dd class="text-slate-600">
                    {{ describeCriterion(criterion) }}
                  </dd>
                </div>
              </dl>
            </section>

            <a
              :href="heritage.unescoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 underline decoration-orange-400 decoration-2 underline-offset-4 hover:decoration-4"
            >
              {{ t('heritage.detail.unesco') }}
              <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>

        <section v-if="heritage.components.length > 0">
          <h3 class="mb-3 text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
            {{ t('heritage.detail.components', { count: heritage.components.length }) }}
          </h3>
          <ol
            class="list-inside list-decimal gap-x-8 text-sm leading-relaxed text-slate-700 marker:text-stone-400 sm:columns-2"
          >
            <li
              v-for="(component, index) in heritage.components"
              :key="index"
              class="break-inside-avoid"
            >
              {{ localize(component) }}
            </li>
          </ol>
        </section>
      </div>
    </article>
  </dialog>
</template>
