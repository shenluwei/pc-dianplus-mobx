# PC 端 React + MobX 项目代码模板

## 1. 项目概述

本模板适用于基于 React、MobX 和 TypeScript 的 PC 端企业级应用开发，采用模块化架构设计，支持权限管理、国际化、组件复用等企业级应用特性。

## 2. 技术栈

| 技术/框架                 | 版本           | 用途       |
| ------------------------- | -------------- | ---------- |
| React                     | 17.0.2         | UI 框架    |
| TypeScript                | 5.x            | 类型系统   |
| MobX                      | ^4.8.0         | 状态管理   |
| Java                      | 20.x           | 模版引擎   |
| react-router-dom          | ^4.0.0         | 路由管理   |
| @dianplusjs/dp-components | 2.15.0-alpha.8 | 业务组件库 |
| @dianplusjs/utils         | 2.15.0-alpha.2 | 工具函数库 |
| dihog                     | 4.2.1          | 构建工具   |
| antd                      | 5.10.0         | UI 组件库  |

## 3. 项目目录结构

初始化项目时，请按照以下顺序创建项目结构：
```
├── .npmrc                 # NPM 配置
├── .prettierrc            # Prettier 配置
├── dihog.json             # Dihog 构建配置
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript 配置
├── .eslintrc.json         # ESLint 配置
├── .gitignore             # Git 忽略配置
├── global.d.ts            # 全局类型声明
├── jsconfig.json          # JS 配置
├── public/                 # 静态资源
│   ├── index.html         # HTML 入口文件
│   ├── favicon.ico        # 网站图标
│   ├── menu.html          # 开发环境菜单配置
│   └── views/             # 视图文件
│       ├── index.html     # 应用首页模板
│       ├── layout/        # 布局模板
│       │   └── layout.html # 页面布局模版
│       ├── common/        # 公共组件
│       │   ├── exception/ # 异常页面
│       │   │   ├── error.html          # 通用错误页面
│       │   │   ├── noauth_error.html   # 无权限错误页面
│       │   │   └── noshop_error.html   # 无店铺错误页面
│       │   └── status/    # HTTP状态页面
│       │       ├── 400.html   # 400错误页面
│       │       ├── 401.html   # 401错误页面
│       │       ├── 404.html   # 404错误页面
│       │       └── 500.html   # 500错误页面
├── src/                   # 源代码
│   ├── index.tsx          # 应用入口示例
│   └── modules/           # 业务模块示例
│       └── sub-module1/   # 子模块示例
│           └── menu1/     # 菜单页面示例
│               ├── api/   # API 接口示例
│               │   └── api-manager.ts # API 管理示例
│               ├── type/ # 类型定义示例
│               │   └── index.ts # 类型定义示例
│               ├── auth.tsx # 权限配置示例
│               ├── index.tsx # 菜单页面入口示例
│               ├── components/ # 业务组件示例
│               │   ├── search.tsx # 查询栏示例
│               │   ├── edit-tables.tsx # 新开也编辑页列表示例
│               │   ├── edit-modal.tsx # 编辑模态框示例
│               │   └── main-table.tsx # 主表格示例
│               ├── controller/ # 控制器示例
│               │   └── main-c.tsx # 主控界面示例
│               │   └── edit-c.tsx # 编辑主控页面示例
│               └── store/ # 状态管理示例
│                   └── main.ts # 主状态管理示例
│                   └── edit.ts # 编辑界面状态管理示例
└── typings.d.ts           # 全局窗口类型声明
```

**注意**：开发代码的存放路径严格遵循 `业务模块/子模块/菜单页面` 的文件格式，确保项目结构清晰，便于维护和扩展。

## 4. 项目初始化与环境配置

### 4.1 NPM 配置 (.npmrc)

由于项目依赖的 `dihog` 和 `@dianplusjs` 相关包都存储在私有仓库中，因此需要先配置 NPM 源并登录私有仓库，否则将无法正常安装依赖。

```ini
registry=https://nexus3.dianplus.cn/repository/npm-group/
always-auth=true
```

### 4.2 私有仓库登录

执行以下命令登录私有仓库，确保能够访问并安装私有包：

```bash
npm login --registry=https://nexus3.dianplus.cn/repository/npm-group/
```

登录成功后，系统会提示输入用户名、密码和邮箱。请使用公司提供的私有仓库账号进行登录。

**注意**：此步骤为项目初始化的**必备步骤**，如果跳过，将无法安装 `dihog` 和 `@dianplusjs` 相关依赖，导致项目构建失败。

### 4.3 Yarn 安装

安装 Yarn，用于管理依赖包和构建项目：

```bash
npm install yarn -g
```

## 5. 静态资源文件说明

以下静态资源文件是项目初始化时**必须包含**的，它们提供了应用的基础结构和错误处理机制：

### 5.1 核心HTML文件

#### 5.1.1 主入口文件 (public/index.html)

项目的主要HTML入口文件，用于加载React应用和全局资源。

```html
<#assign title>店+服务平台</#assign>
<#assign htmlHead>
</#assign>
<#assign footScript>
    <script src="${contextPath}/src/index.js?v=${version}"></script>
</#assign>
<#include "views/layout/layout.html" />
```

#### 5.1.2 应用首页模板 (public/views/index.html)

应用的首页模板，包含了应用的基本结构和初始内容。

```html
<#assign title>店+服务平台</#assign>
<#assign htmlHead>
    <link rel="stylesheet" type="text/css" href="${contextPath}/src/index.css?v=${version}" />
</#assign>
<#assign footScript>
    <script src="${contextPath}/src/index.js?v=${version}"></script>
</#assign>
<#include "views/layout/layout.html" />
```

#### 5.1.3 主布局文件 (public/views/layout/layout.html)

应用的主布局文件，使用FreeMarker语法编写，定义了应用的整体布局结构，包括头部、侧边栏和内容区域。

