import { Avatar, Row } from 'antd';
import React from 'react';

const UserInfo = () => {
    return (
        <Row wrap={false} justify="start" align="middle" className="gx-avatar-row gx-m-0">
            <Avatar src="https://via.placeholder.com/150x150" className="gx-size-40 gx-pointer gx-mr-3" alt="avt" />
            <span className="gx-avatar-name">Nguyễn Đức Duy</span>
        </Row>
    );
};

export default UserInfo;
