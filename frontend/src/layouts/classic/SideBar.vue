<template>
  <SideMenu class="cus-scroll-y mt-4 h-0 flex-1" />

  <div class="mb-10">
    <UserAvatar />
  </div>
  <SettingMenu class="mb-10" />
</template>

<script setup>
import SettingMenu from "@/layouts/components/SettingMenu.vue";
import UserAvatar from "@/layouts/components/UserAvatar.vue";
import SideMenu from "@/layouts/components/SideMenu.vue";
</script>
