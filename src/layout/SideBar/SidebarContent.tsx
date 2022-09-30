import CustomScrollbars from '@/components/CustomScrollbars';
import { Menu } from 'antd';
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
const items: any = [
    {
        label: 'Trang chủ',
        type: 'group',
        children: [
            {
                label: 'Dashboard',
                key: 'main/dashboard',
                icon: <i className="icon icon-dasbhoard" />,
                children: [
                    {
                        label: 'Crypto',
                        key: 'main/dashboard/crypto',
                        icon: <i className="icon icon-crypto" />,
                    },
                    {
                        label: 'CRM',
                        key: 'main/dashboard/crm',
                        icon: <i className="icon icon-crypto" />,
                    },
                    {
                        label: 'Listing',
                        key: 'main/dashboard/listing',
                        icon: <i className="icon icon-crypto" />,
                    },
                ],
            },
            {
                label: 'QL công việc',
                key: 'main/todo',
                icon: <i className="icon icon-check-square-o" />,
            },
            {
                label: 'Ghi chú',
                key: 'main/notes',
                icon: <i className="icon icon-copy" />,
            },
            {
                label: 'Mạng xã hội',
                key: 'main/personal',
                icon: <i className="icon icon-widgets" />,
            },
        ],
    },
];
const SidebarContent = ({
    collapsed,
    handleCallbackCollapsed,
}: {
    collapsed?: boolean;
    handleCallbackCollapsed?: () => void;
}) => {
    const location = useLocation();
    const navigate = useNavigate();

    const selectedKeys = location.pathname.substr(1);
    const defaultOpenKeys = selectedKeys.split('/')[1] || 'dashboard';

    // NAV_STYLE_MINI_SIDEBAR khi đóng

    return (
        <>
            <div className="gx-layout-sider-header">
                <div className="gx-linebar" onClick={handleCallbackCollapsed}>
                    {collapsed ? (
                        <MenuFoldOutlined className="gx-icon-btn" />
                    ) : (
                        <MenuUnfoldOutlined className="gx-icon-btn" />
                    )}
                </div>
                <Link className="gx-site-logo" to="/">
                    logo
                </Link>
            </div>
            <div className="gx-sidebar-content">
                <div className="gx-sidebar-notifications">
                    <ul className="gx-app-nav">
                        <li>
                            <i className="icon icon-search-new" />1
                        </li>
                        <li>
                            <i className="icon icon-notification" />2
                        </li>
                        <li>
                            <i className="icon icon-chat-new" />3
                        </li>
                    </ul>
                </div>
                <CustomScrollbars className="gx-layout-sider-scrollbar">
                    <div className="gx-menu-group">
                        <Menu
                            defaultOpenKeys={[defaultOpenKeys]}
                            selectedKeys={[selectedKeys]}
                            theme="dark"
                            mode="inline"
                            items={items}
                            onClick={(e) => navigate('/' + e.key)}
                        />
                    </div>
                </CustomScrollbars>
            </div>
        </>
    );
};

export default React.memo(SidebarContent);
