import {
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from "vue-router";
import { createTabGuard } from "./tab-guard.js";
import { createAuthGuard } from "./auth-guard.js";
import { createLoadingGuard } from "./loading-guard.js";
import { basicRoutes } from "./routes.js";

export const router = createRouter({
  history:
    import.meta.env.VITE_USE_HASH === "true"
      ? createWebHashHistory(import.meta.env.VITE_PUBLIC_PATH || "/")
      : createWebHistory(import.meta.env.VITE_PUBLIC_PATH || "/"),
  routes: basicRoutes,
  scrollBehavior: () => ({ left: 0, top: 0 }),
});

export async function setupRouter(app) {
  app.use(router);
  createLoadingGuard(router);
  createAuthGuard(router);
  createTabGuard(router);
  return router.isReady();
}
