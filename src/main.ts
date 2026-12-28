// 英文、數字用 Nunito，中日文自動退回 Noto Sans TC（依 unicode-range 分段載入，只下載用到的字）
import '@fontsource-variable/nunito'
import '@fontsource-variable/noto-sans-tc'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import { setupAnalytics } from './analytics'
import { i18n } from './i18n'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')

setupAnalytics()
