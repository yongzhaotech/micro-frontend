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
        isProtected: true,
    },
    {
        path: "/next-app",
        component: NextJsApp,
        isProtected: true,
    },
    {
        path: "*",
        component: Home,
    }
];

export const pages = {
    Home: "/",
    "Remote React App": "/advertise",
    "Remote NextJs App": "/next-app",
};

export const OIDC: Record<string, string> = {
    AUTHORITY: "https://auth.laoye-frontend.ca",
    SCOPE: "openid profile email api.read access_level",
    CLIENT_ID: "micro-frontend-host",
    REDIRECT_URI: "https://host.laoye-frontend.ca",
    RESPONSE_TYPE: "code",
    GRANT_TYPE: "authorization_code",
    CODE_CHALLENGE_METHOD: "S256",
};
