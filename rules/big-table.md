# BigTable 组件学习文档

## 1. 组件概述

BigTable 是一个功能强大的高性能表格组件，基于 React 开发，提供了丰富的表格操作功能，包括列拖拽、列过滤、排序、行选择、行高调整等。该组件专为处理大数据量而设计，支持虚拟滚动和高效渲染。

## 2. 目录结构

```
big-table/
├── Table.tsx              # 主组件文件
├── big-table.tsx          # 内部表格实现
├── demo/                  # 示例代码
├── handler/               # 处理函数（如导出、导入等）
├── hooks/                 # 自定义钩子
├── index.less             # 样式文件
├── index.md               # 文档文件
├── index.tsx              # 组件入口
├── type.ts                # 类型定义
└── README.md              # 学习文档（当前文件）
```

## 3. 核心文件说明

### 3.1 type.ts

定义了组件的核心类型和接口，包括：
- BigTableProps：组件的主要属性接口
- TableColumn：列配置接口
- RowSelection：行选择配置接口
- TableOptions：组件选项配置

### 3.2 Table.tsx

主组件文件，整合了各种钩子功能，包括：
- 列拖拽功能
- 操作菜单
- 过滤功能
- 列包装
- 列标题处理
- 行选择
- 排序功能

### 3.3 hooks/

包含各种自定义钩子，实现组件的不同功能：
- useDragColumn：列拖拽
- useOperateMenu：操作菜单
- useFilter：过滤功能
- useColumnWrap：列包装
- useColumnTitle：列标题处理
- useSelection：行选择
- useSorter：排序功能

## 4. 组件 API

### 4.1 BigTableProps

| 属性 | 类型 | 描述 |
|------|------|------|
| rowKey | (rowData: T, rowIndex: number) => any | 行数据的主键生成函数 |
| onTableChange | (filters?: Record<string, FilterValuesOutput>, sorters?: SortedValue) => void | 表格数据变化回调 |
| onRow | (record: T, index: number) => React.HTMLAttributes<any> | 行选择信息（支持单击和双击事件） |
| onHeaderRow | (columns: TableColumn<T>[], index: number) => React.HTMLAttributes<any> | 表头行选择信息 |
| onRowResize | (rowHeights: Record<string, number>) => void | 行高调整回调 |
| rowSelection | RowSelection<T> | 行选择配置 |
| options | TableOptions | 表格选项配置 |
| onTableColumnDragEnd | (sourceKey: string, targetKey: string) => void | 表头列拖拽结束回调 |
| dataSource | T[] | 表格数据源 |
| columns | TableColumn<T>[] | 表格列配置 |
| filteredValues | Record<string, FilterValuesOutput> | 已筛选值 |
| filterFormat | (filteredValues: FilterValuesOutput, item: T) => boolean | 过滤函数 |
| onColumnFixed | (left: string[], right: string[]) => void | 列固定回调 |
| onColumnResize | (columnWidths: Record<string, number>) => void | 列宽调整回调 |
| componentEd | () => void | 加载完毕回调 |
| handleRowSizeChange | (rowHeights: Record<string, number>) => void | 行高改变回调 |

### 4.2 TableColumn

| 属性 | 类型 | 描述 |
|------|------|------|
| fixed | 'left' \| 'right' | 列固定方向 |
| filterEnabled | boolean | 是否启用过滤 |
| sortEnabled | boolean | 是否启用排序 |
| filterIcon | React.ReactNode \| ((props: any) => React.ReactNode) | 过滤图标自定义 |
| filterDataType | FilterDataTypeEnum \| keyof typeof FilterDataTypeEnum | 过滤数据类型 |
| filterOptions | {label: string, value: string, disabled?: boolean}[] | 过滤下拉列表数据 |
| filterDropdown | React.ReactNode \| ((props: CustomFilterDropdownProps) => React.ReactNode) | 过滤展示下拉内容自定义 |
| copyFun | (text: any, record: any, index: number, cell: PivotCell) => string \| number \| null \| undefined | 拷贝数据方法 |

### 4.3 TableOptions

| 属性 | 类型 | 描述 |
|------|------|------|
| tableHeadDragEnabled | boolean | 是否启用表头列拖拽 |
| tableHeadOperateMenuEnabled | boolean | 是否启用表头操作下拉 |
| tableHeadFilterEnabled | boolean | 是否启用表头列过滤 |
| tableHeadSorterEnabled | boolean | 是否启用表头列排序 |
| tableDataSourceTotalIsFilter | boolean | 表格数据行小计合计是否参与过滤 |

## 5. 基本用法

### 5.1 安装

```bash
npm install @dianplusjs/dp-components
```

### 5.2 简单示例

