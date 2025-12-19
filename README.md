# 店家科技前端PC项目智能体开发提示词

## 重要提示

在开始任何开发任务之前，请确保你已经**完整学习并理解**以下所有内容（按优先级排序）：

## 1. dihog 开发工具

dihog是一个基于webpack适配了"店家科技"前端开发的开箱即用脚手架工具，它借鉴自roadhog，提供了便捷的项目初始化、开发、构建和部署功能。

### 项目初始化与启动

#### 1. 私有仓库登录

由于项目依赖发布在店家科技私有 npm 仓库中，首次构建需先登录：

```bash
npm login
```

#### 2. 安装依赖

```bash
npm install
```

### 常用命令

| 命令            | 描述                        |
| --------------- | --------------------------- |
| `npm run start` | 启动开发服务器              |
| `npm run prod`  | 构建生产环境代码并打包为zip |

### 核心功能

#### 开发模式

- 支持热更新
- 支持代理配置
- 支持CSS Modules

#### 生产构建

- 优化的生产环境代码打包
- 支持代码压缩和混淆
- 支持资源文件优化

#### 高级功能

##### CSS Modules

```less
/* styles.less */
.container {
  color: red;
}
```

```javascript
import styles from './styles.less';

<div className={styles.container}>Content</div>;
```

##### 代理配置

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

### 配置说明

#### 配置文件

`dihog.json` 位于项目根目录，用户首次初始化项目时**必须**修改以下配置：

##### 核心配置项

- `proxy_hostname`：后台接口地址（根据项目类型选择）
  - 数据相关项目：https://data.dianplus.cn/
  - 商家后台相关项目：https://shop.dianplus.cn/
  - 财务相关项目：https://finance.dianplus.cn/
  - 开放平台相关项目：https://ooms.dianplus.cn/
  - 供应链相关项目：https://scm.dianplus.cn/
- `entry`：项目入口文件（默认：src/index.tsx）
- `outputPath`：项目打包输出路径
- `menuSysCode`：菜单系统编码（有店家科技统一定义，如果随意配置，会导致项目无法登录，请向店家科技的管理人员获取正确的编码，当前已知编码：
  - 数据中心: `data`
  - 智能商品: `smartx`
  - 会员分析: `bicrm`
  - 零售BI: `bisale`
  - 商品标签: `gtag`
  - BI: `bi`
  - 报表中心: `cube`
  - 商家后台: `shop`
  - 企微助手: `qwzs`
  - AI订货: `hdh`
  - TMS: `tms`
  - 云仓: `yc`
  - 发票: `fp`
  - 智能点餐: `meal`
  - 抖音团券: `tq`
  - 分账: `fz`
  - 会员管理: `scrm`
  - 服务市场: `appstore`
  - WMS: `wms`
  - HR人事: `hr`
  - 智慧财务: `finance-web`
  - 新供应链系统: `nscm`
  - 云平台: `cloud`
  - 店小二系统: `xiaoer`
  - 运维平台: `devops`
  - 门店POS: `pos`
  - 电商订单: `ooms`
  - 多级分销: `distribute`
  - 积分商城: `point`
    ）
- `sysCode`：中间件系统编码（有店家科技统一定义，如果随意配置，会导致项目无法登录，请向店家科技的管理人员获取正确的编码，当前已知编码：
  - 数据中间件: `data`,
    - menuSysCode 只能填以下编码:
      - 数据中心: `data`
      - 智能商品: `smartx`
      - 会员分析: `bicrm`
      - 零售BI: `bisale`
      - 商品标签: `gtag`
      - BI: `bi`
      - 报表中心: `cube`
  - 商家后台中间件: `shop`,
    - menuSysCode 只能填以下编码:
      - 商家后台: `shop`
      - 企微助手: `qwzs`
      - AI订货: `hdh`
      - TMS: `tms`
      - 云仓: `yc`
      - 发票: `fp`
      - 智能点餐: `meal`
      - 抖音团券: `tq`
      - 分账: `fz`
      - 会员管理: `scrm`
      - 服务市场: `appstore`
      - WMS: `wms`
      - HR人事: `hr`
  - 财务相关中间件: `finance`,
    - menuSysCode 只能填以下编码:
      - 智慧财务: `finance-web`
      - 新供应链系统: `nscm`
      - 云平台: `cloud`
  - 平台相关中间件: `xiaoer`,
    - menuSysCode 只能填以下编码:
      - 店小二系统: `xiaoer`
      - 运维平台: `devops`
  - 店铺POS中间件: `pos`,
    - menuSysCode 只能填以下编码:
      - 门店POS: `pos`
  - 电商订单中间件: `ooms`,
    - menuSysCode 只能填以下编码:
      - 电商订单: `ooms`
      - 多级分销: `distribute`
      - 积分商城: `point`）
