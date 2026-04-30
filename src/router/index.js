import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/recommend',
    name: 'Recommend',
    component: () => import('../views/RecommendView.vue')
  },
  {
    path: '/results',
    name: 'Results',
    component: () => import('../views/ResultsView.vue')
  },
  {
    path: '/action-plan/:id',
    name: 'ActionPlan',
    component: () => import('../views/ActionPlanView.vue'),
    props: true
  },
  {
    path: '/advisory',
    name: 'Advisory',
    component: () => import('../views/AdvisoryView.vue')
  },
  {
    path: '/market',
    name: 'Market',
    component: () => import('../views/MarketView.vue')
  },
  {
    path: '/crop/:id',
    name: 'CropDetail',
    component: () => import('../views/CropDetailView.vue'),
    props: true
  },
  {
    path: '/schemes',
    name: 'Schemes',
    component: () => import('../views/SchemesView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
