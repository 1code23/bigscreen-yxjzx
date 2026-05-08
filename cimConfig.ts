import htmlConfig from "vite-plugin-html-config";
import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";
import copy from "rollup-plugin-copy";

export const htmlConfigOptions = htmlConfig({
  headScripts: [
    {
      src: "/node_modules/znyg-cim-pro/Cesium/Cesium.js",
    },
  ],
  links: [
    {
      rel: "stylesheet",
      href: "/node_modules/znyg-cim-pro/Cesium/Widgets/widgets.css",
    },
  ],
});
export const buildConfig = (buildUrl: string) => {
  return {
    // 插件名称
    name: "vite:buildConfig",
    writeBundle(options: any) {
      // 获取输出目录
      const outputDir = options.dir;
      // 读取 index.html 文件
      const htmlPath = resolve(outputDir, "index.html");
      let html = readFileSync(htmlPath, "utf-8");
      // 要替换为的字符串
      const newScript = `<script src="/${buildUrl}/Cesium/Cesium.js"></script>`;

      // 使用正则表达式替换
      const updatedHtml = html.replace(
        /<script src="\/node_modules\/znyg-cim-pro\/Cesium\/Cesium\.js"><\/script>/g,
        newScript
      );
      // 写入更新后的 index.html 文件
      writeFileSync(htmlPath, updatedHtml, "utf-8");
    },

    config: () => {
      return {
        build: {
          rollupOptions: {
            plugins: [
              copy({
                targets: [
                  {
                    src: "node_modules/znyg-cim-pro/Cesium",
                    dest: `dist/${buildUrl}`,
                  },
                ],
                hook: "writeBundle", // 确保在构建时拷贝文件
              }),
            ],
          },
        },
      };
    },
  };
};
