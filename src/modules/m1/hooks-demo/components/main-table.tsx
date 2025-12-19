import React, { useContext } from 'react';
import { Space } from 'antd';
import { Link } from 'react-router-dom';
import { T } from '@dianplusjs/utils';
import { BigTable } from '@dianplusjs/dp-components';
import { MobXProviderContext } from 'mobx-react';
import type { BigTableColumn } from '@dianplusjs/dp-components';
import { MainStoreType } from '../type';

interface MainTableProps {
  // data: any[];
  // onSelect?: (selectedRowKeys: any[]) => void;
  // selectedRowKeys?: any[];
  copy: (record: any) => void;
  edit: (record: any) => void;
  remove: (record: any) => void;
}

const MainTable: React.FC<MainTableProps> = ({ edit, copy, remove }) => {
  const { mainStore } = useContext<Record<string, MainStoreType>>(MobXProviderContext);
  const { listData } = mainStore;
  const columns: BigTableColumn[] = [
    {
      title: T('名称'),
      key: 'name',
      dataIndex: ['name'],
      render: (text) => {
        return <div title={text}>{text}</div>;
      },
    },
    {
      title: T('描述'),
      key: 'descs',
      dataIndex: ['descs'],
      render: (text) => {
        return <div title={text}>{text}</div>;
      },
    },
    {
      title: T('创建人'),
      width: 120,
      key: 'createName',
      dataIndex: ['createName'],
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: T('创建时间'),
      width: 150,
      key: 'createDate',
      dataIndex: ['createDate'],
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: T('修改人'),
      width: 120,
      key: 'operationName',
      dataIndex: ['operationName'],
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: T('修改时间'),
      width: 150,
      key: 'operationDate',
      dataIndex: ['operationDate'],
      render: (text) => {
        return <div>{text}</div>;
      },
    },
    {
      title: T('操作'),
      width: 150,
      key: 'midCat',
      dataIndex: ['op'],
      render: (text, record) => {
        return (
          <Space style={{ marginLeft: 10 }}>
            <Link target="_blank" to={`/edit/${record.id}`}>
              {T('新开页编辑')}
            </Link>
            <a onClick={() => edit(record)}>{T('模态框编辑')}</a>
            <a onClick={() => copy(record)}>{T('复制')}</a>
            <a style={{ color: 'red' }} onClick={() => remove(record)}>
              {T('删除')}
            </a>
          </Space>
        );
      },
    },
  ];

  return (
    <div style={{ height: window.innerHeight - 220 }}>
      <BigTable
        options={{ frozen: { rowCount: 1, colCount: 1, trailingColCount: 1 } }}
        columns={columns}
        rowKey={(r) => {
          return r.id;
        }}
        dataSource={listData || []}
      />
    </div>
  );
};

export default MainTable;
