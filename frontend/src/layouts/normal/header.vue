<template>
  <PageCard
    class="flex items-center px-12"
    border-b="1px solid light_border dark:dark_border"
  >
    <MenuCollapse />

    <TabCard class="w-0 flex-1 px-12" />

    <span class="mx-6 opacity-20">|</span>

    <div class="flex flex-shrink-0 items-center px-12 text-18">
      <SettingMenu class="mr-16" />
      <UserAvatar />
    </div>
  </PageCard>
</template>

<script setup>
import PageCard from "@/components/PageCard.vue";
import TabCard from "@/layouts/components/TabCard.vue";
import UserAvatar from "@/layouts/components/UserAvatar.vue";
import SettingMenu from "@/layouts/components/SettingMenu.vue";
import MenuCollapse from "@/layouts/components/MenuCollapse.vue";
</script>
