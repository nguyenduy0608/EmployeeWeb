import { Avatar, Popover } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import React from 'react';

const UserInfo = () => {
    const userMenuOptions = (
        <ul className="gx-user-popover">
            <li>My Account</li>
            {/* <li onClick={() => dispatch(AuthActions.logout())}>Logout</li> */}
        </ul>
    );
    return (
        <div className="gx-flex-row gx-align-items-center gx-avatar-row">
            <Popover placement="bottomRight" content={userMenuOptions} trigger="click">
                <Avatar src="https://via.placeholder.com/150x150" className="gx-size-40 gx-pointer gx-mr-3" alt="" />
                <span className="gx-avatar-name">
                    Nguyễn Như Ý
                    <DownOutlined className="gx-fs-sm gx-ml-4" />
                </span>
            </Popover>
        </div>
    );
};

export default UserInfo;
