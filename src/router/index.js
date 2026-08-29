import { createRouter, createWebHistory } from 'vue-router'
//导入我们写好的两个页面，../代表向上跳一级文件夹
import Login from '../views/Login.vue'
import Goods from '../views/Goods.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  //路由表：url地址 ↔ vue页面映射
  routes: [
    {
      path:'/',
      redirect:'/login' //访问根地址 / 自动重定向跳转到登录页
    },
    {
      path:'/login',
      component:Login //浏览器地址是 /login，渲染Login.vue登录页面
    },
    {
      path:'/goods',
      component:Goods //浏览器地址是 /goods，渲染Goods.vue商品管理页面
    }
  ]
})

export default router //把router导出，main.js可以导入使用