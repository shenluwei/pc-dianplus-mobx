---
  nav: 组件
  group: C-业务控件
  toc: content
  title: DjPrint 打印插件 - 详细文档
---

# DjPrint 店家打印插件 - 详细文档

## 1. 组件介绍

DjPrint 是一个功能强大的打印插件，主要用于吊牌打印功能，支持自定义模板、多SKU数据打印、打印预览等功能。该组件能够与店家打印服务进行交互，实现高质量的标签打印。

### 1.1 功能特性

- ✅ 支持自定义打印模板
- ✅ 多SKU数据批量打印
- ✅ 打印预览功能
- ✅ 自动检测打印机状态
- ✅ 支持多种打印内容类型（文字、图片、条码、二维码、线条）
- ✅ 适配不同操作系统（Windows、macOS）
- ✅ 支持不同芯片架构（x86、ARM）

## 2. 快速开始

### 2.1 安装

```bash
# 使用 npm
npm install @dianplusjs/dp-components

# 使用 yarn
yarn add @dianplusjs/dp-components
```

### 2.2 基本使用

```tsx
import React from 'react';
import { DjPrint } from '@dianplusjs/dp-components';

const App = () => {
  return (
    <DjPrint.TagButton
      skuDataSource={[
        { spuMerchantCode: '111', title: '商品1', printNum: 2, uniCode: 'code-1' },
        { spuMerchantCode: '222', title: '商品2', printNum: 1 },
      ]}
      templateData={{
        paper: { paperWidth: 50, paperHeight: 120, margin: 3, colNum: 2 },
        content: [
          {
            title: '商品名称',
            type: '文字',
            field: 'title',
            width: 170,
            height: 19,
            x: 5.4774169921875,
            y: 63.935791015625,
          },
          {
            title: '唯一码',
            type: '二维码',
            field: 'uniCode',
            width: 170.01,
            height: 120,
            x: 9.45135498046875,
            y: 293.6371765136719,
          },
        ],
      }}
    />
  );
};

export default App;
```

## 3. API 详细说明

### 3.1 TagButton 组件

| 参数          | 说明         | 类型   | 是否必填 | 默认值 |
| ------------- | ------------ | ------ | -------- | ------ |
| templateData  | 打印模板数据 | Object | 是       |        |
| skuDataSource | SKU 数据源   | Array  | 是       |        |
| style         | 按钮样式     | Object | 否       |        |

### 3.2 templateData 结构

| 参数    | 说明         | 类型   | 是否必填 |
| ------- | ------------ | ------ | -------- |
| paper   | 纸张设置     | Object | 是       |
| content | 打印内容列表 | Array  | 是       |

#### 3.2.1 paper 结构

| 参数            | 说明                                | 类型   | 默认值 |
| --------------- | ----------------------------------- | ------ | ------ |
| paperWidth      | 纸张宽度（mm）                      | number | 是     |
| paperHeight     | 纸张高度（mm）                      | number | 是     |
| rotate          | 旋转角度（0: 不旋转, 2: 旋转180度） | number | 0      |
| rowNum          | 行数（暂不支持多行）                | number | 1      |
| colNum          | 列数                                | number | 1      |
| spacing         | 间距（mm）                          | number | 0      |
| margin          | 边距（mm）                          | number | 0      |
| backgroundImage | 背景图片URL                         | string |        |

#### 3.2.2 content 结构

content 是一个数组，包含多种类型的打印元素，每种元素有不同的结构：

##### 3.2.2.1 文字类型

| 参数     | 说明                   | 类型   | 必填               |
| -------- | ---------------------- | ------ | ------------------ |
| title    | 标题                   | string | 是                 |
| type     | 类型                   | string | 是（固定为'文字'） |
| field    | 对应SKU数据的字段名    | string | 是                 |
| delimter | 标题与内容之间的分隔符 | string | 否                 |
| prefix   | 内容前缀               | string | 否                 |
| suffix   | 内容后缀               | string | 否                 |
| width    | 宽度（像素）           | number | 是                 |
| height   | 高度（像素）           | number | 是                 |
| x        | X坐标（像素）          | number | 是                 |
| y        | Y坐标（像素）          | number | 是                 |
| setStyle | 样式设置               | Object | 否                 |

##### 3.2.2.2 图片类型

| 参数    | 说明                | 类型   | 必填               |
| ------- | ------------------- | ------ | ------------------ |
| title   | 标题                | string | 否                 |
| type    | 类型                | string | 是（固定为'图片'） |
| content | 图片URL或base64数据 | string | 是                 |
| width   | 宽度（像素）        | number | 是                 |
| height  | 高度（像素）        | number | 是                 |
| x       | X坐标（像素）       | number | 是                 |
| y       | Y坐标（像素）       | number | 是                 |

