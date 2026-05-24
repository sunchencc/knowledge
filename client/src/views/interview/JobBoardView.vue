<script setup lang="ts">
import { ref, computed } from 'vue'

interface Job {
  id: number
  title: string
  company: string
  salary: string
  location: string
  experience: string
  tags: string[]
  type: 'java' | 'nodejs' | 'fullstack'
  highlight?: boolean
}

const jobs = ref<Job[]>([
  // Java 岗位
  {
    id: 1, title: '高级 Java 开发工程师', company: '计算机软硬件公司',
    salary: '12K-18K', location: '李沧区·中海国际广场',
    experience: '5-10年', type: 'java',
    tags: ['SpringCloud', 'MySQL', 'MyBatis', 'Redis', 'MongoDB'],
  },
  {
    id: 2, title: 'Java 高级开发工程师', company: '海信研究发展中心',
    salary: '12K-18K', location: '崂山区·海信研发中心',
    experience: '8年以上', type: 'java', highlight: true,
    tags: ['分布式', 'SpringBoot', 'Vue', 'React', 'SQL优化'],
  },
  {
    id: 3, title: 'Java 中级开发工程师', company: '海信工业园（睿服科技）',
    salary: '10K-12K', location: '黄岛区·海信工业园',
    experience: '3-5年', type: 'java',
    tags: ['SpringCloud', 'Redis', 'MQ', 'ES', 'Docker', 'K8s'],
  },
  {
    id: 4, title: 'Java 开发工程师', company: '法本信息（海信外包）',
    salary: '8K-9K', location: '崂山区·海信研发中心',
    experience: '3-5年', type: 'java',
    tags: ['低代码', 'Spring', 'MyBatis'],
  },
  {
    id: 5, title: 'Java 软件开发工程师', company: '科技公司',
    salary: '7K-12K', location: '李沧区·九水东路',
    experience: '1-3年', type: 'java',
    tags: ['SpringBoot', 'SpringCloud', 'Vue', 'Oracle', 'MyBatis'],
  },
  {
    id: 6, title: 'Java 后端开发工程师', company: '互联网公司',
    salary: '6K-8K', location: '李沧区·广水路',
    experience: '应届/1年', type: 'java',
    tags: ['Spring', 'MySQL', 'Redis'],
  },
  // Node.js 岗位
  {
    id: 7, title: 'Node.js 开发工程师', company: '盛安德',
    salary: '8K-20K·13薪', location: '市南区',
    experience: '3-5年', type: 'nodejs', highlight: true,
    tags: ['Node.js', 'TypeScript', 'Nest.js', 'PostgreSQL'],
  },
  {
    id: 8, title: 'Node.js 后端开发', company: '至万科技',
    salary: '9K-15K', location: '市北区',
    experience: '2-5年', type: 'nodejs',
    tags: ['Node.js', 'Express', 'MySQL', 'Redis'],
  },
  {
    id: 9, title: 'Node.js 后端开发', company: '悟牛智能科技',
    salary: '8K-12K·13薪', location: '高新区',
    experience: '2-4年', type: 'nodejs',
    tags: ['Node.js', 'Koa', 'MongoDB', 'Docker'],
  },
  {
    id: 10, title: '高级前端开发（全栈方向）', company: '海尔股份有限公司',
    salary: '面议', location: '崂山区·海尔科创生态园',
    experience: '5年以上', type: 'nodejs', highlight: true,
    tags: ['React', 'Vue', 'Node.js', 'Next.js', 'TypeScript', 'AI大模型'],
  },
  // 全栈岗位
  {
    id: 11, title: '全栈开发工程师', company: '达赫（青岛）医疗科技',
    salary: '8K-13K', location: '黄岛区·山科大科技园',
    experience: '3-5年', type: 'fullstack',
    tags: ['React', 'Vue', 'Node.js', 'Python', 'MySQL', 'MongoDB'],
  },
  {
    id: 12, title: 'Java 全栈开发工程师', company: '青岛双清智能科技',
    salary: '10K-15K', location: '李沧区',
    experience: '3-5年', type: 'fullstack',
    tags: ['Java', 'SpringBoot', 'Vue', 'UniApp', 'MySQL'],
  },
  {
    id: 13, title: 'AI 全栈开发工程师', company: '百杉软件科技',
    salary: '12K-20K', location: '市北区',
    experience: '3-5年', type: 'fullstack', highlight: true,
    tags: ['Python', 'Node.js', 'React', 'AI/ML', 'LangChain'],
  },
])

const typeFilter = ref<'all' | 'java' | 'nodejs' | 'fullstack'>('all')
const searchText = ref('')

