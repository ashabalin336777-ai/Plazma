import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import OrdersPage from '@/pages/OrdersPage.vue'
import OrderPage from '@/pages/OrderPage.vue'
import CatalogPage from '@/pages/CatalogPage.vue'
import DocumentsPage from '@/pages/DocumentsPage.vue'
import RequisitesPage from '@/pages/RequisitesPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'
import { order } from '@/data/order'

declare module 'vue-router' {
  interface RouteMeta {
    /** Хлебные крошки в шапке контента */
    crumbs?: string[]
    /** Раздел сайдбара, который подсвечивается */
    section?: 'orders' | 'documents' | 'requisites' | 'catalog'
  }
}

const ORDER_NUMBER = order.number

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: `/orders/${ORDER_NUMBER}` },
  {
    path: '/orders',
    name: 'orders',
    component: OrdersPage,
    meta: { crumbs: ['Заявки'], section: 'orders' },
  },
  {
    path: '/orders/:id',
    name: 'order',
    component: OrderPage,
    meta: { crumbs: ['Заявки', `№${ORDER_NUMBER}`], section: 'orders' },
  },
  {
    path: '/catalog',
    name: 'catalog',
    component: CatalogPage,
    meta: { crumbs: ['Каталог'], section: 'catalog' },
  },
  {
    path: '/documents',
    name: 'documents',
    component: DocumentsPage,
    meta: { crumbs: ['Документы и счета'], section: 'documents' },
  },
  {
    path: '/requisites',
    name: 'requisites',
    component: RequisitesPage,
    meta: { crumbs: ['Реквизиты'], section: 'requisites' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage,
    meta: { crumbs: ['Страница не найдена'] },
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from) {
    if (to.query.state !== from.query.state) return undefined
    return { top: 0 }
  },
})
