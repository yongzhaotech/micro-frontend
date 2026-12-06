import "server-only";
type ProviderMetadata = {
    issuer: string;
    authorization_endpoint: string;
    token_endpoint: string;
    jwks_uri: string;
};
type IdTokenClaims = {
    iss?: unknown;
    sub?: unknown;
    aud?: unknown;
    exp?: unknown;
    iat?: unknown;
    nonce?: unknown;
};
type AccessTokenClaims = {
    iss?: unknown;
    sub?: unknown;
    aud?: unknown;
    exp?: unknown;
    iat?: unknown;
    nbf?: unknown;
    client_id?: unknown;
    scope?: unknown;
    access_level?: unknown;
};
export declare const getOidcSettings: () => Promise<{
    authority: string;
    clientId: string;
    metadata: ProviderMetadata;
}>;
export declare const getCallbackUri: (requestUrl: string) => string;
export declare const validateIdToken: (idToken: string, expectedNonce: string, expectedClientId: string, metadata: ProviderMetadata) => Promise<IdTokenClaims>;
export declare const validateAccessToken: (accessToken: string, expectedClientId: string, metadata: ProviderMetadata) => Promise<AccessTokenClaims>;
export {};
