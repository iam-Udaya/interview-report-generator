import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home.jsx"
import Interview from "./features/interview/pages/Interview.jsx"
import GuestRoute from "./features/auth/components/GuestRoute.jsx";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <GuestRoute><Login/></GuestRoute>
    },
    {
        path: "/register",
        element: <GuestRoute><Register/></GuestRoute>
    },{
        path: "/",
        element: <Protected><Home/></Protected>
    },{
        path: "/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    }
])
