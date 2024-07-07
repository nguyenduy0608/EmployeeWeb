import { Form, Input, Select, Space } from 'antd';
import { extensionList } from '../../../utils';
import { Selection } from '../../../Selection';

export const GlobalControl = () => {
    return (
        <Selection title="Cấu hình toàn cầu">
            <Form.Item label="Tên thành phần" name="name" rules={[{ required: true }]}>
                <Input placeholder="Tên thành phần" />
            </Form.Item>
            <Form.Item label="Tên mẫu" name="templateName">
                <Input placeholder="Tên mẫu" />
            </Form.Item>
            <Form.Item label="Tên tập tin" required>
                <Space>
                    <Form.Item name="exportName" noStyle rules={[{ required: true, message: 'Vui lòng nhập tên' }]}>
                        <Input style={{ width: '100%' }} placeholder="Tên tệp đã xuất" />
                    </Form.Item>
                    <Form.Item name="extension" noStyle>
                        <Select options={extensionList} />
                    </Form.Item>
                </Space>
            </Form.Item>
        </Selection>
    );
};
