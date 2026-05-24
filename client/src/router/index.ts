import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CategoryView from '../views/CategoryView.vue'
import InterviewPlanView from '../views/interview/InterviewPlanView.vue'
import InterviewSummaryView from '../views/interview/InterviewSummaryView.vue'
import JobBoardView from '../views/interview/JobBoardView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/category/:slug', name: 'category', component: CategoryView },
    { path: '/interview/plan', name: 'interview-plan', component: InterviewPlanView },
    { path: '/interview/summary', name: 'interview-summary', component: InterviewSummaryView },
    { path: '/interview/jobs', name: 'interview-jobs', component: JobBoardView },
  ],
})

export default router
