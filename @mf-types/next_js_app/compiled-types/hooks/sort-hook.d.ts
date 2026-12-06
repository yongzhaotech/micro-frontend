type Order<T> = {
    key: keyof T | null;
    ascending: boolean;
};
export declare const useSorting: <T>(data: T[]) => {
    sortedData: T[];
    sortData: (key: keyof T) => void;
    order: Order<T>;
};
export {};
