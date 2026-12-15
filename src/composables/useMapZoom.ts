import { onBeforeUnmount, onMounted, shallowRef, watch, type Ref } from 'vue'
import type { GeoProjection } from 'd3-geo'
import { select } from 'd3-selection'
import { zoom, zoomIdentity, type D3ZoomEvent } from 'd3-zoom'
import type { Size } from './useProjection'

const MAX_SCALE = 16
/** 地圖可以拖曳超出邊界的距離，以視窗尺寸的比例表示。 */
const PAN_MARGIN_RATIO = 0.25

/**
 * 將 d3-zoom 的事件綁定到 SVG，並對外提供 transform。
 * d3 不會直接操作畫面上的 DOM，transform 由 template 套用。
 */
export function useMapZoom(
  svg: Readonly<Ref<SVGSVGElement | null>>,
  size: Ref<Size>,
  projection: Ref<GeoProjection>,
) {
  const transform = shallowRef(zoomIdentity)

  const behavior = zoom<SVGSVGElement, unknown>()
    .scaleExtent([1, MAX_SCALE])
    .extent(() => [
      [0, 0],
      [size.value.width, size.value.height],
    ])
    .on('zoom', (event: D3ZoomEvent<SVGSVGElement, unknown>) => {
      transform.value = event.transform
    })

  onMounted(() => {
    if (svg.value) select(svg.value).call(behavior)
  })

  onBeforeUnmount(() => {
    if (svg.value) select(svg.value).on('.zoom', null)
  })

  // 視窗大小改變時投影會重新計算，這裡讓原本在中心的地理位置維持在中心。
  watch([size, projection], ([{ width, height }, next], [previousSize, previous]) => {
    if (!svg.value || width === 0 || height === 0) return
    const marginX = width * PAN_MARGIN_RATIO
    const marginY = height * PAN_MARGIN_RATIO
    behavior.translateExtent([
      [-marginX, -marginY],
      [width + marginX, height + marginY],
    ])
    if (previousSize.width === 0 || previousSize.height === 0) return

    const current = transform.value
    // 還沒縮放或拖曳過，直接使用新投影的預設位置。
    if (current.k === 1 && current.x === 0 && current.y === 0) return

    const center = previous.invert?.(
      current.invert([previousSize.width / 2, previousSize.height / 2]),
    )
    const point = center && next(center)
    if (!point) return
    const resized = zoomIdentity
      .translate(width / 2, height / 2)
      .scale(current.k)
      .translate(-point[0], -point[1])
    select(svg.value).call(behavior.transform, resized)
  })

  return { transform }
}
