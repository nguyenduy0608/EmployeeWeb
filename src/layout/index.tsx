import { TAB_SIZE } from '@/config/theme';
import useWindowSize from '@/hooks/useWindowSize';
import SideBar from '@/layout/SideBar';
import { Layout } from 'antd';
import React from 'react';
import Topbar from './Content/Topbar';
const { Content, Footer } = Layout;
const PageLayout = (PageComponent: React.JSXElementConstructor<any>) => {
    return function WithPage({ ...props }) {
        const { width } = useWindowSize();

        const [collapsedMobile, setCollapsedMobile] = React.useState(false);

        const handleCallbackCollapseMobile = React.useCallback(() => {
            setCollapsedMobile(!collapsedMobile);
        }, [collapsedMobile]);

        return (
            <Layout className="gx-app-layout">
                {/* sidebar */}
                <SideBar
                    collapsedMobile={collapsedMobile}
                    handleCallbackCollapseMobile={handleCallbackCollapseMobile}
                />
                {/* content */}
                <Layout>
                    {/* top content */}
                    {width < TAB_SIZE && <Topbar handleCallbackCollapseMobile={handleCallbackCollapseMobile} />}
                    {/* body content */}
                    <Content className="gx-layout-content">
                        <div className="gx-main-content-wrapper" style={{ overflow: 'auto' }}>
                            <PageComponent />
                        </div>
                        {/* footer content */}
                        <Footer>
                            <div className="gx-layout-footer-content">
                                <div className="gx-layout-footer-content">Nguyễn Như Ý - NhuYdev - 2022</div>
                            </div>
                        </Footer>
                    </Content>
                </Layout>
            </Layout>
        );
    };
};

export default PageLayout;
