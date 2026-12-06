import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { CITY_SEO, ORIGIN } from '@/seo/cities'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/:city(palu|donggala)',
    name: 'city',
    component: () => import('@/views/CityView.vue'),
    props: true,
  },
  {
    path: '/peta/:city(palu|donggala)',
    name: 'map-export',
    component: () => import('@/views/MapExportView.vue'),
    props: true,
    meta: { noindex: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'home' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

const HOME_TITLE = document.title
const HOME_DESCRIPTION = document.head.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''

function setMeta(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

router.afterEach((to) => {
  const seo = typeof to.params.city === 'string' ? CITY_SEO[to.params.city] : undefined
  document.title = seo?.title ?? HOME_TITLE
  document.head.querySelector('meta[name="description"]')?.setAttribute('content', seo?.description ?? HOME_DESCRIPTION)
  const path = to.name === 'home' ? '/' : to.path
  setMeta('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', ORIGIN + path)
  const robots = document.head.querySelector('meta[name="robots"]')
  if (to.meta.noindex) {
    setMeta('meta[name="robots"]', () => Object.assign(document.createElement('meta'), { name: 'robots' }), 'content', 'noindex')
  } else {
    robots?.remove()
  }
})

export default router
