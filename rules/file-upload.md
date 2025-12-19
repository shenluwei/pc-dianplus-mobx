# FileUpload 组件分析报告

## 1. 组件基本介绍

### 1.1 组件简介
FileUpload 是一个基于 Ant Design Upload 组件封装的增强版文件上传组件，提供了完整的文件上传解决方案。它将文件先上传到 OSS 临时路径，在正式提交时再将文件移至 OSS 正式目录，有效防止了未正式提交而一直往 OSS 上传文件的问题。

### 1.2 核心功能
- ✅ 支持多种文件类型上传
- ✅ 基于阿里云 OSS 的上传机制
- ✅ 临时路径存储，正式提交时迁移
- ✅ 支持批量上传
- ✅ 支持多种上传列表样式
- ✅ 支持拖拽上传
- ✅ 支持文件预览
- ✅ 支持自定义上传按钮
- ✅ 支持文件类型图标显示
- ✅ 支持国际化
- ✅ 支持装饰器模式

### 1.3 技术依赖
- React 组件库
- Ant Design 组件库
- @dianplusjs/utils 工具库
- 阿里云 OSS 存储
- blueimp-md5 哈希库

## 2. 组件结构

```
file-upload/
├── demo/                    # 示例代码
│   ├── create.tsx           # 使用装饰器的示例
│   └── index.tsx            # 基本用法示例
├── images/                  # 文件类型图标
│   ├── excel.jpeg           # Excel 文件图标
│   ├── file.jpg             # 通用文件图标
│   ├── pdf.jpg              # PDF 文件图标
│   ├── ppt.jpeg             # PPT 文件图标
│   ├── txt.jpeg             # TXT 文件图标
│   ├── word.jpeg            # Word 文件图标
│   └── zip.jpeg              # ZIP 文件图标
├── style/                   # 样式文件
│   └── index.less           # 主样式文件
├── file-collector.ts        # 文件收集器
├── file-type-icon.ts        # 文件类型图标处理
├── file-utils.ts            # 文件工具函数
├── index.md                 # 组件文档
└── index.tsx                # 组件实现
```

## 3. 核心功能详解

### 3.1 组件设计模式
FileUpload 组件采用了两种设计模式：
- **直接使用组件**：通过 `<FileUpload />` 组件直接使用
- **装饰器模式**：通过 `@FileUpload.create()` 装饰器和 `FileUpload.getUploadDecorator()` 方法使用

### 3.2 OSS 上传机制
组件使用阿里云 OSS 作为文件存储服务，上传流程如下：
1. 获取 OSS 签名配置
2. 直接上传文件到 OSS 临时路径
3. 正式提交时，调用确认接口将文件移至正式目录
4. 返回处理后的文件 URL

### 3.3 文件类型支持
组件支持多种文件类型，并为每种类型提供了对应的图标：
- Excel 文件
- PDF 文件
- PPT 文件
- TXT 文件
- Word 文件
- ZIP 文件
- 图片文件
- 通用文件

### 3.4 上传列表样式
组件提供了三种上传列表样式：
- **text**：文本列表样式
- **picture**：图片列表样式
- **picture-card**：图片卡片样式

### 3.5 拖拽上传支持
组件支持拖拽上传功能，通过 `isDragger` 属性开启。

### 3.6 文件收集器
组件使用 `file-collector.ts` 实现了文件收集功能，能够收集多个上传组件的文件列表，方便批量处理。

### 3.7 装饰器支持
组件提供了装饰器支持，通过 `@FileUpload.create()` 装饰器为组件注入 `fileUploadManager` 属性，提供 `getUploadDecorator` 方法。

## 4. API 详细说明

### 4.1 FileUpload 组件属性

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| group | 组别，用于关联上传按钮 | string | - |
| limit | 最大上传文件数 | number | 1 |
| buttonTitle | 按钮标题 | string | '上传文件' |
| module | 工程模块名，用于最后文件上传路径 | string | 'public' |
| listType | 列表样式 | 'text' \| 'picture' \| 'picture-card' | 'picture' |
| accept | 接受的文件类型 | string | '' |
| beforeUpload | 上传前回调函数 | (file: any) => any | - |
| onChange | 文件列表变化回调 | (files: any[]) => void | - |
| fileList | 文件列表 | any[] | [] |
| defaultFileList | 默认文件列表 | any[] | [] |
| children | 自定义上传按钮 | ReactNode | - |
| isDragger | 是否支持拖拽上传 | boolean | false |
| multiple | 是否支持多选文件 | boolean | false |
| className | 自定义类名 | string | - |

### 4.2 FileUpload.create() 装饰器

通过 `@FileUpload.create()` 装饰器的组件将会在组件中注入 `props.fileUploadManager` 属性：

