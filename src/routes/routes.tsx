import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import FormAddProject from "../pages/FormAddProject";
import ProjectPage from "../pages/ProjectPage";

export const router = createBrowserRouter([
  { path: "/", element : <HomePage /> },
  { path: "/AddProject", element : <FormAddProject /> },
  {
    path : '/Project/:id',
    element : <ProjectPage />
  }
]);

