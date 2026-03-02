import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
// import Home from "../Pages/Home";
// import ProjectDetails from "../Component/Projects/ProjectDetails";
import Home from "../Component/Home/Home";
import ProjectDetails from "../Component/Projects/ProjectDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "project/:id", element: <ProjectDetails /> }
    ]
  }
]);

export default router;