##### 3.2.2.3 条码类型

| 参数        | 说明                                                  | 类型    | 必填               |
| ----------- | ----------------------------------------------------- | ------- | ------------------ |
| title       | 标题                                                  | string  | 是                 |
| type        | 类型                                                  | string  | 是（固定为'条码'） |
| field       | 对应SKU数据的字段名                                   | string  | 是                 |
| barcodeType | 条码类型（code128, code39, code93, ean13, ean8, msi） | string  | 否                 |
| width       | 宽度（像素）                                          | number  | 是                 |
| height      | 高度（像素）                                          | number  | 是                 |
| x           | X坐标（像素）                                         | number  | 是                 |
| y           | Y坐标（像素）                                         | number  | 是                 |
| hideTitle   | 是否隐藏标题                                          | boolean | 否                 |

##### 3.2.2.4 二维码类型

| 参数   | 说明                | 类型   | 必填                 |
| ------ | ------------------- | ------ | -------------------- |
| title  | 标题                | string | 是                   |
| type   | 类型                | string | 是（固定为'二维码'） |
| field  | 对应SKU数据的字段名 | string | 是                   |
| width  | 宽度（像素）        | number | 是                   |
| height | 高度（像素）        | number | 是                   |
| x      | X坐标（像素）       | number | 是                   |
| y      | Y坐标（像素）       | number | 是                   |

##### 3.2.2.5 线条类型

| 参数     | 说明                         | 类型   | 必填               |
| -------- | ---------------------------- | ------ | ------------------ |
| type     | 类型                         | string | 是（固定为'线条'） |
| width    | 宽度（像素）                 | number | 是                 |
| height   | 高度（像素）                 | number | 是                 |
| x        | X坐标（像素）                | number | 是                 |
| y        | Y坐标（像素）                | number | 是                 |
| x2       | 结束X坐标（像素）            | number | 是                 |
| y2       | 结束Y坐标（像素）            | number | 是                 |
| setStyle | 样式设置（颜色、线宽、线型） | Object | 否                 |

### 3.3 skuDataSource 结构

skuDataSource 是一个数组，每个元素代表一个SKU的数据：

| 参数        | 说明                                              | 类型   | 必填 |
| ----------- | ------------------------------------------------- | ------ | ---- |
| printNum    | 打印数量                                          | number | 是   |
| [fieldName] | 其他自定义字段，对应templateData.content中的field | any    | 是   |

## 4. 类型定义

### 4.1 TypeScript 类型

```typescript
// 纸张属性
interface PaperProps {
  rotate?: number;
  paperWidth: number;
  paperHeight: number;
  rowNum?: number;
  colNum?: number;
  spacing?: number;
  margin?: number;
  backgroundImage?: string;
}

// 模板数据
interface TemplateDataProps {
  paper: PaperProps;
  content: any[];
}

// SKU数据
interface SkuDataSourceProps {
  printNum?: number;
  [key: string]: any;
}

// 组件属性
interface TagButtonProps {
  templateData: TemplateDataProps;
  skuDataSource: SkuDataSourceProps[];
  style?: React.CSSProperties;
}
```

## 5. 打印流程

1. 用户点击打印按钮
2. 组件调用API获取打印机状态
3. 显示打印机选择弹窗
4. 用户选择打印机并点击打印或预览
5. 组件生成打印脚本
6. 调用打印服务进行打印或预览
7. 批量打印时自动处理多个SKU

## 6. 系统适配

组件会自动检测操作系统和架构，并提供相应的打印服务下载链接：

- **macOS**：
  - Intel芯片：提供x86-64安装包
  - M系列芯片：提供arm64安装包

- **Windows**：
  - Windows 7：提供32位安装包
  - Windows 10/11：提供64位和32位安装包

## 7. 常见问题

### 7.1 打印服务未安装或未启动

当打印服务未安装或未启动时，组件会显示错误提示弹窗，并提供相应的安装包下载链接。

### 7.2 打印机列表为空

请确保打印服务已正确安装并启动，且打印机已连接到电脑。

### 7.3 打印内容偏移

请检查模板设置中的纸张尺寸、边距、间距等参数是否正确。

### 7.4 批量打印速度慢

批量打印时，组件会为每个SKU添加500ms的延迟，以确保打印质量。

## 8. 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 9. 更新日志

### v1.0.0

- 初始版本
- 支持吊牌打印功能
- 支持多种打印内容类型
- 支持批量打印
- 支持打印预览

## 10. 贡献指南

如果您发现任何问题或有改进建议，欢迎提交Issue或Pull Request。

## 11. 许可证

MIT License
