import type { RouteObject } from "react-router-dom";
import Layout from "../components/layout";
import Home from "../pages/home";
import About from "../pages/about";

export const routes: RouteObject[] =[
    {
        path: "/",
        element: <Layout />,
        children:[
            {
                index:true,
                element: <Home />
            },
            {
                path: "/about",
                element: <About />
            }
        ]
    },
]