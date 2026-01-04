
<template>
  <ModalDialog ref="modalRef" :title="appInfo.appName" :show-footer="false" width="500px">
    <n-space :size="10" :wrap="false" :wrap-item="false" align="center" vertical>
      <div class="h-64 w-64 rounded-4 bg-primary">
        <img src="@/assets/images/logo.png" alt="Logo">
      </div>
      <div class="about-app-title">
        {{ appInfo.appName }}
      </div>
      <n-text>{{ appInfo.version }}</n-text>
      <n-text>{{ appInfo.comments }}</n-text>
      <n-space :size="5" :wrap="false" :wrap-item="false" align="center">
        <n-text class="cursor-pointer" @click="onOpenSource">
          源码工程
        </n-text>
        <n-divider vertical />
        <n-text class="cursor-pointer" @click="onOpenConfig">
          查看配置
        </n-text>
      </n-space>
      <div class="about-copyright">
        <n-text>{{ appInfo.copyright }}</n-text>
      </div>
    </n-space>
  </ModalDialog>
</template>

<script setup>
import  ModalDialog  from '@/components/ModalDialog.vue'
import { openConfigFolder } from '@/apis/app.js'
import { useAppStore } from '@/stores/app.js'
import { Browser } from '@wailsio/runtime'

const title = import.meta.env.VITE_TITLE

const appInfo = useAppStore().appInfo
console.log('appInfo', appInfo)

function onOpenSource() {
  Browser.OpenURL('https://github.com/dinstone/pixiu')
}

function onOpenConfig() {
  openConfigFolder()
}

const modalRef = ref(null)
function show() {
  modalRef.value?.open()
}

defineExpose({
  show,
})
</script>

<style scoped>
.about-app-title {
  font-weight: bold;
  font-size: 18px;
  margin: 5px;
}

.about-link {
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.about-copyright {
  font-size: 12px;
}
</style>
