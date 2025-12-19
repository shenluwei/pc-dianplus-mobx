# Easy 组件库使用指南

## 一、概述

`easy` 目录是一个封装了复杂业务逻辑的组件集合，旨在为开发者提供更简单的调用方式。这些组件主要是业务级别的选择器和查询组件，用于快速选择各种业务数据，如店仓、员工、商品、渠道等。

Easy组件库提供了一系列封装好的业务组件，简化了常用数据选择场景的开发，通过本指南，您可以了解各组件的基本用法和高级特性，快速上手使用这些组件。

## 二、目录结构

```
easy/
├── demo/              # 示例代码文件夹
│   ├── channel-select.jsx
│   ├── coupon-select.jsx
│   ├── goods-select.jsx
│   ├── goods-sku-select.jsx
│   ├── goods-skc-select.jsx
│   ├── hr-staff-select.jsx
│   ├── indicator-select.jsx
│   ├── staff-select.jsx
│   ├── storage-select.jsx
│   ├── store-select.jsx
│   └── supplier-select.jsx
├── index.md           # 组件文档
├── index.ts           # 组件导出
├── *.modal.tsx        # Modal组件实现
└── *-compound-query.tsx  # CompoundQuery组件实现
```

## 三、组件分类与功能

### 1. Modal组件（数据选择弹窗）

**作用**：提供统一风格的数据选择弹窗，支持单选/多选、搜索过滤、条件筛选等功能。

**主要组件**：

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

### 2. CompoundQuery组件（复合查询）

**作用**：同时提供模糊查找和弹框查询功能的复合查询组件。

**主要组件**：

- `ChannelCompoundQuery`：渠道复合查询
- `StorageCompoundQuery`：仓库复合查询
- `StoreCompoundQuery`：店铺复合查询
- `WarehouseCompoundQuery`：店仓复合查询
- `StaffCompoundQuery`：员工复合查询
- `HrStaffCompoundQuery`：HR员工复合查询
- `SupplierCompoundQuery`：供应商复合查询

## 四、核心设计理念

### 1. 统一的组件结构

所有Modal组件都基于以下核心组件构建：

- `ModalTable`：表格展示和选择功能
- `ModalSide`：侧边筛选条件面板
- `DataProvider`：数据管理和请求
- `ParamAdpater`：参数转换和适配

### 2. 一致的API设计

Modal组件共享相似的API：

- `value`：选中项ID
- `isMultiple`：是否支持多选
- `title`：弹窗标题
- `onOk`：确认选择事件
- `onCancel`：取消选择事件
- `queryConfig`：查询条件配置

### 3. 数据权限控制

支持通过`channelControl`等属性进行数据权限控制，确保用户只能看到授权范围内的数据。

### 4. 国际化支持

使用`T`函数进行文本翻译，支持多语言环境。

## 五、通用使用模式

### 5.1 基础导入方式

```javascript
import { Easy, Select } from '@dianplusjs/dp-components';

// 使用特定组件
const { ChannelModal, GoodsModal, WarehouseModal } = Easy;
```

### 5.2 两种使用方式

#### 5.2.1 直接控制可见性

```javascript
state = {
  value: null,
  visible: false,
};

// 渲染组件
<ChannelModal
  value={this.state.value}
  visible={this.state.visible}
  onOk={this.handleOk}
  onCancel={this.handleCancel}
/>

// 控制显示/隐藏
<a onClick={() => this.setState({ visible: true })}>打开选择器</a>
```

#### 5.2.2 使用Select.wrapModal包装

```javascript
// 单选模式
{
  Select.wrapModal({ style, placeholder: '请选择' })(
    <ChannelModal value={this.state.value} onOk={this.handleOk} />,
  );
}

// 多选模式
{
  Select.wrapModal({ style, placeholder: '请选择' })(
    <ChannelModal isMultiple value={this.state.value} onOk={this.handleOk} />,
  );
}
```

## 六、组件详细使用案例

### 6.1 渠道选择器 (ChannelModal)

#### 基本用法

```javascript
// 单选
{
  Select.wrapModal({ style, placeholder: '请选择渠道' })(
    <ChannelModal value={this.state.channelValue} onOk={this.handleChannelChange} />,
  );
}

// 多选
{
  Select.wrapModal({ style, placeholder: '请选择渠道' })(
    <ChannelModal isMultiple value={this.state.channelValues} onOk={this.handleChannelsChange} />,
  );
}
```

