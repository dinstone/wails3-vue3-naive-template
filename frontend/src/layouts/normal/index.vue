<template>
  <div class="wh-full flex">
    <aside
      class="flex-col flex-shrink-0 transition-width-300"
      :class="appStore.collapsed ? 'w-60' : 'w-140'"
      border-r="1px solid light_border dark:dark_border"
      style="--wails-draggable: drag"
    >
      <SideBar />
    </aside>

    <article class="w-0 flex-col flex-1">
      <AppHeader class="h-60 flex-shrink-0" style="--wails-draggable: drag" />
      <slot />
    </article>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
import AppHeader from './header.vue'
import SideBar from './sidebar.vue'

const appStore = useAppStore()
</script>

<style>
.collapsed {
  width: 64px;
}
</style>
