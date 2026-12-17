import { resolve } from 'path'
import { defineConfig } from 'electron-vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src')
      }
    },
    plugins: [react()],
    build: {
      // 小さいフォントがdata:URLに変換されるとCSPでブロックされるため、常にファイルとして出力する
      assetsInlineLimit: 0
    }
  }
})
