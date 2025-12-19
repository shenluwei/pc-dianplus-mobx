# Payment 组件分析报告

## 1. 组件基本介绍

Payment是一个支付组件，提供了完整的支付解决方案，支持多种支付方式和支付场景，适用于各种需要支付功能的业务场景，如电商订单支付、线下收银等。

## 2. 组件结构

```
payment/
├── style/
│   └── index.css           # 样式文件
├── computer-payment.tsx    # 电脑支付组件
├── index.md                # 文档
├── index.tsx               # 组件入口
├── input-code.tsx          # 输入支付码组件
├── pay-error.tsx           # 支付错误组件
├── pay-fail.tsx            # 支付失败组件
├── pay-success.tsx         # 支付成功组件
├── payment.tsx             # 核心支付组件
├── paymenting.tsx          # 支付中组件
├── sys-error.tsx           # 系统错误组件
└── type.ts                 # 类型定义
```

## 3. 核心功能

- 支持多种支付场景（PC_POS、MIS_POS、CLOUD_POS）
- 支持多种支付方式（现金、微信、支付宝、储值卡、礼品卡、现金券等）
- 支持聚合支付
- 支持支付码输入
- 支持支付状态管理
- 支持支付结果展示
- 支持语音播报（POS场景）

## 4. 组件导出

```typescript
// index.tsx
export default Payment;
```

## 5. 核心组件分析

### 5.1 Payment 核心组件

**功能定位**：支付组件的核心，负责支付流程的整体管理和状态控制。

**技术实现**：

- 基于React Class组件实现
- 使用State管理支付流程状态
- 支持多种支付场景切换
- 处理支付请求和响应

**核心状态**：

```typescript
export interface PaymentState {
  verify: boolean; // 是否要校验用户
  isVerify: boolean; // 用户是否已校验
  currentScene: string; // 当前支付场景
  paySceneList: any[]; // 支持的支付场景名称列表
  payMethodListInScene: any; // 各个支付场景下的支付列表集合
  totalPayAmount: number; // 支付总金额
  currentState: StateType; // 当前所处的支付节点
  usePaymentList: PaymentType[]; // 使用的支付列表信息
  errorMessage: string; // 错误消息文案
  customPhoneNumber: string; // 用户手机号
  payAmount: number; // 找零金额
  paying: boolean; // 是否正在支付中
  payTip: string; // 支付提示信息
  playPayBroadcast: boolean; // 是否进行语音播报
}
```

**核心状态类型**：

```typescript
export declare type StateType =
  | 'list' // 支付列表
  | 'payCode' // 输入支付码
  | 'paymenting' // 支付中
  | 'success' // 支付成功
  | 'fail' // 支付失败
  | 'timeout' // 查询超时
  | 'queryError' // 查询异常
  | 'applyError' // 申请支付错误
  | 'sysError' // 系统错误
  | undefined;
```

**核心方法**：

- `getPaymentList()`: 获取支付方式列表
- `switchScene()`: 切换支付场景
- `setCurrentState()`: 设置当前支付状态
- `setUsePaymentList()`: 设置使用的支付方式列表
- `payHandle()`: 处理支付请求
- `tryAgain()`: 重新支付

### 5.2 子组件分析

| 组件名称        | 功能描述                       | 适用场景            |
| --------------- | ------------------------------ | ------------------- |
| ComputerPayment | 电脑支付组件，展示支付方式列表 | PC_POS、MIS_POS场景 |
| InputCode       | 输入支付码组件                 | 在线支付场景        |
| Paymenting      | 支付中组件，展示支付中状态     | 所有支付场景        |
| PaySuccess      | 支付成功组件，展示支付成功结果 | 支付成功场景        |
| PayFail         | 支付失败组件，展示支付失败结果 | 支付失败场景        |
| PayError        | 支付错误组件，展示支付错误信息 | 支付错误场景        |
| SysError        | 系统错误组件，展示系统错误信息 | 系统错误场景        |

## 6. 组件API

