# Pic 组件学习指南

## 1. 组件概述

### 1.1 组件简介

Pic 组件是一个功能强大的图片选择和上传组件，提供了完整的图片空间管理功能。它允许用户从现有的图片空间中选择图片，或者上传新的图片，支持图片分类、搜索、多选等功能。

### 1.2 核心功能

- ✅ 图片空间浏览和选择
- ✅ 图片上传功能
- ✅ 图片分类管理
- ✅ 图片搜索
- ✅ 图片多选和数量限制
- ✅ 上传后自动选择
- ✅ 支持多种图片格式
- ✅ 支持大文件上传（最大100MB）
- ✅ 图片预览功能

### 1.3 技术依赖

- React 组件库
- Ant Design 组件库
- plupload 上传库
- 阿里云 OSS 存储

## 2. 组件结构

```
pic/
├── demo/                    # 示例代码
│   ├── basic.tsx           # 基本用法示例
│   └── tab-select.tsx       # 优先上传使用示例
├── style/                   # 样式文件
│   └── PicChoice.css        # 图片选择器样式
├── index.md                 # 组件文档
├── index.ts                 # 组件导出
├── pic-catalog.tsx          # 图片分类组件
├── pic-choice-form.tsx      # 表单图片选择组件
├── pic-choice-windows.tsx   # 图片选择弹窗组件
├── pic-show-block.tsx       # 图片展示块组件
├── pic-upload.tsx           # 图片上传组件
├── remote.ts               # API 调用封装
└── upload.tsx              # 上传组件
```

## 3. 核心组件详解

### 3.1 PicChoiceWindows 组件

#### 3.1.1 组件功能

图片选择弹窗组件，是整个 Pic 组件的核心，提供了图片空间浏览、上传和选择的完整功能。

#### 3.1.2 API 详细说明

| 参数                | 说明                                       | 类型                                           | 默认值        |
| ------------------- | ------------------------------------------ | ---------------------------------------------- | ------------- |
| visible             | 对话框是否可见                             | boolean                                        | false         |
| hidePicModal        | 隐藏弹窗的回调函数                         | () => void                                     | -             |
| onChoice            | 图片选择完成后的回调函数                   | (choicePics: any, selectedPics: any[]) => void | -             |
| maxNum              | 最大选择数量                               | number                                         | 1             |
| showPromptly        | 是否立即调用获取图片接口                   | boolean                                        | false         |
| selectedAfterUpload | 上传后是否自动选择图片                     | boolean                                        | false         |
| defaultTabKey       | 默认显示的标签页（1:图片空间, 2:上传图片） | '1' \| '2'                                     | '1'           |
| getContainer        | 指定 Modal 挂载的节点                      | any                                            | document.body |

#### 3.1.3 使用示例

```tsx
import React, { useState } from 'react';
import { Button } from 'antd';
import { Pic } from '@dianplusjs/dp-components';

export default () => {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <Button onClick={() => setVisible(true)}>选择图片</Button>
      <Pic.PicChoiceWindows
        visible={visible}
        hidePicModal={() => setVisible(false)}
        onChoice={(choicePics, selectedPics) => {
          console.log('选择的图片对象:', choicePics);
          console.log('选择的图片数组:', selectedPics);
        }}
        maxNum={5} // 最多选择5张图片
        selectedAfterUpload={true} // 上传后自动选择
        defaultTabKey={'2'} // 默认显示上传标签页
      />
    </div>
  );
};
```

### 3.2 PicCatalog 组件

#### 3.2.1 组件功能

图片分类目录组件，用于展示和管理图片分类，支持分类搜索和选择。

#### 3.2.2 API 详细说明

| 参数            | 说明                | 类型                                |
| --------------- | ------------------- | ----------------------------------- |
| selectedCatId   | 当前选中的分类 ID   | React.Key                           |
| expandedKeys    | 展开的分类 ID 列表  | React.Key[]                         |
| onExpandCatalog | 分类展开/收起的回调 | (expandedKeys: React.Key[]) => void |
| setDefaultCat   | 设置默认分类的回调  | (obj: any) => void                  |
| onLoad          | 分类加载完成的回调  | (obj: any) => void                  |
| onSelect        | 分类选择的回调      | (value: any) => void                |

### 3.3 PicShowBlock 组件

#### 3.3.1 组件功能

图片展示块组件，用于展示单个图片，支持选择和删除操作。

#### 3.3.2 API 详细说明

| 参数        | 说明           | 类型                                                           |
| ----------- | -------------- | -------------------------------------------------------------- |
| picId       | 图片 ID        | string                                                         |
| originalUrl | 图片原始 URL   | string                                                         |
| url         | 图片展示 URL   | string                                                         |
| picName     | 图片名称       | string                                                         |
| checked     | 是否被选中     | boolean                                                        |
| deleteable  | 是否可删除     | boolean                                                        |
| picWidth    | 图片宽度       | number                                                         |
| picHeight   | 图片高度       | number                                                         |
| onClick     | 点击图片的回调 | (picId: string, originalUrl: string, checked: boolean) => void |
| onDelete    | 删除图片的回调 | () => void                                                     |

### 3.4 PicUpload 组件

#### 3.4.1 组件功能

图片上传组件，用于上传新图片到图片空间，支持阿里云 OSS 上传。

#### 3.4.2 API 详细说明

