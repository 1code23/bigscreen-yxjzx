// cimConfig.ts
import copy from 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/node_modules/.pnpm/rollup-plugin-copy@3.5.0/node_modules/rollup-plugin-copy/dist/index.commonjs.js'
import htmlConfig from 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/node_modules/.pnpm/vite-plugin-html-config@1.0_3023a65e148644d5f0afa46a0e6f3e59/node_modules/vite-plugin-html-config/dist/index.js'
import { readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'
let htmlConfigOptions = htmlConfig({
  headScripts: [
    {
      src: '/node_modules/znyg-cim-pro/Cesium/Cesium.js'
    }
  ],
  links: [
    {
      rel: 'stylesheet',
      href: '/node_modules/znyg-cim-pro/Cesium/Widgets/widgets.css'
    }
  ]
})
let buildConfig = (buildUrl) => {
  return {
    // 插件名称
    name: 'vite:buildConfig',
    writeBundle(options) {
      const outputDir = options.dir
      const htmlPath = resolve(outputDir, 'index.html')
      let html = readFileSync(htmlPath, 'utf-8')
      const newScript = `<script src="/${buildUrl}/Cesium/Cesium.js"></script>`
      const updatedHtml = html.replace(
        /<script src="\/node_modules\/znyg-cim-pro\/Cesium\/Cesium\.js"><\/script>/g,
        newScript
      )
      writeFileSync(htmlPath, updatedHtml, 'utf-8')
    },
    config: () => {
      return {
        build: {
          rollupOptions: {
            plugins: [
              copy({
                targets: [
                  {
                    src: 'node_modules/znyg-cim-pro/Cesium',
                    dest: `dist/${buildUrl}`
                  }
                ],
                hook: 'writeBundle'
                // 确保在构建时拷贝文件
              })
            ]
          }
        }
      }
    }
  }
}

// vite.config.js
import vue from 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/node_modules/.pnpm/@vitejs+plugin-vue@5.2.3_vi_e0796679b4d833d31a96835d0e0fc239/node_modules/@vitejs/plugin-vue/dist/index.mjs'
import vueJsx from 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/node_modules/.pnpm/@vitejs+plugin-vue-jsx@3.1._389274771424917a13b2239857fb09c3/node_modules/@vitejs/plugin-vue-jsx/dist/index.mjs'
import { codeInspectorPlugin } from 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/node_modules/.pnpm/code-inspector-plugin@0.9.3/node_modules/code-inspector-plugin/dist/index.mjs'
import UnoCss from 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/node_modules/.pnpm/unocss@0.55.7_postcss@8.5.3_a5a029ae807c70a8af9665954cb518a5/node_modules/unocss/dist/vite.mjs'
import AutoImport from 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/node_modules/.pnpm/unplugin-auto-import@0.17.8_a9d9f5d77e3ee6b792c6c5a61e8683e1/node_modules/unplugin-auto-import/dist/vite.js'
import { defineConfig, loadEnv } from 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/node_modules/.pnpm/vite@4.5.13_@types+node@20.17.32_sass@1.63.3_terser@5.39.0/node_modules/vite/dist/node/index.js'
import { fileURLToPath, URL } from 'node:url'
let __vite_injected_original_import_meta_url = 'file:///D:/workSpace/chengjian/bigscreen-yxjzx/vite.config.js'
let vite_config_default = ({ mode: VITE_MODE }) => {
  const env = loadEnv(VITE_MODE, process.cwd())
  const plugins = [
    htmlConfigOptions,
    // html配置
    buildConfig('bigscreen-yxjzx-view'),
    // buildConfig('bigscreen-mhyxj-view-temp'),
    // 打包配置
    vue(),
    vueJsx(),
    UnoCss(),
    AutoImport({
      imports: ['vue']
    }),
    codeInspectorPlugin({
      bundler: 'vite'
    })
  ]
  return defineConfig({
    root: './',
    base: '/bigscreen-yxjzx-view/',
    // base: '/bigscreen-mhyxj-view-temp/',
    build: {
      // target: ['es2022', 'edge89', 'firefox89', 'chrome89', 'safari15'],
      outDir: './dist/bigscreen-yxjzx-view',
      // outDir: './dist/bigscreen-mhyxj-view-temp',
      assetsDir: './static/',
      minify: !['false'].includes(env.VITE_IS_MINIFY),
      rollupOptions: {
        output: {
          chunkFileNames: 'static/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/[ext]/[name]-[hash].[ext]'
        }
      }
    },
    plugins,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', __vite_injected_original_import_meta_url))
        // "@Common": fileURLToPath(new URL("./submodules/bigscreen-common/src", __vite_injected_original_import_meta_url))
      }
    },
    define: {
      _ISUE_: true
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "./src/style/var.scss";'
        }
      }
    },
    server: {
      host: '0.0.0.0',
      port: Number(env.VITE_APP_PORT),
      open: true
    }
  })
}
export {
  vite_config_default as default
}
// # sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiY2ltQ29uZmlnLnRzIiwgInZpdGUuY29uZmlnLmpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiRDpcXFxcd29ya1NwYWNlXFxcXGNoZW5namlhblxcXFxiaWdzY3JlZW4teXhqenhcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkQ6XFxcXHdvcmtTcGFjZVxcXFxjaGVuZ2ppYW5cXFxcYmlnc2NyZWVuLXl4anp4XFxcXGNpbUNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vRDovd29ya1NwYWNlL2NoZW5namlhbi9iaWdzY3JlZW4teXhqengvY2ltQ29uZmlnLnRzXCI7aW1wb3J0IGh0bWxDb25maWcgZnJvbSBcInZpdGUtcGx1Z2luLWh0bWwtY29uZmlnXCI7XHJcbmltcG9ydCB7IHJlYWRGaWxlU3luYywgd3JpdGVGaWxlU3luYyB9IGZyb20gXCJmc1wiO1xyXG5pbXBvcnQgeyByZXNvbHZlIH0gZnJvbSBcInBhdGhcIjtcclxuaW1wb3J0IGNvcHkgZnJvbSBcInJvbGx1cC1wbHVnaW4tY29weVwiO1xyXG5cclxuZXhwb3J0IGNvbnN0IGh0bWxDb25maWdPcHRpb25zID0gaHRtbENvbmZpZyh7XHJcbiAgaGVhZFNjcmlwdHM6IFtcclxuICAgIHtcclxuICAgICAgc3JjOiBcIi9ub2RlX21vZHVsZXMvem55Zy1jaW0tcHJvL0Nlc2l1bS9DZXNpdW0uanNcIixcclxuICAgIH0sXHJcbiAgXSxcclxuICBsaW5rczogW1xyXG4gICAge1xyXG4gICAgICByZWw6IFwic3R5bGVzaGVldFwiLFxyXG4gICAgICBocmVmOiBcIi9ub2RlX21vZHVsZXMvem55Zy1jaW0tcHJvL0Nlc2l1bS9XaWRnZXRzL3dpZGdldHMuY3NzXCIsXHJcbiAgICB9LFxyXG4gIF0sXHJcbn0pO1xyXG5leHBvcnQgY29uc3QgYnVpbGRDb25maWcgPSAoYnVpbGRVcmw6IHN0cmluZykgPT4ge1xyXG4gIHJldHVybiB7XHJcbiAgICAvLyBcdTYzRDJcdTRFRjZcdTU0MERcdTc5RjBcclxuICAgIG5hbWU6IFwidml0ZTpidWlsZENvbmZpZ1wiLFxyXG4gICAgd3JpdGVCdW5kbGUob3B0aW9uczogYW55KSB7XHJcbiAgICAgIC8vIFx1ODNCN1x1NTNENlx1OEY5M1x1NTFGQVx1NzZFRVx1NUY1NVxyXG4gICAgICBjb25zdCBvdXRwdXREaXIgPSBvcHRpb25zLmRpcjtcclxuICAgICAgLy8gXHU4QkZCXHU1M0Q2IGluZGV4Lmh0bWwgXHU2NTg3XHU0RUY2XHJcbiAgICAgIGNvbnN0IGh0bWxQYXRoID0gcmVzb2x2ZShvdXRwdXREaXIsIFwiaW5kZXguaHRtbFwiKTtcclxuICAgICAgbGV0IGh0bWwgPSByZWFkRmlsZVN5bmMoaHRtbFBhdGgsIFwidXRmLThcIik7XHJcbiAgICAgIC8vIFx1ODk4MVx1NjZGRlx1NjM2Mlx1NEUzQVx1NzY4NFx1NUI1N1x1N0IyNlx1NEUzMlxyXG4gICAgICBjb25zdCBuZXdTY3JpcHQgPSBgPHNjcmlwdCBzcmM9XCIvJHtidWlsZFVybH0vQ2VzaXVtL0Nlc2l1bS5qc1wiPjwvc2NyaXB0PmA7XHJcblxyXG4gICAgICAvLyBcdTRGN0ZcdTc1MjhcdTZCNjNcdTUyMTlcdTg4NjhcdThGQkVcdTVGMEZcdTY2RkZcdTYzNjJcclxuICAgICAgY29uc3QgdXBkYXRlZEh0bWwgPSBodG1sLnJlcGxhY2UoXHJcbiAgICAgICAgLzxzY3JpcHQgc3JjPVwiXFwvbm9kZV9tb2R1bGVzXFwvem55Zy1jaW0tcHJvXFwvQ2VzaXVtXFwvQ2VzaXVtXFwuanNcIj48XFwvc2NyaXB0Pi9nLFxyXG4gICAgICAgIG5ld1NjcmlwdFxyXG4gICAgICApO1xyXG4gICAgICAvLyBcdTUxOTlcdTUxNjVcdTY2RjRcdTY1QjBcdTU0MEVcdTc2ODQgaW5kZXguaHRtbCBcdTY1ODdcdTRFRjZcclxuICAgICAgd3JpdGVGaWxlU3luYyhodG1sUGF0aCwgdXBkYXRlZEh0bWwsIFwidXRmLThcIik7XHJcbiAgICB9LFxyXG5cclxuICAgIGNvbmZpZzogKCkgPT4ge1xyXG4gICAgICByZXR1cm4ge1xyXG4gICAgICAgIGJ1aWxkOiB7XHJcbiAgICAgICAgICByb2xsdXBPcHRpb25zOiB7XHJcbiAgICAgICAgICAgIHBsdWdpbnM6IFtcclxuICAgICAgICAgICAgICBjb3B5KHtcclxuICAgICAgICAgICAgICAgIHRhcmdldHM6IFtcclxuICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIHNyYzogXCJub2RlX21vZHVsZXMvem55Zy1jaW0tcHJvL0Nlc2l1bVwiLFxyXG4gICAgICAgICAgICAgICAgICAgIGRlc3Q6IGBkaXN0LyR7YnVpbGRVcmx9YCxcclxuICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgIF0sXHJcbiAgICAgICAgICAgICAgICBob29rOiBcIndyaXRlQnVuZGxlXCIsIC8vIFx1Nzg2RVx1NEZERFx1NTcyOFx1Njc4NFx1NUVGQVx1NjVGNlx1NjJGN1x1OEQxRFx1NjU4N1x1NEVGNlxyXG4gICAgICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgICBdLFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICB9LFxyXG4gICAgICB9O1xyXG4gICAgfSxcclxuICB9O1xyXG59O1xyXG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkQ6XFxcXHdvcmtTcGFjZVxcXFxjaGVuZ2ppYW5cXFxcYmlnc2NyZWVuLXl4anp4XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFx3b3JrU3BhY2VcXFxcY2hlbmdqaWFuXFxcXGJpZ3NjcmVlbi15eGp6eFxcXFx2aXRlLmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vRDovd29ya1NwYWNlL2NoZW5namlhbi9iaWdzY3JlZW4teXhqengvdml0ZS5jb25maWcuanNcIjsvLyBpbXBvcnQgeyB2aXRlRXh0ZXJuYWxzUGx1Z2luIH0gZnJvbSAndml0ZS1wbHVnaW4tZXh0ZXJuYWxzJ1xyXG4vLyBpbXBvcnQgaHRtbENvbmZpZyBmcm9tICd2aXRlLXBsdWdpbi1odG1sLWNvbmZpZydcclxuaW1wb3J0IHsgYnVpbGRDb25maWcsIGh0bWxDb25maWdPcHRpb25zIH0gZnJvbSAnLi9jaW1Db25maWcudHMnXHJcbmltcG9ydCB2dWUgZnJvbSAnQHZpdGVqcy9wbHVnaW4tdnVlJ1xyXG5pbXBvcnQgdnVlSnN4IGZyb20gJ0B2aXRlanMvcGx1Z2luLXZ1ZS1qc3gnXHJcbmltcG9ydCB7IGNvZGVJbnNwZWN0b3JQbHVnaW4gfSBmcm9tICdjb2RlLWluc3BlY3Rvci1wbHVnaW4nXHJcbmltcG9ydCB7IGZpbGVVUkxUb1BhdGgsIFVSTCB9IGZyb20gJ25vZGU6dXJsJ1xyXG5pbXBvcnQgVW5vQ3NzIGZyb20gJ3Vub2Nzcy92aXRlJ1xyXG5pbXBvcnQgQXV0b0ltcG9ydCBmcm9tICd1bnBsdWdpbi1hdXRvLWltcG9ydC92aXRlJ1xyXG5pbXBvcnQgeyBkZWZpbmVDb25maWcsIGxvYWRFbnYgfSBmcm9tICd2aXRlJ1xyXG5cclxuLy8gaHR0cHM6Ly92aXRlanMuZGV2L2NvbmZpZy9cclxuZXhwb3J0IGRlZmF1bHQgKHsgbW9kZTogVklURV9NT0RFIH0pID0+IHtcclxuICBjb25zdCBlbnYgPSBsb2FkRW52KFZJVEVfTU9ERSwgcHJvY2Vzcy5jd2QoKSlcclxuXHJcbiAgY29uc3QgcGx1Z2lucyA9IFtcclxuICAgIGh0bWxDb25maWdPcHRpb25zLCAvLyBodG1sXHU5MTREXHU3RjZFXHJcbiAgICBidWlsZENvbmZpZygnYmlnc2NyZWVuLXl4anp4LXZpZXcnKSwgLy8gXHU2MjUzXHU1MzA1XHU5MTREXHU3RjZFXHJcbiAgICB2dWUoKSxcclxuICAgIHZ1ZUpzeCgpLFxyXG4gICAgVW5vQ3NzKCksXHJcbiAgICBBdXRvSW1wb3J0KHtcclxuICAgICAgaW1wb3J0czogWyd2dWUnXVxyXG4gICAgfSksXHJcbiAgICBjb2RlSW5zcGVjdG9yUGx1Z2luKHtcclxuICAgICAgYnVuZGxlcjogJ3ZpdGUnXHJcbiAgICB9KVxyXG4gIF1cclxuXHJcbiAgLy8gY29uc3QgZXh0ZXJuYWxDb25maWcgPSB2aXRlRXh0ZXJuYWxzUGx1Z2luKHtcclxuICAvLyAgIGNlc2l1bTogJ0Nlc2l1bSdcclxuICAvLyB9KVxyXG4gIC8vIGNvbnN0IGh0bWxDb25maWdzID0gaHRtbENvbmZpZyh7XHJcbiAgLy8gICBoZWFkU2NyaXB0czogW1xyXG4gIC8vICAgICB7XHJcbiAgLy8gICAgICAgc3JjOiAnL2xpYi9jZXNpdW0vQ2VzaXVtLmpzJ1xyXG4gIC8vICAgICB9XHJcbiAgLy8gICBdLFxyXG4gIC8vICAgbGlua3M6IFtcclxuICAvLyAgICAge1xyXG4gIC8vICAgICAgIC8vICoqKioqKiogQWx3YXlzIHVzZSBleHRlcm5hbCBDZXNpdW1KUydzIHN0eWxlIHV0aWwgb2ZmaWNpYWwgcGFja2FnZSBvdXRwdXQuICoqKioqKipcclxuICAvLyAgICAgICAvLyAqKioqKioqIFx1NzZGNFx1NTIzMFx1NUI5OFx1NjVCOSBDZXNpdW1KUyBcdTUzMDVcdTVCRkNcdTUxRkFcdTY4MzdcdTVGMEZcdTY1ODdcdTRFRjZcdTUyNERcdUZGMENcdTkwRkRcdTRGN0ZcdTc1MjhcdTU5MTZcdTkwRThcdTY4MzdcdTVGMEYgKioqKioqKlxyXG4gIC8vICAgICAgIHJlbDogJ3N0eWxlc2hlZXQnLFxyXG4gIC8vICAgICAgIGhyZWY6ICcvbGliL2Nlc2l1bS9XaWRnZXRzL3dpZGdldHMuY3NzJ1xyXG4gIC8vICAgICB9XHJcbiAgLy8gICBdXHJcbiAgLy8gfSlcclxuICAvLyBwbHVnaW5zLnB1c2goZXh0ZXJuYWxDb25maWcsIGh0bWxDb25maWdzKVxyXG5cclxuICByZXR1cm4gZGVmaW5lQ29uZmlnKHtcclxuICAgIHJvb3Q6ICcuLycsXHJcbiAgICBiYXNlOiAnL2JpZ3NjcmVlbi15eGp6eC12aWV3LycsXHJcbiAgICBidWlsZDoge1xyXG4gICAgICAvLyB0YXJnZXQ6IFsnZXMyMDIyJywgJ2VkZ2U4OScsICdmaXJlZm94ODknLCAnY2hyb21lODknLCAnc2FmYXJpMTUnXSxcclxuICAgICAgb3V0RGlyOiAnLi9kaXN0L2JpZ3NjcmVlbi15eGp6eC12aWV3JyxcclxuICAgICAgYXNzZXRzRGlyOiAnLi9zdGF0aWMvJyxcclxuICAgICAgbWluaWZ5OiAhWydmYWxzZSddLmluY2x1ZGVzKGVudi5WSVRFX0lTX01JTklGWSksXHJcbiAgICAgIHJvbGx1cE9wdGlvbnM6IHtcclxuICAgICAgICBvdXRwdXQ6IHtcclxuICAgICAgICAgIGNodW5rRmlsZU5hbWVzOiAnc3RhdGljL2pzL1tuYW1lXS1baGFzaF0uanMnLFxyXG4gICAgICAgICAgZW50cnlGaWxlTmFtZXM6ICdzdGF0aWMvanMvW25hbWVdLVtoYXNoXS5qcycsXHJcbiAgICAgICAgICBhc3NldEZpbGVOYW1lczogJ3N0YXRpYy9bZXh0XS9bbmFtZV0tW2hhc2hdLltleHRdJ1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfSxcclxuICAgIHBsdWdpbnM6IHBsdWdpbnMsXHJcbiAgICByZXNvbHZlOiB7XHJcbiAgICAgIGFsaWFzOiB7XHJcbiAgICAgICAgJ0AnOiBmaWxlVVJMVG9QYXRoKG5ldyBVUkwoJy4vc3JjJywgaW1wb3J0Lm1ldGEudXJsKSksXHJcbiAgICAgICAgJ0BDb21tb24nOiBmaWxlVVJMVG9QYXRoKG5ldyBVUkwoJy4vc3VibW9kdWxlcy9iaWdzY3JlZW4tY29tbW9uL3NyYycsIGltcG9ydC5tZXRhLnVybCkpXHJcbiAgICAgIH1cclxuICAgIH0sXHJcbiAgICBkZWZpbmU6IHtcclxuICAgICAgX0lTVUVfOiB0cnVlXHJcbiAgICB9LFxyXG4gICAgY3NzOiB7XHJcbiAgICAgIHByZXByb2Nlc3Nvck9wdGlvbnM6IHtcclxuICAgICAgICBzY3NzOiB7XHJcbiAgICAgICAgICBhZGRpdGlvbmFsRGF0YTogJ0BpbXBvcnQgXCIuL3NyYy9zdHlsZS92YXIuc2Nzc1wiOydcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH0sXHJcbiAgICBzZXJ2ZXI6IHtcclxuICAgICAgaG9zdDogJzAuMC4wLjAnLFxyXG4gICAgICBwb3J0OiBOdW1iZXIoZW52LlZJVEVfQVBQX1BPUlQpLFxyXG4gICAgICBvcGVuOiB0cnVlXHJcbiAgICB9XHJcbiAgfSlcclxufVxyXG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXdTLE9BQU8sZ0JBQWdCO0FBQy9ULFNBQVMsY0FBYyxxQkFBcUI7QUFDNUMsU0FBUyxlQUFlO0FBQ3hCLE9BQU8sVUFBVTtBQUVWLElBQU0sb0JBQW9CLFdBQVc7QUFBQSxFQUMxQyxhQUFhO0FBQUEsSUFDWDtBQUFBLE1BQ0UsS0FBSztBQUFBLElBQ1A7QUFBQSxFQUNGO0FBQUEsRUFDQSxPQUFPO0FBQUEsSUFDTDtBQUFBLE1BQ0UsS0FBSztBQUFBLE1BQ0wsTUFBTTtBQUFBLElBQ1I7QUFBQSxFQUNGO0FBQ0YsQ0FBQztBQUNNLElBQU0sY0FBYyxDQUFDLGFBQXFCO0FBQy9DLFNBQU87QUFBQTtBQUFBLElBRUwsTUFBTTtBQUFBLElBQ04sWUFBWSxTQUFjO0FBRXhCLFlBQU0sWUFBWSxRQUFRO0FBRTFCLFlBQU0sV0FBVyxRQUFRLFdBQVcsWUFBWTtBQUNoRCxVQUFJLE9BQU8sYUFBYSxVQUFVLE9BQU87QUFFekMsWUFBTSxZQUFZLGlCQUFpQixRQUFRO0FBRzNDLFlBQU0sY0FBYyxLQUFLO0FBQUEsUUFDdkI7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUVBLG9CQUFjLFVBQVUsYUFBYSxPQUFPO0FBQUEsSUFDOUM7QUFBQSxJQUVBLFFBQVEsTUFBTTtBQUNaLGFBQU87QUFBQSxRQUNMLE9BQU87QUFBQSxVQUNMLGVBQWU7QUFBQSxZQUNiLFNBQVM7QUFBQSxjQUNQLEtBQUs7QUFBQSxnQkFDSCxTQUFTO0FBQUEsa0JBQ1A7QUFBQSxvQkFDRSxLQUFLO0FBQUEsb0JBQ0wsTUFBTSxRQUFRLFFBQVE7QUFBQSxrQkFDeEI7QUFBQSxnQkFDRjtBQUFBLGdCQUNBLE1BQU07QUFBQTtBQUFBLGNBQ1IsQ0FBQztBQUFBLFlBQ0g7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGOzs7QUN6REEsT0FBTyxTQUFTO0FBQ2hCLE9BQU8sWUFBWTtBQUNuQixTQUFTLDJCQUEyQjtBQUNwQyxTQUFTLGVBQWUsV0FBVztBQUNuQyxPQUFPLFlBQVk7QUFDbkIsT0FBTyxnQkFBZ0I7QUFDdkIsU0FBUyxjQUFjLGVBQWU7QUFUcUosSUFBTSwyQ0FBMkM7QUFZNU8sSUFBTyxzQkFBUSxDQUFDLEVBQUUsTUFBTSxVQUFVLE1BQU07QUFDdEMsUUFBTSxNQUFNLFFBQVEsV0FBVyxRQUFRLElBQUksQ0FBQztBQUU1QyxRQUFNLFVBQVU7QUFBQSxJQUNkO0FBQUE7QUFBQSxJQUNBLFlBQVksc0JBQXNCO0FBQUE7QUFBQSxJQUNsQyxJQUFJO0FBQUEsSUFDSixPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxXQUFXO0FBQUEsTUFDVCxTQUFTLENBQUMsS0FBSztBQUFBLElBQ2pCLENBQUM7QUFBQSxJQUNELG9CQUFvQjtBQUFBLE1BQ2xCLFNBQVM7QUFBQSxJQUNYLENBQUM7QUFBQSxFQUNIO0FBc0JBLFNBQU8sYUFBYTtBQUFBLElBQ2xCLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLE9BQU87QUFBQTtBQUFBLE1BRUwsUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsUUFBUSxDQUFDLENBQUMsT0FBTyxFQUFFLFNBQVMsSUFBSSxjQUFjO0FBQUEsTUFDOUMsZUFBZTtBQUFBLFFBQ2IsUUFBUTtBQUFBLFVBQ04sZ0JBQWdCO0FBQUEsVUFDaEIsZ0JBQWdCO0FBQUEsVUFDaEIsZ0JBQWdCO0FBQUEsUUFDbEI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQLE9BQU87QUFBQSxRQUNMLEtBQUssY0FBYyxJQUFJLElBQUksU0FBUyx3Q0FBZSxDQUFDO0FBQUEsUUFDcEQsV0FBVyxjQUFjLElBQUksSUFBSSxxQ0FBcUMsd0NBQWUsQ0FBQztBQUFBLE1BQ3hGO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sUUFBUTtBQUFBLElBQ1Y7QUFBQSxJQUNBLEtBQUs7QUFBQSxNQUNILHFCQUFxQjtBQUFBLFFBQ25CLE1BQU07QUFBQSxVQUNKLGdCQUFnQjtBQUFBLFFBQ2xCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLE1BQU0sT0FBTyxJQUFJLGFBQWE7QUFBQSxNQUM5QixNQUFNO0FBQUEsSUFDUjtBQUFBLEVBQ0YsQ0FBQztBQUNIOyIsCiAgIm5hbWVzIjogW10KfQo=