```html
<!DOCTYPE html>
<html>
  <head>
    <title>${title!"智能商品"}</title>
    <meta charset="UTF-8" />
    <meta http-equiv="Cache-Control" content="no-cache,must-revalidate" />
    <meta name="description" content="" />
    <meta name="author" content="" />
    <link
      rel="stylesheet"
      href="https://file.dianplus.cn/assets/globals/font-awesome-4.7.0/css/font-awesome.min.css?v=${version}"
    />
    <style></style>
    <script
      src="https://file.dianplus.cn/assets/globals/plupload-master/js/plupload.full.min.js?v=${version}"
      type="text/javascript"
    ></script>
    <script src="https://file.dianplus.cn/assets/globals/chinese.js?v=${version}"></script>
    <script src="https://file.dianplus.cn/assets/globals/pinyin.js?v=${version}"></script>
    <!--获取FreeMark注册到页面的数据Start-->
    <script type="text/javascript">
      Date.prototype.Format = function (fmt) {
        var o = {
          "M+": this.getMonth() + 1, //月份
          "d+": this.getDate(), //日
          "h+": this.getHours(), //小时
          "m+": this.getMinutes(), //分
          "s+": this.getSeconds(), //秒
          "q+": Math.floor((this.getMonth() + 3) / 3), //季度
          "S": this.getMilliseconds() //毫秒
        };
        if (/(y+)/.test(fmt)) fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
        for (var k in o)
          if (new RegExp("(" + k + ")").test(fmt)) fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        return fmt;
      }
      window.menuSysCode = "${menuSysCode}";
      window.webRouteName = "${webRouteName}";
      window.menuVersion = "${menuVersion}";
      window.currentBrandId = "${entId}";
      window.currentEntId = "${entId}";
      window.requestId = "${requestId}";
      window.currentRoleId = "${roleId}";
      window.currentRoleRelation = "${relation}";
      window.currentMenu = "${menu}";
      window.currentModule = "${module}";
      window.currentStorageId = "${storageId}";
      window.currentDate = '${(currentDate?string("yyyy-MM-dd"))!""}' || (new Date().Format('yyyy-MM-dd'));
      window._path = "${contextPath}";
      window.version = "${version}";
      <#if userInfo ? exists >
        window.userInfo = ${ userInfo!{} };
      </#if>
      <#if menus ? exists >
        window.menus = ${ menus!{} };
      </#if>
      <#if homeMenu ? exists >
        window.homeMenu = ${ homeMenu!{} };
      </#if>
      <#if functions ? exists >
        window.functions = ${ functions!{} };
      </#if>
    </script>
    <!--获取FreeMark注册到页面的数据End-->
    ${htmlHead!""} <#include "/menu.html" ignore_missing=true />
  </head>
  <body>
    <div id="root" style="height: 100%"></div>
    ${footScript!""}
  </body>
</html>
```

### 5.2 错误处理页面

这些页面用于处理不同类型的错误和异常情况：

#### 5.2.1 通用异常页面

- `public/views/common/exception/error.html` - 通用错误页面

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <div class="page_error" style="width:100%;margin-top:100px;">
      <div class="con_error" style="width:600px;margin: 0 auto;">
        <img src="https://file.dianplus.cn/assets/images/404.gif" />
        <div style="color:#888;padding-left: 100px;">
          <h3>页面出错了，别着急！请尝试以下操作：</h3>
          <span>给您带来不便，我们深表歉意。</span>
          <p>1服务器未正常启动！请重新启动服务器再进行登录！</p>
          <p>2.服务器太忙，请稍候再访问！</p>
          <p>3.连接超时，请重新登录系统！</p>
          <p>4.该文件或页面被删除！请联系系统管理员！</p>
          <p>5.页面配置错误！请联系系统管理员！</p>
          <p>6.程序出错！请联系系统管理员！</p>
          <p style="text-align: right;">
            <a
              href="${contextPath}/"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 50px;background-color: #108ee9;border-radius:5px; "
              >返回首页</a
            >
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
```

- `public/views/common/exception/noauth_error.html` - 无权限访问错误页面

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <div class="page_error" style="width:100%;margin-top:100px;">
      <div class="con_error" style="width:600px;margin: 0 auto;">
        <img src="https://file.dianplus.cn/assets/images/401.gif" />
        <div style="color:#888;padding-left: 100px;">
          <h3>对不起，您没有访问该页面的权限</h3>
          <span>如有需要请联络您所属公司或机构的管理员分配权限，给您带来不便，我们深表歉意。</span>
          <p style="text-align: right;">
            <a
              href="${contextPath}/logout/cas"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 10px;background-color: #E91010;border-radius:5px; "
              >退出系统</a
            >
            <a
              href="${contextPath}/"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 50px;background-color: #108ee9;border-radius:5px; "
              >返回首页</a
            >
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
```

- `public/views/common/exception/noshop_error.html` - 无店铺错误页面

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <div class="page_error" style="width:100%;margin-top:100px;">
      <div class="con_error" style="width:600px;margin: 0 auto;">
        <img src="https://file.dianplus.cn/assets/images/401.gif" />
        <div style="color:#888;padding-left: 100px;">
          <h3>对不起，您没有所属门店，不能登录POS系统</h3>
          <span
            >如有需要请联络您所属公司或机构的管理员设置所属门店，给您带来不便，我们深表歉意。</span
          >
          <p style="text-align: right;">
            <a
              href="${contextPath}/logout/cas"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 10px;background-color: #E91010;border-radius:5px; "
              >退出系统</a
            >
            <a
              href="${contextPath}/"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 50px;background-color: #108ee9;border-radius:5px; "
              >返回首页</a
            >
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
```

#### 5.2.2 HTTP状态页面

- `public/views/common/status/400.html` - 400 Bad Request错误页面

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <div class="page_error" style="width:100%;margin-top:100px;">
      <div class="con_error" style="width:600px;margin: 0 auto;">
        <img src="https://file.dianplus.cn/assets/images/404.gif" />
        <div style="color:#888;padding-left: 100px;">
          <h3>页面出错了，别着急！请尝试以下操作：</h3>
          <span>给您带来不便，我们深表歉意。</span>
          <p>1服务器未正常启动！请重新启动服务器再进行登录！</p>
          <p>2.服务器太忙，请稍候再访问！</p>
          <p>3.连接超时，请重新登录系统！</p>
          <p>4.该文件或页面被删除！请联系系统管理员！</p>
          <p>5.页面配置错误！请联系系统管理员！</p>
          <p>6.程序出错！请联系系统管理员！</p>
          <p style="text-align: right;">
            <a
              href="${contextPath}/"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 50px;background-color: #108ee9;border-radius:5px; "
              >返回首页</a
            >
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
```

