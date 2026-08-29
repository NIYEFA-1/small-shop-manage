<template>
  <div class="login-box">
    <el-card style="width:400px;">
      <h2 style="text-align:center;margin-bottom:20px;">小卖铺管理系统</h2>
      <el-form :model="loginForm">
        <el-form-item label="账号">
          <el-input v-model="loginForm.username"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="loginForm.password" type="password"></el-input>
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="rememberMe">记住账号密码</el-checkbox>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" style="width:100%" @click="handleLogin">登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const loginForm = ref({
  username: '',
  password: ''
})
//记住我开关
const rememberMe = ref(false)

const handleLogin = () => {
  if(loginForm.value.username === 'admin' && loginForm.value.password === '123456'){
    if(rememberMe.value){
      //勾选记住我：localStorage，关闭浏览器还保留登录
      localStorage.setItem('token','admin-token')
    }else{
      //不勾选：sessionStorage，关闭标签页登录直接失效
      sessionStorage.setItem('token','admin-token')
    }
    router.push('/goods')
  }else{
    alert('账号或密码错误')
  }
}
</script>

<style scoped>
.login-box{
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:#f5f7fa;
}
</style>