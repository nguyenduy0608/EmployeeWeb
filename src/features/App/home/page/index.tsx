import React from 'react';
import styled from 'styled-components';
import { LiveProvider, LiveEditor, LiveError, LivePreview } from 'react-live';
import dracula from 'prism-react-renderer/themes/dracula';
const HomePage = () => {
    const [count, setCount] = React.useState(0);

    return (
        <div>
            HomePage1232412
            <LiveProvider code="<strong>Hello World 2!</strong>">
                <LiveEditor theme={dracula} />
                <LiveError />
                <LivePreview />
            </LiveProvider>
        </div>
    );
};

export default HomePage;