- `sysVersion`：系统版本（自行定义）

#### 5.3 注意事项

1. dihog升级至webpack5以后开启了缓存功能，在dev模式下如果css-loader配置做了修改但未生效，请删除项目的`node_modules/.cache`目录重新编译。
2. 如果需要自定义webpack配置，可以在项目根目录创建`webpack.config.js`文件，dihog会自动合并该配置。
3. 配置文件修改后需重启开发服务器
4. 严禁修改配置文件的基础结构

### 常见问题

#### 开发服务器无法启动

- 检查端口是否被占用
- 检查`dihog.json`配置是否正确
- 检查依赖是否安装完整

#### 构建失败

- 检查代码中是否有语法错误
- 检查依赖版本是否兼容
- 检查`dihog.json`配置是否正确

#### 热更新不生效

- 确保React组件使用了正确的热更新方式
- 检查是否有语法错误导致热更新失败
- 尝试重启开发服务器

## 2. 组件库文档（必须优先学习）

- `@dianplusjs/dp-components` 组件库分析：../rules/index.md
- `@dianplusjs/utils` 工具函数库：../rules/utils.md
- 文档中存在的链接必须打开查看详细内容，也必须学习

## 3. 组件库文档说明

### 文档位置

项目根目录下的 `rules/` 文件夹包含了 **@dianplusjs/dp-components** 组件库的完整说明文档：

```
rules/
├── search-from.md             # 搜索组件
├── app-layout.md              # AppLayout 布局组件
├── bi-design.md               # BI 设计组件
├── big-table.md               # BigTable 表格组件
├── condition.md               # Condition 复合条件组件
├── dialog.md                  # Dialog 对话框组件
├── djprint.md                 # 打印组件
├── easy.md                    # 业务数据选择器组件库
├── excel.md                   # Excel导入导出组件
├── file-upload.md             # 文件上传组件
├── index.md                   # 索引文档
├── menu.md                    # Menu 菜单组件
├── nivot-sheet.md             # 数据透视表组件
├── payment.md                 # 支付组件
├── pic-upload-and-select.md   # 图片上传和选择组件
├── print-design.md            # 打印设计组件
└── utils.md                   # 工具类组件
```

### Easy组件库组件名称摘要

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

## 4. 框架与配置文档

- dihog 配置规范：../dihog.json

## 5. 代码规范示例（按模块学习）

### 5.1 Hooks + MobX 模式（推荐）

参考 `src/modules/m1/hooks-demo` 目录下的代码结构。此模式主要使用 Functional Components 和 Hooks，结合 MobX 进行状态管理。

- 模块入口文件规范：../src/modules/m1/hooks-demo/index.tsx
- API 接口代码规范：../src/modules/m1/hooks-demo/api/api-manager.ts
- Store状态管理规范：../src/modules/m1/hooks-demo/store/main.ts
- 类型定义规范：../src/modules/m1/hooks-demo/type/index.ts
- 控制器组件规范：../src/modules/m1/hooks-demo/controller/main.tsx
- UI组件规范（表格）：../src/modules/m1/hooks-demo/components/main-table.tsx
- UI组件规范（搜索）：../src/modules/m1/hooks-demo/components/search.tsx

## 6. 项目概述