#### 条件设置

```javascript
{
  Select.wrapModal({ style, placeholder: '请选择渠道' })(
    <ChannelModal
      isMultiple
      value={this.state.channelValues}
      onOk={this.handleChannelsChange}
      queryConfig={{
        disabled: ['channelCode'],
        initValues: { channelName: '测试' },
      }}
    />,
  );
}
```

### 6.2 商品选择器 (GoodsModal)

#### 基本用法

```javascript
{
  Select.wrapModal({ style, placeholder: '请选择商品' })(
    <GoodsModal value={this.state.goodsValue} onOk={this.handleGoodsChange} />,
  );
}
```

### 6.3 SKU商品选择器 (GoodsSkuModal)

#### 基本用法

```javascript
{
  Select.wrapModal({ style, placeholder: '请选择SKU' })(
    <GoodsSkuModal value={this.state.skuValue} onOk={this.handleSkuChange} />,
  );
}
```

#### 多选模式

```javascript
{
  Select.wrapModal({ style, placeholder: '请选择SKU' })(
    <GoodsSkuModal isMultiple value={this.state.skuValues} onOk={this.handleSkuChange} />,
  );
}
```

### 6.4 员工选择器 (StaffModal)

#### 基本用法

```javascript
// 单选
{
  Select.wrapModal({ style, placeholder: '请选择员工' })(
    <StaffModal value={this.state.staffValue} onOk={this.handleStaffChange} />,
  );
}

// 多选
{
  Select.wrapModal({ style, placeholder: '请选择员工' })(
    <StaffModal isMultiple value={this.state.staffValues} onOk={this.handleStaffChange} />,
  );
}
```

### 6.5 门店选择器 (StoreModal)

#### 基本用法

```javascript
// 单选
{
  Select.wrapModal({ style, placeholder: '请选择门店' })(
    <StoreModal value={this.state.storeValue} onOk={this.handleStoreChange} />,
  );
}

// 多选
{
  Select.wrapModal({ style, placeholder: '请选择门店' })(
    <StoreModal isMultiple value={this.state.storeValues} onOk={this.handleStoreChange} />,
  );
}
```

### 6.6 店仓选择器 (WarehouseModal)

#### 基本用法

```javascript
// 单选
{
  Select.wrapModal({ style, placeholder: '请选择店仓' })(
    <WarehouseModal value={this.state.warehouseValue} onOk={this.handleWarehouseChange} />,
  );
}

// 多选
{
  Select.wrapModal({ style, placeholder: '请选择店仓' })(
    <WarehouseModal
      isMultiple
      value={this.state.warehouseValues}
      onOk={this.handleWarehouseChange}
    />,
  );
}
```

#### 查询条件配置

```javascript
{
  Select.wrapModal({ style, placeholder: '请选择店仓' })(
    <WarehouseModal
      isMultiple
      value={this.state.warehouseValues}
      onOk={this.handleWarehouseChange}
      queryConfig={{
        disabled: ['warehouseName'],
        initValues: { warehouseCode: 'WH' },
      }}
    />,
  );
}
```

### 6.7 款色选择器 (GoodsSkcModal)

#### 基本用法

```javascript
// 单选
{
  Select.wrapModal({ style, placeholder: '请选择款色' })(
    <GoodsSkcModal value={this.state.skcValue} onOk={this.handleSkcChange} />,
  );
}

// 多选
{
  Select.wrapModal({ style, placeholder: '请选择款色' })(
    <GoodsSkcModal isMultiple value={this.state.skcValues} onOk={this.handleSkcChange} />,
  );
}
```

### 6.8 指标选择器 (IndicatorModal)

#### 基本用法

```javascript
// 单选
{
  Select.wrapModal({ style, placeholder: '请选择指标' })(
    <IndicatorModal
      value={this.state.indicatorValue}
      onOk={this.handleIndicatorChange}
      title="自定义指标选择器"
    />,
  );
}

// 多选
{
  Select.wrapModal({ style, placeholder: '请选择指标' })(
    <IndicatorModal
      isMultiple
      value={this.state.indicatorValues}
      onOk={this.handleIndicatorChange}
    />,
  );
}
```

