<template>
  <div
    id="menu-collapse"
    class="custom-bg-hover f-c-c cursor-pointer rounded-4 p-6 text-20 transition-all-300"
    @click="appStore.switchCollapsed"
  >
    <i :class="appStore.collapsed ? 'i-md:menu-unfold-right' : 'i-md:menu-fold-left'" />
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
</script>