```typescript
fileUploadManager: {
  getUploadDecorator: getUploadDecorator
}
```

### 4.3 FileUpload.getUploadDecorator() 方法

用于包装需要进行提交保存的按钮，监听相应的提交和校验事件，将文件移至 OSS 正式目录中，返回对应的文件路径。

| 参数 | 说明 | 类型 |
| --- | --- | --- |
| groups | 组别或组别数组 | string \| string[] |
| options | 上传装饰器配置 | UploadDecoratorOptions |

#### UploadDecoratorOptions

| 参数 | 说明 | 类型 |
| --- | --- | --- |
| validator | 验证函数 | (group: string, fileList: any[]) => boolean |
| onClick | 点击事件回调 | (task: Promise<{ [group: string]: string[] }>) => void |

## 5. 使用示例

### 5.1 基本用法

```tsx
import React, { useState } from 'react';
import { FileUpload } from '@dianplusjs/dp-components';

export default () => {
  const [fileList, setFileList] = useState<any[]>([]);
  return (
    <div>
      <FileUpload
        group="file"
        limit={10}
        listType="picture"
        onChange={setFileList}
        fileList={fileList}
      ></FileUpload>
    </div>
  );
};
```

### 5.2 带默认文件的用法

```tsx
import React, { useState } from 'react';
import { FileUpload } from '@dianplusjs/dp-components';

export default () => {
  const [fileList, setFileList] = useState<any[]>([
    'https://img.dianplus.cn/test/1/file1.pdf',
    'https://img.dianplus.cn/test/1/file2.png'
  ]);
  return (
    <div>
      <FileUpload
        group="file"
        limit={10}
        listType="picture"
        onChange={setFileList}
        fileList={fileList}
      ></FileUpload>
    </div>
  );
};
```

### 5.3 拖拽上传

```tsx
import React, { useState } from 'react';
import { FileUpload } from '@dianplusjs/dp-components';

export default () => {
  const [fileList, setFileList] = useState<any[]>([]);
  return (
    <div>
      <FileUpload
        group="file"
        limit={10}
        listType="picture"
        onChange={setFileList}
        fileList={fileList}
        isDragger={true}
      ></FileUpload>
    </div>
  );
};
```

### 5.4 使用 getUploadDecorator

```tsx
import React, { useState } from 'react';
import { Button } from 'antd';
import { FileUpload } from '@dianplusjs/dp-components';

export default () => {
  const [fileList, setFileList] = useState<any[]>([]);
  return (
    <div>
      <FileUpload
        group="file"
        limit={10}
        listType="picture"
        onChange={setFileList}
        fileList={fileList}
      ></FileUpload>
      
      <div style={{ marginTop: 20 }}>
        {FileUpload.getUploadDecorator(['file'], {
          onClick: (task) => {
            task
              .then((response) => {
                console.log(response);
              })
              .catch((err) => {
                console.error(err);
              });
          },
          validator: (group, fileList) => {
            // 验证文件
            return true;
          },
        })(<Button type="primary">提交</Button>)}
      </div>
    </div>
  );
};
```

### 5.5 使用装饰器模式

```tsx
import React, { useState } from 'react';
import { Button } from 'antd';
import { FileUpload } from '@dianplusjs/dp-components';

@FileUpload.create()
export default class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      fileList: []
    };
  }
  render() {
    return (
      <div>
        <FileUpload
          group="file"
          limit={10}
          listType="picture"
          onChange={this.setState.bind(this, { fileList: fileList })}
          fileList={this.state.fileList}
        ></FileUpload>
        
        <div style={{ marginTop: 20 }}>
          {this.props.fileUploadManager.getUploadDecorator(['file'], {
            onClick: (task) => {
              task
                .then((response) => {
                  console.log(response);
                })
                .catch((err) => {
                  console.error(err);
                });
            },
            validator: (group, fileList) => {
              // 验证文件
              return true;
            },
          })(<Button type="primary">提交</Button>)}
        </div>
      </div>
    );
  }
}
```

## 6. 组件工作流程

### 6.1 初始化流程
1. 组件初始化，获取 OSS 配置
2. 渲染上传组件
3. 如果提供了 `fileList` 或 `defaultFileList`，则渲染默认文件

### 6.2 文件上传流程
1. 用户点击上传按钮或拖拽文件
2. 组件检查文件大小和类型
3. 组件直接上传文件到阿里云 OSS 临时路径
4. 上传完成后，更新上传列表状态
5. 触发 `onChange` 回调

### 6.3 提交流程
1. 用户点击装饰器包装的提交按钮
2. 组件通过文件收集器收集所有文件
3. 调用验证函数验证文件
4. 调用确认接口，将文件从临时路径移至正式路径
5. 返回处理后的文件 URL
6. 触发 `onClick` 回调，返回处理结果

