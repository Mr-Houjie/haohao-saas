import { createRouter, createWebHistory } from 'vue-router'
import Loading from '@/components/loading'
import Home from '@/views/Home.vue'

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
      component: () => import('../views/Houses.vue'),
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/clients',
      name: 'clients',
      component: () => import('../views/Clients.vue'),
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
    },
    {
      path: '/:pathMatch(.*)',
      redirect: '/',
    }
  ],
})

router.beforeEach((to, from, next) => {
  Loading.closeAll()
  next()
})


export default router
