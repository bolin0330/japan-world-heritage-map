<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { NATURAL_MARKER_PATH } from './markerShape'

const { t } = useI18n()
</script>

<template>
  <ul
    class="flex w-fit gap-4 rounded-full bg-white/60 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-950 shadow-sm ring-2 ring-white backdrop-blur"
    :aria-label="t('map.legend')"
  >
    <li class="flex items-center gap-1.5">
      <svg class="size-4 overflow-visible" viewBox="-10 -10 20 20" aria-hidden="true">
        <circle class="cultural" />
      </svg>
      {{ t('heritage.category.cultural') }}
    </li>
    <li class="flex items-center gap-1.5">
      <svg class="size-4 overflow-visible" viewBox="-10 -10 20 20" aria-hidden="true">
        <path class="natural" :d="NATURAL_MARKER_PATH" />
      </svg>
      {{ t('heritage.category.natural') }}
    </li>
  </ul>
</template>

<style scoped>
@reference '../assets/main.css';

/* 與 HeritageMarker 的標點外觀一致 */
.cultural {
  r: 6.5px;
  @apply fill-orange-500 stroke-white stroke-2;
}

.natural {
  stroke-linejoin: round;
  @apply fill-emerald-500 stroke-white stroke-2;
}
</style>
