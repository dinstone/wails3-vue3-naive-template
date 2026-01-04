import { h } from "vue";
import { defineStore } from "pinia";
import { isExternal } from "@/utils/is.js";
import { router } from "@/router/index.js";
import { hyphenate } from "@vueuse/core";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    accessToken: undefined,
    permissions: [],
    accessMenus: [],
    accessRoutes: [],
  }),
  actions: {
    setToken(accessToken) {
      this.accessToken = accessToken;
    },
    clearPermissions() { 
      this.accessRoutes.forEach((item) => {
        router.hasRoute(item.name) && router.removeRoute(item.name);
      });
      this.accessRoutes = [];
      this.accessMenus = [];
    },
    updatePermissions(permissions) {
      this.clearPermissions()

      this.permissions = permissions;
      this.accessMenus = this.permissions
        .filter((item) => item.type === "MENU")
        .map((item) => this.getMenuItem(item))
        .filter((item) => !!item)
        .sort((a, b) => a.order - b.order);

      // console.log("accessMenus = ", this.accessMenus);
      // console.log("accessRoutes = ", this.accessRoutes);

      const routeComponents = import.meta.glob("@/views/**/*.vue");
      this.accessRoutes.forEach((route) => {
        route.component = routeComponents[route.component] || undefined;
        !router.hasRoute(route.name) && router.addRoute(route);
      });
    },
    getMenuItem(item, parent) {
      const route = this.generateRoute(item, item.show ? null : parent?.key);
      if (item.enable && route.path && !route.path.startsWith("http"))
        this.accessRoutes.push(route);
      if (!item.show) return null;
      const menuItem = {
        label: route.meta.title,
        key: route.name,
        path: route.path,
        originPath: route.meta.originPath,
        icon: () => h("i", { class: `${route.meta.icon} text-20` }),
        order: item.order ?? 0,
      };
      const children =
        item.children?.filter((item) => item.type === "MENU") || [];
      if (children.length) {
        menuItem.children = children
          .map((child) => this.getMenuItem(child, menuItem))
          .filter((item) => !!item)
          .sort((a, b) => a.order - b.order);
        if (!menuItem.children.length) delete menuItem.children;
      }
      return menuItem;
    },
    generateRoute(item, parentKey) {
      let originPath;
      if (isExternal(item.path)) {
        originPath = item.path;
        item.component = "/src/views/iframe/index.vue";
        item.path = `/iframe/${hyphenate(item.code)}`;
      }
      return {
        name: item.code,
        path: item.path,
        redirect: item.redirect,
        component: item.component,
        meta: {
          originPath,
          icon: `${item.icon}`,
          title: item.name,
          layout: item.layout,
          keepAlive: !!item.keepAlive,
          parentKey,
          btns: item.children
            ?.filter((item) => item.type === "BUTTON")
            .map((item) => ({ code: item.code, name: item.name })),
        },
      };
    },
    resetAuth() {
      this.clearPermissions()
      this.$reset();
    },
  },
  persist: {
    key: "vue-naivue-admin_auth",
  },
});