| 参数                | 说明                | 类型                                |
| ------------------- | ------------------- | ----------------------------------- |
| selectedCatId       | 当前选中的分类 ID   | React.Key                           |
| expandedKeys        | 展开的分类 ID 列表  | React.Key[]                         |
| selectedCatData     | 当前选中的分类数据  | any                                 |
| onExpandCatalog     | 分类展开/收起的回调 | (expandedKeys: React.Key[]) => void |
| setDefaultCat       | 设置默认分类的回调  | (obj: any) => void                  |
| onCatalogSelect     | 分类选择的回调      | (value: any) => void                |
| onDelete            | 删除图片的回调      | (value: any) => void                |
| onSelect            | 选择图片的回调      | (value: any) => void                |
| handleSelectPic     | 处理选择图片的回调  | (value: any) => void                |
| maxNum              | 最大选择数量        | number                              |
| selectedAfterUpload | 上传后是否自动选择  | boolean                             |

## 4. 组件工作流程

### 4.1 图片选择流程

1. 用户点击"选择图片"按钮
2. 图片选择弹窗打开，默认显示"图片空间"标签页
3. 用户可以通过分类目录浏览图片，或使用搜索功能查找特定图片
4. 用户可以选择一张或多张图片（根据 maxNum 限制）
5. 用户点击"确定"按钮，触发 onChoice 回调，返回选择的图片
6. 弹窗关闭

### 4.2 图片上传流程

1. 用户在图片选择弹窗中切换到"上传图片"标签页
2. 用户选择要上传的图片文件
3. 图片上传到阿里云 OSS 存储
4. 上传完成后，图片信息保存到图片空间
5. 如果 selectedAfterUpload 为 true，上传的图片会自动被选中
6. 用户可以选择上传的图片，或继续上传更多图片
7. 用户点击"确定"按钮，返回选择的图片

## 5. 常见使用场景

### 5.1 基本图片选择

```tsx
<Pic.PicChoiceWindows
  visible={visible}
  hidePicModal={() => setVisible(false)}
  onChoice={(choicePics, selectedPics) => {
    console.log(choicePics, selectedPics);
  }}
/>
```

### 5.2 限制选择数量

```tsx
<Pic.PicChoiceWindows
  visible={visible}
  hidePicModal={() => setVisible(false)}
  onChoice={(choicePics, selectedPics) => {
    console.log(choicePics, selectedPics);
  }}
  maxNum={3} // 最多选择3张图片
/>
```

### 5.3 优先使用上传功能

```tsx
<Pic.PicChoiceWindows
  visible={visible}
  hidePicModal={() => setVisible(false)}
  onChoice={(choicePics, selectedPics) => {
    console.log(choicePics, selectedPics);
  }}
  defaultTabKey={'2'} // 默认显示上传标签页
  selectedAfterUpload={true} // 上传后自动选择
/>
```

## 6. 技术实现细节

### 6.1 上传实现

- 使用 plupload 库处理文件上传
- 支持多种上传方式：html5, flash, silverlight, html4
- 上传到阿里云 OSS 存储
- 支持大文件上传（最大100MB）
- 支持多种图片格式：jpg, jpeg, gif, bmp, png, svg, ico

### 6.2 图片空间管理

- 支持图片分类管理
- 支持图片搜索
- 支持图片排序（按上传时间、图片大小、图片名称）
- 支持图片分页

### 6.3 组件通信

- 使用 React 上下文（Context）进行组件间通信
- 使用回调函数处理组件间数据传递
- 使用状态管理控制组件显示和隐藏

## 7. 注意事项

### 7.1 依赖配置

使用该组件之前，请确保在项目的 index.html 中引入了 plupload 的 js 文件：

```html
<script
  src="https://file.dianplus.cn/assets/globals/plupload-master/js/plupload.full.min.js"
  type="text/javascript"
></script>
```

### 7.2 权限问题

确保当前用户有足够的权限访问图片空间和上传图片

### 7.3 性能优化

- 图片加载使用了分页机制，默认每页显示35张图片
- 图片预览使用了压缩后的 URL，减少网络请求
- 上传过程中显示进度条，提升用户体验

### 7.4 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 8. 最佳实践

### 8.1 合理设置 maxNum

根据业务需求合理设置最大选择数量，避免用户选择过多图片导致性能问题

### 8.2 使用 selectedAfterUpload

对于以上传为主的场景，建议设置 selectedAfterUpload 为 true，提升用户体验

### 8.3 处理返回数据

在 onChoice 回调中，合理处理返回的图片数据，根据业务需求选择使用 choicePics 对象或 selectedPics 数组

### 8.4 提供清晰的用户反馈

在图片选择和上传过程中，提供清晰的用户反馈，如加载状态、上传进度等

## 9. 扩展与定制

### 9.1 自定义样式

可以通过覆盖 CSS 类来自定义组件样式，主要的 CSS 类包括：

- `.imgShow` - 图片展示块
- `.imgShowChecked` - 选中状态的图片展示块
- `.imgShowName` - 图片名称
- `.imgShowDel` - 删除按钮
- `.checkedIcon` - 选中图标

### 9.2 扩展功能

可以通过继承组件或修改源码来扩展组件功能，如：

- 添加更多图片格式支持
- 自定义上传逻辑
- 添加图片编辑功能
- 集成第三方图片服务

## 10. 总结

Pic 组件是一个功能完整、易于使用的图片选择和上传组件，适用于各种需要图片管理的场景。它提供了丰富的功能和灵活的配置选项，可以满足不同业务需求。通过学习本指南，你应该能够快速上手并熟练使用 Pic 组件，为你的应用添加强大的图片管理功能。

## 11. 参考资源

- [Ant Design 官方文档](https://ant.design/)
- [plupload 官方文档](https://www.plupload.com/)
- [阿里云 OSS 文档](https://help.aliyun.com/product/31815.html)

---

通过本指南，你已经了解了 Pic 组件的核心功能、API、使用场景和最佳实践。现在，你可以开始在你的项目中使用这个强大的图片管理组件了！
