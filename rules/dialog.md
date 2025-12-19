# Dialog组件分析报告

## 1. 组件基本介绍

Dialog是一个可拖动的模态对话框组件，用于替代antd的Modal，增加了拖动功能，提供了更灵活的交互体验。

## 2. 组件结构

```
dialog/
├── demo/
│   ├── dialog.tsx          # 基本用法示例
│   └── force-render.tsx    # 强制渲染示例
├── react-modal/            # 底层Modal实现
│   ├── components/
│   │   ├── Modal.tsx       # Modal组件
│   │   └── ModalPortal.tsx # Portal实现
│   ├── helpers/            # 辅助函数
│   │   ├── ariaAppHider.ts
│   │   ├── classList.ts
│   │   ├── focusManager.ts
│   │   ├── safeHTMLElement.ts
│   │   ├── scopeTab.ts
│   │   └── tabbable.ts
│   └── index.tsx           # react-modal入口
├── style/
│   ├── index.js
│   └── style.less         # 样式文件
├── index.md               # 文档
└── index.tsx              # 组件入口
```

## 3. 核心功能

- 模态对话框展示
- 支持拖拽功能
- 提供静态方法（confirm、error、warning、info、success）
- 支持键盘ESC关闭
- 支持点击遮罩关闭
- 支持自定义标题、内容、底部按钮
- 支持垂直居中展示
- 支持销毁式关闭

## 4. 组件实现

- 基于`react-draggable`实现拖拽功能
- 基于自定义的`react-modal`实现模态框底层逻辑
- 使用`Portal`技术将模态框挂载到指定容器
- 支持React 16+的`createPortal`和旧版本的兼容
- 处理了焦点管理、无障碍访问等细节

## 5. API列表

| 参数              | 说明                                                                                   | 类型                                                | 默认值              |
| ----------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------- |
| afterClose        | Modal 完全关闭后的回调                                                                 | function                                            | 无                  |
| bodyStyle         | Modal body 样式                                                                        | object                                              | {}                  |
| cancelText        | 取消按钮文字                                                                           | string\|ReactNode                                   | 取消                |
| centered          | 垂直居中展示 Modal                                                                     | Boolean                                             | `false`             |
| closable          | 是否显示右上角的关闭按钮                                                               | boolean                                             | true                |
| confirmLoading    | 确定按钮 loading                                                                       | boolean                                             | 无                  |
| destroyOnClose    | Modal 关闭时是否销毁                                                                   | boolean                                             | false               |
| footer            | 底部内容，当不需要默认底部按钮时，可以设为 `footer={null}`                             | string\|ReactNode                                   | 确定取消按钮        |
| forceRender       | 暂时不支持                                                                             | -                                                   | -                   |
| getContainer      | 指定 Modal 挂载的 HTML 节点                                                            | (instance): HTMLElement                             | () => document.body |
| keyboard          | 是否支持键盘 esc 关闭                                                                  | boolean                                             | true                |
| mask              | 是否展示遮罩                                                                           | Boolean                                             | true                |
| maskClosable      | 点击蒙层是否允许关闭                                                                   | boolean                                             | true                |
| maskStyle         | 遮罩样式                                                                               | object                                              | {}                  |
| okText            | 确认按钮文字                                                                           | string\|ReactNode                                   | 确定                |
| okType            | 确认按钮类型                                                                           | string                                              | primary             |
| okButtonProps     | ok 按钮 props                                                                          | [ButtonProps](http://ant.design/components/button/) | -                   |
| cancelButtonProps | cancel 按钮 props                                                                      | [ButtonProps](http://ant.design/components/button/) | -                   |
| style             | 可用于设置浮层的样式，调整浮层位置等                                                   | object                                              | -                   |
| title             | 标题                                                                                   | string\|ReactNode                                   | 无                  |
| visible           | 对话框是否可见                                                                         | boolean                                             | 无                  |
| open              | 对话框是否可见                                                                         | boolean                                             | 无                  |
| width             | 宽度                                                                                   | string\|number                                      | 520                 |
| wrapClassName     | 对话框外层容器的类名                                                                   | string                                              | -                   |
| zIndex            | 设置 Modal 的 `z-index`                                                                | Number                                              | 1000                |
| onCancel          | 点击遮罩层或右上角叉或取消按钮的回调                                                   | function(e,close)                                   | 无                  |
| onOk              | 点击确定回调 `回调函数如果定义为(e,close)=>{},将不再自动关闭，调用 close 函数才会关闭` | function(e,close )                                  | 无                  |

## 6. 静态方法

- `Modal.confirm(props)` - 确认对话框
- `Modal.error(props)` - 错误对话框
- `Modal.warning(props)` - 警告对话框
- `Modal.info(props)` - 信息对话框
- `Modal.success(props)` - 成功对话框
- `Modal.warn(props)` - 警告对话框（别名）

## 7. 使用示例

```tsx
// 基本用法
<Dialog open={this.state.visible} title="我是一个标题" onCancel={this.onCancel} onOk={this.onOk}>
  <div>我是一个Dialog</div>
</Dialog>;

// 静态方法用法
Dialog.confirm({
  title: '确认',
  content: <div>这是一个确认框</div>,
  onOk: () => {
    return Promise.reject();
  },
  onCancel: (e, close) => {
    close();
    return Promise.reject();
  },
});
```

## 8. 技术亮点

- 支持拖拽功能，提升用户体验
- 基于Portal技术，确保正确的DOM层级
- 处理了焦点管理和无障碍访问
- 支持React 16+和旧版本兼容
- 提供了丰富的API和静态方法
- 支持自定义样式和主题

## 9. 注意事项

- 默认关闭后状态不会自动清空，如果希望每次打开都是新内容，请设置 `destroyOnClose`
- 拖拽功能依赖`react-draggable`库
- 底层使用自定义的react-modal实现，而非antd的Modal
- 支持两种触发显示的方式：`visible`和`open`属性
