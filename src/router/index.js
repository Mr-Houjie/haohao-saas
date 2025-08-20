import { createRouter, createWebHistory } from 'vue-router'
import Loading from '@/components/loading'
import Home from '@/views/Home.vue'
import Clients from '@/views/Clients.vue'
import Houses from '@/views/Houses.vue'

const router = createRouter({
  history: createWebHistory('/'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/houses',
      name: 'houses',
      component: Houses,
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/clients',
      name: 'clients',
      component: Clients,
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/settings',
      name: 'setttings',
      component: () => import('../views/Settings.vue'),
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/notifications',
      name: 'notifications',
      component: () => import('../views/Notifications.vue'),
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/accounts',
      name: 'accounts',
      component: () => import('../views/Accounts.vue'),
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue'),
    },
    {
      path: '/uploader',
      name: 'uploader',
      component: () => import('../views/Uploader.vue'),
      meta: {
        title: '上传文件'
      }
    },
    {
      path: '/organization',
      name: 'organization',
      component: () => import('../views/OrganizationManager.vue'),
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/performance',
      name: 'performance',
      component: () => import('../views/Performance.vue'),
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/:pathMatch(.*)',
      redirect: '/',
    }
  ],
})

router.beforeEach((to, from, next) => {
  Loading.closeAll()
  document.title = to.meta?.title || '好好选房SaaS系统 | 一站式房产中介系统'
  
  // 检查是否需要登录权限
  if (to.meta?.layout === 'app') {
    // 检查是否有token
    const token = localStorage.getItem('token')
    if (!token) {
      // 没有token，跳转到登录页面
      next({ path: '/login' })
      return
    }
  }
  
  next()
})


export default router
