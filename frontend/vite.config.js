import { resolve } from "node:path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import unocss from "unocss/vite";
import wails from "@wailsio/runtime/plugins/vite";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { NaiveUiResolver } from "unplugin-vue-components/resolvers";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    unocss(),
    wails("./bindings"),
    AutoImport({
      imports: ["vue", "vue-router"],
      dts: false,
    }),
    Components({
      resolvers: [NaiveUiResolver()],
      dts: false,
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
    // Vite 7 新增：显式指定扩展名解析顺序（可选，提升稳定性）
    extensions: [".vue", ".ts", ".js", ".json"],
  },
  server: {
    // ✅ 核心1：强制指定端口 = 9245，和后端配置的FRONTEND_DEVSERVER_URL完全一致！！！
    port: 9245,
    // ✅ 核心2：必须配置 host: true，允许localhost/本机IP访问，解决「连接拒绝」
    host: true,
    // ✅ 核心3：端口被占用时，自动尝试其他端口（兜底，防止手动释放失败）
    strictPort: false,
    // ✅ 核心4：热更新启用，防止进程假死
    hmr: true,
  },
});
