import "server-only";
export type Tokens = {
    access_token?: string;
    refresh_token?: string;
    refresh_token_expires_in?: number;
};
export declare const getSessionId: () => Promise<string | undefined>;
export declare const saveTokens: ({ access_token, refresh_token, refresh_token_expires_in }: Tokens) => Promise<void>;
export declare const getAccessToken: () => Promise<string | null>;
export declare const getRefreshToken: () => Promise<string | null>;
type AccessTokenPayload = Record<string, unknown> & {
    name?: string;
};
export declare const getAccessTokenPayload: () => Promise<AccessTokenPayload | null>;
export declare const getUserAccessLevel: () => Promise<number | null>;
export {};
