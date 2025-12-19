# DjExcel 组件文档

## 1. 组件概述

DjExcel 是一个功能强大的 Excel 导入导出组件，用于在 Dianplus 系统中实现 Excel 文件的上传、下载、导入和导出功能。该组件支持批量数据处理、任务状态监控、模板下载等功能，为用户提供了便捷的 Excel 数据交互体验。

### 主要功能

- **Excel 导出**：支持自定义表头、数据筛选、批量导出
- **Excel 导入**：支持模板下载、文件上传、数据校验、批量导入
- **任务管理**：实时监控导入导出任务状态
- **远程 API 交互**：与后端系统无缝集成

## 2. 目录结构

```
├── demo/                    # 示例代码目录
│   ├── export-basic.tsx     # 导出基本示例
│   ├── import-basic.tsx     # 导入基本示例
│   └── import-set-template.tsx  # 导入设置模板示例
├── export-button.tsx        # 导出按钮组件
├── export-modal.tsx         # 导出模态框组件
├── import-button.tsx        # 导入按钮组件
├── import-modal.tsx         # 导入模态框组件
├── index.md                 # 组件文档
├── index.ts                 # 组件入口文件
├── remote.ts                # 远程 API 调用封装
├── report-window.tsx        # 报告窗口组件
├── style/                   # 样式文件目录
│   └── index.less           # 主样式文件
├── task-window.tsx          # 任务窗口组件
└── util.ts                  # 工具函数
```

## 3. 核心组件

### 3.1 ExportButton

导出按钮组件，用于触发导出模态框。

```typescript
import { ExportButton } from './export-button';
```

**属性说明**：

| 属性名     | 类型             | 描述                     |
| ---------- | ---------------- | ------------------------ |
| excelProps | ExportModalProps | 导出模态框的参数配置     |
| children   | React.ReactNode  | 按钮显示内容，默认"导出" |
| ...rest    | any              | 其他按钮属性             |

### 3.2 ExportModal

导出模态框组件，用于配置和执行 Excel 导出任务。

```typescript
import { ExportModal } from './export-modal';
```

**属性说明**：

| 属性名  | 类型     | 描述               | 默认值      |
| ------- | -------- | ------------------ | ----------- |
| params  | object   | 导出参数配置       | 必填        |
| visible | boolean  | 控制模态框显示     | false       |
| title   | string   | 模态框标题         | "导出Excel" |
| onClose | function | 关闭模态框回调函数 | -           |

**params 属性结构**：

| 属性名  | 类型   | 描述                |
| ------- | ------ | ------------------- |
| bizType | string | 业务类型编码        |
| jobName | string | 任务名称            |
| titles  | string | Excel 表头 XML 配置 |
| ...rest | any    | 其他导出参数        |

### 3.3 ImportButton

导入按钮组件，用于触发导入模态框。

```typescript
import { ImportButton } from './import-button';
```

**属性说明**：

| 属性名     | 类型             | 描述                     |
| ---------- | ---------------- | ------------------------ |
| excelProps | ImportModalProps | 导入模态框的参数配置     |
| children   | React.ReactNode  | 按钮显示内容，默认"导入" |
| ...rest    | any              | 其他按钮属性             |

### 3.4 ImportModal

导入模态框组件，用于配置和执行 Excel 导入任务。

```typescript
import { ImportModal } from './import-modal';
```

**属性说明**：

| 属性名    | 类型            | 描述                     | 默认值      |
| --------- | --------------- | ------------------------ | ----------- |
| params    | object          | 导入参数配置             | 必填        |
| visible   | boolean         | 控制模态框显示           | false       |
| title     | string          | 模态框标题               | "导入Excel" |
| template  | string/function | 模板地址或获取模板的函数 | -           |
| check     | boolean         | 是否进行数据校验         | false       |
| errToStop | boolean         | 导入出错后是否终止任务   | -           |
| onClose   | function        | 关闭模态框回调函数       | -           |

**params 属性结构**：

| 属性名  | 类型   | 描述         |
| ------- | ------ | ------------ |
| bizType | string | 业务类型编码 |
| ...rest | any    | 其他导入参数 |

### 3.5 TaskWindow

任务窗口组件，用于显示和管理导出任务列表。

```typescript
import { TaskWindow } from './task-window';
```

**属性说明**：

| 属性名  | 类型   | 描述         |
| ------- | ------ | ------------ |
| bizType | string | 业务类型编码 |

### 3.6 ReportWindow

错误报告窗口组件，用于显示导入任务的错误报告。

```typescript
import { ReportWindow } from './report-window';
```

**属性说明**：

| 属性名       | 类型   | 描述       |
| ------------ | ------ | ---------- |
| jobId        | string | 任务ID     |
| failureCount | number | 失败记录数 |
| totalCount   | number | 总记录数   |

## 4. 工具函数

### 4.1 generateExcelXML

