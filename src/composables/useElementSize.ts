import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/** 追蹤元素渲染後的尺寸（CSS 像素）。 */
export function useElementSize(element: Readonly<Ref<Element | null>>) {
  const size = ref({ width: 0, height: 0 })
  let observer: ResizeObserver | undefined

  onMounted(() => {
    if (!element.value) return
    observer = new ResizeObserver(([entry]) => {
      if (!entry) return
      const { width, height } = entry.contentRect
      size.value = { width, height }
    })
    observer.observe(element.value)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return size
}