- `public/views/common/status/401.html` - 401 Unauthorized错误页面

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <div class="page_error" style="width:100%;margin-top:100px;">
      <div class="con_error" style="width:50%;margin: 0 auto;">
        <img src="https://file.dianplus.cn/assets/images/401.gif" />
        <div style="color:#888;padding-left: 100px;">
          <h3>对不起，您没有权限</h3>
          <span>给您带来不便，我们深表歉意。</span>
          <p style="text-align: right;">
            <a
              href="${contextPath}/logout/cas"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 10px;background-color: #E91010;border-radius:5px; "
              >退出系统</a
            >
            <a
              href="${contextPath}/"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 50px;background-color: #108ee9;border-radius:5px; "
              >返回首页</a
            >
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
```

- `public/views/common/status/404.html` - 404 Not Found错误页面

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <div class="page_error" style="width:100%;margin-top:100px;">
      <div class="con_error" style="width:600px;margin: 0 auto;">
        <img src="https://file.dianplus.cn/assets/images/404.gif" />
        <div style="color:#888;padding-left: 100px;">
          <h3>页面出错了，别着急！请尝试以下操作：</h3>
          <span>给您带来不便，我们深表歉意。</span>
          <p>1.服务器未正常启动！请重新启动服务器再进行登录！</p>
          <p>2.服务器太忙，请稍候再访问！</p>
          <p>3.连接超时，请重新登录系统！</p>
          <p>4.该文件或页面被删除！请联系系统管理员！</p>
          <p>5.页面配置错误！请联系系统管理员！</p>
          <p>6.程序出错！请联系系统管理员！</p>
          <p style="text-align: right;">
            <a
              href="${contextPath}/"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 50px;background-color: #108ee9;border-radius:5px; "
              >返回首页</a
            >
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
```

- `public/views/common/status/500.html` - 500 Internal Server Error错误页面

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <div class="page_error" style="width:100%;margin-top:100px;">
      <div class="con_error" style="width:600px;margin: 0 auto;">
        <img src="https://file.dianplus.cn/assets/images/500.gif" />
        <div style="color:#888;padding-left: 100px; text-align: center">
          <h3>对不起，您所访问的页面不存在！</h3>
          <p style="text-align: center;">
            <a
              href="javascript:history.back(-1)"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 10px;background-color: #108ee9;border-radius:5px; "
              >返回上页</a
            >
            <a
              href="${contextPath}/logout/cas"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 5px;background-color: #108ee9;border-radius:5px; "
              >退出系统</a
            >
            <a
              href="${contextPath}/"
              style="padding:5px 20px;text-decoration: none;color:#fff;margin-right: 50px;background-color: #108ee9;border-radius:5px; "
              >返回首页</a
            >
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
```

### 5.3 其他重要静态资源

- `public/favicon.ico` - 网站图标，显示在浏览器标签页上
  下载路径：https://file.dianplus.cn/assets/favicon.ico
- `public/menu.html` - 开发环境菜单配置文件，用于本地开发时模拟菜单数据

```html
<script type="text/javascript">
  //这个是开发模式下的菜单，实际运行时，由于这个文件不存在，会使用服务端的菜单数据
  //本地启动时，如果配置了菜单，会替换服务端的菜单数据
  window.menus = [
    {
      menuId: '10',
      name: '模块1',
      type: 'CONTEXT',
      sort: 1,
      enabled: true,
      children: [
        {
          menuId: '1010',
          parentId: '10',
          name: '管理1',
          groupName: '',
          type: 'MENU',
          contextPath: '',
          sort: 1,
          children: [],
          enabled: true,
        },
      ],
    },
  ];
</script>
```

### 5.4 重要性说明

这些静态资源文件是项目运行的基础，缺少任何一个都可能导致应用无法正常工作：

1. **布局和结构**：提供了应用的基本HTML结构和布局
2. **错误处理**：确保在各种异常情况下用户都能看到友好的错误提示
3. **开发便利性**：menu.html等文件为本地开发提供了必要的模拟数据
4. **用户体验**：图标和友好的错误页面提升了整体用户体验

**注意**：创建项目时必须完整包含这些文件，不得随意修改或删除其基础结构。

## 6. 配置文件

### 6.1 ESLint 配置 (.eslintrc.json)

```json
{
  "root": true,
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": 12,
    "sourceType": "module",
    "ecmaFeatures": {
      "jsx": true
    },
    "project": "**/tsconfig.json"
  },
  "env": {
    "browser": true,
    "node": true
  },

  "plugins": ["@typescript-eslint"],
  "extends": ["airbnb", "airbnb-typescript", "airbnb/hooks", "prettier"],
  "ignorePatterns": ["node_modules/", "build/", "dist/", "e2e/"],
  "rules": {
    "object-curly-newline": "off",
    "import/no-extraneous-dependencies": "off",
    "react/destructuring-assignment": "off",
    "react/require-default-props": "off",
    "@typescript-eslint/comma-dangle": "off",
    "react/function-component-definition": "off",
    "react/jsx-one-expression-per-line": "off",
    "react/jsx-props-no-spreading": "warn",
    "class-methods-use-this": "off",
    "operator-linebreak": ["off"],
    "jsx-a11y/click-events-have-key-events": ["off"],
    "jsx-a11y/no-static-element-interactions": ["off"],
    "jsx-a11y/no-noninteractive-element-interactions": ["off"],
    "array-callback-return": ["off"],
    "react-hooks/exhaustive-deps": ["warn"],
    "arrow-body-style": ["off"],
    "import/extensions": ["off"],
    "@typescript-eslint/indent": ["off"],
    "react/jsx-wrap-multilines": ["off"],
    "react/prefer-stateless-function": ["off"],
    "no-plusplus": ["off"],
    "eqeqeq": ["warn"],
    "react/static-property-placement": ["off"],
    "no-param-reassign": ["warn"],
    "jsx-a11y/label-has-associated-control": ["off"],
    "no-continue": ["warn"],
    "no-restricted-syntax": ["off"],
    "import/prefer-default-export": ["warn"],
    "no-use-before-define": "off",
    "@typescript-eslint/no-use-before-define": ["off", {}],
    "no-return-assign": "warn",
    "react/props-types": "off",
    "jsx-a11y/anchor-is-valid": "off",
    "no-unused-expressions": ["error", { "allowShortCircuit": true, "allowTernary": true }],
    "@typescript-eslint/no-unused-expressions": [
      "error",
      { "allowShortCircuit": true, "allowTernary": true }
    ]
  },
  "settings": {
    "import/resolver": {
      "typescript": {
        "project": "**/tsconfig.json"
      }
    }
  }
}
```

### 6.2 Git 忽略配置 (.gitignore)

```gitignore
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# production
/build

# misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
login_info_record.json
```

### 6.3 Prettier 配置 (.prettierrc)

```json
{
  "printWidth": 100,
  "singleQuote": true,
  "semi": true,
  "bracketSpacing": true,
  "jsxBracketSameLine": false,
  "tabWidth": 2,
  "overrides": [
    {
      "files": ".prettierrc",
      "options": {
        "parser": "json"
      }
    }
  ]
}
```

### 6.4 Dihog 构建配置 (dihog.json)

```json
{
  "proxy_hostname": "https://data.dianplus.cn/",
  "entry": "src/index.tsx",
  "extraBabelPlugins": [],
  "outputPath": "./dist",
  "alias": {
    "djexports-commons": "src/commons/djexports"
  },
  "menuSysCode": "smartx",
  "sysCode": "smartx",
  "sysVersion": "0.0.1",
  "devServer": {
    "port": 8100
  },
  "node": {
    "fs": "empty"
  },
  "djTheme": false,
  "djDialog": true,
  "swc": true
}
```

**核心配置项说明**：

- `proxy_hostname`：接口代理地址，用于开发环境中代理API请求
- `menuSysCode`：菜单系统编码（必须与系统编码对应）
- `sysCode`：系统编码（应用的唯一标识符）
- `devServer.port`：开发服务器端口

**menuSysCode 与 sysCode 映射关系**：

- smartx: 智慧零售
- ec: 电商平台
- crm: 客户关系管理
- pos: 收银系统
- bi: 商业智能
- oms: 订单管理系统
- wms: 仓库管理系统
- pms: 产品管理系统
- cms: 内容管理系统
- scm: 供应链管理
- hr: 人力资源管理
- finance: 财务管理

**注意**：menuSysCode 和 sysCode 必须匹配，否则会导致菜单加载失败和系统登录问题。请向技术负责人获取正确的编码。

### 6.5 全局类型声明 (global.d.ts)

```typescript
declare module '*.css';
declare module '*.less';
declare module '*.png';
declare module '*.gif';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.svg';
```

### 6.6 JS 配置 (jsconfig.json)

```json
{
  "compilerOptions": {
    "module": "es6",
    "moduleResolution": "node",
    "target": "es6",
    "sourceMap": true,
    "noImplicitAny": true,
    "removeComments": false,
    "experimentalDecorators": true
  },
  "include": ["src/**/*"]
}
```

### 6.7 包管理配置 (package.json)

```json
{
  "private": true,
  "scripts": {
    "start": "dihog dev",
    "prod": "dihog build",
    "analyze": "dihog dev --analyze",
    "smp": "dihog dev --smp",
    "lint": "eslint --ext .js src test",
    "prepare": "husky install"
  },
  "commitlint": {
    "extends": ["@commitlint/config-conventional"]
  },
  "lint-staged": {
    "*.{md,json}": ["prettier --write --no-error-on-unmatched-pattern"],
    "*.{css,less}": ["prettier --write"],
    "*.{js,jsx}": ["eslint --fix", "prettier --write"],
    "*.{ts,tsx}": ["eslint --fix", "prettier --parser=typescript --write"]
  },
  "dependencies": {
    "@dianplusjs/dp-components": "2.15.0-alpha.8",
    "@dianplusjs/utils": "2.15.0-alpha.2",
    "dihog": "4.2.1",
    "mobx": "^4.8.0",
    "mobx-react": "^6.1.4",
    "react": "17.0.2",
    "react-dom": "17.0.2",
    "react-router-dom": "^4.0.0"
  },
  "devDependencies": {
    "@babel/eslint-parser": "^7.21.8",
    "@commitlint/cli": "^17.1.2",
    "@commitlint/config-conventional": "^17.1.0",
    "@types/lodash": "^4.17.0",
    "@types/react": "18.2.62",
    "@types/react-router-dom": "^5.3.3",
    "@typescript-eslint/eslint-plugin": "^5.59.6",
    "@typescript-eslint/parser": "^5.59.6",
    "eslint": "^8.40.0",
    "eslint-config-airbnb": "^19.0.4",
    "eslint-config-airbnb-typescript": "^17.0.0",
    "eslint-config-prettier": "^9.0.0",
    "eslint-import-resolver-typescript": "^4.4.4",
    "eslint-plugin-import": "^2.27.5",
    "eslint-plugin-jsx-a11y": "^6.7.1",
    "eslint-plugin-react": "^7.32.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "husky": "^8.0.1",
    "lint-staged": "^13.0.3",
    "prettier": "^3.5.3"
  }
}
```

### 6.8 TypeScript 配置 (tsconfig.json)

```json
{
  "compilerOptions": {
    "outDir": "dist",
    "allowSyntheticDefaultImports": true,
    "maxNodeModuleJsDepth": 5,
    "noImplicitAny": true,
    "removeComments": true,
    "preserveConstEnums": true,
    "sourceMap": true,
    "target": "ES6",
    "module": "esnext",
    "moduleResolution": "node",
    "experimentalDecorators": true,
    "strictNullChecks": true,
    "noUnusedParameters": true,
    "noUnusedLocals": true,
    "jsx": "react",
    "allowJs": true,
    "baseUrl": "./",
    "paths": {
      "djexports-commons": ["./src/commons/djexports"]
    }
  },
  "include": [
    "src/**/*.js",
    "src/**/*.jsx",
    "src/**/*.ts",
    "src/**/*.tsx",
    "types/**/*.*",
    "typings.d.ts",
    "global.d.ts"
  ],
  "exclude": ["node_modules", "dist", "build"]
}
```

### 6.9 全局窗口类型声明 (typings.d.ts)

```typescript
import { DianplusWindowVars } from '@dianplusjs/dp-components';
declare global {
  interface Window extends DianplusWindowVars {
    // customProps: any; // 自定义属性
  }
}
```

至此，项目空壳搭建完毕。
可执行npm命令初始化依赖。

```bash
yarn install --legacy-peer-deps
```

由于安装了yarn，后续项目启动的scripts都需要使用yarn命令，例如：

```bash
yarn start
```

## 7. 核心文件模板

这个章节给出了应用代码的核心文件，以及一些参考模板。
首次初始化项目直接抄即可，不用自行发挥

### 7.1 应用入口 (src/index.tsx)

这个文件是应用的入口，负责初始化应用并渲染模块菜单。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符

```typescript
import { App, AsyncComponent, Menu } from '@dianplusjs/dp-components';
import '@dianplusjs/dp-components/dist/esm/styles/antd-reset-global.less';

const { render, m, page } = App;

const pages = [
  // 菜单配置
  ...m('10', [
    // 页面配置
    ['1010', AsyncComponent(() => import('./modules/sub-module1/menu1'))],
  ]),
];

