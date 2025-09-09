<template>
  <div class="min-h-screen bg-base-100 text-base-content flex flex-col">
    <!-- Hero：历史记录标题 -->
    <section class="pt-24 pb-16 flex items-center justify-center">
      <div class="max-w-4xl w-full px-4 text-center space-y-6">
        <RevealMotion :delay="1">
          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight">
            检测历史
          </h1>
        </RevealMotion>

        <RevealMotion :delay="1.1">
          <p class="text-lg md:text-xl opacity-70">
            查看您的所有检测记录
          </p>
        </RevealMotion>
      </div>
    </section>

    <!-- 记录列表 -->
    <section class="py-8 flex-1">
      <div class="max-w-6xl mx-auto px-4">
        <!-- 加载状态 -->
        <div v-if="loading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg"></span>
        </div>

        <!-- 空状态 -->
        <div v-else-if="records.length === 0" class="text-center py-16">
          <RevealMotion :delay="1">
            <div class="opacity-50">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p class="text-lg mb-2">暂无检测记录</p>
              <p class="text-sm">您还没有进行过任何检测</p>
            </div>
          </RevealMotion>
        </div>

        <!-- 记录列表 -->
        <div v-else class="space-y-4">
          <RevealMotion v-for="(record, i) in records" :key="record.id" :delay="(i % 7) * 0.08">
            <div class="card bg-base-100 shadow-sm hover:shadow-md transition rounded-2xl">
              <div class="card-body p-6">
                <div class="flex justify-between items-start">
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-3 mb-2">
                      <h3 class="font-bold text-lg truncate">
                        {{ record.category_name || '未识别' }} - {{ record.item_name || '未知物品' }}
                      </h3>
                      <div class="badge" :class="{
                        'badge-success': record.detection_type === 'image',
                        'badge-primary': record.detection_type === 'video',
                        'badge-ghost': !record.detection_type
                      }">
                        {{ record.detection_type === 'image' ? '图片' : record.detection_type === 'video' ? '视频' : '未知'
                        }}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-4 text-sm opacity-70">
                      <div class="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {{ new Date(record.created_at).toLocaleString() }}
                      </div>
                      <div class="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        置信度: {{ (record.confidence * 100).toFixed(2) }}%
                      </div>
                      <div class="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        耗时: {{ record.processing_time.toFixed(2) }}ms
                      </div>
                    </div>
                  </div>
                  <div class="flex-shrink-0 ml-4">
                    <div class="avatar" v-if="getImageUrl(record.original_file)">
                      <div class="w-16 h-16 rounded-lg">
                        <img :src="getImageUrl(record.original_file)"
                          :alt="record.category_name ? record.category_name + ' 图片' : '检测图片'" class="object-cover" />
                      </div>
                    </div>
                    <div v-else class="w-16 h-16 rounded-lg bg-base-200 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 opacity-50" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealMotion>

          <!-- 加载更多指示器 -->
          <div v-if="loadingMore" class="flex justify-center py-6">
            <span class="loading loading-spinner loading-md"></span>
            <span class="ml-2">正在加载更多数据...</span>
          </div>

          <!-- 没有更多数据提示 -->
          <div v-else-if="noMoreData" class="text-center py-6 text-base-content/50">
            没有更多数据了
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { h, defineComponent, onMounted, onBeforeUnmount, ref, computed } from "vue";
import { Motion } from "motion-v";
import { getDetectionRecords } from '@/api/user/history'
import type { DetectionRecord, Pagination } from '@/types/apis/user/history_T'

// 获取服务器路径
const serverPath = import.meta.env.VITE_SERVER_PATH || ''

// RevealMotion 组件定义（复用首页的动画组件）
type RevealProps = { delay?: number };
const RevealMotion = defineComponent<RevealProps>({
  name: "RevealMotion",
  props: { delay: { type: Number, default: 0 } },
  setup(props, { slots }) {
    const el = ref<HTMLElement | null>(null);
    const inView = ref(false);
    let io: IntersectionObserver | null = null;

    const animateProps = computed(() => {
      return inView.value
        ? { opacity: 1, y: 0, transition: { duration: 0.6, delay: props.delay } }
        : { opacity: 0, y: 16 };
    });

    onMounted(() => {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              inView.value = true;
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      if (el.value) io.observe(el.value);
    });

    onBeforeUnmount(() => io?.disconnect());

    return () =>
      h(
        "div",
        { ref: el },
        [
          h(
            Motion as any,
            {
              initial: { opacity: 0, y: 16 },
              animate: animateProps.value,
            },
            slots
          )
        ]
      );
  },
});

// 响应式数据
const loading = ref(false);
const loadingMore = ref(false);
const noMoreData = ref(false);
const currentPage = ref(1);

// API数据
const records = ref<DetectionRecord[]>([]);
const pagination = ref<Pagination | null>(null);

// 获取完整图片URL的函数
const getImageUrl = (imagePath: string | null) => {
  if (!imagePath) return
  if (imagePath.startsWith('http')) return imagePath
  return `${serverPath}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`
}

// 加载记录数据
const loadRecords = async (page: number = 1, append: boolean = false) => {
  try {
    if (page === 1) {
      loading.value = true;
    } else {
      loadingMore.value = true;
    }

    const response = await getDetectionRecords({ page, page_size: 10 });
    if (response.code === 200) {
      if (append) {
        // 追加数据到现有记录中
        records.value = [...records.value, ...response.data.records];
      } else {
        // 替换现有记录
        records.value = response.data.records;
      }

      // 更新分页信息
      pagination.value = response.data.pagination;
      currentPage.value = response.data.pagination.current_page;

      // 检查是否还有更多数据
      noMoreData.value = !response.data.pagination.has_next;
    }
  } catch (error) {
    console.error('加载记录失败:', error)
  } finally {
    loading.value = false;
    loadingMore.value = false;
  }
}

// 加载更多记录
const loadMoreRecords = async () => {
  if (loading.value || loadingMore.value || noMoreData.value || !pagination.value?.has_next) {
    return;
  }

  const nextPage = currentPage.value + 1;
  await loadRecords(nextPage, true);
}

// 检查是否滚动到底部
const checkScrollBottom = () => {
  const scrollPosition = window.innerHeight + window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - 100; // 提前100px触发

  if (scrollPosition >= pageHeight) {
    loadMoreRecords();
  }
}

// 页面初始化
onMounted(async () => {
  await loadRecords();

  // 添加滚动事件监听器
  window.addEventListener('scroll', checkScrollBottom);
});

// 组件销毁前移除事件监听器
onBeforeUnmount(() => {
  window.removeEventListener('scroll', checkScrollBottom);
});
</script>

<style scoped>
/* 保持干净的滚动体验 */
html,
body {
  scroll-behavior: smooth;
}
</style>

