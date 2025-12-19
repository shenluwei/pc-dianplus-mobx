---
  nav: 组件
  group: B-基础控件
  toc: content
  title: SearchForm 搜索条件
---

# SearchForm

搜索条件布局容器（简化版）

SearchForm 是基于 QueryForm 的封装，提供了更简洁的使用方式，内部已集成 QueryForm.create() 功能，用户无需手动应用装饰器。

## 基本用法

<code src="./demo/example.tsx"></code>

## API

### SearchFormProps

SearchForm 继承了 QueryForm 的所有属性，以下是常用属性：

| 名称            | 说明                                                    | 类型                                                | 默认值               |
| --------------- | ------------------------------------------------------- | --------------------------------------------------- | -------------------- |
| onQuery         | 点击查询，清空条件或者回车事件时调用                    | (params: any, queryType:'query' \| 'clear') => void | -                    |
| defaultCollapse | 用于控制初始是展开状态还是收缩状态                      | boolean                                             | 默认是收缩状态，true |
| collapse        | 用于控制展开状态还是收缩状态，优先级高于defaultCollapse | boolean                                             | 默认是收缩状态，true |
| compactQuery    | 是否压缩查询参数                                        | boolean                                             | true                 |
| allowCollapse   | 是否允许展开/收起                                       | boolean                                             | true                 |
| onCollapse      | 点击展开/收起                                           | onCollapse?: (collapse?: boolean) => void           | -                    |

### SearchForm.Item

| 名称                     | 说明                                                    | 类型                          | 默认值   |
| ------------------------ | ------------------------------------------------------- | ----------------------------- | -------- |
| label                    | 文字标签                                                | string                        | 必填     |
| labelWidth               | 文字标签宽度                                            | number                        | 非必填，不填写自动通过 label 计算 |
| contentWidth             | 内容宽度                                                | number                        | 必填     |
| colon                    | 用于控制是否拥有冒号分隔符                              | boolean                       | 默认 true，拥有分隔符             |
| **name**                 | 输入控件唯一标志（替代 getFieldDecorator 的 name 参数） | string                        | 非必填   |
| **initialValue**         | 控件的初始值                                            | any                           | -        |
| **rules**                | 验证规则                                                | Rule[]                        | -        |
| **getFieldDecoratorOptions** | getFieldDecorator 的其他选项                          | object                        | -        |

## 使用说明

### 1. 基本使用

SearchForm 内部已集成 QueryForm.create() 功能，用户无需手动应用装饰器：

```jsx | pure
import React from 'react';
import { SearchForm } from '@dianplusjs/dp-components';

class Example extends React.Component {
  handleQuery = (query, queryType) => {
    console.log('查询参数:', query);
    console.log('查询类型:', queryType);
  };

  render() {
    return (
      <SearchForm onQuery={this.handleQuery}>
        <SearchForm.Item label="商品" name="goodsId" initialValue="">
          <input placeholder="请输入商品" />
        </SearchForm.Item>
        <SearchForm.Item label="分类" name="categoryId" initialValue="">
          <input placeholder="请输入分类" />
        </SearchForm.Item>
      </SearchForm>
    );
  }
}

export default Example;
```

### 2. 使用验证规则

```jsx | pure
<SearchForm.Item
    label="状态"
    name="status"
    initialValue="active"
    getFieldDecoratorOptions={{
      rules: [{ required: true, message: '请选择状态' }]
    }}
  >
  <select>
    <option value="active">启用</option>
    <option value="inactive">禁用</option>
  </select>
</SearchForm.Item>
```

### 3. 访问表单方法

通过 this.props.queryForm 可以访问表单方法：

```jsx | pure
class Example extends React.Component {
  handleCustomAction = () => {
    // 获取表单值
    const formValues = this.props.queryForm.getFieldsValue();
    
    // 设置表单值
    this.props.queryForm.setFieldsValue({ goodsId: 'new-value' });
    
    // 重置表单
    this.props.queryForm.resetFields();
  };

  render() {
    return (
      <SearchForm onQuery={this.handleQuery}>
        {/* 表单字段 */}
      </SearchForm>
    );
  }
}
```

## 与 QueryForm 的区别

1. **简化用法**：SearchForm 内部已集成 QueryForm.create() 功能，用户无需手动应用装饰器
2. **简化字段定义**：可以直接在 SearchForm.Item 上设置 id 和 initialValue，无需手动调用 getFieldDecorator
3. **保持兼容性**：SearchForm 完全兼容 QueryForm 的所有 API

## 注意事项

1. SearchForm.Item 组件会自动将 id、initialValue 等属性传递给内部的 getFieldDecorator
2. 如果同时使用 id 和 getFieldDecoratorOptions.name，会以 id 为准
3. SearchForm 内部已经应用了 QueryForm.create()，所以不要再次在外部应用装饰器