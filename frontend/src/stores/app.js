import { defineStore } from "pinia";
import { getAppInfo, getPreferences } from "@/apis/app";
import { generate, getRgbStr } from "@arco-design/color";
import { defaultColor, defaultLayout, defaultThemes } from "@/settings";

export const useAppStore = defineStore("app", {
  state: () => ({
    appInfo: {},
    collapsed: false,
    isDark: false,
    color: defaultColor,
    themes: defaultThemes,
    layout: defaultLayout,
  }),
  actions: {
    async initThemeAndLayout() {
      // lazy load app info
      getAppInfo().then(({ code, data }) => {
        if (code === 0) {
          this.appInfo = data;
        }
      });

      const { code, data } = await getPreferences();
      if (code === 0) {
        const layout = data.theme?.layout;
        if (layout && this.layout !== layout) {
          this.layout = layout;
        }
        const color = data.theme?.color;
        if (color && this.color !== color) {
          this.color = color;
        }
        const dark = data.theme?.dark;
        if (this.isDark !== dark) {
          this.isDark = dark;
        }
      }

      this.colorChange(this.color);
      this.darkChange(this.isDark);
    },
    switchCollapsed() {
      this.collapsed = !this.collapsed;
    },
    resetThemes() {
      this.isDark = false;
      this.darkChange(this.isDark);

      this.color = defaultColor;
      this.colorChange(this.color);
    },
    toggleDark() {
      // 切换naive ui 主题
      this.isDark = !this.isDark;
      this.darkChange(this.isDark);
    },
    darkChange(isDark) {
      // 切换原生样式：给根节点(html)添加/移除 dark class
      if (isDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    },
    setColor(color) {
      this.color = color;
      this.colorChange(color);
    },
    colorChange(color) {
      // console.log("setThemeColor : ", color, this.isDark);

      const colors = generate(color, {
        list: true,
        dark: this.isDark,
      });
      document.body.style.setProperty("--primary-color", getRgbStr(colors[5]));
      // naive 主题色变量
      this.themes.common = Object.assign(this.themes.common || {}, {
        primaryColor: colors[5],
        primaryColorHover: colors[4],
        primaryColorSuppl: colors[4],
        primaryColorPressed: colors[6],
      });
      // console.log(this.isDark, " : this.themes.common : ", this.themes.common);
    },
    setLayout(layout) {
      this.layout = layout;
    },
    setThemeColor(color = this.color, isDark = this.isDark) {},
  },
});
