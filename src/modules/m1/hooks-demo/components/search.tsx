import React, { useRef } from 'react';
import { Input, Select } from 'antd';
import { SearchForm } from '@dianplusjs/dp-components';
import type { SearchFormRef } from '@dianplusjs/dp-components';
// 定义Props类型
export interface SearchProps {
  onSearch: (values: any, queryType: 'query' | 'clear', other?: { index?: number }) => void;
}
const Search: React.FC<SearchProps> = (props) => {
  const { onSearch } = props;
  // 使用useRef创建引用，访问SearchForm组件
  const searchFormRef = useRef<SearchFormRef>(null);

  // 查询处理函数
  const handleQuery = (query: any, queryType: 'query' | 'clear', other?: { index?: number }) => {
    onSearch?.(query, queryType, other);
  };

  // // 手动设置字段值示例
  // const handleSetFieldValue = () => {
  //   if (searchFormRef.current?.queryForm) {
  //     searchFormRef.current.queryForm.setFieldValue('goodsName', '测试商品');
  //     message.success('商品名称已设置为：测试商品');
  //   }
  // };

  // // 获取字段值示例
  // const handleGetFieldValue = () => {
  //   if (searchFormRef.current?.queryForm) {
  //     const statusValue = searchFormRef.current.queryForm.getFieldValue('status');
  //     message.info(`当前状态值为：${statusValue}`);
  //   }
  // };

  // // 重置所有字段示例
  // const handleResetFields = () => {
  //   if (searchFormRef.current?.queryForm) {
  //     searchFormRef.current.queryForm.resetFields();
  //     message.success('所有搜索条件已重置');
  //   }
  // };

  return (
    <div>
      <div style={{ background: '#e3e3e3' }}>
        <SearchForm ref={searchFormRef} onQuery={handleQuery} compactQuery={false}>
          <SearchForm.Item label="商品" required tip="商品名称" name="goodsName" initialValue="">
            <Input placeholder="请输入商品名称" />
          </SearchForm.Item>
          <SearchForm.Item label="分类" required tip="请选择分类" name="categoryId" initialValue="">
            <Input placeholder="请输入分类" />
          </SearchForm.Item>
          <SearchForm.Item label="价格范围" tip="请输入价格范围" name="priceRange" initialValue="">
            <Input placeholder="请输入价格范围" />
          </SearchForm.Item>
          {/* 也支持使用getFieldDecoratorOptions传递更多选项 */}
          <SearchForm.Item
            label="状态"
            name="status"
            // initialValue="active"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="搜索条件1">
              <Select.Option key={1} value={1}>
                {1}
              </Select.Option>
              <Select.Option key={2} value={2}>
                {2}
              </Select.Option>
            </Select>
          </SearchForm.Item>
        </SearchForm>
      </div>

      {/* 添加操作按钮，展示queryForm方法的使用 */}
      {/* <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
                <Button type="primary" onClick={handleSetFieldValue}>
                    手动设置商品名称
                </Button>
                <Button onClick={handleGetFieldValue}>
                    获取当前状态值
                </Button>
                <Button onClick={handleResetFields}>
                    重置所有搜索条件
                </Button>
            </div> */}
    </div>
  );
};

// 注意：我们不需要在这里应用@SearchForm.create()装饰器，因为它已经内部集成了
export default Search;
