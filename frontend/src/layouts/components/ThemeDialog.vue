<template>
  <ModalDialog ref="modalRef" title="主题设置" :show-footer="false" width="600px">
    <n-space vertical>
      <n-card title="模式">
        <n-space justify="space-between">
          <n-color-picker
            id="theme-color"
            class="h-24 w-24"
            :value="appStore.color"
            :modes="['hex']"
            :swatches="['#D33A31','#FF7D00','#18A058','#2080F0','#4e5969','#D91AD9','#FADC19','#722ED1']"
            :show-alpha="false"
            :on-update:value="(v) => setThemeColor(v)"
            :render-label="() => ''"
          />

          <i
            id="toggleTheme"
            class="h-24 w-24 cursor-pointer"
            :class="appStore.isDark ? 'i-fe:moon' : 'i-fe:sun'"
            @click="toggleThemeDark"
          />

          <n-button @click="setDefaultTheme">
            重置默认
          </n-button>
        </n-space>
      </n-card>
      <n-card title="布局">
        <n-space justify="space-between">
          <div class="flex-col cursor-pointer justify-center" @click="setThemeLayout('simple')">
            <div class="flex">
              <n-skeleton :width="20" :height="60" />
              <div class="ml-4">
                <n-skeleton :width="80" :height="60" />
              </div>
            </div>
            <n-button
              class="mt-12"
              size="small"
              :type="appStore.layout === 'simple' ? 'primary' : ''"
              ghost
            >
              简约
            </n-button>
          </div>
          <div class="flex-col cursor-pointer justify-center" @click="setThemeLayout('classic')">
            <div class="flex flex-col">
              <div class="mb-4">
                <n-skeleton :width="100" :height="10" />
              </div>
              <div class="flex">
                <n-skeleton :width="16" :height="46" />
                <div class="ml-4">
                  <n-skeleton :width="80" :height="46" />
                </div>
              </div>
            </div>
            <n-button
              class="mt-12"
              size="small"
              :type="appStore.layout === 'classic' ? 'primary' : ''"
              ghost
            >
              经典
            </n-button>
          </div>
          <div class="flex-col cursor-pointer justify-center" @click="setThemeLayout('normal')">
            <div class="flex">
              <n-skeleton :width="20" :height="60" />
              <div class="ml-4">
                <n-skeleton :width="80" :height="10" />
                <n-skeleton class="mt-4" :width="80" :height="46" />
              </div>
            </div>
            <n-button
              class="mt-12"
              size="small"
              :type="appStore.layout === 'normal' ? 'primary' : ''"
              ghost
            >
              通用
            </n-button>
          </div>
        </n-space>
        <p class="mt-16 opacity-50">
          注: 此设置仅对未设置layout或者设置成跟随系统的页面有效，菜单设置的layout优先级最高
        </p>
      </n-card>
    </n-space>
  </ModalDialog>
</template>

<script setup>
import ModalDialog from '@/components/ModalDialog.vue'
import { useAppStore } from '@/stores/app.js'
import { updatePreferences } from '@/apis/app.js'

import { ref } from 'vue'

const appStore = useAppStore()

function setDefaultTheme() {
  appStore.resetThemes()

  updatePreferences({
    'theme.dark': appStore.isDark,
    'theme.color': appStore.color,
  })
}

function setThemeColor(v) {
  appStore.setColor(v)
  updatePreferences({
    'theme.color': v,
  })
}

function setThemeLayout(v) {
  appStore.setLayout(v)
  updatePreferences({
    'theme.layout': v,
  })
}

function toggleThemeDark() {
  appStore.toggleDark()
  updatePreferences({
    'theme.dark': appStore.isDark,
  })
}

const modalRef = ref(null)
function show() {
  modalRef.value?.open()
}
defineExpose({
  show,
})
</script>
