<template>
  <ClassicPage show-footer>
    <div class="flex">
      <n-card class="min-w-200 w-30%">
        <div class="flex items-center">
          <n-avatar
            round
            :size="60"
            :src="userStore.avatar"
            class="flex-shrink-0"
          />
          <div class="ml-20 flex-col">
            <span class="text-20 opacity-80">
              Hello, {{ userStore.nickName ?? userStore.username }}
            </span>
          </div>
        </div>

        <p class="mt-28 text-14 opacity-60">
          一个人几乎可以在任何他怀有无限热忱的事情上成功。
        </p>
        <p class="mt-12 text-right text-12 opacity-40">—— 查尔斯·史考伯</p>
      </n-card>
      <n-card
        class="ml-12 w-70%"
        title="✨ 欢迎使用 Pixiu Stock Investment Management 桌面系统"
      >
        <template #header-extra>
          <a
            class="text-14 text-primary text-highlight hover:underline hover:opacity-80"
            href="https://wails.io/zh-Hans"
            target="_blank"
          >
            Wails
          </a>
        </template>

        <p class="opacity-60">
          这是一款极简风格的 股票投资管理 桌面系统，包含前后端解决方案，前端使用
          Wails + Vite + Vue3 + NaiveUI + Pinia + Unocss，后端使用 Go + Gorm +
          Sqlite，简单易用，赏心悦目，历经十几次重构和细节打磨，诚意满满！！
        </p>
        <footer class="mt-12 flex items-center justify-end">
          <n-button type="primary" ghost @click="goToSite('https://isme.top')">
            感谢 vue-naive-admin
          </n-button>
        </footer>
      </n-card>
    </div>
    <div class="mt-12 flex">
      <n-card class="w-50%" title="💯 特性" segmented>
        <template #header-extra>
          <span class="opacity-90 text-highlight"
            >👏 历经十几次重构和细节打磨</span
          >
        </template>

        <ul class="opacity-90">
          <li class="py-4">
            👏 先进且易于理解的文件结构设计，多个模块之间
            <b>零耦合</b>
            ，单个业务模块删除不影响其他模块
          </li>
          <li class="py-4">
            🚀
            <span class="text-highlight">扁平化路由</span>
            设计，每一个组件都可以是一个页面，告别多级路由 KeepAlive 难实现问题
          </li>

          <li class="py-4">
            🍒
            <span class="text-highlight">基于权限动态生成路由</span>
            ，无需额外定义路由，
            <span class="text-highlight">403和404可区分</span>
            ，而不是无权限也跳404
          </li>
        </ul>

        <n-divider class="mb-0! mt-12!">
          <p class="text-14 opacity-60">
            👉点击
            <b class="mx-2 transition hover:text-primary">
              <a href="https://isme.top" target="_blank">更多</a>
            </b>
            查看更多实用功能，持续开发中...
          </p>
        </n-divider>
      </n-card>

      <n-card class="ml-12 w-50%" title="🛠️ 技术栈" segmented>
        <ul class="opacity-90">
          <li class="py-4">
            🆒 使用
            <b>Vue3</b>
            主流技术栈:
            <span class="text-highlight">Vite + Vue3 + Pinia</span>
          </li>
          <li class="py-4">
            🍇 使用
            <b>原子CSS</b>
            框架:
            <span class="text-highlight">Unocss</span>
            ，优雅、轻量、易用
          </li>
          <li class="py-4">
            🤹 使用主流的
            <span class="text-highlight">iconify + unocss</span>
            图标方案，支持自定义图标，支持动态渲染
          </li>
          <li class="py-4">
            🎨 使用 Naive UI，
            <span class="text-highlight"
              >极致简洁的代码风格和清爽的页面设计</span
            >
            ，审美在线，主题轻松定制
          </li>
        </ul>
      </n-card>
    </div>
  </ClassicPage>
</template>

<script setup>
import ClassicPage from "@/components/ClassicPage.vue";
import { useUserStore } from "@/stores/user";
import { useRouter } from "vue-router";
import { NDivider, NButton, NAvatar, NCard } from "naive-ui";

const router = useRouter();
function goToSite(url) {
  if (url) {
    router.push({ name: "GoToSite", query: { site: url } });
  }
}

const userStore = useUserStore();

const trendOption = {
  tooltip: {
    trigger: "axis",
    axisPointer: {
      type: "cross",
      crossStyle: {
        color: "#999",
      },
    },
  },
  legend: {
    top: "5%",
    data: ["star", "fork"],
  },
  xAxis: [
    {
      type: "category",
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
      axisPointer: {
        type: "shadow",
      },
    },
  ],
  yAxis: [
    {
      type: "value",
      min: 0,
      max: 3000,
      interval: 500,
      axisLabel: {
        formatter: "{value}",
      },
    },
    {
      type: "value",
      min: 0,
      max: 500,
      interval: 100,
      axisLabel: {
        formatter: "{value}",
      },
    },
  ],
  series: [
    {
      name: "star",
      type: "line",
      data: [200, 320, 520, 550, 600, 805, 888, 950, 1300, 2503, 2702, 2712],
    },
    {
      name: "fork",
      yAxisIndex: 1,
      type: "bar",
      data: [40, 72, 110, 115, 121, 175, 180, 201, 260, 398, 423, 455],
    },
  ],
};

const skillOption = {
  tooltip: {
    trigger: "item",
    formatter({ name, value }) {
      return `${name} ${value}%`;
    },
  },
  legend: {
    left: "center",
  },
  series: [
    {
      top: "12%",
      type: "pie",
      radius: ["35%", "90%"],
      avoidLabelOverlap: true,
      itemStyle: {
        borderRadius: 10,
        borderColor: "#fff",
        borderWidth: 2,
      },
      label: {
        show: false,
        position: "center",
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 36,
          fontWeight: "bold",
        },
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 38.5, name: "Vue" },
        { value: 37.0, name: "JavaScript" },
        { value: 6.5, name: "CSS" },
        { value: 6.2, name: "HTML" },
        { value: 1.8, name: "Other" },
      ],
    },
  ],
};
</script>
