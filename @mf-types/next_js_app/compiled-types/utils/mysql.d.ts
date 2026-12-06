import { type QueryError, type QueryValues } from "mysql2";
export type DatabaseRow = Record<string, unknown>;
export type DatabaseRows = DatabaseRow[];
export interface QueryResponse {
    data?: DatabaseRow[];
    ok?: number;
    error?: unknown;
}
export interface DatabaseResponse {
    data?: DatabaseRows;
    ok?: number;
    key?: number | null;
    affectedRows?: number;
    error?: unknown;
}
export interface SqlHandle {
    query<T extends unknown[] = DatabaseRows>(stmt: string, bind: QueryValues, callback: (error: QueryError | null, rows: T) => void): void;
    query<T extends unknown[] = DatabaseRows>(stmt: string, callback: (error: QueryError | null, rows: T) => void): void;
}
export interface SqlStatement {
    stmt: string;
    bind?: QueryValues;
}
type SqlClause = Record<string, QueryValues> | string | QueryValues[] | undefined;
type ExecuteData = string[] | Record<string, QueryValues>;
declare class _Mysql {
    #private;
    handle: SqlHandle;
    constructor();
    executeStmt(stmt: string, bind?: QueryValues): Promise<DatabaseResponse>;
    executeTransaction(statements: SqlStatement[]): Promise<DatabaseResponse>;
    executeQuery(command: string, table: string | QueryValues[], clause?: SqlClause, data?: ExecuteData): Promise<DatabaseResponse>;
}
export declare const mysql: _Mysql;
export {};