render({
  pages,
  getDefaultPage: () => {
    // 默认页面
    return page('10', '1010');
  },
  componentFolder: (window as any)._path,
  domRender: (content) => {
    // 组件渲染配置
    return Menu.render(content, {
      allowAppDownLoad: false,
      type: 'default',
      i18nOpen: false,
      i18nOptions: {
        defaultLocale: 'zh_CN',
        sysCode: '系统编码',
      },
    });
  },
  beforeRender: (moduleId, menuId, options) => {
    console.log('页面渲染前', moduleId, menuId, options);
  },
});
```

### 7.2 菜单入口 (src/modules/sub-module1/menu1/index.tsx)

菜单入口文件，作为菜单页面入口。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符
```typescript
import { HashRouter as Router, Route } from 'react-router-dom';
import React, { FC } from 'react';
import MainController from './controller/main-c';
import EditController from './controller/edit-c';
import { batch } from './auth';
// 批量注册权限
batch();
const Index: FC = () => {
  return (
    <Router>
      <div>
        <Route path="/" exact component={MainController} />
        <Route path="/edit/:id" exact component={EditController} />
      </div>
    </Router>
  );
};
export default Index;

```

### 7.3 控制器 (src/modules/sub-module1/menu1/controller/main-c.tsx)

主控制器，负责处理菜单页面的主控逻辑。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符
```typescript
import React, { FC, useState } from 'react';
import { Provider, useLocalStore } from 'mobx-react';
import { observer } from 'mobx-react-lite';
import { AppLayout, AuthComponent } from '@dianplusjs/dp-components';
import { T } from '@dianplusjs/utils';
import { Button, Modal, Pagination, Space } from 'antd';
import MainTable from '../components/main-table';
import MainStore from '../store/main';
import Search from '../components/search';
import { ACTION_CODE } from '../auth';
import EditModal from '../components/edit-modal';

let searchParam: any = {
  brandId: (window as any).currentBrandId,
  showCount: 20,
};
interface IProps { }

const Main: FC<IProps> = () => {
  const mainStore = useLocalStore(() => new MainStore());

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('add');
  const [currentInfo, setCurrentInfo] = useState(undefined);

  const { isLoading, pagination } = mainStore;

  // 翻页获取商品订单
  const onChangePage = (current: number, pageSize: number) => {
    searchParam = {
      ...searchParam,
      ...mainStore.queryParams,
      currentPage: current,
      showCount: pageSize,
      totalResult: pagination.totalResult,
    };
    mainStore.getPage(searchParam);
  };

  // 搜索
  const handleSearch = (values: any) => {
    searchParam = { ...searchParam, ...values };
    mainStore.getPage(searchParam);
  };

  const remove = (id: any) => {
    Modal.confirm({
      content: T('确定删除吗？'),
      onOk: async () => {
        mainStore.remove({ entId: (window as any).currentEntId, id });
      },
    });
  };

  return (
    <Provider mainStore={mainStore}>
      <AppLayout loading={isLoading}>
        <AppLayout.Header title={T('品类结构')} menuDisplayMode="default" />
        <AppLayout.Filter>
          <Search onSearch={handleSearch} />
        </AppLayout.Filter>
        <AppLayout.Operations>
          <Space>
            <AuthComponent functionId={ACTION_CODE.ADD_HAND}>
              {/* 这里放需要控制权限的按钮 */}
              <Button
                type="primary"
                onClick={async () => {
                  window.open(`${window.location.href}edit/-1`);
                }}
              >
                {T('新开页新增')}
              </Button>
            </AuthComponent>
            <Button
              type="primary"
              onClick={async () => {
                setMode('add');
                setVisible(true);
              }}
            >
              {T('模态框新增')}
            </Button>
          </Space>
          <Pagination
            showQuickJumper
            showSizeChanger
            onShowSizeChange={onChangePage}
            defaultPageSize={pagination.showCount}
            current={pagination.currentPage}
            showTotal={(total: number) => {
              return `共${total}条`;
            }}
            total={pagination.totalResult}
            pageSizeOptions={['20', '50', '100', '500']}
            onChange={onChangePage}
            style={{ float: 'right', margin: '15px 5px' }}
          />
        </AppLayout.Operations>
        <AppLayout.Content style={{ marginTop: 10 }}>
          <MainTable
            // selectedRowKeys={selectedRowKeys}
            // onSelect={(rowKeys) => {
            //   setSelectedRowKeys(rowKeys);
            // }}
            edit={async (record: any) => {
              setCurrentInfo(record);
              setVisible(true);
              setMode('modify');
            }}
            copy={async (value: any) => {
              await mainStore.add(value);
            }}
            remove={(value: any) => {
              remove(value.id);
            }}
          />
          <EditModal
            visible={visible}
            mode={mode}
            onClose={() => setVisible(false)}
            value={currentInfo}
            onOk={async (value: any, type: string) => {
              if (type === 'add') {
                await mainStore.add(value);
                setVisible(false);
              } else {
                await mainStore.modify(value);
                setVisible(false);
              }
            }}
          />
        </AppLayout.Content>
      </AppLayout>
    </Provider>
  );
};
export default observer(Main);

```

### 7.4 状态管理 (src/modules/sub-module1/menu1/store/main.ts)

主状态管理类，负责处理菜单页面的状态逻辑。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符
```typescript
import { observable, action } from 'mobx';
import { message } from 'antd';
import { T } from '@dianplusjs/utils';
import APIManager from '../api/api-manager';
import { MainStoreType } from '../type';

export default class MainStore implements MainStoreType {
  @observable isLoading = false;

  @observable listData: any[] = [];

  @observable pagination = {
    currentPage: 1,
    showCount: 10,
    totalResult: 0,
    totalPage: 0,
  };

  @observable queryParams: Record<string, any> = {};

