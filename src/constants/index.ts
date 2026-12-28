import { type RouteProps } from "../types";
import Home from "../components/home";
import Advertise from "../components/advertise";
import NextJsApp from "../components/next-js-app";
import DronesApp from "../components/drones";

export const routes: RouteProps[] = [
    {
        path: "/",
        component: Home,
        label: "Home"
    },
    {
        path: "/drones",
        component: DronesApp,
        isProtected: true,
        label: "Drones React App",
        ssoPath: "https://drones.laoye-frontend.ca/auto-sign-in"
    },
    {
        path: "/advertise",
        component: Advertise,
        isProtected: true,
        label: "Remote React App",
        ssoPath: "https://react.laoye-frontend.ca/ads/auto-sign-in"
    },
    {
        path: "/next-app",
        component: NextJsApp,
        isProtected: true,
        label: "Remote NextJs App",
        ssoPath: "https://nextjs.laoye-frontend.ca/api/auth/login"
    },
    {
        path: "*",
        component: Home,
    }
];

export const OIDC: Record<string, string> = {
    AUTHORITY: "https://auth.laoye-frontend.ca",
    SCOPE: "openid profile email api.read access_level",
    CLIENT_ID: "micro-frontend-host",
    REDIRECT_URI: "https://host.laoye-frontend.ca",
    RESPONSE_TYPE: "code",
    GRANT_TYPE: "authorization_code",
    CODE_CHALLENGE_METHOD: "S256"
};
