import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import FormAddProject from "../pages/FormAddProject";

export const router = createBrowserRouter([
  { path: "/", element : <HomePage /> },
  { path: "/AddProject", element : <FormAddProject /> },
]);

