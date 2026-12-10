import "server-only";
type ProviderMetadata = {
    issuer: string;
    authorization_endpoint: string;
    token_endpoint: string;
    jwks_uri: string;
};
export declare const getOidcSettings: () => Promise<{
    authority: string;
    clientId: string;
    metadata: ProviderMetadata;
}>;
export declare const getCallbackUri: (requestUrl: string) => string;
export {};
