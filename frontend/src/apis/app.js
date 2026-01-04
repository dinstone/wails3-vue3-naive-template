// import { UpdatePreferences } from 'gojs/adapter/ipc/SystemApi'
import {  h, nextTick } from "vue";
import { NButton, NSpace } from "naive-ui";
import { Browser } from '@wailsio/runtime'

export async function openConfigFolder() {
  return {
    // TODO: call backend service to get
    //   OpenConfigFolder()
  };
}
export async function getPreferences() {
  return {
    // TODO: call backend service to get
    //   GetPreferences()
  };
}
export async function getAppInfo(){
  return Promise.resolve({code: 0, data: {
    appName: "Pixiu SIM",
    version: "2.0.0",
    comments: "A modern lightweight cross-platform desktop system",
    copyright: "Copyright © 2026 dinstone all rights reserved",
  }});
}
export async function updatePreferences(pso) {
  // TODO: call backend service to save
  //   UpdatePreferences(pso)
}

export async function checkForUpdate(manual = false) {
  if (manual) {
    $message.loading("正在检索新版本", { key: "checkUpdate", duration: 10000 });
  }
  try {
    // const { code, data } = await CheckForUpdate();
    const mockResponse = {
      code: 0, 
      data: {
        current: "1.0.0", 
        latest: "1.0.1", 
        htmlUrl: "https://github.com/dinstone/pixiu/releases/tag/v1.0.1"
      }
    };
    const { code, data } = mockResponse;
    if (code === 0) {
      const downUrl = data.htmlUrl || "";

      const notiRef = $notification.info({
        title: "有可用新版本",
        content: `当前版本 ${data.current}，新版本 ${data.latest}，是否立即下载`,
        action: () =>
          h("div", { class: "flex-box-h flex-item-expand" }, [
            h(NSpace, { wrapItem: false }, () => [
              h(
                NButton,
                {
                  size: "small",
                  secondary: true,
                  onClick: notiRef.destroy,
                },
                () => "稍后下载"
              ),
              h(
                NButton,
                {
                  type: "primary",
                  size: "small",
                  secondary: true,
                  onClick: () => {
                    Browser.OpenURL(downUrl);
                    notiRef.destroy();
                  },
                },
                () => "立即下载"
              ),
            ]),
          ]),
        onPositiveClick: () => Browser.OpenURL(downUrl),
      });
      return;
    }

    if (manual) {
      $message.info("当前已是最新版", { key: "checkUpdate" });
    }
  } finally {
    nextTick().then(() => {
      if (manual) {
        $message.destroy("checkUpdate");
      }
    });
  }
}
