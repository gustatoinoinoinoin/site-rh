import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Dashboard } from "./components/Dashboard";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { FeedbackForm } from "./components/FeedbackForm";
import { FeedbacksList } from "./components/FeedbacksList";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
      { path: "dashboard", Component: Dashboard },
      { path: "feedback/new", Component: FeedbackForm },
      { path: "feedbacks", Component: FeedbacksList },
    ],
  },
]);
