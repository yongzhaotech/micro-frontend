import { type RouteProps } from "../types";
import Home from "../components/home";
import Advertise from "../components/advertise";
import NextJsApp from "../components/next-js-app";

export const routes: RouteProps[] = [
    {
        path: "/",
        component: Home,
    },
    {
        path: "/advertise",
        component: Advertise,
    },
    {
        path: "/next-app",
        component: NextJsApp,
    }
];

export const pages = {
    Home: "/",
    "Remote React App": "/advertise",
    "Remote NextJs App": "/next-app",
};
