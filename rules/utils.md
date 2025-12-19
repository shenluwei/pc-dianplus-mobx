# 概览

当前 utils 库由原来的'fjs'和‘djmodules-utils’迁移而来，如遇到问题可参照之前的组件库源码

## 1. 简介

`@dianplusjs/utils` 是一个全面的工具库，为 dianplusjs 项目提供广泛的功能支持。它采用模块化架构，遵循函数式编程原则和现代 TypeScript 设计模式，确保代码的可维护性和可扩展性。

## 2. 核心特性

- **函数式编程支持**：基于 Ramda 库，提供丰富的函数式编程工具
- **模块化设计**：清晰的模块划分，便于按需引入和使用
- **TypeScript 支持**：完整的类型定义，确保类型安全
- **Promise 扩展**：增强的 Promise 功能，支持函数式编程
- **HTTP 工具集**：完整的 HTTP 请求管理，包括队列、错误处理和 Mock 支持
- **国际化支持**：集成 I18nManager，支持多语言环境
- **跨环境兼容**：支持浏览器和服务器端渲染

## 3. 模块结构

```
src/
├── address-utils/     # 地址解析工具
├── auth/              # 权限管理工具
├── commons/           # 通用工具函数
├── compress/          # 压缩解压工具
├── ctrl/              # 状态管理高阶组件
├── deep-equal/        # 深度比较工具
├── global/            # 全局变量访问
├── helper/            # 辅助工具集合
├── http/              # HTTP 请求管理
├── i18n/              # 国际化管理
├── lock/              # 锁机制实现
├── log4js/            # 日志工具
├── math-utils/        # 数学工具
├── mobx-react-ext/    # MobX React 扩展
├── model-decorator/   # 模型装饰器
├── query-string/      # 查询字符串处理
├── string-utils/      # 字符串处理工具
└── index.ts           # 主入口文件
```

## 4. 主要模块说明

### 4.1 Commons 模块

提供基础工具函数和 Promise 扩展：

```typescript
import { notUsedParams, uuid, prop, FjsPromise, DjReg } from '@dianplusjs/utils';

// 生成 UUID
const id = uuid();

// 安全获取对象属性
const name = prop('default', [null, undefined], 'user.name', userObj);

// 使用 FjsPromise 进行函数式编程
FjsPromise.resolve(42).map(x => x * 2).then(result => console.log(result));

// 使用正则验证
const isMobile = DjReg.regMobile('13800138000');
```

### 4.2 HTTP 模块

提供强大的 HTTP 请求管理功能：

```typescript
import { Http } from '@dianplusjs/utils';

// 使用柯里化的 GET 请求
const getUser = Http.get('/api/user');
getUser({ id: 123 }).then(response => console.log(response));

// 使用队列管理请求
const queue = Http.Queue.delayQueue(1000);
queue.enqueue(() => Http.get('/api/data'));
```

### 4.3 Helper 模块

提供丰富的辅助工具函数：

```typescript
import { Helper } from '@dianplusjs/utils';

// 类型转换
const num = Helper.toNumber('123.45', 0);

// 数组操作
const sum = Helper.arraySum([1, 2, 3, 4, 5]);

// 对象更新
const updatedObj = Helper.updateKeyValue(obj, 'name', 'newName');

// 验证
const isBlank = Helper.isBlanks('   ');
```

### 4.4 Auth 模块

提供权限管理功能：

```typescript
import { Auth } from '@dianplusjs/utils';

// 检查权限
const hasPermission = Auth.checkAuth('functionId');

// 使用高阶组件控制权限
const AuthButton = Auth.createHoc({ mode: 'disabled', functionId: 'buttonId' }, Button);
```

### 4.5 Compress 模块

提供数据压缩解压功能：

```typescript
import { Compress } from '@dianplusjs/utils';

// 压缩字符串
const compressed = Compress.in('large string data');

// 解压字符串
const decompressed = Compress.out(compressed);
```

### 4.6 Ctrl 模块

提供状态管理高阶组件：

```typescript
import { Ctrl } from '@dianplusjs/utils';

// 创建带状态管理的组件
const EnhancedComponent = Ctrl.createHoc({
  getInitState: () => ({ count: 0 }),
  actions: ({ dispatch }) => ({
    increment: () => dispatch(state => ({ ...state, count: state.count + 1 }))
  })
}, MyComponent);
```

## 5. 安装和使用

### 5.1 安装

```bash
npm install @dianplusjs/utils --save
```

### 5.2 引入和使用

```typescript
// 引入单个模块
import { Http, Helper } from '@dianplusjs/utils';

// 引入所有模块
import * as Utils from '@dianplusjs/utils';

// 使用示例
const result = Helper.toNumber('42');
```

## 6. 设计原则

1. **函数式编程**：大量使用柯里化、组合和不可变数据
2. **模块化设计**：清晰的模块划分，便于维护和扩展
3. **TypeScript 优先**：完整的类型定义，确保类型安全
4. **国际化支持**：内置 I18n 支持，便于多语言应用
5. **跨环境兼容**：支持浏览器和服务器端渲染
6. **高性能**：优化的实现，确保高效运行

## 7. 迁移说明

从旧版本迁移时请注意：

- 原 'fjs' 和 'djmodules-utils' 已合并为 '@dianplusjs/utils'
- 部分 API 可能有调整，请参考具体模块文档
- 所有异步操作现在返回 FjsPromise 而非原生 Promise

## 8. 贡献指南

欢迎提交 Issue 和 Pull Request！请遵循以下原则：

1. 确保所有测试通过
2. 遵循现有的代码风格
3. 添加适当的文档和注释
4. 提交前运行 lint 检查

## 9. 许可证

Apache License 2.0

## 10. 更新日志

请参考项目根目录下的 CHANGELOG.md 文件
