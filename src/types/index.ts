export type RouteProps = {
    path: string;
    component: React.ComponentType<{ isAuthenticated?: boolean }>;
    isProtected?: boolean;
    ssoPath?: string;
    label?: string;
};

export type IDPMetadata = {
    issuer: string;
    authorization_endpoint: string;
    token_endpoint: string;
    jwks_uri: string;
};