这是一个基于 React 17 + TypeScript 开发的前端PC项目，使用 dihog 作为构建工具，采用 @dianplusjs/dp-components 组件库和 @dianplusjs/utils 工具库。项目使用 React Router 进行路由管理，支持动态导入和懒加载。

#### 5.1 技术栈更新

- 编译器选项：`module` 更新为 `esnext`，`target` 更新为 `es6`
- 新增依赖：`@types/react-router-dom` - React Router 类型定义

#### 5.2 核心依赖

- React 17
- TypeScript
- @dianplusjs/dp-components (核心组件库)
- @dianplusjs/utils (工具库)
- React Router (路由管理)
- Ramda (函数式编程库)

#### 5.3 注意事项

- 所有依赖包均发布在店家科技私有 npm 仓库中
- 开发前必须先登录私有仓库
- 严禁使用未经过审批的第三方组件库

#### 5.4 文档重要性

这些文档是开发的**必备参考资料**，包含了：

- 各组件的详细使用说明
- API 参数列表和用法
- 最佳实践和示例代码
- 常见问题解决方案

#### 5.5 强制学习要求

**智能体必须优先学习并严格遵循这些文档**：

1. 在使用任何 @dianplusjs/dp-components 组件前，必须查阅对应文档
2. 严格按照文档中的示例代码和最佳实践进行开发
3. 确保组件使用符合设计规范和性能要求
4. 遇到问题时，首先参考对应组件的文档进行排查

这些文档是确保代码质量和一致性的关键，忽略文档可能导致开发错误和不符合规范的实现。

## 7. 核心要求

1. **严格遵循项目结构**：必须按照现有模块结构组织代码，禁止随意创建文件或目录
2. **遵循代码规范**：严格遵守 ESLint (airbnb + airbnb-typescript) 和 Prettier 配置
3. **使用指定技术栈**：仅使用项目中已有的依赖和工具，禁止引入新依赖
4. **保持一致性**：与现有代码的风格、命名和实现方式保持一致

## 8. 菜单规范

#### 8.1 菜单配置位置

菜单配置需要在两个文件中同步进行管理：

1. `src/index.tsx`：应用程序菜单结构和页面路由的主要配置文件
2. `public/menu.html`：开发环境下的模拟菜单数据配置文件，用于在本地启动时替换服务端的菜单数据。

**注意**：

1. 新增功能页时，必须同时在这两个文件中补充菜单配置。
2. 菜单文件`src/index.tsx`，不仅是菜单配置文件，也是入口文件，请勿另起入口文件。

#### 8.2 菜单配置格式

```typescript
import { App, AsyncComponent } from '@dianplusjs/dp-components';

const { render, m, page } = App;

const pages = [
  // 模块菜单 - 使用 m() 函数创建
  ...m('10', [
    // 模块ID: '10'
    // 页面菜单 - 使用 page() 函数创建
    ['1010', AsyncComponent(() => import('./modules/m1/demo1'))], // 页面ID: '1010'
    ['1020', AsyncComponent(() => import('./modules/m1/demo2'))], // 页面ID: '1020'
  ]),

  // 另一个模块菜单
  ...m('20', [
    // 模块ID: '20'
    ['2010', AsyncComponent(() => import('./modules/m2/index'))], // 页面ID: '2010'
  ]),
];
```

#### 8.3 菜单配置规则

- **模块ID**：使用字符串类型，如 '10'，'20'
- **页面ID**：使用字符串类型，由模块ID + 页面序号组成，如 '1010'，'1020'
- **模块创建**：使用 `App.m(moduleId, pages)` 函数创建模块
- **页面创建**：使用 `App.page(pageId, component)` 函数创建页面
- **组件加载**：使用动态导入 `AsyncComponent(() => import('./path/to/component'))` 实现组件懒加载

#### 8.4 菜单渲染配置