```tsx
import React, { useRef } from 'react';
import { BigTable } from '@dianplusjs/dp-components';

// 模拟数据源
const generateDataSource = (count) => {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      rowKey: i,
      a: `${i}区`,
      b: `${i + 1}店`,
      c: i + 1,
      d: new Date().toLocaleDateString(),
    });
  }
  return data;
};

export default () => {
  const bigTableRef = useRef<any>(null);

  return (
    <div style={{ width: '100%', height: 500 }}>
      <BigTable
        ref={bigTableRef}
        rowKey={(row, index) => row.rowKey}
        options={{
          hoverColEnable: false,
          hoverRowEnable: false,
          cellSelectEnabled: false,
          showChecked: false,
          frozen: {
            rowCount: 1,
          },
        }}
        dataSource={generateDataSource(100)}
        columns={[
          {
            key: 'a',
            title: '区域',
            dataIndex: ['a'],
            sortEnabled: false,
            filterEnabled: false,
          },
          {
            key: 'b',
            title: '店铺',
            dataIndex: ['b'],
            sortEnabled: false,
            filterEnabled: false,
            width: 160,
          },
          {
            key: 'c',
            title: '销售额',
            dataIndex: ['c'],
            sortEnabled: true,
            filterEnabled: true,
          },
          {
            key: 'd',
            title: '日期',
            dataIndex: ['d'],
            sortEnabled: true,
            filterEnabled: true,
          },
        ]}
      />
    </div>
  );
};
```

## 6. 核心功能详解

### 6.1 列拖拽

支持通过拖拽调整列的顺序，需要在 options 中启用：

```tsx
options={{
  tableHeadDragEnabled: true,
}}
onTableColumnDragEnd={(sourceKey, targetKey) => {
  console.log('列拖拽结束：', sourceKey, targetKey);
}}
```

### 6.2 列过滤

支持多种数据类型的过滤，包括文本、数字、日期范围和枚举：

```tsx
columns={[
  {
    key: 'c',
    title: '销售额',
    dataIndex: ['c'],
    filterEnabled: true,
    filterDataType: 'NUMBER',
  },
  {
    key: 'd',
    title: '日期',
    dataIndex: ['d'],
    filterEnabled: true,
    filterDataType: 'DATE_RANGE',
  },
]}
onTableChange={(filters) => {
  console.log('过滤条件变化：', filters);
}}
```

### 6.3 排序功能

支持单列排序：

```tsx
columns={[
  {
    key: 'c',
    title: '销售额',
    dataIndex: ['c'],
    sortEnabled: true,
  },
]}
onTableChange={(filters, sorters) => {
  console.log('排序条件变化：', sorters);
}}
```

### 6.4 行选择

支持单选和多选：

```tsx
rowSelection={{
  type: 'checkbox',
  selectedRowKeys: [],
  onChange: (selectedRowKeys, selectedRows) => {
    console.log('选中行变化：', selectedRowKeys, selectedRows);
  },
}}
```

### 6.5 列固定

支持左右列固定：

```tsx
columns={[
  {
    key: 'a',
    title: '区域',
    dataIndex: ['a'],
    fixed: 'left',
  },
  {
    key: 'b',
    title: '店铺',
    dataIndex: ['b'],
    fixed: 'left',
  },
  // 其他列...
  {
    key: 'action',
    title: '操作',
    dataIndex: ['action'],
    fixed: 'right',
  },
]}
onColumnFixed={(left, right) => {
  console.log('固定列变化：', left, right);
}}
```

## 7. 高级功能

### 7.1 自定义渲染

支持自定义单元格渲染：

```tsx
columns={[
  {
    key: 'c',
    title: '销售额',
    dataIndex: ['c'],
    render: (value, record, rowIndex) => {
      return (
        <div style={{ color: value > 100 ? 'red' : 'green' }}>
          {value}
        </div>
      );
    },
  },
]}
```

### 7.2 编辑功能

支持单元格编辑：

```tsx
columns={[
  {
    key: 'c',
    title: '销售额',
    dataIndex: ['c'],
    editable: true,
    editRender: (value, record, rowIndex) => {
      return <input type="number" value={value} onChange={(e) => handleEdit(record, 'c', e.target.value)} />;
    },
  },
]}
```

### 7.3 导出功能

支持表格数据导出：

```tsx
const bigTableRef = useRef<any>(null);

const handleExport = () => {
  bigTableRef.current?.exportToExcel();
};

// ...
<button onClick={handleExport}>导出Excel</button>
<BigTable ref={bigTableRef} {...props} />
```

## 8. 性能优化

- **虚拟滚动**：只渲染可见区域的行和列，提高大数据量下的性能
- **批量更新**：使用批量更新机制减少不必要的重新渲染
- **缓存机制**：缓存计算结果，避免重复计算
- **懒加载**：支持数据懒加载，逐步加载大数据集

## 9. 常见问题与解决方案

### 9.1 大数据量渲染性能问题

**问题**：当数据量超过10000行时，表格渲染变慢。

**解决方案**：
1. 启用虚拟滚动（默认启用）
2. 减少不必要的列和行
3. 避免在 render 函数中进行复杂计算
4. 使用懒加载机制逐步加载数据

