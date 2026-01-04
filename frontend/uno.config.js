import { defineConfig, presetAttributify, presetWind3, presetIcons } from 'unocss'
import presetRemToPx from '@unocss/preset-rem-to-px'

export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
    presetIcons({
      warn: true,
      extraProperties: {
        display: 'inline-block',
        width: '1em',
        height: '1em',
      },
      collections: {
        fe: () => import('@iconify-json/feather/icons.json', { with: { type: "json" } }).then(i => i.default),
        ms: () => import('@iconify-json/material-symbols/icons.json', { with: { type: "json" } }).then(i => i.default),
        md: () => import('@iconify-json/line-md/icons.json', { with: { type: "json" } }).then(i => i.default),
        // mdi: () => import('@iconify-json/mdi/icons.json', { with: { type: "json" } }).then(i => i.default),
      },
    }),
    presetRemToPx({ baseFontSize: 4 }),
  ],
  safelist: ['/^i-fe:.*/', '/^i-ms:.*/', '/^i-md:.*/','i-fe:check-square', 'i-fe:external-link', 'i-fe:arrow-right' ],
  shortcuts: [
    ['wh-full', 'w-full h-full'],
    ['f-c-c', 'flex justify-center items-center'],
    ['flex-col', 'flex flex-col'],
    ['card-border', 'border border-solid border-light_border dark:border-dark_border'],
    ['auto-bg', 'bg-white dark:bg-dark'],
    ['auto-bg-hover', 'hover:bg-#eaf0f1 hover:dark:bg-#1b2429'],
    ['auto-bg-highlight', 'bg-#eaf0f1 dark:bg-#1b2429'],
    ['text-highlight', 'rounded-4 px-8 py-2 auto-bg-highlight'],
  ],
  rules: [
    [
      'card-shadow',
      { 'box-shadow': '0 1px 2px -2px #00000029, 0 3px 6px #0000001f, 05px 12px 4px #00000017' },
    ],
  ],
  theme: {
    colors: {
      primary: 'rgba(var(--primary-color))',
      dark: '#18181c',
      light_border: '#efeff5',
      dark_border: '#2d2d30',
    },
  },
})