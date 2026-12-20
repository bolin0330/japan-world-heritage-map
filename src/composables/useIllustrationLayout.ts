import { computed, type Ref } from 'vue'
import type { Rect, Size } from '@/composables/useProjection'

export interface LayoutMarker {
  id: string
  x: number
  y: number
}

/** 插圖的位置（左上角）與邊長，單位 px。 */
export interface IllustrationBox {
  x: number
  y: number
  size: number
}

/** 插圖底部與標點之間的距離，單位 px；標點要完整露出，不被插圖蓋住。 */
export const ILLUSTRATION_GAP = 10
/** 插圖不能蓋住別的標點，以這個半徑判斷，單位 px。 */
const MARKER_CLEARANCE = 10
/** 插圖之間、插圖與畫面邊緣保留的距離，單位 px。 */
const SPACING = 4

/** 依畫面寬度決定插圖大小，單位 px。 */
export function illustrationSizeFor(width: number) {
  if (width < 640) return 41
  if (width < 1024) return 50
  return 60
}

interface Box {
  left: number
  top: number
  right: number
  bottom: number
}

const toBox = ({ x, y, width, height }: Rect): Box => ({
  left: x,
  top: y,
  right: x + width,
  bottom: y + height,
})

/** 兩個矩形重疊的面積，沒有重疊時為 0。 */
function overlapArea(a: Box, b: Box) {
  const width = Math.min(a.right, b.right) - Math.max(a.left, b.left)
  const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
  return width > 0 && height > 0 ? width * height : 0
}

/** 兩條線段是否相交（引線交叉會很亂，要避免）。 */
function segmentsCross([ax, ay, bx, by]: readonly number[], [cx, cy, dx, dy]: readonly number[]) {
  const cross = (px: number, py: number, qx: number, qy: number, rx: number, ry: number) =>
    (qx - px) * (ry - py) - (qy - py) * (rx - px)
  const d1 = cross(ax!, ay!, bx!, by!, cx!, cy!)
  const d2 = cross(ax!, ay!, bx!, by!, dx!, dy!)
  const d3 = cross(cx!, cy!, dx!, dy!, ax!, ay!)
  const d4 = cross(cx!, cy!, dx!, dy!, bx!, by!)
  return d1 * d2 < 0 && d3 * d4 < 0
}

// 候選位置：先試標點正上方，再以標點為中心、由近到遠繞圈找空位
const DIRECTIONS = 16
const DISTANCES = [0.9, 1.3, 1.8, 2.4, 3, 3.7, 4.5]

/**
 * 決定每張插圖放在哪裡：所有插圖一律顯示，擁擠的地方把插圖拉遠，用引線連回標點。
 * 插圖之間不重疊，也盡量不蓋住其他標點、插圖框與標題區。
 * 只做螢幕座標的計算，經緯度換算仍由 useProjection 負責。
 */
export function useIllustrationLayout(
  markers: Ref<LayoutMarker[]>,
  size: Ref<Size>,
  /** 插圖不能蓋住的區域：沖繩、小笠原框、左上角的標題等。 */
  obstacles: Ref<Rect[]>,
) {
  const illustrationSize = computed(() => illustrationSizeFor(size.value.width))
  // 上一次的位置，縮放時優先沿用，插圖才不會一直跳來跳去（只是計算用的快取，不需要響應式）
  const previous = new Map<string, number>()

  const boxes = computed(() => {
    const s = illustrationSize.value
    const all = markers.value
    const blocked = obstacles.value.map(toBox)
    const { width, height } = size.value
    const result = new Map<string, IllustrationBox>()

    // 候選 0 是正上方，其餘依距離、方向編號
    const centerOf = (m: LayoutMarker, candidate: number): [number, number] => {
      if (candidate === 0) return [m.x, m.y - ILLUSTRATION_GAP - s / 2]
      const ring = Math.floor((candidate - 1) / DIRECTIONS)
      // 從正上方開始順時針繞，同一圈上方的方向排前面
      const step = (candidate - 1) % DIRECTIONS
      const angle = -Math.PI / 2 + (step % 2 ? 1 : -1) * Math.ceil(step / 2) * (Math.PI / 8)
      const distance = DISTANCES[ring]! * s
      return [m.x + Math.cos(angle) * distance, m.y + Math.sin(angle) * distance]
    }
    const candidateCount = 1 + DIRECTIONS * DISTANCES.length

    // 擁擠的標點選擇比較少，先放
    const crowding = (m: LayoutMarker) =>
      all.filter((o) => o !== m && Math.hypot(o.x - m.x, o.y - m.y) < s * 1.5).length
    const order = all
      .map((m) => ({ m, crowd: crowding(m) }))
      .sort((a, b) => b.crowd - a.crowd || a.m.id.localeCompare(b.m.id))

    const placed: Box[] = []
    const leaders: number[][] = []
    for (const { m } of order) {
      let best = { cost: Infinity, candidate: 0, box: null as Box | null }
      for (let candidate = 0; candidate < candidateCount; candidate++) {
        const [cx, cy] = centerOf(m, candidate)
        const box: Box = {
          left: cx - s / 2,
          top: cy - s / 2,
          right: cx + s / 2,
          bottom: cy + s / 2,
        }
        const padded: Box = {
          left: box.left - SPACING,
          top: box.top - SPACING,
          right: box.right + SPACING,
          bottom: box.bottom + SPACING,
        }

        // 超出畫面的部分
        const visible = overlapArea(padded, { left: 0, top: 0, right: width, bottom: height })
        let cost = ((s + SPACING * 2) ** 2 - visible) * 50
        for (const other of placed) cost += overlapArea(padded, other) * 400
        for (const obstacle of blocked) cost += overlapArea(padded, obstacle) * 40
        for (const o of all) {
          const clearance: Box = {
            left: o.x - MARKER_CLEARANCE,
            top: o.y - MARKER_CLEARANCE,
            right: o.x + MARKER_CLEARANCE,
            bottom: o.y + MARKER_CLEARANCE,
          }
          cost += overlapArea(box, clearance) * 60
        }
        const leader = [m.x, m.y, cx, cy]
        for (const other of leaders) if (segmentsCross(leader, other)) cost += 2000
        // 越近越好；沿用上次的位置有折扣，避免縮放時跳動
        cost += Math.hypot(cx - m.x, cy - m.y) * 3
        if (previous.get(m.id) === candidate) cost -= s * 2

        if (cost < best.cost) best = { cost, candidate, box }
      }
      const box = best.box!
      placed.push({
        left: box.left - SPACING,
        top: box.top - SPACING,
        right: box.right + SPACING,
        bottom: box.bottom + SPACING,
      })
      const [cx, cy] = centerOf(m, best.candidate)
      leaders.push([m.x, m.y, cx, cy])
      previous.set(m.id, best.candidate)
      result.set(m.id, { x: box.left, y: box.top, size: s })
    }
    return result
  })

  return { illustrationSize, boxes }
}
