import { createRouter, createWebHistory } from 'vue-router'
import Loading from '@/components/Loading'
import Home from '@/views/Home.vue'
import Houses from '@/views/Houses.vue'
import Clients from '@/views/Clients.vue'
import Settings from '@/views/Settings.vue'
import Notifications from '@/views/Notifications.vue'
import Accounts from '@/views/Accounts.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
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
      component: Settings,
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/notifications',
      name: 'notifications',
      component: Notifications,
      meta: {
        layout: 'app',
      },
    },
    {
      path: '/accounts',
      name: 'accounts',
      component: Accounts,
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
