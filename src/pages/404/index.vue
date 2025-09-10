<template>
  <div class="not-found-container">
    <h1>404 - 页面未找到</h1>
    <p>很抱歉，您访问的页面不存在或已被删除。</p>
    <router-link to="/" class="back-home">返回首页</router-link>
  </div>
</template>
<style scoped>
.not-found-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #e53e3e;
}

p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: #555;
}

.back-home {
  padding: 0.5rem 1.5rem;
  background: #3182ce;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
  transition: background 0.2s;
}

.back-home:hover {
  background: #2563eb;
}
</style>