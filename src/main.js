import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css' //千万不能丢，丢了组件全部没有样式

const app = createApp(App)
app.use(router)     //注册路由，让整个项目拥有跳转能力
app.use(ElementPlus)//注册UI组件库，全局可以使用el‑xxx组件
app.mount('#app')   //挂载到index.html里面id="app"的div，整个项目启动渲染