### 9.2 列宽调整不生效

**问题**：调整列宽后，表格布局没有更新。

**解决方案**：
1. 确保设置了 `onColumnResize` 回调
2. 检查是否有样式覆盖了列宽设置
3. 尝试在调整后手动触发组件更新

### 9.3 过滤功能不工作

**问题**：设置了过滤条件但数据没有过滤。

**解决方案**：
1. 确保 `filterEnabled` 设置为 true
2. 检查 `filterDataType` 是否正确设置
3. 确保数据类型与过滤类型匹配
4. 检查是否自定义了 `filterFormat` 函数并正确实现

## 10. 内部实现细节

### 10.1 自定义钩子实现

#### 10.1.1 useDragColumn

使用 @dnd-kit 库实现列拖拽功能：
- 支持鼠标拖拽列标题调整顺序
- 提供拖拽动画和视觉反馈
- 支持左右拖拽方向检测

```typescript
// 核心实现逻辑
const useDragColumn = ({ columns, onDragEnd, options }) => {
  // 使用 @dnd-kit 实现拖拽功能
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 300,
        tolerance: 5
      },
    })
  );

  // 处理拖拽结束事件
  const handleDragEnd = (event: DragEndEvent) => {
    if (event.over?.id === event.active.id) return;
    onDragEnd(event.active.id as string, event.over?.id as string);
  };

  // 转换列配置，添加拖拽功能
  const transformColumns = useCallback((cols: Column[]) => {
    if (options.tableHeadDragEnabled) {
      return injectDragTitle({ innerColumns: cols });
    }
    return cols;
  }, []);

  return { transformColumns, renderColTitlesCellsWrap };
};
```

#### 10.1.2 useFilter

实现列过滤功能：
- 支持多种数据类型过滤（文本、数字、日期范围、枚举）
- 提供过滤下拉菜单组件
- 支持自定义过滤逻辑

```typescript
// 核心实现逻辑
const useFilter = (props: UseFilterParams) => {
  const { columns, options, onFilterChange, dataSource } = props;
  const [filteredValues, setFilteredValues] = useState<Record<string, FilterValuesOutput>>();

  // 转换列配置，添加过滤功能
  const transformColumns = useCallback((cols: Column[]) => {
    if (options.tableHeadFilterEnabled) {
      return injectFilter({ innerColumns: cols });
    }
    return cols;
  }, [filteredValues, dataSource]);

  // 处理过滤条件变化
  const handleOk = (column: Column, filterValues: FilterValuesOutput) => {
    const newFilteredValues = { ...filteredValues };
    // 更新过滤条件
    setFilteredValues(newFilteredValues);
    onFilterChange(newFilteredValues);
  };

  return { transformColumns, filteredValues };
};
```

#### 10.1.3 useSorter

实现排序功能：
- 支持升序和降序排序
- 提供排序指示器
- 支持点击切换排序方向

```typescript
// 核心实现逻辑
const useSorter = ({ columns, options, onSortChange }) => {
  const [sortedValue, setSortedValue] = useState<SortedValue>();

  // 处理排序点击事件
  const handleSortClick = useCallback((column: Column) => {
    // 切换排序方向
    const newDirection = /* 计算新的排序方向 */;
    const newValue = { key: newDirection ? column.key : '', direction: newDirection };
    onSortChange?.(newValue);
    setSortedValue(newValue);
  }, [onSortChange, sortedValue]);

  // 转换列配置，添加排序功能
  const transformColumns = useCallback((cols: Column[]) => {
    return options.tableHeadSorterEnabled 
      ? injectSorter({ innerColumns: cols }) 
      : cols;
  }, [sortedValue]);

  return { transformColumns, sortedValue };
};
```

### 10.2 组件组合模式

BigTable 组件使用组合模式将各个功能模块组合在一起：

```typescript
// Table.tsx 中的组合逻辑
const formatColumns = useMemo(() => {
  return compose(
    transformDragColumns,
    transformColumnWrapColumns,
    transformFilterColumns,
    transformSorterColumns,
    transformOperateMenuColumns,
    transformColumnTitleColumns
  )(baseColumns);
}, [/* 依赖项 */]);
```

这种组合模式的优点：
- 功能模块解耦，便于维护和扩展
- 可以灵活启用或禁用特定功能
- 各模块之间通过明确的接口通信

## 11. 总结

BigTable 组件是一个功能丰富、性能优秀的表格组件，适用于各种复杂的表格场景。通过本文的学习，您应该能够：

1. 理解 BigTable 组件的核心架构和目录结构
2. 掌握组件的基本用法和 API
3. 使用组件的各种功能，如列拖拽、过滤、排序等
4. 了解性能优化技巧和常见问题的解决方案
5. 理解组件内部核心钩子的实现原理

要深入学习，可以参考 `demo/` 目录下的各种示例代码，了解不同功能的具体实现方式，也可以查看 `hooks/` 目录下的自定义钩子源码，了解组件的内部实现细节。