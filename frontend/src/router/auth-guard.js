import { useAuthStore } from '@/stores/auth'

const WHITE_LIST = ['/login', '/404']
export function createAuthGuard(router) {
  const authStore = useAuthStore()
  router.beforeEach(async (to) => {
    const token = authStore.accessToken

    /** 没有token */
    if (!token) {
      if (WHITE_LIST.includes(to.path))
        return true
      return { path: 'login', query: { ...to.query, redirect: to.path } }
    }

    // 有token的情况
    // if (to.path === '/login')
    //   return { path: '/' }

    if (WHITE_LIST.includes(to.path))
      return true

    const routes = router.getRoutes()
    if (routes.find(route => route.name === to.name))
      return true

    return { name: '404', query: { path: to.fullPath } }

    // 判断是无权限还是404
    // const { data: hasMenu } = await api.validateMenuPath(to.path)
    // return hasMenu
    //   ? { name: '403', query: { path: to.fullPath }, state: { from: 'permission-guard' } }
    //   : { name: '404', query: { path: to.fullPath } }
  })
}
