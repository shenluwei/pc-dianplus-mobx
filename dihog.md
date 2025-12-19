# dihog 使用文档

## 1. 项目介绍

dihog是一个基于webpack适配了"店家科技"前端开发的开箱即用脚手架工具，它借鉴自roadhog，提供了便捷的项目初始化、开发、构建和部署功能。

### 主要功能
- 项目初始化：快速从模板创建新的前端项目
- 开发服务器：支持热更新、代理配置的本地开发环境
- 生产构建：优化的生产环境代码打包
- 文件上传：支持将构建结果上传到OSS

### 技术栈
- Webpack 5
- Babel 7
- Less/SCSS 支持
- CSS Modules
- React 支持（热更新）
- 代理服务器

## 2. 安装

### 全局安装
```bash
npm install -g dihog
```

### 本地安装（推荐）
```bash
npm install dihog --save-dev
```

## 3. 快速开始

### 3.1 初始化项目

使用dihog创建一个新的前端项目：

```bash
dihog init
```

执行后会提示输入项目名称，然后dihog会从模板仓库克隆项目并自动替换项目名称。

### 3.2 启动开发服务器

进入项目目录并启动开发服务器：

```bash
cd your-project-name
dihog dev
```

开发服务器默认运行在 `http://localhost:8080`

### 3.3 构建生产环境代码

```bash
dihog build
```

构建结果默认输出到 `dist` 目录

## 4. 配置文件

### 4.1 配置文件结构

dihog使用 `dihog.json` 作为配置文件，放置在项目根目录。

### 4.2 核心配置选项

```json
{
  "entry": "src/modules/**/index.js",
  "outputPath": "dist",
  "hash": false,
  "library": null,
  "libraryTarget": null,
  "disableCSSModules": false,
  "devServer": {
    "port": 8080,
    "proxy": {
      "/api": {
        "target": "http://api.example.com",
        "changeOrigin": true
      }
    }
  },
  "extraBabelPlugins": [],
  "extraBabelPresets": [],
  "alias": {
    "@": "src"
  },
  "externals": {},
  "autoprefixer": {},
  "ignoreMomentLocale": false
}
```

### 4.3 配置详解

#### entry
- 类型：`string` | `string[]` | `object`
- 默认值：`src/modules/**/index.js`
- 描述：Webpack入口文件配置，支持glob模式

#### outputPath
- 类型：`string`
- 默认值：`dist`
- 描述：构建输出目录

#### hash
- 类型：`boolean`
- 默认值：`false`
- 描述：是否在文件名中添加hash值

#### disableCSSModules
- 类型：`boolean`
- 默认值：`false`
- 描述：是否禁用CSS Modules

#### devServer
- 类型：`object`
- 默认值：`{ port: 8080 }`
- 描述：开发服务器配置，支持所有webpack-dev-server选项

#### extraBabelPlugins
- 类型：`array`
- 默认值：`[]`
- 描述：额外的Babel插件

#### extraBabelPresets
- 类型：`array`
- 默认值：`[]`
- 描述：额外的Babel预设

#### alias
- 类型：`object`
- 默认值：`{}`
- 描述：Webpack别名配置

#### externals
- 类型：`object`
- 默认值：`{}`
- 描述：Webpack externals配置，用于排除外部依赖

## 5. 命令详解

### 5.1 dihog init

初始化一个新的前端项目。

```bash
dihog init
```

执行后会提示输入项目名称，然后从模板仓库克隆项目并自动替换项目名称。

### 5.2 dihog dev

启动开发服务器。

```bash
dihog dev [options]
```

#### 选项

- `--env, -e`：指定路由环境，默认值：`test`
- `--smp`：启用SpeedMeasurePlugin进行打包耗时测算

### 5.3 dihog build

构建生产环境代码。

```bash
dihog build [options]
```

#### 选项

- `--watch, -w`：是否启动监听模式，默认值：`false`
- `--upload`：是否开启OSS上传，默认值：`false`
- `--debug`：是否是开发模式，默认值：`false`
- `--dir`：用于按需编译工程模块
- `--gzipSize`：是否打印gzip压缩后的大小，默认值：`false`
- `--warning`：是否打印警告信息，默认值：`false`
- `--zip`：是否对目标文件进行压缩，默认值：`false`
- `--analyze`：是否开启分析，默认值：`false`

### 5.4 dihog upload

将构建结果上传到OSS。

```bash
dihog upload [options]
```

#### 选项

- `--env, -e`：用于指定路由环境，默认值：`test`
- `--buildId`：build编号
- `--pathPrefix`：oss存储路径
- `--projectId`：项目ID
- `--releaseWindows`：窗口ID

## 6. 高级功能

### 6.1 CSS Modules

dihog默认启用CSS Modules，支持Less和SCSS。

```less
/* styles.less */
.container {
  color: red;
}
```

```javascript
import styles from './styles.less';

<div className={styles.container}>
  Content
</div>
```

### 6.2 代理配置

在`dihog.json`中配置代理：

```json
{
  "devServer": {
    "proxy": {
      "/api": {
        "target": "http://api.example.com",
        "changeOrigin": true
      }
    }
  }
}
```

### 6.3 热模块替换

dihog默认支持React热模块替换，无需额外配置。

### 6.4 DLL Plugin

启用DLL Plugin可以提高构建速度：

```json
{
  "dllPlugin": {
    "name": "[name]_[hash]",
    "path": path.resolve(__dirname, 'dll')
  }
}
```

## 7. 注意事项

1. dihog升级至webpack5以后开启了缓存功能，在dev模式下如果css-loader配置做了修改但未生效，请删除项目的`node_modules/.cache`目录重新编译。

2. 项目名称只能包含字母、数字、下划线和连字符。

3. 如果需要自定义webpack配置，可以在项目根目录创建`webpack.config.js`文件，dihog会自动合并该配置。

## 8. 常见问题

### 8.1 开发服务器无法启动

- 检查端口是否被占用
- 检查`dihog.json`配置是否正确
- 检查依赖是否安装完整

### 8.2 构建失败

- 检查代码中是否有语法错误
- 检查依赖版本是否兼容
- 检查`dihog.json`配置是否正确

### 8.3 热更新不生效

- 确保React组件使用了正确的热更新方式
- 检查是否有语法错误导致热更新失败
- 尝试重启开发服务器

## 9. 更新日志

### 4.2.1
- 更新webpack至5版本
- 增加缓存功能
- 优化构建速度

### 4.2.0
- 支持React 17
- 增加对TypeScript的支持
- 优化CSS Modules配置

### 4.1.0
- 增加项目初始化功能
- 优化开发服务器配置
- 修复已知bug

## 10. 贡献指南

如果您发现bug或有新的功能建议，欢迎提交issue或pull request。

## 11. 许可证

ISC