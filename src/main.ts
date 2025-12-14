import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './router/permission' // 导入路由守卫

const app = createApp(App)

app.use(router)

app.mount('#app')
