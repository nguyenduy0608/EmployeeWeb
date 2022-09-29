import { useRoutes } from "react-router-dom";
import routes from "./config/routes";

function App() {
  let element = useRoutes(routes);

  return <div>{element}</div>;
}

export default App;
