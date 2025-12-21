import React from 'react';
import { BigTable } from '@dianplusjs/dp-components';
import { T } from '@dianplusjs/utils';

interface EditTableProps {
  value: any[];
  onChange?: (value: any[]) => void;
}

const EditTable: React.FC<EditTableProps> = (props) => {
  const { value, onChange } = props;

  // BigTable组件的onChange函数签名是(boardKey: string, cells: Record<string, any>, totalYs: any[][]) => void
  const handleTableChange = (boardKey: string, cells: Record<string, any>, totalYs: any[][]) => {
    console.log(boardKey, cells, totalYs);
    // 这里可以根据实际需求处理表格数据变化
    if (onChange) {
      // 如果需要将修改后的数据传递给父组件，可以在这里处理
      // 由于BigTable的onChange参数与我们期望的不同，需要进行转换
      onChange(value); // 这里简化处理，实际项目中需要根据cells的变化更新value
    }
  };

  const crossColumns = () => {
    const columns = [
      {
        title: T('类目'),
        key: 'fullName',
        dataIndex: 'fullName',
        width: 100,
        render: (text: string) => {
          return (
            <p
              style={{
                padding: 3,
                textAlign: 'center',
              }}
            >
              {text}
            </p>
          );
        },
      },
      {
        title: T('季节性别'),
        key: 'seasonSexName',
        dataIndex: 'seasonSexName',
        width: 100,
      },
      {
        title: T('店铺等级'),
        key: 'gradeName',
        dataIndex: 'gradeName',
        width: 100,
      },
      {
        title: T('商品编号'),
        key: 'productCode',
        dataIndex: 'productCode',
        width: 120,
      },
      {
        title: T('品牌名称'),
        key: 'brandName',
        dataIndex: 'brandName',
        width: 120,
      },
      {
        title: T('价格'),
        key: 'price',
        dataIndex: 'price',
        width: 100,
        render: (text: number) => {
          return <span>¥{text}</span>;
        },
      },
      {
        title: T('库存'),
        key: 'stock',
        dataIndex: 'stock',
        width: 100,
      },
      {
        title: T('销量'),
        key: 'sales',
        dataIndex: 'sales',
        width: 100,
      },
      {
        title: T('上架状态'),
        key: 'status',
        dataIndex: 'status',
        width: 100,
        render: (text: number) => {
          return <span>{text === 1 ? T('已上架') : T('已下架')}</span>;
        },
      },
      {
        title: T('更新时间'),
        key: 'updateTime',
        dataIndex: 'updateTime',
        width: 150,
      },
    ];
    return columns;
  };
  // 计算表格高度 减去 搜索框高度 - 分页器高度 - 10px  margin
  return (
    <div style={{ height: window.innerHeight - 240 - 10 }}>
      <BigTable
        options={{
          frozen: { rowCount: 1, colCount: 1, trailingRowCount: 1, trailingColCount: 1 }, // 强大的冻结上下左右支持
        }}
        rowKey={(r) => r.id}
        columns={crossColumns()}
        dataSource={value}
        rowHeights={
          { 0: 40 } // 指定行高度 key表示行数 value表示高度
        }
        onChange={handleTableChange}
      />
    </div>
  );
};

export default EditTable;
