import React, { useRef, useEffect } from 'react';
import { Dialog as Modal, Easy, Select as DjSelect, DataProvider } from '@dianplusjs/dp-components';
import { Form, Row, Col, Button, Input, DatePicker } from 'antd';
import { T } from '@dianplusjs/utils';

const { GoodsModal, WarehouseModal } = Easy;

const warehouseDs = DataProvider.find('ModalTable')
  .create('warehouse')
  .setExtraParams({ statuses: '1', channelCtrl: 1 });

interface EditModalProps {
  visible: boolean;
  onClose: () => void;
  onOk: (value: any, type: string) => void;
  mode: string;
  value: any;
}
const EditModal: React.FC<EditModalProps> = (props) => {
  const { visible, onClose, onOk, mode, value } = props;
  const formRef = useRef<any>();

  const handleCancel = () => {
    onClose();
  };

  useEffect(() => {
    if (value && formRef.current) {
      formRef.current.setFieldsValue(value);
    }
  }, [value]);

  const handleOk = async () => {
    try {
      const fieldsValue = await formRef.current?.validateFields();
      if (!fieldsValue) {
        return;
      }
      await onOk(fieldsValue, mode);
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  const formLayout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 12 },
  };

  return (
    <Modal
      visible={visible}
      onCancel={handleCancel}
      maskClosable={false}
      title={mode === 'add' ? T('新增') : T('编辑')}
      width={800}
      footer={
        <div>
          <Button size="large" onClick={handleCancel}>
            {T('取消')}
          </Button>
          <Button size="large" onClick={handleOk} type="primary">
            {T('确定')}
          </Button>
        </div>
      }
    >
      <Form ref={formRef}>
        <Row>
          <Col span={12}>
            <Form.Item
              {...formLayout}
              label={T('标签名')}
              required
              name="name"
              rules={[{ required: true, message: T('标签名称为必填项') }]}
            >
              <Input placeholder={T('标签名')} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              {...formLayout}
              label={T('有效期')}
              name="dates"
              rules={[{ required: false, message: T('有效期不能为空') }]}
            >
              <DatePicker.RangePicker allowClear />
            </Form.Item>
          </Col>
        </Row>
        <Row style={{ marginBottom: '24px', lineHeight: '28px' }}>
          <Col span={12}>
            <Form.Item
              {...formLayout}
              label={T('商品')}
              required
              name="spuId"
              rules={[{ required: true, message: T('商品为必填项') }]}
            >
              <DjSelect.KeySelect
                placeholder={T('请选择货号')}
                isMultiple={false}
                dataSource={DataProvider.find('ModalTable').create('goodsCode')}
                disabled={mode == 'modify'}
              >
                <GoodsModal />
              </DjSelect.KeySelect>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              {...formLayout}
              label={T('店仓')}
              name="storageId"
              rules={[{ required: false }]}
            >
              <DjSelect.KeySelect
                placeholder={T('请选店仓')}
                isMultiple
                style={{ verticalAlign: 'top', width: '100%' }}
                allowClear={false}
                dataSource={warehouseDs}
              >
                <WarehouseModal isShowStatuses />
              </DjSelect.KeySelect>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default EditModal;
