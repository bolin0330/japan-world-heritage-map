// Google Analytics 4：只在正式版（pnpm build）而且有設定評估 ID 時載入，
// 本機 pnpm dev 不會載入，開發時的瀏覽不會算進流量。

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

export function setupAnalytics() {
  const measurementId = import.meta.env.VITE_GA_ID
  if (!import.meta.env.PROD || !measurementId) return

  // 與 Google 提供的安裝代碼相同；gtag.js 只認 arguments 物件，不能改成陣列或其餘參數
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.append(script)
}
