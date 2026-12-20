<script setup lang="ts">
import JapanMap from '@/components/JapanMap.vue'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
</script>

<template>
  <main class="relative h-dvh">
    <JapanMap />
    <LanguageSwitcher class="absolute top-4 left-4" />
  </main>
</template>
