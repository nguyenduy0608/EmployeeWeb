import React from "react";
import styled from "styled-components";
import Button from "../components/Button";

const HomePage = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      HomePage
      <Button
        text={count.toString()}
        onClick={() => setCount((_count) => _count + 1)}
      />
    </div>
  );
};

export default HomePage;
