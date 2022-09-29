import React from "react";
import styled from "styled-components";
import { Button } from "antd";
import { LiveProvider, LiveEditor, LiveError, LivePreview } from "react-live";
const scope = { Button };

const code = `
  <MyButton />
`;

const MyButton = () => {
  return <Button>kkk</Button>;
};
const HomePage = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      HomePage
      <LiveProvider scope={scope} code="<strong>Hello World!</strong>">
        <LiveEditor />
        <LiveError />
        <LivePreview />
      </LiveProvider>
    </div>
  );
};

export default HomePage;
