import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useHeritageStore = defineStore('heritage', () => {
  /** 滑鼠停留或鍵盤選到的標點。 */
  const hoveredId = ref<string | null>(null)
  /** 觸控點一下後固定顯示 tooltip 的標點。 */
  const pinnedId = ref<string | null>(null)
  /** 要開啟詳情的遺產，Phase 5 的 Modal 會使用。 */
  const selectedId = ref<string | null>(null)

  /** 目前要顯示 tooltip 的標點，固定顯示的優先。 */
  const activeId = computed(() => pinnedId.value ?? hoveredId.value)

  function select(id: string) {
    pinnedId.value = null
    hoveredId.value = null
    selectedId.value = id
  }

  return { hoveredId, pinnedId, selectedId, activeId, select }
})