## 7. 技术实现细节

### 7.1 文件收集器
文件收集器用于收集多个上传组件的文件列表，实现代码如下：

```typescript
// file-collector.ts
class FileCollector {
  private collectors: Array<(id: string) => any[]> = [];

  add(collector: (id: string) => any[]) {
    this.collectors.push(collector);
  }

  remove(collector: (id: string) => any[]) {
    const index = this.collectors.indexOf(collector);
    if (index > -1) {
      this.collectors.splice(index, 1);
    }
  }

  collect(id: string): any[] {
    return this.collectors.reduce((pre, next) => {
      const files = next(id) || [];
      pre.push(...files);
      return pre;
    }, []);
  }
}
```

### 7.2 文件类型图标处理
组件根据文件类型自动生成图标，实现代码如下：

```typescript
// file-type-icon.ts
export function getFileIconByFileType(fileType: string): string {
  // 根据文件类型返回对应的图标 URL
}

export function getFileIconByUrl(url: string): string {
  // 根据文件 URL 返回对应的图标 URL
}
```

### 7.3 装饰器实现
组件的装饰器实现如下：

```typescript
// index.tsx
FileUpload.create = () => {
  return (target: any) => {
    return class extends Component {
      uuid: string = uuid();
      
      render() {
        return (
          <FileUploadContext.Provider value={{ dj_file_upload_instance_id: this.uuid }}>
            {React.createElement(
              target,
              Object.assign({}, this.props, {
                fileUploadManager: {
                  getUploadDecorator: this.getUploadDecorator,
                },
              }),
            )}
          </FileUploadContext.Provider>
        );
      }
      
      getUploadDecorator = (groups: string | string[], options: UploadDecoratorOptions) => {
        // 实现装饰器逻辑
      };
    };
  };
};
```

## 8. 注意事项

### 8.1 OSS 配置
确保项目配置了正确的 OSS 签名接口，组件会通过 `/rs/pic/base/signature` 获取 OSS 配置。

### 8.2 文件大小限制
组件默认没有设置文件大小限制，可通过 `beforeUpload` 属性自定义文件大小检查。

### 8.3 浏览器兼容性
组件支持现代浏览器，包括 Chrome 60+、Firefox 55+、Safari 12+、Edge 79+。

### 8.4 HTTPS 支持
组件会自动检测当前页面协议，如果是 HTTPS，会将 OSS 配置中的 endpoint 转换为 HTTPS。

### 8.5 临时文件清理
OSS 临时目录内的文件会在一定周期后被清理，因此建议及时提交文件。

## 9. 最佳实践

### 9.1 合理设置组别
根据业务需求合理设置 `group` 参数，确保文件能够正确关联和收集。

### 9.2 使用文件验证
在 `getUploadDecorator` 的 `validator` 函数中添加文件验证逻辑，确保上传的文件符合业务需求。

### 9.3 提供清晰的用户反馈
在上传过程中，提供清晰的用户反馈，如上传进度、成功/失败状态等。

### 9.4 合理设置最大上传数量
根据业务需求合理设置 `limit` 属性，避免用户上传过多文件。

### 9.5 处理上传后事件
使用 `onChange` 回调处理上传完成后的逻辑，如文件信息保存、预览等。

## 10. 扩展与定制

### 10.1 自定义文件图标
可以通过修改 `file-type-icon.ts` 文件扩展支持的文件类型图标。

### 10.2 扩展文件类型
可以通过修改 `file-utils.ts` 文件扩展支持的文件类型。

### 10.3 自定义上传逻辑
可以通过继承组件或修改源码自定义上传逻辑，如添加额外的上传参数、修改上传流程等。

### 10.4 自定义样式
可以通过覆盖 CSS 类来自定义组件样式，主要的 CSS 类包括：
- `.dj-file-upload` - 组件根类
- `.dj-file-upload-list-style` - 图片列表样式
- `.dp-upload-text` - 上传按钮文本

## 11. 总结

FileUpload 组件是一个功能强大、灵活易用的文件上传组件，提供了完整的文件上传解决方案。它基于 Ant Design Upload 组件封装，支持多种文件类型、OSS 上传、批量上传、自定义上传列表等功能，适用于各种文件上传场景。

通过合理使用 FileUpload 组件，可以快速实现高质量的文件上传功能，提高开发效率，提升用户体验。组件的装饰器模式和文件收集器功能使得它具有良好的扩展性和复用性，可以根据业务需求进行定制和扩展。

## 12. 参考资源

- [Ant Design Upload 组件文档](https://ant.design/components/upload/)
- [阿里云 OSS 文档](https://help.aliyun.com/product/31815.html)
- [@dianplusjs/utils 文档](https://www.npmjs.com/package/@dianplusjs/utils)