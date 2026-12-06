export declare const usePage: <T>(data: T[], resourceName: string, searchField?: keyof T) => {
    pageNumber: number;
    setPageNumber: (nextPage: number) => void;
    pageSize: number;
    setPageSize: (nextPageSize: number) => void;
    sortData: (key: keyof T) => void;
    order: {
        key: keyof T | null;
        ascending: boolean;
    };
    clientSearch: {
        search: (value: string) => void;
        value: string;
    };
    data: T[];
    pages: string[];
};
