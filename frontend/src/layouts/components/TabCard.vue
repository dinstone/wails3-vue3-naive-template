<template>
  <div id="top-tab">
    <n-tabs
      :value="tabStore.activeTab"
      :closable="tabStore.tabs.length > 1"
      type="card"
      @close="(path) => tabStore.removeTab(path)"
    >
      <n-tab
        v-for="item in tabStore.tabs"
        :key="item.path"
        :name="item.path"
        @click="handleItemClick(item.path)"
        @contextmenu.prevent="handleContextMenu($event, item)"
      >
        {{ item.title }}
      </n-tab>
    </n-tabs>

    <TabMenu
      v-if="contextMenuOption.show"
      v-model:show="contextMenuOption.show"
      :current-path="contextMenuOption.currentPath"
      :x="contextMenuOption.x"
      :y="contextMenuOption.y"
    />
  </div>
</template>

<script setup>
import TabMenu from "./TabMenu.vue";
import { useTabStore } from "@/stores/tab";
import { useRouter } from "vue-router";
import { reactive, nextTick } from "vue";

const router = useRouter();
const tabStore = useTabStore();

const contextMenuOption = reactive({
  show: false,
  x: 0,
  y: 0,
  currentPath: "",
});

function handleItemClick(path) {
  tabStore.setActiveTab(path);
  router.push(path);
}

function showContextMenu() {
  contextMenuOption.show = true;
}
function hideContextMenu() {
  contextMenuOption.show = false;
}
function setContextMenu(x, y, currentPath) {
  Object.assign(contextMenuOption, { x, y, currentPath });
}

// 右击菜单
async function handleContextMenu(e, tagItem) {
  const { clientX, clientY } = e;
  hideContextMenu();
  setContextMenu(clientX, clientY, tagItem.path);
  await nextTick();
  showContextMenu();
}
</script>

<style scoped>
/* ✅ 核心关键1：抛弃嵌套的:deep，改用【平铺单层:deep+完整选择器】
   WebView能完美解析这种写法，这是解决失效的核心！！！
   完全保留你的所有样式需求+原有值，一个没变
*/
#top-tab :deep(.n-tabs .n-tabs-tab) {
  padding-left: 16px;
  height: 36px;
  background: transparent !important;
  border-radius: 4px !important;
  margin-right: 4px;
  border: 1px solid #cccccc40 !important;
  /* ✅ 核心2：补全webkit私有前缀 + 标准属性，双写兼容 */
  transition: all 0.2s ease !important;
  -webkit-transition: all 0.2s ease !important;
  /* ✅ 核心3：禁止文字选中+webkit前缀，右键菜单正常 */
  user-select: none !important;
  -webkit-user-select: none !important;
  /* ✅ 核心4：强制标准盒模型，边框不会被挤压隐藏，WebView必加 */
  box-sizing: border-box !important;
  -webkit-box-sizing: border-box !important;
  /* ✅ 核心5：清除WebView默认的焦点框/高亮框，防止遮挡边框 */
  outline: none !important;
  box-shadow: none !important;
}

/* ✅ hover悬浮样式 - 你的需求不变，权重拉满，必生效 */
#top-tab :deep(.n-tabs .n-tabs-tab:hover) {
  border: 1px solid rgb(var(--primary-color)) !important;
}

/* ✅ 激活态样式 - 你的需求不变，增加hover锁定+webkit兼容 */
#top-tab :deep(.n-tabs .n-tabs-tab--active) {
  border: 1px solid rgb(var(--primary-color)) !important;
  background-color: rgba(var(--primary-color), 0.1) !important;
}

/* ✅ 核心6：激活态hover锁定 + 解决:active抢占问题，无闪烁、无覆盖 */
#top-tab :deep(.n-tabs .n-tabs-tab--active:hover),
#top-tab :deep(.n-tabs .n-tabs-tab--active:active) {
  border: 1px solid rgb(var(--primary-color)) !important;
  background-color: rgba(var(--primary-color), 0.1) !important;
}

/* ✅ 你写的重置边框，保留+平铺写法，WebView生效 */
#top-tab :deep(.n-tabs .n-tabs-pad),
#top-tab :deep(.n-tabs .n-tabs-tab-pad),
#top-tab :deep(.n-tabs .n-tabs-scroll-padding) {
  border: none !important;
  outline: none !important;
}
</style>
