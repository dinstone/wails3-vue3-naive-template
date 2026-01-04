<template>
  <n-config-provider
    class="wh-full"
    :locale="zhCN"
    :date-locale="dateZhCN"
    :theme="appStore.isDark ? darkTheme : undefined"
    :theme-overrides="appStore.themes"
  >
    <router-view v-if="layout" v-slot="{ Component, route: curRoute }">
      <component :is="layout">
        <transition name="fade-slide" mode="out-in" appear>
          <KeepAlive :include="keepAliveNames">
            <component
              :is="Component"
              v-if="!tabStore.reloading"
              :key="curRoute.fullPath"
            />
          </KeepAlive>
        </transition>
      </component>
    </router-view>
  </n-config-provider>
</template>

<script setup>
import {
  NConfigProvider,
  NMessageProvider,
  darkTheme,
  dateZhCN,
  zhCN,
} from "naive-ui";
import { computed, defineAsyncComponent, markRaw, watchEffect } from "vue";
import { useAppStore } from "@/stores/app";
import { useTabStore } from "@/stores/tab";
import { useRoute } from "vue-router";

// 利用map将加载过的layout缓存起来，防止重新加载layout导致页面闪烁
const layoutMap = new Map();
function getLayout(name) {
  if (layoutMap.get(name)) return layoutMap.get(name);
  const layout = markRaw(
    defineAsyncComponent(() => import(`@/layouts/${name}/index.vue`))
  );
  layoutMap.set(name, layout);
  return layout;
}

const appStore = useAppStore();

// 初始化主题设置
appStore.initThemeAndLayout();

// 根据当前路由计算布局，如果路由没有layout，则使用默认布局
const route = useRoute();
const layout = computed(() => {
  if (!route.matched?.length) return null;
  const lon = route.meta?.layout || appStore.layout;
  return getLayout(lon);
});

const tabStore = useTabStore();
const keepAliveNames = computed(() => {
  return tabStore.tabs
    .filter((item) => item.keepAlive)
    .map((item) => item.name);
});
</script>
