<template>
  <PageCard
    class="flex items-center px-12"
    border-b="1px solid light_border dark:dark_border"
  >
    <LogoTag
      border-b="1px solid light_border dark:dark_border"
      :class="`${mlpx}`"
    />

    <TabCard class="w-0 flex-1 px-12" />

    <span class="opacity-1">|</span>
  </PageCard>
</template>

<script setup>
import { Events, Window, System } from "@wailsio/runtime";
import LogoTag from "@/layouts/components/HeaderLogo.vue";
import TabCard from "@/layouts/components/TabCard.vue";
import PageCard from "@/components/PageCard.vue";
import { onMounted, ref } from "vue";

const mlpx = ref("ml-40");
function onToggleFullscreen(fullscreen) {
  if (fullscreen) {
    mlpx.value = "ml-0";
  } else {
    mlpx.value = System.IsMac() ? "ml-60" : "ml-0";
  }
}

onMounted(async () => {
  Events.On("common:WindowFullscreen", () => {
    onToggleFullscreen(true);
  });

  Events.On("common:WindowUnFullscreen", () => {
    onToggleFullscreen(false);
  });

  Window.IsFullscreen()
    .catch((e) => {
      console.error("can't get window fullscreen status");
    })
    .then((fullscreen) => {
      onToggleFullscreen(fullscreen);
    });
});
</script>
