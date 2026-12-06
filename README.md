# Qiankun 微前端工作台

**[在线体验 · 打开 Qiankun 微前端工作台](https://nemo-crypto.github.io/qiankun/)**

一个可直接运行的多框架示例：Vue 基座加载 Vue、React 和原生 JavaScript 子应用，包含双向状态通信、独立运行、深层路由和完整挂载/卸载流程。无需后端、数据库或第三方账号。

## 第一次动手

1. 在主应用进入 Vue 子应用新建工单，再到 React 和原生子应用处理。切回 Vue 检查最终状态，并观察基座提供的挂载记录。
2. 当单个子应用空白时，先直接打开下文端口表里的对应子服务。若子服务可开，再核对基座注册的入口、路由前缀和浏览器资源请求。

[接入与部署](docs/接入与部署.md)

### 定位跨应用状态从哪里来

在基座里建立一张工单并切换到 React 处理，再从原生子应用查看状态。然后用端口表直接打开一个子应用，比较独立运行和基座里的界面。

能说清哪份状态由基座传递，以及如何从运行日志定位子应用挂载。 [查看相关代码或说明](tests/e2e/workspace.spec.js)

## 从零开始

需要 **Node.js 22.15+ 或 24 LTS、npm 10+**。先安装 Git 和 Node.js，再在终端执行以下命令。

```bash
git clone https://github.com/nemo-crypto/qiankun.git
cd qiankun
npm ci
npm run dev
```

打开 **http://127.0.0.1:8080**。默认配置即可使用；第一次安装取决于网络。按 Ctrl+C 会关闭四个服务。

| 应用 | 独立地址 | 基座路由 |
| --- | --- | --- |
| 主应用 | http://127.0.0.1:8080 | `/` 自动进入 Vue 示例 |
| Vue 子应用 | http://127.0.0.1:7777 | `/sub-vue`、`/sub-vue/about` |
| React 子应用 | http://127.0.0.1:7788 | `/sub-react` |
| 原生子应用 | http://127.0.0.1:7799 | `/sub-html` |

## 试一遍跨应用工单

1. 在 **Vue** 输入标题，例如「移动端导航遮住内容」，选择优先级并提交。
2. 跟随链接进入 **React**，选择处理团队并确认分派。
3. 在**原生应用**核对标题、优先级和处理团队，再关闭工单。
4. 切回 Vue，确认仍显示已关闭。基座同时展示工单进度和挂载记录，可用「重置共享状态」再试一次。

独立运行 React 或原生应用时，可以载入本地示例完成对应环节。

## 继续试共享用户、计数和路由

1. 在 Vue 应用修改名字、增加计数，观察上方基座面板。
2. 切换 React 或原生应用，继续编辑同一份状态。
3. 点基座「重置共享状态」，验证当前子应用同步恢复。
4. 访问 Vue「路由说明」并刷新，观察子路由仍可用。
5. 独立打开子应用，验证不依赖基座也能操作。

数据只保存在当前页面内存，刷新即重置。各子应用独立打开时各自维护本地状态，不与另一个浏览器标签页共享。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `npm run dev` / `npm start` | 启动全部应用，源文件修改后自动刷新 |
| `npm run dev -w sub-react` | 仅启动 React 子应用，其他应用同理 |
| `npm run build` | 构建全部应用，不依赖 Bash 或 Make |
| `npm run preview` | 在 http://127.0.0.1:4173 预览生产产物 |
| `npm run check` | 共享状态协议、端口与 SPA 服务测试 |
| `npm run setup:browsers` | 首次下载 Chromium 测试浏览器 |
| `npm test` | 单元检查 + 自动构建及生产浏览器测试 |
| `npm run test:e2e:dev` | 自动启动四个服务，测试开发环境接入 |

浏览器测试会自行启动服务器，请先停止占用对应端口的手动服务。生产测试包括桌面、手机和 iPad 尺寸的 Chromium 模拟环境，不是真机验证。报告在 `playwright-report/`，失败 trace 和截图在 `test-results/`。

## 目录与实现

```text
main/          Vue 3 基座、导航、加载失败反馈、生命周期记录
sub-vue/       Vue 3 + Vue Router 5 + Vuex 4，含懒加载子路由
sub-react/     React 19 + Hooks + createRoot
sub-html/      原生 DOM 与事件管理
common/        状态桥接、Vuex 适配与演示样式
config/        统一 Webpack 5 配置、HTML 模板、环境配置
scripts/       跨平台启动、构建与生产预览
tests/        状态、服务器及浏览器行为测试
```

源码入口：[应用注册](main/src/micro-app.js)、[状态桥接](common/src/state.js)、[Vuex 适配](common/src/store/global-register.js)。子应用 UMD 库和 chunk 命名相互隔离；资源 publicPath 与路由 base 分开处理。React 和原生应用只在自己的容器内查询节点，卸载时清理订阅与事件。

当前使用 Vue 3.5.47、Vue Router 5.6.1、React 19.3.1 和 qiankun 2.10.16。qiankun 采用 npm 稳定版，Vuex 4 承接现有的状态适配。Webpack 开发环境通过页面刷新重新加载实例。

## 自定义端口和入口

无需配置就可启动。需要修改时复制 `.env.example` 为根目录 `.env`，修改后重新启动；构建中的环境值需要重新构建。

开发子应用地址默认取当前访问主机名与配置端口。需要局域网访问时设置 `HOST=0.0.0.0`，通过本机局域网 IP 访问；开发服务器仅用于可信开发网络。生产默认同源 `/subapp/{应用名}/`，没有写死的外部域名。

`VUE_APP_SUB_VUE`、`VUE_APP_SUB_REACT`、`VUE_APP_SUB_HTML` 可以覆盖子应用 entry；跨域部署还需配置目标服务器的 CORS 和资源路径。环境变量会进入前端构建，只能填写公开配置。

## 构建、预览和部署

```bash
npm run build
npm run preview
```

产物为 `dist/main/` 和 `dist/subapp/{sub-vue,sub-react,sub-html}/`。每次构建仅清理对应应用的输出目录。预览服务包含深层路由回退，缺失 JS/CSS 返回 404，不伪装成 HTML。

GitHub Pages、生产服务器规则与新增子应用教程见 [接入与部署指南](docs/接入与部署.md)。仓库附带 [Nginx 配置示例](config/nginx.conf.example)，需要按实际域名和文件路径调整；本地预览不代表已部署到外网。

## 常见问题

- **端口占用**：关闭自己启动的旧服务，或修改 `.env`；服务启动失败会退出并清理已启动的其他应用。
- **npm 缓存权限错误**：项目 `.npmrc` 使用 `.npm-cache/`，不依赖全局缓存权限，也不需要 sudo 安装。
- **子应用加载失败**：页面保留基座导航并展示错误；恢复服务后点「重新加载页面」。
- **直接打开 HTML 文件没有效果**：必须通过上述开发或预览服务访问；HTML 由统一模板生成。
- **新增 state 不同步**：qiankun 要求顶层字段在基座初始化时声明，先修改 `common/src/state.js` 的默认结构。

<!-- BEGIN project-discovery -->
## 项目定位与实践入口

Qiankun micro-frontend demo with a Vue host and Vue, React and vanilla HTML sub-apps. 微前端架构实战：路由挂载、共享状态、独立运行与聚合构建。

适合从以下入口阅读实现与接入条件：

- [子应用注册](main/src/micro-app.js)
- [公共模块](common/README.md)
- [React 子应用](sub-react/README.md)
<!-- END project-discovery -->
