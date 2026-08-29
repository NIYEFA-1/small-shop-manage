<template>
  <div class="container">
    <div class="header">
      <h2>商品管理</h2>
      <el-button type="danger" @click="logout">退出登录</el-button>
    </div>

    <el-button type="primary" @click="openDialog = true">新增商品</el-button>

    <!-- el‑table elementplus表格，:data绑定商品数组，自动渲染表格行 -->
    <el-table :data="tableData" border style="margin-top:15px;">
      <el-table-column prop="id" label="编号"></el-table-column>
      <el-table-column prop="name" label="商品名称"></el-table-column>
      <el-table-column prop="price" label="价格"></el-table-column>
      <el-table-column prop="stock" label="库存"></el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button size="small" type="warning" @click="editRow(scope.row)">编辑</el-button>
          <el-button size="small" type="danger" @click="delRow(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!--弹窗：新增、编辑共用同一个弹窗 -->
    <el-dialog v-model="openDialog" title="商品">
      <el-form :model="form">
        <el-form-item label="商品名称">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="价格">
          <el-input v-model.number="form.price"></el-input>
        </el-form-item>
        <el-form-item label="库存">
          <el-input v-model.number="form.stock"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="openDialog=false">取消</el-button>
        <el-button type="primary" @click="submit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

onMounted(()=>{
  //同时读取localStorage 和 sessionStorage的token
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')
  if(!token){
    router.push('/login')
  }
  const saveGoods = localStorage.getItem('goodsList')
  if(saveGoods){
    tableData.value = JSON.parse(saveGoods)
  }
})

//把商品保存到localStorage函数
const saveToLocal = ()=>{
  localStorage.setItem('goodsList',JSON.stringify(tableData.value))
}

const openDialog = ref(false)
const tableData = ref([])
const form = ref({
  id:'',
  name:'',
  price:0,
  stock:0
})

const logout = ()=>{
  localStorage.removeItem('token')
  sessionStorage.removeItem('token')
  router.push('/login')
}

const submit = ()=>{
  if(form.value.id){
    const index = tableData.value.findIndex(item=>item.id === form.value.id)
    tableData.value[index] = {...form.value}
  }else{
    const newId = Date.now()
    tableData.value.push({...form.value,id:newId})
  }
  openDialog.value = false
  form.value = {id:'',name:'',price:0,stock:0}
  saveToLocal() //保存到本地存储
}

const editRow = (row)=>{
  form.value = {...row}
  openDialog.value = true
}

const delRow = (row)=>{
  tableData.value = tableData.value.filter(item=>item.id !== row.id)
  saveToLocal() //删除之后也要保存
}
</script>

<style scoped>
.container{
  padding:20px;
}
.header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:15px;
}
</style>