### 6.1 组件属性

| 参数名称             | 类型                        | 说明                                                          | 默认值                                                                                        |
| -------------------- | --------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| brandId              | string                      | 品牌ID                                                        | -                                                                                             |
| JDCashier            | boolean                     | 京东在线支付                                                  | false                                                                                         |
| hiddinPayScene       | string[]                    | 需要屏蔽的支付方式，传入需要屏蔽支付方式的custPayMethodCode   | []                                                                                            |
| staffId              | string                      | 收银员ID                                                      | -                                                                                             |
| applyId              | string                      | 收银平台ID                                                    | -                                                                                             |
| bizUniqueId          | string                      | 业务平台ID                                                    | -                                                                                             |
| mode                 | 'single' \| 'multiple'      | 支付模式                                                      | 'multiple'                                                                                    |
| showSuccess          | boolean                     | 0元单直接展示支付成功，因为0元单不走支付流程                  | false                                                                                         |
| timeoutMessage       | string                      | 查询支付结果超时提示信息                                      | '请稍后去订单列表查看结果'                                                                    |
| queryErrorMessage    | string                      | 查询支付结果异常提示信息                                      | '请稍后去订单列表查看结果'                                                                    |
| isVerify             | boolean                     | 用户是否已校验,已校验跳过使用储值卡的校验                     | false                                                                                         |
| verifyPass           | () => void                  | 用户校验通过方法                                              | -                                                                                             |
| loaded               | () => void                  | 支付列表加载完成回调                                          | -                                                                                             |
| close                | (result: StateType) => void | 弹窗关闭事件                                                  | -                                                                                             |
| isPrint              | boolean                     | 是否打印小票                                                  | false                                                                                         |
| autoPrint            | boolean                     | 自动打印小票                                                  | false                                                                                         |
| print                | () => void                  | 打印小票事件                                                  | -                                                                                             |
| giftCardList         | any[]                       | 礼品卡列表                                                    | []                                                                                            |
| cashCouponList       | any[]                       | 现金券列表                                                    | []                                                                                            |
| openGiftCard         | (amount: number) => void    | 打开礼品卡选择窗                                              | -                                                                                             |
| openCashCoupon       | (amount: number) => void    | 打开现金券选择窗                                              | -                                                                                             |
| currentState         | (state: StateType) => void  | 当前状态回调                                                  | -                                                                                             |
| integrationPay       | number                      | 支付宝、微信、云闪付聚合支付，1表示聚合支付，0表示单独支付    | -                                                                                             |
| isPos                | boolean                     | 是否pos - 如果是pos，需要在支付成功后，判断是否有开启语音播报 | false                                                                                         |
| targetPayMethodNames | string[]                    | 需要进行语音播报的支付名称                                    | ['WECHAT_SCAN_B2C', 'WECHAT_SCAN_C2B', 'ALIPAY_SCAN_B2C', 'ALIPAY_SCAN_C2B', 'UNIT_SCAN_B2C'] |

### 6.2 类型定义

**支付方式类型**：

```typescript
export declare type PaymentType = {
  id: string; // 支付方式ID
  icon: string; // 支付方式ICON
  payMethodName: string; // 支付方式NAME
  customPayMethodCode: string; // 用户定义的支付方式CODE
  customPayMethodName: string; // 用户定义的支付方式NAME
  online?: boolean; // 是否是在线支付方式
  isCharge?: boolean; // 是否支持找零
  amount?: string; // 支付金额
  balance?: number; // 当前支付方式最大可支付金额
  enable: boolean; // 支付方式是否可用
  exclusive: boolean; // 是否独占支付方式，不能组合
  defFill: boolean; // 是否默认填充
  extJSON: any; // 扩展信息
};
```

**支付状态类型**：

```typescript
export declare type StateType =
  | 'list' // 支付列表
  | 'payCode' // 输入支付码
  | 'paymenting' // 支付中
  | 'success' // 支付成功
  | 'fail' // 支付失败
  | 'timeout' // 查询超时
  | 'queryError' // 查询异常
  | 'applyError' // 申请支付错误
  | 'sysError' // 系统错误
  | undefined;
```