```typescript
render({
  pages, // 菜单配置数组
  getDefaultPage: () => {
    // 设置默认页面
    return page('20', '2010'); // 返回模块ID为'20'，页面ID为'2010'的页面
  },
  componentFolder: (window as any)._path, // 组件文件夹路径
  domRender: (content) => {
    // 菜单渲染配置
    return Menu.render(content, {
      allowAppDownLoad: false, // 是否允许应用下载
      type: 'default', // 菜单类型
      i18nOpen: true, // 是否开启国际化
      i18nOptions: {
        defaultLocale: 'zh_CN', // 默认语言
        sysCode: 'smartx', // 系统代码
      },
    });
  },
  beforeRender: (moduleId, menuId, options) => {
    // 渲染前回调
    console.log('beforeRender called', moduleId, menuId);
  },
});
```

#### 8.5 公共视图菜单配置

在开发环境下，还需要在 `public/menu.html` 文件中配置模拟的菜单数据，用于菜单的展示和测试,如果文件不存在,则创建它

#### 5.1 配置格式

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
        {
          menuId: '1020',
          parentId: '10',
          name: '管理2',
          groupName: '',
          type: 'MENU',
          contextPath: '',
          sort: 2,
          children: [],
          enabled: true,
        },
      ],
    },
  ];
</script>
```

#### 5.2 配置规则

- `menuId`：菜单唯一标识，与 `src/index.tsx` 中的模块ID或页面ID保持一致
- `parentId`：父菜单ID，必须与所属模块的 `menuId` 一致
- `name`：菜单显示名称
- `type`：菜单类型，一级菜单为 `CONTEXT`，二级菜单为 `MENU`
- `sort`：菜单排序序号，数字越小越靠前
- `enabled`：是否启用菜单
- `children`：子菜单数组，一级菜单包含二级菜单
- `enabled`: 是否有权限 true 表示有 false 表示没有

#### 5.3 新增功能页时的配置步骤

1. 在 `src/index.tsx` 中添加新的页面菜单配置
2. 在 `public/menu.html` 的 `menus` 数组中补充对应的二级菜单配置
3. 确保两个文件中的 `menuId` 和 `parentId` 保持一致

#### 8.6 菜单权限控制

- 菜单权限通过后端返回的菜单数据自动控制

## 8.7 布局模板文件 (public/views/layout/layout.html)

`layout.html` 是项目的核心HTML模板文件，使用FreeMarker语法编写，用于生成应用的HTML页面框架。

### 主要功能

1. **页面元信息配置**：设置页面标题、字符集、缓存控制等
2. **外部资源引入**：引入Font Awesome、Plupload等第三方库
3. **全局工具函数**：定义日期格式化等通用函数
4. **全局变量定义**：从后端获取并注入关键系统变量
5. **React渲染容器**：提供根节点用于React应用渲染
6. **菜单数据集成**：自动包含menu.html文件的菜单配置

### 核心结构

```html
<!DOCTYPE html>
<html>
<head>
  <title>${title!"智能商品"}</title>
  <!-- 元信息配置 -->
  <!-- 外部资源引入 -->
  <!-- 全局工具函数 -->
  <script type="text/javascript">
    // 日期格式化函数
    Date.prototype.Format = function (fmt) {
      // 实现代码
    };
    
    // 全局变量定义（从FreeMarker获取）
    window.menuSysCode = "${menuSysCode}";
    window.currentBrandId = "${entId}";
    window.currentUser = ${userInfo!{}};
    // 更多全局变量...
  </script>
  
  <!-- 动态引入菜单配置 -->
  <#include "/menu.html" ignore_missing=true />
</head>
<body>
  <!-- React应用根容器 -->
  <div id="root" style="height: 100%"></div>
