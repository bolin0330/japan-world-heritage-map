import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/** shader 的 uniform 值：float 給數字，vec2～vec4 給陣列。 */
export type UniformValue = number | readonly number[]

export interface ShaderCanvasOptions {
  /** fragment shader 的原始碼（GLSL ES 1.0），畫面是一個蓋滿 canvas 的三角形。 */
  fragment: string
  /** 每一格要傳給 shader 的 uniform；u_resolution、u_time 會自動提供。 */
  uniforms: () => Record<string, UniformValue>
  /** 繪製解析度相對於螢幕像素的比例，海面這種柔和的畫面可以畫小一點省效能。 */
  resolutionScale?: number
  /** 每秒最多畫幾張。 */
  maxFps?: number
}

const VERTEX = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

/** 檢查瀏覽器能不能用 WebGL；不能時改用 CSS 的替代效果。 */
export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) throw new Error('無法建立 shader')
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'shader 編譯失敗')
  }
  return shader
}

/**
 * 在 canvas 上持續播放一段 fragment shader。
 * 分頁切到背景時暫停；使用者開啟「減少動態效果」時只畫一張靜態畫面。
 */
export function useShaderCanvas(
  canvas: Ref<HTMLCanvasElement | null>,
  options: ShaderCanvasOptions,
) {
  const isRunning = ref(false)
  const { resolutionScale = 1, maxFps = 60 } = options
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  let gl: WebGLRenderingContext | null = null
  let program: WebGLProgram | null = null
  let locations = new Map<string, WebGLUniformLocation | null>()
  let frame = 0
  let lastDraw = 0
  let resizeObserver: ResizeObserver | undefined
  const startedAt = performance.now()

  function setup() {
    const element = canvas.value
    if (!element) return
    gl = element.getContext('webgl', { premultipliedAlpha: true, antialias: false })
    if (!gl) return
    program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, options.fragment))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) ?? 'shader 連結失敗')
    }
    gl.useProgram(program)
    locations = new Map()

    // 一個蓋滿畫面的大三角形
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  }

  function locationOf(name: string) {
    if (!locations.has(name)) locations.set(name, gl!.getUniformLocation(program!, name))
    return locations.get(name) ?? null
  }

  function setUniform(name: string, value: UniformValue) {
    const location = locationOf(name)
    if (!location || !gl) return
    if (typeof value === 'number') gl.uniform1f(location, value)
    else if (value.length === 2) gl.uniform2f(location, value[0]!, value[1]!)
    else if (value.length === 3) gl.uniform3f(location, value[0]!, value[1]!, value[2]!)
    else gl.uniform4f(location, value[0]!, value[1]!, value[2]!, value[3]!)
  }

  function resize() {
    const element = canvas.value
    if (!element) return
    const ratio = Math.min(window.devicePixelRatio, 2) * resolutionScale
    element.width = Math.max(1, Math.round(element.clientWidth * ratio))
    element.height = Math.max(1, Math.round(element.clientHeight * ratio))
    render()
  }

  function draw(now: number) {
    const element = canvas.value
    if (!gl || !program || !element) return
    gl.viewport(0, 0, element.width, element.height)
    setUniform('u_resolution', [element.width, element.height])
    // 數字太大時 shader 的精度不夠，所以時間每 1000 秒歸零一次
    setUniform('u_time', reducedMotion.matches ? 0 : ((now - startedAt) / 1000) % 1000)
    setUniform('u_pixelRatio', element.width / Math.max(1, element.clientWidth))
    for (const [name, value] of Object.entries(options.uniforms())) setUniform(name, value)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    lastDraw = now
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop)
    if (now - lastDraw >= 1000 / maxFps - 1) draw(now)
  }

  function start() {
    if (isRunning.value || document.hidden || reducedMotion.matches) return
    isRunning.value = true
    frame = requestAnimationFrame(loop)
  }

  function stop() {
    isRunning.value = false
    cancelAnimationFrame(frame)
  }

  /** 靜態模式（減少動態效果、暫停中）下，參數改變時手動重畫一張。 */
  function render() {
    if (!isRunning.value) requestAnimationFrame(draw)
  }

  function onVisibilityChange() {
    if (document.hidden) stop()
    else start()
  }

  function onMotionChange() {
    stop()
    start()
    render()
  }

  // 顯示卡驅動重置時 context 會遺失，恢復後重新建立
  function onContextLost(event: Event) {
    event.preventDefault()
    stop()
  }

  function onContextRestored() {
    setup()
    start()
    render()
  }

  onMounted(() => {
    const element = canvas.value
    if (!element) return
    try {
      setup()
    } catch (error) {
      console.error('WebGL 初始化失敗', error)
      gl = null
      return
    }
    element.addEventListener('webglcontextlost', onContextLost)
    element.addEventListener('webglcontextrestored', onContextRestored)
    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.addEventListener('change', onMotionChange)
    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(element)
    start()
  })

  onBeforeUnmount(() => {
    stop()
    // 主動釋放 GPU 資源，不要等瀏覽器回收
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    resizeObserver?.disconnect()
    document.removeEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.removeEventListener('change', onMotionChange)
    canvas.value?.removeEventListener('webglcontextlost', onContextLost)
    canvas.value?.removeEventListener('webglcontextrestored', onContextRestored)
  })

  return { render }
}
