import CustomScrollbars from '@/components/CustomScrollbars';
import UserInfo from '@/components/UserInfo';
import MenuFoldOutlined from '@ant-design/icons/MenuFoldOutlined';
import MenuUnfoldOutlined from '@ant-design/icons/MenuUnfoldOutlined';
import { Menu, Row } from 'antd';
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { items } from './Sidebar.Menu';

const SidebarContent = ({
    collapsed,
    handleCallbackCollapsed,
}: {
    collapsed?: boolean;
    handleCallbackCollapsed?: () => void;
}) => {
    const location = useLocation();
    const navigate = useNavigate();

    const selectedKeys = location.pathname.substr(1) || '/';
    const defaultOpenKeys = selectedKeys !== '/' && selectedKeys.includes('/') ? [selectedKeys.split('/')[0]] : [];

    return (
        <>
            <Row align="middle" className="gx-m-0 gx-layout-sider-header">
                {!collapsed && <Link className="gx-d-block gx-pointer" to="/"></Link>}
                <div className="gx-linebar" onClick={handleCallbackCollapsed}>
                    {collapsed ? (
                        <MenuUnfoldOutlined className="gx-icon-btn" />
                    ) : (
                        <MenuFoldOutlined className="gx-icon-btn" />
                    )}
                </div>
            </Row>
            <div className="gx-sidebar-content">
                {/* top sidebar */}
                <div className="gx-sidebar-notifications" data-tut="reactour__user_info">
                    {/* user info */}
                    <UserInfo />
                </div>
                {/* sidebar menu */}
                <CustomScrollbars className="gx-layout-sider-scrollbar">
                    <div className="gx-menu-group">
                        <MenuStyled
                            defaultOpenKeys={defaultOpenKeys}
                            selectedKeys={[selectedKeys]}
                            theme="dark"
                            mode="inline"
                            items={items}
                            onClick={(e) => {
                                navigate(e.key === '/' ? '/' : '/' + e.key);
                            }}
                        />
                    </div>
                </CustomScrollbars>
            </div>
        </>
    );
};

const MenuStyled = styled(Menu)`
    * {
        font-weight: 600;
    }
`;

export default React.memo(SidebarContent);
