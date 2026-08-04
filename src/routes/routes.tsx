import { createBrowserRouter } from "react-router";
import WelcomePage from "../pages/WelcomePage";
import FormAddProject from "../pages/FormAddProject";

export const router = createBrowserRouter([
  { path: "/", element : <WelcomePage /> },
  { path: "/AddProject", element : <FormAddProject /> },
]);

