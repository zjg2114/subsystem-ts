import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/styles/css/index.css'
import 'element-plus/dist/index.css'

import 'virtual:svg-icons-register'

import '@/styles/scss/index.scss'
import App from './App.vue'
import router from './router'
import './permission'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
