/* eslint-disable */
// @ts-nocheck

import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/layout'
import { getAppName } from '@/utils/app'

const appName = getAppName()

export const constantRoutes = [
  {
    path: '/401',
    component: () => import('@/views/error/401/index.vue'),
    hidden: true,
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/error/404/index.vue'),
    hidden: true,
  },
]

if (appName) {
  constantRoutes.push({
    path: '',
    component: Layout,
    redirect: '/index',
    children: [
      {
        path: '/index',
        component: () => import('@/views/index.vue'),
        name: 'Index',
        meta: { title: '首页', icon: 'dashboard', affix: true },
      },
    ],
  })
}

// 动态路由，基于用户权限动态去加载
export const dynamicRoutes = []

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: constantRoutes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

export default router