## 7. 组件使用流程

1. **初始化**：组件挂载后，根据showSuccess属性决定直接显示支付成功还是获取支付方式列表
2. **获取支付列表**：调用getPaymentList()方法从后端获取支付方式列表
3. **选择支付方式**：用户选择支付方式，调用setUsePaymentList()方法设置使用的支付方式
4. **输入支付码**：如果是在线支付方式，进入payCode状态，显示InputCode组件，用户输入支付码
5. **发起支付**：调用payHandle()方法发起支付请求
6. **支付中**：进入paymenting状态，显示Paymenting组件
7. **支付结果**：根据支付结果，进入success、fail、timeout、queryError、applyError等状态，显示对应的结果组件
8. **关闭支付**：调用close方法关闭支付弹窗

## 8. 技术亮点

### 8.1 组件化设计

- 采用组件化设计，将支付流程拆分为多个子组件
- 每个子组件负责特定的功能和状态
- 组件之间通过props和状态管理进行通信

### 8.2 状态管理

- 使用React State管理支付流程的各个状态
- 状态转换清晰，易于维护和扩展
- 支持多种支付状态的展示

### 8.3 多种支付场景支持

- 支持PC_POS、MIS_POS、CLOUD_POS等多种支付场景
- 不同场景下展示不同的支付界面
- 支持场景切换

### 8.4 多种支付方式支持

- 支持现金、微信、支付宝、储值卡等多种支付方式
- 支持支付方式的组合使用
- 支持支付方式的屏蔽

### 8.5 聚合支付支持

- 支持聚合支付码识别
- 自动识别微信、支付宝、云闪付支付码
- 提供支付码格式校验

### 8.6 语音播报支持

- 在POS场景下支持语音播报
- 可配置需要播报的支付方式
- 提升用户体验

## 9. 注意事项

### 9.1 依赖关系

- 依赖Http工具进行网络请求
- 依赖T工具进行国际化
- 依赖ramda和lodash-es进行数据处理

### 9.2 支付流程

- 支付流程是异步的，需要处理各种状态转换
- 支付失败后，支持重新支付
- 支付超时或异常时，提供友好的提示信息

### 9.3 支付安全

- 支付请求中包含设备信息和用户代理信息
- 支付数据通过JSON.stringify序列化后传输
- 支付码格式进行严格校验

### 9.4 性能优化

- 支付中状态加锁，防止重复支付
- 支付列表数据缓存，避免重复请求
- 组件使用PureComponent优化渲染性能

## 10. 扩展建议

### 10.1 功能扩展

- 支持更多支付方式
- 支持支付方式的动态配置
- 支持支付日志记录
- 支持支付数据分析

### 10.2 用户体验优化

- 支付过程中添加进度提示
- 支付结果页面添加更多操作选项
- 支持支付方式的搜索和筛选
- 支持支付方式的收藏功能

### 10.3 性能优化

- 支付列表数据懒加载
- 支付组件的按需加载
- 支付状态的本地缓存

## 11. 与其他组件的关系

- **Dialog组件**：Payment组件通常在Dialog组件中使用，作为弹窗展示
- **Menu组件**：Payment组件可以在Menu组件中触发，作为支付功能入口
- **Pic组件**：Payment组件中可能使用Pic组件展示支付方式图标

## 12. 总结

Payment组件是一个功能完整、设计良好的支付组件，提供了多种支付方式和支付场景的支持。组件采用组件化设计，状态管理清晰，易于维护和扩展。

该组件适用于各种需要支付功能的业务场景，如电商订单支付、线下收银等。通过灵活的配置和丰富的API，可以满足不同业务场景的需求。

使用该组件可以提高开发效率，减少重复代码，同时提供良好的用户体验。组件的设计思路和实现方式也值得学习和参考，特别是在状态管理、组件化设计、多种场景支持等方面。
