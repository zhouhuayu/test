<script setup>
import { onMounted } from 'vue'
import { showToast } from 'vant'
import { useCounter } from '../hooks/useCounter'
import { useRequest } from '../hooks/useRequest'

const { count, increment, decrement, reset, isZero } = useCounter(0, 1)

const mockApi = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: 'Hooks 请求成功', time: new Date().toLocaleTimeString() })
    }, 800)
  })

const { data, loading, run } = useRequest(mockApi)

const handleRequest = async () => {
  await run()
  showToast('请求完成')
}

onMounted(() => {
  handleRequest()
})
</script>

<template>
  <div class="page">
    <van-nav-bar title="Vue3 + Vant H5 模板" fixed placeholder />

    <div class="content">
      <van-card>
        <template #title>Hooks：useCounter</template>
        <template #desc>封装计数逻辑，组件只关注展示和交互。</template>
        <template #footer>
          <div class="actions">
            <van-button size="small" type="primary" @click="decrement">-</van-button>
            <span class="count">{{ count }}</span>
            <van-button size="small" type="primary" @click="increment">+</van-button>
            <van-button size="small" plain @click="reset" :disabled="isZero">重置</van-button>
          </div>
        </template>
      </van-card>

      <van-card>
        <template #title>Hooks：useRequest</template>
        <template #desc>统一处理 loading / data / error 状态。</template>
        <template #footer>
          <van-button block type="success" :loading="loading" @click="handleRequest">重新请求</van-button>
          <p v-if="data" class="result">{{ data.message }}（{{ data.time }}）</p>
        </template>
      </van-card>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: #f7f8fa;
}

.content {
  padding: 12px;
  display: grid;
  gap: 12px;
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.count {
  min-width: 28px;
  text-align: center;
  font-weight: 600;
}

.result {
  margin: 10px 0 0;
  color: #646566;
  font-size: 14px;
}
</style>
