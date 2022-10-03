import React from 'react';
import styled from 'styled-components';
import { LiveProvider, LiveEditor, LiveError, LivePreview } from 'react-live';
import dracula from 'prism-react-renderer/themes/dracula';
import { Card, Col, Row } from 'antd';
import Widget from '@/stories/components/Widget';

const code = `<h1>hihih</h1>`.trim();

const HomePage = () => {
    const [count, setCount] = React.useState(0);

    return (
        <>
            {/* <LiveProvider scope={{ Widget }} code={code}>
                <div className="gx-p-4">
                    <Row>
                        <Col span={12}>
                            <Widget title="Code fast test">
                                <LiveEditor theme={dracula} />
                                <LiveError />
                            </Widget>
                        </Col>
                        <Col span={12}>
                            <Widget title="Preview code của bạn 👇">
                                <div className="gx-border gx-p-4 gx-rounded-lg">
                                    <LivePreview />
                                </div>
                            </Widget>
                        </Col>
                    </Row>
                </div>
            </LiveProvider> */}
            <div style={{ height: '100%' }}>
                <iframe width="100%" height="100%" src="https://stackblitz.com/edit/react-ts-feu4hk?file=App.tsx" />
            </div>
        </>
    );
};

export default HomePage;
