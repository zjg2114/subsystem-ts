import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'

import { plugins } from './vite'

export default defineConfig(({ mode }) => {
  const { VITE_APP_BASE_URL } = loadEnv(mode, process.cwd())

  return {
    plugins,
    define: {
      'import.meta.env.VITE_APP_BASE_URL': JSON.stringify(VITE_APP_BASE_URL.replace(/\/+$/, '')),
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
      extensions: ['.js', '.mjs', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    },
    server: {
      host: true,
      port: 80,
      open: false,
    },
    optimizeDeps: {
      include: [
        'vue',
        'vue-router',
        'pinia',
        'axios',
        'element-plus',
        'lodash-es',
        'dayjs',
        'way-ui',
        '@vueuse/core',
        '@way-ui/constants',
        '@way-ui/hooks',
        '@way-ui/stores',
        '@way-ui/utils',
        'echarts',
        'vue-echarts',
      ],
    },
  }
})