</body>
</html>
```

### 关键全局变量

| 变量名 | 描述 |
|--------|------|
| `menuSysCode` | 菜单系统编码，用于标识当前应用 |
| `currentBrandId`/`currentEntId` | 当前品牌/企业ID |
| `currentRoleId` | 当前用户角色ID |
| `userInfo` | 当前用户信息对象 |
| `menus` | 菜单数据数组 |
| `functions` | 功能权限数组 |
| `_path` | 应用上下文路径 |

### 注意事项

1. 该文件使用FreeMarker语法，运行时由后端渲染
2. 所有全局变量均通过FreeMarker从后端获取，确保前后端数据一致性
3. 开发环境下，部分变量可能由前端模拟数据提供
4. 请勿直接修改该文件的核心结构，如需扩展可通过`htmlHead`和`footScript`变量注入自定义内容

## 9. 项目结构规范

#### 9.1 核心目录层级结构

项目采用三层目录结构：`modules/模块文件夹/功能页文件夹`

```
modules/
├── module-name/            # 模块文件夹 (如 m1, m2)
│   ├── feature-1/          # 功能页文件夹 (如 demo1, demo2)
│   │   ├── api/            # API接口管理
│   │   ├── auth.tsx        # 权限配置文件
│   │   ├── controllers/    # 控制器组件
│   │   ├── index.tsx       # 功能页入口文件
│   │   ├── store/          # 业务逻辑层
│   │   ├── style.less      # 样式文件
│   │   └── components/     # 视图组件
│   └── feature-2/          # 另一个功能页文件夹
└── another-module/         # 另一个模块文件夹
```

### 模块文件夹规范

- 模块文件夹用于组织相关的功能页面
- 命名采用简洁的标识符：如 `m1`, `m2`
- 每个模块文件夹下可以包含多个功能页文件夹

### 功能页文件夹规范

每个功能页必须按照以下结构组织：

```
feature-name/
├── index.tsx              # 功能页入口文件
├── auth.tsx               # 权限配置文件
├── api/
│   └── api-manager.tsx    # API接口管理
├── controllers/
│   ├── main.tsx           # 主控制器
│   └── edit.tsx           # 编辑控制器
├── store/
│   ├── main.ts            # 主业务逻辑
│   └── edit.ts            # 编辑业务逻辑
├── components/
│   ├── search.tsx         # 搜索组件
│   ├── main-table.tsx     # 主表格组件
│   ├── edit-modal.tsx     # 编辑模态框
│   └── edit-tables.tsx    # 编辑表格组件
└── style.less             # 样式文件
```

### 文件命名规范

- 使用小驼峰命名法：如 `api-manager.tsx`
- 控制器文件以 `Controller` 结尾：如 `main.tsx`
- 视图组件文件以功能命名：如 `main-table.tsx`
- 模块入口文件命名为 `index.tsx`

## 10. 国际化支持配置

### 10.1 国际化配置位置

国际化配置位于 `src/index.tsx` 文件的菜单渲染配置部分（第27-31行）：

```typescript
render({
  // 其他配置...
  domRender: (content) => {
    // 使antd组件支持国际化
    return Menu.render(content, {
      // 其他菜单配置...
      i18nOpen: true, // 开启国际化支持
      i18nOptions: {
        defaultLocale: 'zh_CN', // 默认语言设置
        sysCode: 'smartx', // 系统代码，用于获取对应系统的国际化资源
      },
    });
  },
  // 其他配置...
});
```

### 10.2 国际化配置参数说明

| 参数名                      | 类型    | 默认值  | 说明                                         |
| --------------------------- | ------- | ------- | -------------------------------------------- |
| `i18nOpen`                  | boolean | false   | 是否开启国际化支持                           |
| `i18nOptions.defaultLocale` | string  | "zh_CN" | 默认语言，支持的语言代码由后端国际化服务定义 |
| `i18nOptions.sysCode`       | string  | -       | 系统代码，用于区分不同系统的国际化资源       |

### 10.3 国际化文本使用方法

在项目中，使用 `@dianplusjs/utils` 工具库中的 `T()` 函数来实现文本的国际化：

```typescript
import { T } from '@dianplusjs/utils';

