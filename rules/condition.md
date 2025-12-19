# Condition组件分析报告

## 1. 组件基本介绍

Condition是一个通用的综合条件组件，用于构建和编辑复杂的条件逻辑，支持条件的嵌套组合，适用于各种需要条件过滤的场景。

## 2. 组件结构

```
condition/
├── ctrls/
│   ├── logic-button.tsx    # 条件编辑按钮组件
│   ├── logic-input.tsx     # 条件编辑核心组件
│   └── logic-modal.tsx     # 条件编辑弹窗组件
├── datas/
│   ├── config.js           # 配置文件
│   └── datasource.js       # 数据源文件
├── demo/
│   └── index.tsx           # 示例文件
├── formula/
│   ├── FormulaEdit/        # 公式编辑组件
│   └── formula-input.js    # 公式输入组件
├── modal/
│   ├── images/             # 图片资源
│   ├── index.less          # 样式文件
│   └── index.tsx           # 模态框组件
├── index.md               # 文档
├── index.tsx              # 组件入口
└── style.less             # 样式文件
```

## 3. 核心功能

- 条件逻辑的可视化编辑
- 支持复杂的条件嵌套组合
- 支持多种条件类型和操作符
- 提供便捷的条件编辑入口
- 支持条件的保存和加载

## 4. 组件组成

### 4.1 LogicButton

- 用于触发条件编辑弹窗
- 显示当前条件状态（"设置条件"或"编辑条件"）
- 支持悬停预览条件内容

### 4.2 LogicModal

- 条件编辑的弹窗容器
- 基于Dialog组件实现
- 提供确认和取消按钮
- 处理条件的保存和取消

### 4.3 LogicInput

- 条件编辑的核心组件
- 用于构建条件逻辑树
- 支持添加、删除、修改条件
- 支持条件的嵌套组合

## 5. API列表

### 5.1 组件导出

```typescript
export default {
  LogicButton, // 条件编辑按钮
  LogicModal, // 条件编辑弹窗
  LogicInput, // 条件编辑核心组件
  getConfig, // 获取配置方法
  setting, // 设置方法
};
```

### 5.2 LogicButton Props

| 参数          | 说明               | 类型                   | 默认值 |
| ------------- | ------------------ | ---------------------- | ------ |
| veidooTypes   | veidoo类型         | string                 | -      |
| orgIds        | 组织ID列表         | any[]                  | -      |
| url           | 数据源URL          | any                    | -      |
| value         | 当前条件值         | any                    | -      |
| style         | 样式               | any                    | -      |
| excludes      | 排除的字段列表     | any[] \| undefined     | -      |
| excludePrefix | 排除的字段前缀列表 | any[] \| undefined     | -      |
| onChange      | 条件变化回调       | (value: any[]) => void | -      |

### 5.3 LogicModal Props

| 参数          | 说明               | 类型                   | 默认值 |
| ------------- | ------------------ | ---------------------- | ------ |
| veidooTypes   | veidoo类型         | string                 | -      |
| excludes      | 排除的字段列表     | any[] \| undefined     | -      |
| excludePrefix | 排除的字段前缀列表 | any[] \| undefined     | -      |
| orgIds        | 组织ID列表         | any[]                  | -      |
| style         | 样式               | any                    | -      |
| url           | 数据源URL          | any                    | -      |
| content       | 初始条件内容       | any                    | -      |
| visible       | 是否可见           | boolean                | false  |
| onClose       | 关闭回调           | () => void             | -      |
| onOk          | 确认回调           | (value: any[]) => void | -      |

## 6. 数据结构

条件数据结构是一个树形结构，每个节点包含以下字段：

```json
{
  "fieldCode": "and", // 字段编码
  "fieldName": "且", // 字段名称
  "logicType": 1, // 逻辑类型
  "itemType": 0, // 项目类型
  "valueType": 0, // 值类型
  "values": [], // 值列表
  "children": [] // 子条件列表
}
```

## 7. 使用示例

```tsx
// LogicButton用法
<LogicButton
  value={this.state.condition}
  onChange={(content) => {
    this.setState({ condition: content });
  }}
/>

// LogicModal用法
<LogicModal
  visible={this.state.visible}
  content={this.state.condition}
  onClose={() => {
    this.setState({ visible: false });
  }}
  onOk={(content) => {
    this.setState({ visible: false, condition: content });
  }}
/>
```

## 8. 技术亮点

- 可视化的条件编辑界面，降低用户使用门槛
- 支持复杂的条件嵌套组合，满足各种业务场景
- 组件化设计，易于集成和扩展
- 支持多种条件类型和操作符
- 提供便捷的条件编辑入口

## 9. 注意事项

- 条件数据结构较为复杂，需要仔细理解
- 组件依赖Dialog组件，确保正确引入
- 条件编辑逻辑较为复杂，需要仔细测试
- 支持通过URL获取数据源，需要确保数据源格式正确
- 组件目前文档较为简单，需要参考源码理解详细用法
