import { createApp } from "vue";
import { setupRouter } from "./router";
import { Events } from "@wailsio/runtime";
import { setupPiniaStore } from "@/stores/index.js";
import { setupNaiveUI } from "@/utils/naive.js";
import App from "./App.vue";

import "@/styles/reset.css";
import "@/styles/global.css";
import "uno.css"; // 引入 UnoCSS
import naive from "naive-ui";

// 3. 异步初始化应用（适配 Wails 环境）
async function bootstrap() {
  try {
    // 等待 Wails 环境就绪
    if (window.Wails) {
      await new Promise((resolve) => Events.On("wails:ready", resolve));
    }

    const app = createApp(App);

    setupPiniaStore(app)

    setupNaiveUI(app)

    await setupRouter(app);

    // 挂载应用
    app.mount("#app");
  } catch (error) {
    console.error("应用初始化失败:", error);
  }
}

bootstrap();
