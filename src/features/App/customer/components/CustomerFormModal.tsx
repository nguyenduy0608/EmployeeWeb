import { DatePicker, Form, Input, Modal } from 'antd';
import moment, { Moment } from 'moment';
import React from 'react';
import type { Customer, CustomerFormValues } from '../types';

type Props = {
    visible: boolean;
    customer: Customer | null;
    submitting?: boolean;
    onCancel: () => void;
    onSubmit: (values: CustomerFormValues, customerId?: string) => Promise<void>;
};

const CustomerFormModal = ({ visible, customer, submitting, onCancel, onSubmit }: Props) => {
    type CustomerFormUiValues = Omit<CustomerFormValues, 'dob'> & {
        dob: Moment;
    };

    const [form] = Form.useForm<CustomerFormUiValues>();

    React.useEffect(() => {
        if (!visible) return;

        if (customer) {
            form.setFieldsValue({
                code: customer.code,
                fullName: customer.fullName,
                dob: moment(customer.dob, 'YYYY-MM-DD'),
                email: customer.email,
                phone: customer.phone,
                address: customer.address,
            });
            return;
        }

        form.resetFields();
    }, [customer, form, visible]);

    const handleOk = async () => {
        const values = await form.validateFields();
        await onSubmit(
            {
                code: values.code.trim(),
                fullName: values.fullName.trim(),
                dob: values.dob.format('YYYY-MM-DD'),
                email: values.email.trim(),
                phone: values.phone.trim(),
                address: values.address.trim(),
            },
            customer?.id,
        );
        form.resetFields();
    };

    return (
        <Modal
            title={customer ? 'Sửa nhân viên' : 'Thêm nhân viên'}
            visible={visible}
            onOk={handleOk}
            onCancel={onCancel}
            okText={customer ? 'Cập nhật' : 'Thêm'}
            cancelText="Hủy"
            destroyOnClose
            confirmLoading={submitting}
        >
            <Form<CustomerFormUiValues> form={form} layout="vertical">
                <Form.Item
                    label="Mã"
                    name="code"
                    rules={[
                        { required: true, message: 'Vui lòng nhập mã' },
                        { max: 50, message: 'Mã không quá 50 ký tự' },
                        {
                            validator: async (_, value: string) => {
                                if (!value || value.trim()) return;
                                throw new Error('Mã không được chỉ chứa khoảng trắng');
                            },
                        },
                    ]}
                >
                    <Input placeholder="Nhập mã" />
                </Form.Item>

                <Form.Item
                    label="Họ tên"
                    name="fullName"
                    rules={[
                        { required: true, message: 'Vui lòng nhập họ tên' },
                        { min: 2, message: 'Họ tên phải có ít nhất 2 ký tự' },
                        { max: 100, message: 'Họ tên không quá 100 ký tự' },
                        {
                            validator: async (_, value: string) => {
                                if (!value || value.trim()) return;
                                throw new Error('Họ tên không được chỉ chứa khoảng trắng');
                            },
                        },
                    ]}
                >
                    <Input placeholder="Nhập họ tên" />
                </Form.Item>

                <Form.Item
                    label="Ngày sinh"
                    name="dob"
                    rules={[
                        { required: true, message: 'Vui lòng chọn ngày sinh' },
                        {
                            validator: async (_, value: Moment) => {
                                if (!value) return;
                                if (value.endOf('day').isAfter(moment())) {
                                    throw new Error('Ngày sinh không được lớn hơn ngày hiện tại');
                                }
                            },
                        },
                    ]}
                >
                    <DatePicker
                        style={{ width: '100%' }}
                        format="DD/MM/YYYY"
                        placeholder="Chọn ngày sinh"
                        disabledDate={(current) => !!current && current.endOf('day').isAfter(moment())}
                    />
                </Form.Item>

                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        { required: true, message: 'Vui lòng nhập email' },
                        { type: 'email', message: 'Email không hợp lệ' },
                        { max: 100, message: 'Email không quá 100 ký tự' },
                    ]}
                >
                    <Input placeholder="Nhập email" />
                </Form.Item>

                <Form.Item
                    label="Điện thoại"
                    name="phone"
                    rules={[
                        { required: true, message: 'Vui lòng nhập số điện thoại' },
                        {
                            pattern: /^(?:\+84|0)\d{9,10}$/,
                            message: 'Số điện thoại không hợp lệ',
                        },
                    ]}
                >
                    <Input placeholder="Nhập số điện thoại" />
                </Form.Item>

                <Form.Item
                    label="Địa chỉ"
                    name="address"
                    rules={[
                        { required: true, message: 'Vui lòng nhập địa chỉ' },
                        { max: 255, message: 'Địa chỉ không quá 255 ký tự' },
                        {
                            validator: async (_, value: string) => {
                                if (!value || value.trim()) return;
                                throw new Error('Địa chỉ không được chỉ chứa khoảng trắng');
                            },
                        },
                    ]}
                >
                    <Input placeholder="Nhập địa chỉ" />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default React.memo(CustomerFormModal);
