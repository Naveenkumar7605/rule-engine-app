import { Routes } from "react-router-dom";
import { routes } from "./routes/routes";
import { renderRoutes } from "./core/router/renderRoutes";

function App() {
  return <Routes>{renderRoutes(routes)}</Routes>;
}

export default App;