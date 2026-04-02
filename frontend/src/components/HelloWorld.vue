<template>
  <div class="app-container">
    <nav class="nav-bar">
      <h1 class="logo">🚀 前端通关指南</h1>
      <div class="tabs">
        <button 
          :class="['tab-btn', { active: currentTab === 'mindmap' }]" 
          @click="switchTab('mindmap')"
        >
          🗺️ 知识图谱
        </button>
        <button 
          :class="['tab-btn', { active: currentTab === 'quiz' }]" 
          @click="switchTab('quiz')"
        >
          🧠 刷题模式
        </button>
      </div>
    </nav>

    <main class="main-content">
      
      <div v-show="currentTab === 'mindmap'" class="view-section mindmap-view">
        <svg id="markmap"></svg>
      </div>

      <div v-show="currentTab === 'quiz'" class="view-section quiz-view">
        <div v-if="currentCard" class="card-container">
          <div class="card" @click="isFlipped = !isFlipped">
            <div class="card-content">
              <div v-if="!isFlipped" class="card-front">
                <h3 class="question-title">{{ currentCard.title }}</h3>
                <div class="question-desc">{{ currentCard.question }}</div>
                <div class="hint-text">👉 点击卡片查看答案</div>
              </div>
              
              <div v-else class="card-back">
                <h3 class="answer-title">💡 参考答案</h3>
                <pre class="code-block"><code>{{ currentCard.answer }}</code></pre>
              </div>
            </div>
          </div>

          <div class="actions" :class="{ 'actions-visible': isFlipped }">
            <button class="btn btn-forgot" @click="handleTag('forgot')">没记住 😥</button>
            <button class="btn btn-blurry" @click="handleTag('blurry')">模糊 🤔</button>
            <button class="btn btn-remembered" @click="handleTag('remembered')">记住 🥳</button>
          </div>
          
          <div class="progress-info">
            当前卡片权重: {{ currentCard.weight }} (权重越高，出现概率越大)
          </div>
        </div>
        <div v-else class="empty-state">
          🎉 太棒了！所有知识点都已掌握！
        </div>
      </div>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { Transformer } from 'markmap-lib';
import { Markmap } from 'markmap-view';

const currentTab = ref('quiz'); // 默认进入刷题模式
const cards = ref([]);
const currentCard = ref(null);
const isFlipped = ref(false);
let markmapInstance = null;

onMounted(async () => {
  await fetchCards();
  drawNextCard();
  // 初始化渲染脑图
  renderMindmap();
});

// 切换 Tab
const switchTab = (tab) => {
  currentTab.value = tab;
  if (tab === 'mindmap' && markmapInstance) {
    // 切换到脑图时，重新自适应大小
    nextTick(() => {
      markmapInstance.fit();
    });
  }
};

// 获取数据
const fetchCards = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/cards');
    cards.value = await res.json();
  } catch (error) {
    console.error("无法连接到本地服务，请确保 server.js 正在运行", error);
  }
};

// 渲染 Markmap
const renderMindmap = () => {
  if (cards.value.length === 0) return;
  
  let markdown = `# 前端知识体系\n`;
  cards.value.forEach(c => {
    markdown += `## ${c.title}\n`;
  });

  const transformer = new Transformer();
  const { root } = transformer.transform(markdown);
  
  // 如果已存在实例则销毁重绘，否则创建
  if (markmapInstance) markmapInstance.destroy();
  markmapInstance = Markmap.create('#markmap', { autoFit: true }, root);
};

// 随机抽题逻辑
const drawNextCard = () => {
  isFlipped.value = false;
  if (cards.value.length === 0) return;

  const totalWeight = cards.value.reduce((sum, card) => sum + card.weight, 0);
  if (totalWeight === 0) {
    currentCard.value = null;
    return;
  }

  let randomNum = Math.random() * totalWeight;
  for (const card of cards.value) {
    if (randomNum < card.weight) {
      currentCard.value = card;
      break;
    }
    randomNum -= card.weight;
  }
};

// 打标签
const handleTag = async (status) => {
  if (!currentCard.value) return;
  
  let newWeight = currentCard.value.weight;
  if (status === 'forgot') newWeight += 10;
  if (status === 'blurry') newWeight += 3;
  if (status === 'remembered') newWeight = Math.max(0, newWeight - 10);

  currentCard.value.weight = newWeight;

  try {
    await fetch('http://localhost:3000/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: currentCard.value.id, weight: newWeight })
    });
  } catch (error) {
    console.error("保存进度失败", error);
  }

  drawNextCard();
};
</script>

<style scoped>
/* 全局布局与样式美化 */
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  height: 70px;
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  z-index: 10;
}

.logo {
  font-size: 20px;
  color: #1e293b;
  margin: 0;
}

.tabs {
  display: flex;
  gap: 10px;
}

.tab-btn {
  padding: 10px 20px;
  border: none;
  background: transparent;
  color: #64748b;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s;
}

.tab-btn:hover { background: #f1f5f9; }
.tab-btn.active { background: #3b82f6; color: white; }

.main-content {
  flex: 1;
  overflow: hidden;
  position: relative;
}

.view-section {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 脑图区域 */
.mindmap-view { padding: 20px; box-sizing: border-box; }
#markmap { width: 100%; height: 100%; border-radius: 12px; background: white; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }

/* 卡片区域 */
.quiz-view { flex-direction: column; }
.card-container { width: 100%; max-width: 600px; padding: 20px; }

.card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1);
  min-height: 350px;
  cursor: pointer;
  transition: transform 0.2s;
  display: flex;
  flex-direction: column;
}
.card:active { transform: scale(0.99); }

.card-content { padding: 40px; flex: 1; display: flex; flex-direction: column; justify-content: center; }

.question-title { margin-top: 0; color: #0f172a; font-size: 22px; margin-bottom: 20px; }
.question-desc { color: #475569; font-size: 16px; line-height: 1.6; white-space: pre-wrap; }
.hint-text { margin-top: auto; padding-top: 30px; text-align: center; color: #94a3b8; font-size: 14px; }

.answer-title { color: #10b981; margin-top: 0; font-size: 20px; }
.code-block { background: #1e293b; color: #e2e8f0; padding: 20px; border-radius: 8px; overflow-x: auto; font-size: 14px; line-height: 1.5; text-align: left; }

.actions { display: flex; gap: 15px; margin-top: 30px; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
.actions-visible { opacity: 1; pointer-events: auto; }

.btn { flex: 1; padding: 14px; border: none; border-radius: 10px; font-size: 16px; font-weight: bold; cursor: pointer; color: white; transition: filter 0.2s; }
.btn:hover { filter: brightness(1.1); }
.btn-forgot { background-color: #ef4444; }
.btn-blurry { background-color: #f59e0b; }
.btn-remembered { background-color: #10b981; }

.progress-info { text-align: center; margin-top: 20px; color: #94a3b8; font-size: 13px; }
.empty-state { font-size: 24px; color: #10b981; font-weight: bold; }
</style>