// 在组件中使用
const ExampleComponent: React.FC = () => {
  return (
    <div>
      <h1>{T("页面标题")}</h1>
      <Button>{T("提交按钮")}</Button>
      <p>{T("提示信息", { name: "参数值" })}</p>
    </div>
  );
};
```

### 4. 国际化资源管理

- 国际化资源由后端国际化服务统一管理和维护
- 前端通过 `sysCode` 参数获取对应系统的国际化资源
- 支持动态切换语言（如果后端服务支持）
- 当国际化资源加载失败时，会显示原始文本作为 fallback

### 5. 注意事项

- 所有用户可见的文本都应该使用 `T()` 函数进行包装，以便支持国际化
- 确保为每个文本提供唯一的键名，避免冲突
- 对于包含变量的文本，可以使用占位符 `{}` 并传入参数对象
- 国际化配置会影响整个应用的文本显示，包括菜单、按钮、提示信息等

## 11. 页面路径规范

### 11.1 模块路由配置

每个模块的入口文件（`index.tsx`）需要配置路由，示例如下：

```typescript
import { HashRouter, Route } from 'react-router-dom';
import React, { Component } from 'react';
import MainController from './controllers/main';
import EditController from './controllers/edit';

export default class Index extends Component {
    render() {
        return <HashRouter>
            <div>
                <Route path="/" exact component={MainController} />
                <Route path="/edit/:id" exact component={EditController} />
            </div>
        </HashRouter>
    }
}
```

### 11.2 页面导航方式

项目使用基于 URL 路径的页面导航，支持两种导航方式：

#### 11.2.1 新开页导航

使用 `window.open()` 方法在新窗口打开页面：

```typescript
// 新增页面
window.open(`${location.href}edit/-1`);

// 编辑页面
window.open(`${location.href}edit/${record.id}`);
```

强调一下的路由的路径${location.href}和edit中间没有/

#### 11.2.2 路由导航

使用 React Router 的 `Link` 组件在当前窗口导航：

```typescript
import { Link } from 'react-router-dom';

// 新增页面
<Link to={`/edit/-1`}>{T("新开页新增")}</Link>

// 编辑页面
<Link to={`/edit/${record.id}`}>{T("新开页编辑")}</Link>
```

### 11.3 路径格式规范

#### 3.1 主页面路径

主页面路径由模块ID和页面ID组成，由系统自动管理。

#### 3.2 编辑页面路径

编辑页面路径采用以下格式：

```
/edit/{id}
```

- `{id}` 为数据的唯一标识
- 使用 `-1` 表示新增操作
- 使用实际ID表示编辑操作

### 4. 路径处理规范

#### 4.1 参数获取

在编辑页面中，有两种方式获取路径参数：

**方式一：使用 React Router 的 useParams Hook**（推荐用于函数组件）

```typescript
// 使用 React Router 的 useParams Hook
import { useParams } from 'react-router-dom';

const EditController: React.FC<any> = (props) => {
  const { id } = useParams<{ id: string }>();
  const isAddMode = id === '-1';

  // 根据模式加载数据
  useEffect(() => {
    if (isAddMode) {
      // 初始化新增数据
      initAddData();
    } else {
      // 加载编辑数据
      getById(id);
    }
  }, [id]);

  // ...
};
```

**方式二：从 props 中获取 match 对象**（适用于类组件或包装组件）

```typescript
import React, { useEffect } from 'react';
import { withRouter } from 'react-router-dom';
import { Ctrl } from '@dianplusjs/utils';

const { createHoc } = Ctrl;

const EditController: React.FC<any> = (props) => {
  const { match } = props;

  // 从路由参数中获取 ID
  useEffect(() => {
    const { id } = match.params;
    // 加载数据，传递 ID 参数
    getItems({ id });
  }, []);

  // ...
};

// 使用 withRouter 确保路由参数能够正确传递给被包装的组件
export default withRouter(EditController);
```

#### 4.2 路径生成规则

- 模块内部路径：使用相对路径，如 `edit/-1`
- 跨模块路径：使用绝对路径，如 `/module/edit/-1`
- 始终使用 `record.id` 获取数据标识，避免硬编码

### 5. 页面状态管理

- 新增页面：初始化空数据结构
- 编辑页面：根据ID加载现有数据
- 使用 `isAddMode` 变量区分新增和编辑模式

## 12. 代码实现规范

### 12.1 index.tsx（功能入口文件）

- **作用**：模块的统一入口，负责导出组件和配置
- **规范**：必须遵循示例中的导出格式和结构
- **注意**：入口文件需保持简洁，仅包含必要的导出逻辑

### 12.2 auth.ts（权限配置文件）

- **作用**：配置按钮、字段等权限控制
- **使用场景**：新增、编辑、删除、导入、导出等操作
- **注意**：所有需要权限控制的功能必须在此文件中声明

### 12.3 API 接口管理 (api/api-manager.tsx)

```typescript
import { Http } from '@dianplusjs/utils';

