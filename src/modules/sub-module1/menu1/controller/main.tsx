import React, { FC, useState } from 'react';
import { Provider, useLocalStore } from 'mobx-react';
import { observer } from 'mobx-react-lite';
import { AppLayout, AuthComponent } from '@dianplusjs/dp-components';
import { T } from '@dianplusjs/utils';
import { Button, Modal, Pagination, Space } from 'antd';
import MainTable from '../components/main-table';
import MainStore from '../store/main';
import Search from '../components/search';
import { ACTION_CODE } from '../auth';
import EditModal from '../components/edit-modal';

let searchParam: any = {
  brandId: window.currentBrandId,
  showCount: 20,
};
interface IProps { }

const Main: FC<IProps> = () => {
  const mainStore = useLocalStore(() => new MainStore());

  // const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('add');
  const [currentInfo, setCurrentInfo] = useState(undefined);

  // useEffect(() => {
  //   const param = { brandId: window.currentBrandId, showCount: 20 };
  //   mainStore.getPage(param);
  // }, []);
  const { isLoading, pagination } = mainStore;

  // 翻页获取商品订单
  const onChangePage = (current: number, pageSize: number) => {
    searchParam = {
      ...searchParam,
      ...mainStore.queryParams,
      currentPage: current,
      showCount: pageSize,
      totalResult: pagination.totalResult,
    };
    mainStore.getPage(searchParam);
  };

  // 搜索
  const handleSearch = (values: any) => {
    searchParam = { ...searchParam, ...values };
    mainStore.getPage(searchParam);
  };

  const remove = (id: any) => {
    Modal.confirm({
      content: T('确定删除吗？'),
      onOk: async () => {
        mainStore.remove({ entId: window.currentEntId, id });
      },
    });
  };

  return (
    <Provider mainStore={mainStore}>
      <AppLayout loading={isLoading}>
        <AppLayout.Header title={T('品类结构')} menuDisplayMode="default" />
        <AppLayout.Filter>
          <Search onSearch={handleSearch} />
        </AppLayout.Filter>
        <AppLayout.Operations>
          <Space>
            <AuthComponent functionId={ACTION_CODE.ADD_HAND}>
              {/* 这里放需要控制权限的按钮 */}
              {/* <Button type="primary" onClick={async () => {
                        window.open(`${location.href}edit/-1`);
                    }}>
                        {T("新开页新增")}
                    </Button> */}
            </AuthComponent>
            <Button
              type="primary"
              onClick={async () => {
                window.open(`${window.location.href}edit/-1`);
              }}
            >
              {T('新开页新增')}
            </Button>
            <Button
              type="primary"
              onClick={async () => {
                setMode('add');
                setVisible(true);
              }}
            >
              {T('模态框新增')}
            </Button>
          </Space>
          <Pagination
            showQuickJumper
            showSizeChanger
            onShowSizeChange={onChangePage}
            defaultPageSize={pagination.showCount}
            current={pagination.currentPage}
            showTotal={(total) => {
              return `共${total}条`;
            }}
            total={pagination.totalResult}
            pageSizeOptions={['20', '50', '100', '500']}
            onChange={onChangePage}
            style={{ float: 'right', margin: '15px 5px' }}
          />
        </AppLayout.Operations>
        <AppLayout.Content style={{ marginTop: 10 }}>
          <MainTable
            // selectedRowKeys={selectedRowKeys}
            // onSelect={(rowKeys) => {
            //   setSelectedRowKeys(rowKeys);
            // }}
            edit={async (record) => {
              setCurrentInfo(record);
              setVisible(true);
              setMode('modify');
            }}
            copy={async (value) => {
              await mainStore.add(value);
            }}
            remove={(value) => {
              remove(value.id);
            }}
          />
          <EditModal
            visible={visible}
            mode={mode}
            onClose={() => setVisible(false)}
            value={currentInfo}
            onOk={async (value: any, type: string) => {
              if (type === 'add') {
                await mainStore.add(value);
                setVisible(false);
              } else {
                await mainStore.modify(value);
                setVisible(false);
              }
            }}
          />
        </AppLayout.Content>
      </AppLayout>
    </Provider>
  );
};

// 使用 observer 确保组件响应式更新
export default observer(Main);