### 6.9 HR员工选择器 (HrStaffModal)

#### 基本用法

```javascript
// 单选
<HrStaffModal
  value={this.state.value}
  visible={this.state.visible}
  onOk={this.handleOk}
  onCancel={this.handleCancel}
  lazy
/>;

// 多选默认选中
{
  Select.wrapModal({ style, placeholder: '请选择HR员工' })(
    <HrStaffModal isMultiple value={['100414']} onOk={this.handleOk} />,
  );
}
```

### 6.10 仓库选择器 (StorageModal)

#### 基本用法

```javascript
// 单选
<StorageModal
  value={this.state.value}
  visible={this.state.visible}
  onOk={this.handleOk}
  onCancel={this.handleCancel}
  lazy
/>;

// 多选
{
  Select.wrapModal({ style, placeholder: '请选择仓库' })(
    <StorageModal isMultiple value={this.state.values} onOk={this.handleOk} />,
  );
}
```

#### Form集成

```javascript
<Form ref={this.formRef}>
  <Form.Item label="多选表单" name="storage" initialValue={[]}>
    {Select.wrapModal({ style, placeholder: '请选择' })(<StorageModal isMultiple />)}
  </Form.Item>
  <Form.Item label="单选表单" name="singleStorage" initialValue={null}>
    {Select.wrapModal({ style, placeholder: '请选择' })(<StorageModal outSource />)}
  </Form.Item>
</Form>
```

### 6.11 供应商选择器 (SupplierModal)

#### 基本用法

```javascript
// 单选
<SupplierModal
  value={this.state.value}
  visible={this.state.visible}
  onOk={this.handleOk}
  onCancel={this.handleCancel}
  lazy
/>;

// 多选
{
  Select.wrapModal({ style, placeholder: '请选择供应商' })(
    <SupplierModal isMultiple value={this.state.values} onOk={this.handleOk} />,
  );
}
```

#### 自定义查询条件

```javascript
{
  Select.wrapModal({ style, placeholder: '请选择供应商' })(
    <SupplierModal
      isMultiple
      value={this.state.values}
      onOk={this.handleOk}
      queryConfig={{
        disabled: ['supplierNameLike'],
        initValues: { supplierNameLike: '1111' },
      }}
    />,
  );
}
```

#### 自定义数据源

```javascript
// 创建自定义数据源
const MaterialDS = DataProvider.createFactory({
  url: '/rs/corp/enums/get_enums',
  method: 'GET',
  queryAdapter: (params) => {
    return { enumName: 'CorpSupplierTypeEnum', ...params };
  },
  resultAdapter: (params) => {
    const list = util.safeProp(params, 'data', []);
    return list
      .map((item) => ({ ...item, id: item.code, name: item.desc }))
      .filter((item) => item.code === 3 || item.code === 8);
  },
});

// 使用自定义数据源
{
  Select.wrapModal({ style, placeholder: '请选择供应商' })(
    <SupplierModal
      isMultiple
      value={this.state.values}
      onOk={this.handleOk}
      queryConfig={{
        initValues: { supplierTypes: '3,8' },
        dataSources: {
          supplierTypes: new MaterialDS(),
        },
      }}
    />,
  );
}
```

### 6.12 CompoundQuery组件使用

```jsx
import { ChannelCompoundQuery } from '@dianplusjs/dp-components/easy';

function MyComponent() {
  const [selectedChannel, setSelectedChannel] = useState(null);

  const handleChange = (selected) => {
    setSelectedChannel(selected);
  };

  return (
    <ChannelCompoundQuery value={selectedChannel} onChange={handleChange} channelControl="xxx" />
  );
}
```

### 6.13 联想模态模式（Select.KeySelect）

**联想模态模式**是一种结合了输入联想和模态选择的复合组件，通过`Select.KeySelect`实现。它允许用户在输入框中进行模糊搜索，同时提供模态弹窗进行更精确的选择。

#### 基本用法

```javascript
<Select.KeySelect
  lazy
  search
  dataSource={DataProvider.find('ModalTable').create('warehouse')}
  style={{ width: 300 }}
  placeholder={'请选择店仓'}
>
  <StorageModal />
</Select.KeySelect>
```

#### 供应商选择示例

