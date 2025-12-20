import React, { FC, useEffect } from 'react';
import { Provider, useLocalStore } from 'mobx-react';
import { observer } from 'mobx-react-lite';
import { AppLayout } from '@dianplusjs/dp-components';
import { Button, message } from 'antd';
import { T } from '@dianplusjs/utils';
import { withRouter } from 'react-router-dom';
import { RouteComponentProps } from 'react-router';
import EditStore from '../store/edit';
import EditTables from '../components/edit-tables';

interface EditProps extends RouteComponentProps<{ id: string }> { }

const Edit: FC<EditProps> = (props) => {
  const editStore = useLocalStore(() => new EditStore());
  const { items, isLoading } = editStore;

  useEffect(() => {
    // 从路由参数中获取 ID
    const { match } = props;
    const { id } = match.params;
    // 加载数据，传递 ID 参数
    editStore.getItems({ id });
  }, []);

  const handleSave = async () => {
    try {
      await editStore.saveItems(items);
      message.success('保存成功');
    } catch (error) {
      console.error('保存失败:', error);
      message.error('保存失败');
    }
  };

  return (
    <Provider editStore={editStore}>
      <AppLayout loading={isLoading}>
        <AppLayout.Header style={{ borderBottom: '1px solid #e8e8e8' }} title={T('demo1')} />
        <AppLayout.Operations>
          <Button type="primary" onClick={handleSave}>
            保存
          </Button>
        </AppLayout.Operations>
        <AppLayout.Content>
          <EditTables value={items} onChange={(newItems) => editStore.setItems(newItems)} />
        </AppLayout.Content>
      </AppLayout>
    </Provider>
  );
};
// 使用 withRouter 确保路由参数能够正确传递, 使用 observer 确保组件响应式更新
export default withRouter(observer(Edit));
