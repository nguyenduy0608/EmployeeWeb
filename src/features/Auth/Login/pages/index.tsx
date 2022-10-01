import LocalStorage from '@/apis/LocalStorage';
import { routerPage } from '@/config/routes';
import { wait } from '@/utils';
import { Button, Checkbox, Form, Input, Row } from 'antd';
import { Link } from 'react-router-dom';

const LoginPage = () => {

    const handleSubmit = async (value: { email: string; password: string }) => {
        LocalStorage.setToken('kkkkkk')
        wait(500).then(() => window.location.reload());
    };

    return (
        <div style={{ height: '100vh', width: '100vw' }}>
            <div className="gx-app-login-wrap">
                <div className="gx-app-login-container">
                    <div className="gx-app-login-main-content">
                        <div className="gx-app-logo-content">
                            <div className="gx-app-logo-content-bg">
                                <img
                                    src="https://wieldy.g-axon.work/assets/images/appModule/neature.jpg"
                                    alt="Neature"
                                />
                            </div>
                            <div className="gx-app-logo-wid">
                                <h1>Đăng nhập</h1>
                                <p>
                                    Bằng cách Đăng ký, bạn có thể tận dụng các tính năng đầy đủ của các dịch vụ của
                                    chúng tôi.
                                </p>
                            </div>
                            <div className="gx-app-logo">
                                <img
                                    alt="example"
                                    src="https://winds.vn/wp-content/uploads/2021/07/logoWindSoftBlendNew-e1569232144947.png"
                                />
                            </div>
                        </div>
                        <div className="gx-app-login-content">
                            <Form initialValues={{email: 'admin@gmail.com', password: 'admin'}} onFinish={handleSubmit} className="gx-signin-form gx-form-row">
                                <Form.Item
                                    name="email"
                                    rules={[
                                        {
                                            required: true,
                                            type: 'email',
                                            message: 'Vui lòng nhập đúng địa chỉ E-mail!',
                                        },
                                    ]}
                                >
                                    <Input placeholder="Nhập địa chỉ email" />
                                </Form.Item>
                                <Form.Item
                                    name="password"
                                    rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                                >
                                    <Input.Password type="password" placeholder="Nhập mật khẩu" />
                                </Form.Item>
                                <Row justify="end">
                                    <Form.Item initialValue={true}>
                                        <Checkbox checked>Nhớ mật khẩu</Checkbox>
                                    </Form.Item>
                                </Row>
                                <Form.Item>
                                    <Button type="primary" htmlType="submit" className="gx-mb-0">
                                        Đăng nhập
                                    </Button>
                                    <span>hoặc </span>
                                    <Link to={routerPage.register}>Đăng ký</Link>
                                </Form.Item>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
