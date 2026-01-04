<template>
  <SideLogo border-b="1px solid light_border dark:dark_border" />
  <SideMenu class="cus-scroll-y mt-4 h-0 flex-1" />

  <div class="mb-10">
    <UserAvatar />
  </div>
  <SettingMenu />
  <MenuCollapse />
</template>

<script setup>
import MenuCollapse from "@/layouts/components/MenuCollapse.vue";
import SettingMenu from "@/layouts/components/SettingMenu.vue";
import UserAvatar from "@/layouts/components/UserAvatar.vue";
import SideLogo from "@/layouts/components/SideLogo.vue";
import SideMenu from "@/layouts/components/SideMenu.vue";
</script>