```javascript
<Select.KeySelect
  allowClear
  placeholder={'请选择供应商'}
  dataSource={DataProvider.find('ModalTable')
    .create('supplierSensitiveCodeName')
    .setExtraParams({ isAuth: true })}
>
  <SupplierSensitiveModal />
</Select.KeySelect>
```

#### Form集成

```javascript
<Form ref={this.formRef}>
  <Form.Item label="店仓选择" name="warehouse" rules={[{ required: true, message: '请选择店仓' }]}>
    <Select.KeySelect
      lazy
      search
      dataSource={DataProvider.find('ModalTable').create('warehouse')}
      style={{ width: 300 }}
      placeholder={'请选择店仓'}
    >
      <StorageModal />
    </Select.KeySelect>
  </Form.Item>
</Form>
```

**主要特性**：

- 支持输入联想搜索
- 提供模态弹窗进行精确选择
- 支持Form表单集成和验证
- 可配置lazy、search、allowClear等属性
- 通过dataSource配置数据源

## 七、高级特性

### 7.1 懒加载 (lazy属性)

```javascript
<HrStaffModal
  value={this.state.value}
  visible={this.state.visible}
  onOk={this.handleOk}
  onCancel={this.handleCancel}
  lazy // 启用懒加载，弹窗打开时才加载数据
/>
```

### 7.2 清除功能 (allowClear)

```javascript
{
  Select.wrapModal({ style, placeholder: '请选择', allowClear: true })(
    <ChannelModal value={this.state.value} onOk={this.handleOk} />,
  );
}
```

### 7.3 触发器配置 (trigger)

```javascript
{
  Select.wrapModal({ style, placeholder: '请选择', trigger: 'onOk' })(
    <StorageModal isMultiple value={this.state.values} onOk={this.handleOk} />,
  );
}
```

### 7.4 自定义初始值

```javascript
// 默认选中项
state = {
  value: ['100414'], // 员工ID
};

// 使用默认值
{
  Select.wrapModal({ style, placeholder: '请选择' })(
    <HrStaffModal isMultiple value={this.state.value} onOk={this.handleOk} />,
  );
}
```

## 八、API文档

### 8.1 Modal组件通用API

| 属性           | 类型                            | 说明             | 默认值               |
| -------------- | ------------------------------- | ---------------- | -------------------- |
| value          | string \| string[] \| null      | 选中项ID         | -                    |
| isMultiple     | boolean                         | 是否支持多选     | false                |
| title          | string                          | 弹窗标题         | 不同组件有不同默认值 |
| onOk           | (selectedIds: string[]) => void | 确认选择事件     | -                    |
| onCancel       | () => void                      | 取消选择事件     | -                    |
| queryConfig    | object                          | 查询条件配置     | -                    |
| channelControl | string                          | 渠道控制数据权限 | -                    |
| visible        | boolean                         | 弹窗显示状态     | false                |

### 8.2 CompoundQuery组件通用API

| 属性           | 类型                                    | 说明           | 默认值 |
| -------------- | --------------------------------------- | -------------- | ------ |
| value          | string \| any[] \| object               | 选中项         | -      |
| onChange       | (selected: any, ...args: any[]) => void | 选中项变化事件 | -      |
| channelControl | string                                  | 渠道权限控制   | -      |

## 九、组件特性对比

| 组件名称       | 主要功能   | 特色属性    | 适用场景       |
| -------------- | ---------- | ----------- | -------------- |
| ChannelModal   | 渠道选择   | queryConfig | 选择销售渠道   |
| CouponModal    | 优惠券选择 | -           | 选择优惠券     |
| GoodsModal     | 商品选择   | -           | 选择商品       |
| GoodsSkuModal  | SKU选择    | -           | 选择商品SKU    |
| GoodsSkcModal  | 款色选择   | -           | 选择商品款色   |
| HrStaffModal   | HR员工选择 | lazy        | 选择HR系统员工 |
| IndicatorModal | 指标选择   | title       | 选择业务指标   |
| StaffModal     | 员工选择   | -           | 选择内部员工   |
| StorageModal   | 仓库选择   | outSource   | 选择仓库       |
| StoreModal     | 门店选择   | -           | 选择门店       |
| SupplierModal  | 供应商选择 | dataSources | 选择供应商     |
| WarehouseModal | 店仓选择   | -           | 选择店仓       |