  @action getPage = (params: Record<string, any>) => {
    this.isLoading = true;
    APIManager.getPage(params)
      .then((res) => {
        this.queryParams = params;
        const { results, pagination } = res.resultObject || {};
        this.listData = results;
        this.pagination = pagination;
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action add = (params: Record<string, any>) => {
    this.isLoading = true;
    return APIManager.add(params)
      .then(() => {
        this.getPage(this.queryParams);
        message.success(T('新增成功'));
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action modify = (params: Record<string, any>) => {
    this.isLoading = true;
    return APIManager.modify(params)
      .then(() => {
        this.getPage(this.queryParams);
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action remove = (params: Record<string, any>) => {
    this.isLoading = true;
    return APIManager.remove(params)
      .then(() => {
        this.getPage(this.queryParams);
        message.success(T('删除成功'));
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };
}
```

### 7.5 API 管理 (src/modules/sub-module1/menu1/api/api-manager.ts)

API 管理类，负责处理菜单页面的 API 请求。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符
```typescript
import { Http } from '@dianplusjs/utils';

const { post } = Http;

export default class APIManager {
  static getPage = post('/rs/dataconfig/smartxalloccat/get_page');

  static add = post('/rs/dataconfig/smartxalloccat/add');

  static modify = post('/rs/dataconfig/smartxalloccat/modify');

  static modifyStatue = post('/rs/dataconfig/smartxalloccat/modify_by_query');

  static getById = post('/rs/dataconfig/smartxalloccat/get_dto_by_id');

  static remove = post('/rs/dataconfig/smartxalloccat/remove');

  static getItems = post('/rs/dataconfig/smartxalloccatitems/get_list');

  static saveItems = post('/rs/dataconfig/smartxalloccatitems/batch_save');
}
```

### 7.6 权限配置 (src/modules/sub-module1/menu1/auth.tsx)

权限配置文件，负责定义菜单页面的权限。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符
```typescript
import { AuthComponent } from '@dianplusjs/dp-components';

export const MenuId = (window as any).currentmenu;

// 按钮功能编码
export const ACTION_CODE = {
  ADD_HAND: '1',
};

// 权限配置
const authConfig = {
  menuId: MenuId, // 子菜单编码
  sysCode: 'demo', // 系统编码
  functions: [
    {
      functionId: ACTION_CODE.ADD_HAND,
      functionName: '新增', // 功能名称
      groupName: '', // 分组名，一般按照子菜单分组
    },
  ],
};

// 批量注册
export function batch() {
  return AuthComponent.batch(authConfig);
}
```

### 7.7 类型定义 (src/modules/sub-module1/menu1/type/index.ts)

类型定义文件，负责定义菜单页面的类型。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符

```typescript
import { Pagination } from '@dianplusjs/dp-components';

export interface MainStoreType {
  isLoading: boolean;
  listData: Array<any>;
  pagination: Pagination;
  queryParams: Record<string, any>;
  getPage: (params: Record<string, any>) => void;
  add: (params: Record<string, any>) => any;
  remove: (params: Record<string, any>) => any;
  modify: (params: Record<string, any>) => any;
}

export interface EditStoreType {
  isLoading: boolean;
  billData: any;
  items: any[];
  getItems: (params: Record<string, any>) => void;
  getById: (params: Record<string, any>) => void;
  saveItems: (params: Record<string, any>) => void;
  setItems: (items: any[]) => void;
}
```

### 7.8 业务组件

#### 7.8.1 主表格组件 (src/modules/sub-module1/menu1/components/main-table.tsx)

主表格组件，负责渲染菜单页面的主表格。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符

```typescript
import React, { useContext } from 'react';
import { Space } from 'antd';
import { Link } from 'react-router-dom';
import { T } from '@dianplusjs/utils';
import { BigTable } from '@dianplusjs/dp-components';
import { MobXProviderContext } from 'mobx-react';
import type { BigTableColumn } from '@dianplusjs/dp-components';
import { MainStoreType } from '../type';

interface MainTableProps {
  copy: (record: any) => void;
  edit: (record: any) => void;
  remove: (record: any) => void;
}

const MainTable: React.FC<MainTableProps> = ({ edit, copy, remove }) => {
  const { mainStore } = useContext<Record<string, MainStoreType>>(MobXProviderContext);
  const { listData } = mainStore;
  const columns: BigTableColumn[] = [
    {
      title: T('名称'),
      key: 'name',
      dataIndex: ['name'],
      render: (text) => {
        return <div title={text}>{text}</div>;
      },
    },
    {
      title: T('描述'),
      key: 'descs',
      dataIndex: ['descs'],
      render: (text) => {
        return <div title={text}>{text}</div>;
      },
    },
    {
      title: T('创建人'),
      width: 120,
      key: 'createName',
      dataIndex: ['createName'],
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: T('创建时间'),
      width: 150,
      key: 'createDate',
      dataIndex: ['createDate'],
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: T('修改人'),
      width: 120,
      key: 'operationName',
      dataIndex: ['operationName'],
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: T('修改时间'),
      width: 150,
      key: 'operationDate',
      dataIndex: ['operationDate'],
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: T('操作'),
      width: 150,
      key: 'midCat',
      dataIndex: ['op'],
      render: (text, record) => {
        return (
          <Space style={{ marginLeft: 10 }}>
            <Link target="_blank" to={`/edit/${record.id}`}>
              {T('新开页编辑')}
            </Link>
            <a onClick={() => edit(record)}>{T('模态框编辑')}</a>
            <a onClick={() => copy(record)}>{T('复制')}</a>
            <a style={{ color: 'red' }} onClick={() => remove(record)}>
              {T('删除')}
            </a>
          </Space>
        );
      },
    },
  ];

  return (
    <div style={{ height: window.innerHeight - 220 }}>
      <BigTable
        options={{ frozen: { rowCount: 1, colCount: 1, trailingColCount: 1 } }}
        columns={columns}
        rowKey={(r) => {
          return r.id;
        }}
        dataSource={listData || []}
      />
    </div>
  );
};
export default MainTable;
```

#### 7.8.2 搜索组件 (src/modules/sub-module1/menu1/components/search.tsx)

搜索组件，负责渲染菜单页面的搜索表单。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符

```typescript
import React, { useRef } from 'react';
import { Input, Select } from 'antd';
import { SearchForm } from '@dianplusjs/dp-components';
import type { SearchFormRef } from '@dianplusjs/dp-components';
// 定义Props类型
export interface SearchProps {
  onSearch: (values: any, queryType: 'query' | 'clear', other?: { index?: number }) => void;
}
const Search: React.FC<SearchProps> = (props: SearchProps) => {
  const { onSearch } = props;
  // 使用useRef创建引用，访问SearchForm组件
  const searchFormRef = useRef<SearchFormRef>(null);

  // 查询处理函数
  const handleQuery = (query: any, queryType: 'query' | 'clear', other?: { index?: number }) => {
    onSearch?.(query, queryType, other);
  };

  return (<div style={{ background: '#e3e3e3' }}>
    <SearchForm ref={searchFormRef} onQuery={handleQuery} compactQuery={false}>
      <SearchForm.Item label="商品" required tip="商品名称" name="goodsName" initialValue="">
        <Input placeholder="请输入商品名称" />
      </SearchForm.Item>
      <SearchForm.Item label="分类" required tip="请选择分类" name="categoryId" initialValue="">
        <Input placeholder="请输入分类" />
      </SearchForm.Item>
      <SearchForm.Item label="价格范围" tip="请输入价格范围" name="priceRange" initialValue="">
        <Input placeholder="请输入价格范围" />
      </SearchForm.Item>
      {/* 也支持使用getFieldDecoratorOptions传递更多选项 */}
      <SearchForm.Item
        label="状态"
        name="status"
        rules={[{ required: true, message: '请选择状态' }]}
      >
        <Select placeholder="搜索条件1">
          <Select.Option key={1} value={1}>
            {1}
          </Select.Option>
          <Select.Option key={2} value={2}>
            {2}
          </Select.Option>
        </Select>
      </SearchForm.Item>
    </SearchForm>
  </div>
  );
};
export default Search;
```

#### 7.8.3 编辑模态框组件 (src/modules/sub-module1/menu1/components/edit-modal.tsx)

编辑模态框组件，负责渲染菜单页面的编辑模态框。

```typescript
import React, { useRef, useEffect } from 'react';
import { Dialog as Modal, Easy, Select as DjSelect, DataProvider } from '@dianplusjs/dp-components';
import { Form, Row, Col, Button, Input, DatePicker } from 'antd';
import { T } from '@dianplusjs/utils';

const { GoodsModal, WarehouseModal } = Easy;

const warehouseDs = DataProvider.find('ModalTable')
  .create('warehouse')
  .setExtraParams({ statuses: '1', channelCtrl: 1 });

interface EditModalProps {
  visible: boolean;
  onClose: () => void;
  onOk: (value: any, type: string) => void;
  mode: string;
  value: any;
}
const EditModal: React.FC<EditModalProps> = (props) => {
  const { visible, onClose, onOk, mode, value } = props;
  const formRef = useRef<any>();

  const handleCancel = () => {
    onClose();
  };

  useEffect(() => {
    if (value && formRef.current) {
      formRef.current.setFieldsValue(value);
    }
  }, [value]);

  const handleOk = async () => {
    try {
      const fieldsValue = await formRef.current?.validateFields();
      if (!fieldsValue) {
        return;
      }
      await onOk(fieldsValue, mode);
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  const formLayout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 12 },
  };

  return (
    <Modal
      visible={visible}
      onCancel={handleCancel}
      maskClosable={false}
      title={mode === 'add' ? T('新增') : T('编辑')}
      width={800}
      footer={
        <div>
          <Button size="large" onClick={handleCancel}>
            {T('取消')}
          </Button>
          <Button size="large" onClick={handleOk} type="primary">
            {T('确定')}
          </Button>
        </div>
      }
    >
      <Form ref={formRef}>
        <Row>
          <Col span={12}>
            <Form.Item
              {...formLayout}
              label={T('标签名')}
              required
              name="name"
              rules={[{ required: true, message: T('标签名称为必填项') }]}
            >
              <Input placeholder={T('标签名')} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              {...formLayout}
              label={T('有效期')}
              name="dates"
              rules={[{ required: false, message: T('有效期不能为空') }]}
            >
              <DatePicker.RangePicker allowClear />
            </Form.Item>
          </Col>
        </Row>
        <Row style={{ marginBottom: '24px', lineHeight: '28px' }}>
          <Col span={12}>
            <Form.Item
              {...formLayout}
              label={T('商品')}
              required
              name="spuId"
              rules={[{ required: true, message: T('商品为必填项') }]}
            >
              <DjSelect.KeySelect
                placeholder={T('请选择货号')}
                isMultiple={false}
                dataSource={DataProvider.find('ModalTable').create('goodsCode')}
                disabled={mode == 'modify'}
              >
                <GoodsModal />
              </DjSelect.KeySelect>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              {...formLayout}
              label={T('店仓')}
              name="storageId"
              rules={[{ required: false }]}
            >
              <DjSelect.KeySelect
                placeholder={T('请选店仓')}
                isMultiple
                style={{ verticalAlign: 'top', width: '100%' }}
                allowClear={false}
                dataSource={warehouseDs}
              >
                <WarehouseModal isShowStatuses />
              </DjSelect.KeySelect>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};
export default EditModal;
```

#### 7.8.4 编辑表格组件 (src/modules/sub-module1/menu1/components/edit-tables.tsx)

编辑表格组件，负责渲染菜单页面的编辑表格。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符

```typescript
import React from 'react';
import { BigTable } from '@dianplusjs/dp-components';
import { T } from '@dianplusjs/utils';

interface EditTableProps {
  value: any[];
  onChange?: (value: any[]) => void;
}

const EditTable: React.FC<EditTableProps> = (props) => {
  const { value, onChange } = props;

  // BigTable组件的onChange函数签名是(boardKey: string, cells: Record<string, any>, totalYs: any[][]) => void
  const handleTableChange = (boardKey: string, cells: Record<string, any>, totalYs: any[][]) => {
    console.log(boardKey, cells, totalYs);
    // 这里可以根据实际需求处理表格数据变化
    if (onChange) {
      // 如果需要将修改后的数据传递给父组件，可以在这里处理
      // 由于BigTable的onChange参数与我们期望的不同，需要进行转换
      onChange(value); // 这里简化处理，实际项目中需要根据cells的变化更新value
    }
  };

  const crossColumns = () => {
    const columns = [
      {
        title: T('类目'),
        key: 'fullName',
        dataIndex: 'fullName',
        width: 100,
        render: (text: string) => {
          return (
            <p
              style={{
                padding: 3,
                textAlign: 'center',
              }}
            >
              {text}
            </p>
          );
        },
      },
      {
        title: T('季节性别'),
        key: 'seasonSexName',
        dataIndex: 'seasonSexName',
        width: 100,
      },
      {
        title: T('店铺等级'),
        key: 'gradeName',
        dataIndex: 'gradeName',
        width: 100,
      },
      {
        title: T('商品编号'),
        key: 'productCode',
        dataIndex: 'productCode',
        width: 120,
      },
      {
        title: T('品牌名称'),
        key: 'brandName',
        dataIndex: 'brandName',
        width: 120,
      },
      {
        title: T('价格'),
        key: 'price',
        dataIndex: 'price',
        width: 100,
        render: (text: number) => {
          return <span>¥{text}</span>;
        },
      },
      {
        title: T('库存'),
        key: 'stock',
        dataIndex: 'stock',
        width: 100,
      },
      {
        title: T('销量'),
        key: 'sales',
        dataIndex: 'sales',
        width: 100,
      },
      {
        title: T('上架状态'),
        key: 'status',
        dataIndex: 'status',
        width: 100,
        render: (text: number) => {
          return <span>{text === 1 ? T('已上架') : T('已下架')}</span>;
        },
      },
      {
        title: T('更新时间'),
        key: 'updateTime',
        dataIndex: 'updateTime',
        width: 150,
      },
    ];
    return columns;
  };
  // 计算表格高度 减去 搜索框高度 - 分页器高度 - 10px  margin
  return (
    <div style={{ height: window.innerHeight - 240 - 10 }}>
      <BigTable
        options={{
          frozen: { rowCount: 1, colCount: 1, trailingRowCount: 1, trailingColCount: 1 }, // 强大的冻结上下左右支持
        }}
        rowKey={(r) => r.id}
        columns={crossColumns()}
        dataSource={value}
        rowHeights={
          { 0: 40 } // 指定行高度 key表示行数 value表示高度
        }
        onChange={handleTableChange}
      />
    </div>
  );
};

export default EditTable;

```

### 7.9 编辑控制器 (src/modules/sub-module1/menu1/controller/edit-c.tsx)

编辑控制器，负责处理菜单页面的编辑逻辑。
项目初始化时，你需要原样输出的文档内容
包括换行、格式和特殊字符

```typescript
import React, { FC, useEffect } from 'react';
import { Provider, useLocalStore } from 'mobx-react';
import { observer } from 'mobx-react-lite';
import { AppLayout } from '@dianplusjs/dp-components';
import { Button, message } from 'antd';
import { T } from '@dianplusjs/utils';
import { withRouter } from 'react-router-dom';
import { RouteComponentProps } from 'react-router';
import EditStore from '../store/edit';
import EditTables from '../components/edit-tables';

interface EditProps extends RouteComponentProps<{ id: string, match?: any }> { }

const Edit: FC<EditProps> = (props: EditProps) => {
  const editStore = useLocalStore(() => new EditStore());
  const { items, isLoading } = editStore;

  useEffect(() => {
    // 从路由参数中获取 ID
    const { match = { params: { id: null } } } = props;
    const { id } = match.params || { id: null };
    // 加载数据，传递 ID 参数
    editStore.getItems({ id });
  }, []);

  const handleSave = async () => {
    try {
      await editStore.saveItems(items);
      message.success(T('保存成功'));
    } catch (error) {
      console.error('保存失败:', error);
      message.error(T('保存失败'));
    }
  };

  return (
    <Provider editStore={editStore}>
      <AppLayout loading={isLoading}>
        <AppLayout.Header style={{ borderBottom: '1px solid #e8e8e8' }} title={T('demo1')} />
        <AppLayout.Operations>
          <Button type="primary" onClick={handleSave}>
            {T('保存')}
          </Button>
        </AppLayout.Operations>
        <AppLayout.Content>
          <EditTables value={items} onChange={(newItems: any[]) => editStore.setItems(newItems)} />
        </AppLayout.Content>
      </AppLayout>
    </Provider>
  );
}
// 使用 withRouter 确保路由参数能够正确传递
export default withRouter(observer(Edit));

```

### 7.10 编辑状态管理 (src/modules/sub-module1/menu1/store/edit.ts)

编辑状态管理类，负责管理菜单页面的编辑状态。

```typescript
import { observable, action } from 'mobx';
import { message } from 'antd';
import { T } from '@dianplusjs/utils';
import APIManager from '../api/api-manager';
import { EditStoreType } from '../type';

export default class EditStore implements EditStoreType {
  @observable isLoading = false;

  @observable formData = {
    id: undefined,
    name: '',
    code: '',
    description: '',
    status: 1,
  };

  @observable items = [];

  @action setFormData = (data: any) => {
    this.formData = data;
  };

  @action resetFormData = () => {
    this.formData = {
      id: undefined,
      name: '',
      code: '',
      description: '',
      status: 1,
    };
  };

  @action getById = async (params: any) => {
    this.isLoading = true;
    try {
      const res = await APIManager.getById(params);
      this.formData = res.resultObject;
      return res.resultObject;
    } finally {
      this.isLoading = false;
    }
  };

  @action getItems = async (params: any) => {
    this.isLoading = true;
    try {
      const res = await APIManager.getItems(params);
      this.items = res.resultObject || [];
      return this.items;
    } finally {
      this.isLoading = false;
    }
  };

  @action setItems = (items: any[]) => {
    this.items = items;
  };

  @action add = async (params: any) => {
    this.isLoading = true;
    try {
      await APIManager.add(params);
      message.success(T('新增成功'));
    } catch (error) {
      message.error(T('新增失败'));
      throw error;
    } finally {
      this.isLoading = false;
    }
  };

  @action update = async (params: any) => {
    this.isLoading = true;
    try {
      await APIManager.modify(params);
      message.success(T('更新成功'));
    } catch (error) {
      message.error(T('更新失败'));
      throw error;
    } finally {
      this.isLoading = false;
    }
  };

  @action saveItems = async (params: any) => {
    this.isLoading = true;
    try {
      await APIManager.saveItems(params);
      message.success(T('保存成功'));
    } catch (error) {
      message.error(T('保存失败'));
      throw error;
    } finally {
      this.isLoading = false;
    }
  };
}
```

注意事项

1.src/index.tsx 入口文件格式不得修改，只能增加菜单条目配置和修改菜单配置。2.不得随意调整当前引入的package.json文件，只能增加引入的依赖包。
3.@dianplusjs/dp-components 组件库文档只有以下组件，不要随意联想

```
# 搜索组件
# AppLayout 布局组件
# BI 设计组件
# BigTable 表格组件
# Condition 复合条件组件
# Dialog 对话框组件
# DjPrint 打印组件
# Easy 业务数据选择器组件库
# Excel导入导出组件
# FileUpload 文件上传组件
# Menu 菜单组件
# NivotSheet 数据透视表组件
# Payment 支付组件
# Pic 图片上传和选择组件
# PrintDesign 打印设计组件
```

### 其中Easy中子组件名称摘要如下

Easy组件库主要包含以下两类组件：

#### 1. Modal组件（数据选择弹窗）

- `WarehouseModal`：店仓选择
- `StaffModal`：员工选择
- `HrStaffModal`：HR员工选择
- `StoreModal`：店铺选择
- `StorageModal`：仓库选择
- `ChannelModal`：渠道选择
- `SupplierModal`：供应商选择
- `SupplierSensitiveModal`：敏感供应商选择
- `GoodsModal`：商品选择
- `GoodsSkuModal`：商品SKU选择
- `GoodsSkcModal`：商品SKC选择
- `CouponModal`：优惠券选择
- `IndicatorModal`：指标选择
- `PrinterModal`：打印机选择（已注释）

#### 2. CompoundQuery组件（复合查询）

- `ChannelCompoundQuery`：渠道复合查询
- `StorageCompoundQuery`：仓库复合查询
- `StoreCompoundQuery`：店铺复合查询
- `WarehouseCompoundQuery`：店仓复合查询
- `StaffCompoundQuery`：员工复合查询
- `HrStaffCompoundQuery`：HR员工复合查询
- `SupplierCompoundQuery`：供应商复合查询