const filteredJobs = computed(() => {
  let list = jobs.value
  if (typeFilter.value !== 'all') {
    list = list.filter(j => j.type === typeFilter.value)
  }
  if (searchText.value.trim()) {
    const q = searchText.value.trim().toLowerCase()
    list = list.filter(j =>
      j.title.toLowerCase().includes(q) ||
      j.company.toLowerCase().includes(q) ||
      j.tags.some(t => t.toLowerCase().includes(q)) ||
      j.location.toLowerCase().includes(q)
    )
  }
  return list
})

const countByType = computed(() => ({
  java: jobs.value.filter(j => j.type === 'java').length,
  nodejs: jobs.value.filter(j => j.type === 'nodejs').length,
  fullstack: jobs.value.filter(j => j.type === 'fullstack').length,
}))

const typeLabel: Record<string, string> = {
  java: 'Java',
  nodejs: 'Node.js',
  fullstack: '全栈',
}

const typeColor: Record<string, string> = {
  java: '#409eff',
  nodejs: '#67c23a',
  fullstack: '#e6a23c',
}
</script>

<template>
  <div class="job-board">
    <section class="hero">
      <h1>在线岗位</h1>
      <p class="hero-desc">青岛地区 Java / Node.js / 全栈工程师招聘信息</p>
    </section>

    <!-- 筛选栏 -->
    <section class="filter-bar">
      <div class="filter-tabs">
        <el-radio-group v-model="typeFilter" size="default">
          <el-radio-button value="all">全部 ({{ jobs.length }})</el-radio-button>
          <el-radio-button value="java">Java ({{ countByType.java }})</el-radio-button>
          <el-radio-button value="nodejs">Node.js ({{ countByType.nodejs }})</el-radio-button>
          <el-radio-button value="fullstack">全栈 ({{ countByType.fullstack }})</el-radio-button>
        </el-radio-group>
      </div>
      <el-input
        v-model="searchText"
        placeholder="搜索公司、技术栈..."
        clearable
        :prefix-icon="'Search'"
        class="filter-search"
      />
    </section>

    <!-- 岗位列表 -->
    <section class="job-list">
      <div
        v-for="job in filteredJobs"
        :key="job.id"
        class="job-card"
        :class="{ highlight: job.highlight }"
      >
        <div class="job-main">
          <div class="job-header">
            <h3 class="job-title">{{ job.title }}</h3>
            <el-tag
              :color="typeColor[job.type]"
              effect="dark"
              size="small"
              class="job-type-tag"
            >
              {{ typeLabel[job.type] }}
            </el-tag>
          </div>
          <div class="job-meta">
            <span class="job-company">{{ job.company }}</span>
            <span class="job-location">{{ job.location }}</span>
            <span class="job-exp">{{ job.experience }}</span>
          </div>
          <div class="job-tags">
            <el-tag
              v-for="tag in job.tags"
              :key="tag"
              size="small"
              class="job-tag"
            >
              {{ tag }}
            </el-tag>
          </div>
        </div>
        <div class="job-salary">
          <span class="salary-num">{{ job.salary }}</span>
          <el-button type="primary" size="small" round>查看</el-button>
        </div>
      </div>

      <el-empty v-if="filteredJobs.length === 0" description="没有找到匹配的岗位" />
    </section>

    <p class="disclaimer">
      数据来源：BOSS直聘、猎聘、智联招聘等平台公开信息，仅供参考。求职请通过正规平台投递，谨防诈骗。
    </p>
  </div>
</template>

<style scoped>
.job-board {
  max-width: 1000px;
  margin: 0 auto;
}

.hero {
  text-align: center;
  padding: 40px 0 24px;
}

.hero h1 {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  margin-bottom: 8px;
}

.hero-desc {
  font-size: 15px;
  color: #909399;
}

.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  gap: 16px;
}

.filter-search {
  width: 240px;
}

.job-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.job-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-radius: 10px;
  padding: 20px 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.2s, transform 0.2s;
  border-left: 3px solid transparent;
}

.job-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateX(4px);
}

.job-card.highlight {
  border-left-color: #409eff;
  background: #fafcff;
}

.job-main {
  flex: 1;
  min-width: 0;
}

.job-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.job-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.job-type-tag {
  flex-shrink: 0;
}

.job-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 10px;
  font-size: 13px;
  color: #909399;
}

.job-company {
  color: #606266;
  font-weight: 500;
}

.job-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.job-tag {
  font-size: 12px;
}

.job-salary {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;
  margin-left: 20px;
}

.salary-num {
  font-size: 18px;
  font-weight: 700;
  color: #e6a23c;
  white-space: nowrap;
}

.disclaimer {
  text-align: center;
  color: #c0c4cc;
  font-size: 12px;
  margin-top: 32px;
}
</style>