## 十、组件列表

| 组件名称               | 主要功能       | 适用场景                     |
| ---------------------- | -------------- | ---------------------------- |
| WarehouseModal         | 店仓选择       | 涉及店仓数据选择的场景       |
| StoreModal             | 店铺选择       | 仅选择店铺数据的场景         |
| StorageModal           | 仓库选择       | 仅选择仓库数据的场景         |
| StaffModal             | 员工选择       | 涉及员工数据选择的场景       |
| HrStaffModal           | HR员工选择     | 人力资源相关的员工选择       |
| ChannelModal           | 渠道选择       | 涉及渠道数据选择的场景       |
| SupplierModal          | 供应商选择     | 涉及供应商数据选择的场景     |
| SupplierSensitiveModal | 敏感供应商选择 | 涉及敏感供应商数据选择的场景 |
| GoodsModal             | 商品选择       | 涉及商品数据选择的场景       |
| GoodsSkuModal          | 商品SKU选择    | 涉及商品SKU数据选择的场景    |
| GoodsSkcModal          | 商品SKC选择    | 涉及商品SKC数据选择的场景    |
| CouponModal            | 优惠券选择     | 涉及优惠券数据选择的场景     |
| IndicatorModal         | 指标选择       | 涉及指标数据选择的场景       |
| ChannelCompoundQuery   | 渠道复合查询   | 渠道数据的快速查询和选择     |
| StorageCompoundQuery   | 仓库复合查询   | 仓库数据的快速查询和选择     |
| StoreCompoundQuery     | 店铺复合查询   | 店铺数据的快速查询和选择     |
| WarehouseCompoundQuery | 店仓复合查询   | 店仓数据的快速查询和选择     |
| StaffCompoundQuery     | 员工复合查询   | 员工数据的快速查询和选择     |
| HrStaffCompoundQuery   | HR员工复合查询 | HR员工数据的快速查询和选择   |
| SupplierCompoundQuery  | 供应商复合查询 | 供应商数据的快速查询和选择   |

## 十一、最佳实践

### 11.1 性能优化

1. **使用lazy属性**：对于数据量较大的组件，启用懒加载减少初始加载时间
2. **合理设置queryConfig**：禁用不必要的查询字段，减少用户操作复杂度
3. **避免频繁渲染**：使用shouldComponentUpdate或React.memo优化组件渲染

### 11.2 用户体验

1. **提供清晰的placeholder**：帮助用户理解选择器的用途
2. **使用allowClear**：允许用户方便地清除已选值
3. **合理设置初始值**：对于常用选项，提供默认值减少用户操作

### 11.3 表单集成

1. **与Form组件配合使用**：利用Form.Item进行表单验证和值绑定
2. **设置合适的name属性**：确保表单提交时能正确获取值
3. **处理初始值**：通过initialValue设置表单初始选择项

## 十二、常见问题及解决方案

### 12.1 组件不显示

**问题**：点击打开按钮后组件不显示

**解决方案**：

- 检查visible属性是否正确设置
- 确认组件是否正确导入
- 检查是否有样式问题导致组件被隐藏

### 12.2 数据加载失败

**问题**：组件打开后没有数据显示

**解决方案**：

- 检查网络连接是否正常
- 确认API权限是否正确
- 查看浏览器控制台是否有错误信息

### 12.3 选择后不触发onOk

**问题**：选择数据后点击确定按钮不触发回调

**解决方案**：

- 确认onOk属性是否正确绑定
- 检查组件是否被正确包装
- 查看是否有事件冒泡导致的问题

## 十三、代码规范

1. **统一命名**：组件变量名使用驼峰命名法
2. **状态管理**：使用class组件的state或React Hooks管理组件状态
3. **事件处理**：使用箭头函数或bind绑定this
4. **代码注释**：为复杂配置添加注释说明

## 十四、应用场景

这些组件适用于需要快速选择业务数据的场景，如：

- 订单管理中的商品选择
- 库存管理中的店仓选择
- 员工管理中的人员选择
- 促销活动中的优惠券选择
- 数据分析中的指标选择

通过使用这些预封装的组件，开发者可以大大减少重复代码，提高开发效率，同时保证应用界面的一致性和用户体验的统一性。
