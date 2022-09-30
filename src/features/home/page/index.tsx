import React from "react";
import styled from "styled-components";
import { LiveProvider, LiveEditor, LiveError, LivePreview } from "react-live";
import dracula from "prism-react-renderer/themes/dracula";
import PageLayout from "@/layout";
const HomePage = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      HomePage
      <LiveProvider code="<strong>Hello World 2!</strong>">
        <LiveEditor theme={dracula} />
        <LiveError />
        <LivePreview />
      </LiveProvider>
    </div>
  );
};

export default PageLayout(HomePage);