用于生成 Excel 表头的 XML 配置字符串。

```typescript
import { generateExcelXML } from './util';
```

**参数**：

| 参数名 | 类型        | 描述         |
| ------ | ----------- | ------------ |
| json   | ExcelItem[] | 表头配置数组 |

**ExcelItem 结构**：

```typescript
interface ExcelItem {
  key: string; // 数据字段名
  name: string; // 列标题
  required?: string; // 是否必填
  group?: boolean; // 是否为分组
  type?: number; // 数据类型
  width?: number | string; // 列宽度
  children?: ExcelItem[]; // 子列配置
  title?: string; // 自定义标题
  imageW?: number; // 图片宽度
  imageH?: number; // 图片高度
}
```

**返回值**：

- string: 生成的 Excel 表头 XML 配置字符串

## 5. 远程 API

Remote 模块封装了与后端的 API 交互，包括任务管理、模板获取、导入导出操作等。

```typescript
import { Remote } from './remote';
```

### 主要方法

| 方法名                | 描述             |
| --------------------- | ---------------- |
| getImportTemplatePath | 获取导入模板路径 |
| getList               | 获取任务列表     |
| getDetail             | 获取任务详情     |
| stopJob               | 停止任务         |
| getReport             | 获取任务报告     |
| addExportJob          | 添加导出任务     |
| addImportJob          | 添加导入任务     |
| runImportJob          | 运行导入任务     |
| delJob                | 删除任务         |
| signature             | 获取签名信息     |

## 6. 使用示例

### 6.1 基本导出示例

```typescript
import React from 'react';
import { DjExcel, BooleanTrigger } from '@dianplusjs/dp-components';

export default class App extends React.Component {
  render() {
    return (
      <div>
        <BooleanTrigger destroyOnClose>
          <a>点我导出</a>
          <DjExcel.ExportModal
            title={'导出员工'}
            params={{
              jobName: '导出员工',
              bizType: '13051',
              entId: '10029',
              userId: '100414',
              titles: DjExcel.generateExcelXML([
                { key: 'storageCode', name: '店仓编码' },
                { key: 'depCode', name: '部门编码' },
                { key: 'atom.jobNumber', name: '工号' },
                { key: 'atom.realName', name: '姓名' },
                { key: 'atom.mobilePhone', name: '手机号' },
                { key: 'typeDesc', name: '系统性质' },
                { key: 'roleName', name: '系统角色' },
                { key: 'statusDesc', name: '状态' },
                { key: 'spuImg', name: 'spu图片', imageW: 50, imageH: 50 },
              ]),
              queryContent: JSON.stringify({
                brandId: '10029',
                pageSize: 500,
              }),
            }}
          />
        </BooleanTrigger>
      </div>
    );
  }
}
```

### 6.2 基本导入示例

```typescript
import React from 'react';
import { DjExcel } from '@dianplusjs/dp-components';

export default class App extends React.Component {
  render() {
    return (
      <DjExcel.ImportButton
        style={{ marginLeft: 10 }}
        excelProps={{
          params: {
            entId: (window as any).currentBrandId || '10010',
            jobName: '搭配商品导入',
            bizType: '13145',
            userId: (window as any).userInfo?.accountId || '100864',
          },
        }}
      >
        导入
      </DjExcel.ImportButton>
    );
  }
}
```

## 7. 组件工作流程

### 7.1 导出流程

1. 用户点击导出按钮，触发 ExportModal 显示
2. 用户配置导出参数（如果需要）
3. 点击"添加导出任务"按钮
4. 系统调用后端 API 创建导出任务
5. 显示任务列表，用户可以查看任务状态
6. 任务完成后，用户可以下载导出的 Excel 文件

### 7.2 导入流程

1. 用户点击导入按钮，触发 ImportModal 显示
2. 用户可以选择下载导入模板
3. 用户上传 Excel 文件
4. 系统验证文件格式和内容
5. 用户选择导入方式（仅校验或直接导入）
6. 系统调用后端 API 创建导入任务
7. 显示导入进度和结果报告
8. 任务完成后，用户可以查看导入结果

## 8. 注意事项

1. 确保导入的 Excel 文件格式与模板一致，否则可能导致导入失败
2. 导出大量数据时，可能需要较长时间，请耐心等待
3. 导入导出任务状态可以在任务列表中查看
4. 如果遇到问题，请检查浏览器控制台的错误信息

## 9. 版本更新

- 支持 Excel 2007+ 格式
- 优化了大文件导入导出性能
- 增加了任务状态实时监控
- 支持自定义模板下载

## 10. 结语

DjExcel 组件为 Dianplus 系统提供了强大的 Excel 数据交互能力，简化了用户的工作流程，提高了数据处理效率。通过本文档，您可以了解到 DjExcel 的基本功能、API 接口和使用方法，希望对您有所帮助。