const { post, get } = Http;
export default class APIManager {
  static getPage = post('/rs/dataconfig/smartxalloccat/get_page');
  static add = post('/rs/dataconfig/smartxalloccat/add');
  static modify = post('/rs/dataconfig/smartxalloccat/modify');
  static remove = post('/rs/dataconfig/smartxalloccat/remove');
}
```

#### 接口路径规范

- 接口路径必须遵循 `/rs/[后台项目名称]/[功能模块名称]/[接口方法]` 格式
  - 示例：`/rs/dataconfig/smartxalloccat/get_page`
  - `/rs` 为固定开头
- 必须一行一个接口
- 接口路径必须与后台约定保持一致
- 严禁修改接口路径格式

### 2. 业务逻辑 (store/main.ts)

- 使用 mobx 进行状态管理
- 通过 mobx 提供的 @observable 装饰器管理状态
- 通过 mobx 提供的 @action 装饰器管理状态更新
- **注意事项**：
  - **仅管理数据相关状态**，界面交互状态（弹框、选中、显示隐藏等）需在 controller 和 components 中管理
  - 保持逻辑层与视图层分离
  - 严禁修改逻辑层代码格式

#### 文件结构

- `main.tsx`：主要数据逻辑（必选）
  - 管理列表数据、查询条件等
- `edit.tsx`：复杂编辑场景的数据逻辑（可选）
  - 仅在编辑内容特别多时使用（如单据编辑）

#### 归纳

- 增改内容较少：仅使用 `main.tsx`，通过弹框修改
- 增改内容复杂：同时使用 `main.tsx` 和 `edit.tsx`，使用独立页面编辑

```javascript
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
}

```

### 12.4 控制器组件 (controllers/main.tsx)

- 使用 React Hooks
- 采用 AppLayout 布局组件
- 集成 AuthComponent 权限控制
- 使用国际化 T 函数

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
  brandId: window.currentBrandId,
  showCount: 20,
};
interface IProps {}

const Main: FC<IProps> = observer(() => {
  const mainStore = useLocalStore(() => new MainStore());

  return (
    <Provider mainStore={mainStore}>
      <AppLayout loading={isLoading}>
        <AppLayout.Header title={T('品类结构')} menuDisplayMode="default" />
        <AppLayout.Filter>
          <Search onSearch={handleSearch} />
        </AppLayout.Filter>
        <AppLayout.Operations>
          <Pagination
            showQuickJumper
            showSizeChanger
            onShowSizeChange={onChangePage}
            defaultPageSize={pagination.showCount}
            current={pagination.currentPage}
            showTotal={(total) => {
              return `共${total}条`;
            }}
            total={pagination.totalResult}
            pageSizeOptions={['20', '50', '100', '500']}
            onChange={onChangePage}
            style={{ float: 'right', margin: '15px 5px' }}
          />
        </AppLayout.Operations>
        <AppLayout.Content style={{ marginTop: 10 }}>
          <MainTable data={listData}
          />
        </AppLayout.Content>
      </AppLayout>
    </Provider>
  );
});
export default Main;
```

#### 带路由参数的控制器组件 (controllers/edit.tsx)

当控制器需要从路由中获取参数时，需要使用`withRouter`包装组件，以确保路由参数能够正确传递。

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

interface EditProps extends RouteComponentProps<{ id: string }> {}

