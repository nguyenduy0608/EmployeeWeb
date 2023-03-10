import { Button, Tabs } from 'antd';
import { AppleOutlined } from '@ant-design/icons';
import Editors from '../components/Editors';
import styled from 'styled-components';
import { useEffect, useState } from 'react';
import 'firebase/database';
import { get, ref, set } from 'firebase/database';
import { db } from '@/config/firebase';

const DocumentPage = () => {
    const [value, setValue] = useState('');
    const contendId = 'content';
    function onClickUpdate() {
        const dataRef = ref(db, `${contendId}`);
        set(dataRef, { data: value });
        setValue('');
    }

    const operations = (
        <div style={{ marginRight: '20px' }}>
            <ContainerButton danger onClick={onClickUpdate}>
                Cập nhật
            </ContainerButton>
        </div>
    );
    useEffect(() => {
        const dataRef = ref(db, `${contendId}`);
        get(dataRef).then((snapshot) => {
            setValue(snapshot.val().data);
        });
    }, []);

    return (
        <Tabs
            defaultActiveKey="2"
            type="card"
            tabBarExtraContent={operations}
            items={[AppleOutlined].map((Icon, i) => {
                const id = String(i + 1);
                return {
                    label: (
                        <span>
                            <Icon />
                            Tài liệu chung
                        </span>
                    ),
                    key: id,
                    children: <Editors setValueEditor={setValue} data={value} />,
                };
            })}
        />
    );
};

const ContainerButton = styled(Button)`
    background: transparent;
    margin-bottom: 5px;
    :hover {
        background: chocolate;
        color: white;
    }
`;

export default DocumentPage;
