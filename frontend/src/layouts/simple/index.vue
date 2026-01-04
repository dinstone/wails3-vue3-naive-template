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
      <slot />
    </article>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
import SideBar from './sidebar.vue'

const appStore = useAppStore()
</script>

<style>
.collapsed {
  width: 64px;
}
</style>