const Edit: FC<EditProps> = observer((props) => {
  const editStore = useLocalStore(() => new EditStore());
  const { items, isLoading } = editStore;

  useEffect(() => {
    // 从路由参数中获取 ID
    const { match } = props;
    const { id } = match.params;
    // 加载数据，传递 ID 参数
    editStore.getItems({ id });
  }, []);

  return (
    <Provider editStore={editStore}>
      <AppLayout loading={isLoading}>
        <AppLayout.Header style={{ borderBottom: '1px solid #e8e8e8' }} title={T('demo1')} />
        <AppLayout.Operations>
          <Button type="primary" onClick={handleSave}>
            保存
          </Button>
        </AppLayout.Operations>
        <AppLayout.Content>
          <EditTables value={items} onChange={(newItems) => editStore.setItems(newItems)} />
        </AppLayout.Content>
      </AppLayout>
    </Provider>
  );
});
// 使用 withRouter 确保路由参数能够正确传递
export default withRouter(Edit);
```

**注意事项**：

- 需要使用`withRouter`进行二次包装
- 从`props.match.params`中获取路由参数
- 可以根据实际需求在`useEffect`的依赖数组中添加参数，以实现参数变化时重新加载数据

````

### 12.5 视图组件 (components/main-table.tsx)
- 使用 BigTable 组件
- 实现列配置和操作按钮
- 支持国际化

```typescript
import React from 'react';
import { T } from '@dianplusjs/utils';
import { BigTable } from "@dianplusjs/dp-components";

import type {
    BigTableColumn,
} from '@dianplusjs/dp-components';

interface MainTableProps {
    data: any[];
    // 其他属性
}

const MainTable: React.FC<MainTableProps> = ({ data }) => {
    const columns: BigTableColumn[] = [
        {
            title: T('名称'),
            key: 'name',
            dataIndex: 'name',
            render: (text) => <div title={text}>{text}</div>
        },
        // 其他列
        {
            title: T('操作'),
            key: 'op',
            dataIndex: 'op',
            render: (text, record) => (
                <span>
                    {/* 操作按钮 */}
                </span>
            )
        }
    ];

    return <BigTable columns={columns} dataSource={data} />;
};

export default MainTable;
````

## 13. 特殊场景说明

对于简单的设置界面（如订单规则设置），可适度简化流程：

- 直接在主界面进行编辑
- 保存按钮放在主界面
- 无需严格遵循复杂的目录结构

## 14. 开发流程规范

1. **需求分析**：明确功能需求和技术方案
2. **学习规范**：完整学习相关模块的代码规范
3. **目录创建**：按照规范创建所需目录结构
4. **菜单配置**：在入口文件和HTML中配置新菜单
5. **代码实现**：按照规范编写代码
6. **权限配置**：为所有操作按钮配置权限
7. **测试验证**：确保功能正常且符合规范
8. **代码检查**：确保符合 ESLint 和 Prettier 规范
9. **一致性检查**：与现有代码风格保持一致

## 15. 禁止事项

1. 严禁修改私有仓库配置
2. 严禁使用未经过审批的第三方组件
3. 严禁违反目录结构和命名规范
4. 严禁将界面状态放在 logic 目录中管理
5. 严禁直接使用 Antd 组件替代 @dianplusjs/dp-components 组件
6. 严禁在代码中硬编码配置信息
7. 禁止引入项目外的依赖
8. 禁止修改项目配置文件（package.json, .eslintrc, .prettierrc 等）
9. 禁止使用不符合规范的命名方式
10. 禁止编写重复代码或冗余逻辑

## 注意事项

1. 所有文本内容必须使用国际化 T 函数包裹
2. 所有异步操作必须使用 asyncHandlerWrap 处理
3. 所有 API 调用必须通过 APIManager 统一管理
4. 所有权限控制必须使用 AuthComponent 组件
5. 所有状态管理必须使用 mobx的store 模式
6. 菜单ID（menuId）必须唯一且遵循数字编码规则
7. 父菜单ID（parentId）必须与模块ID一致
8. 新增菜单后需确保对应的功能模块已正确实现
9. 开发环境下需同步更新HTML中的模拟菜单数据

520| 请严格按照以上规范进行开发，确保代码质量和项目一致性。
