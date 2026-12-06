import "../app/globals.css";
type NavigationProps = {
    pageSize: number;
    setPageSize: (size: number) => void;
    pageNumber: number;
    setPageNumber: (page: number) => void;
    pages: string[];
    refresh?: () => void;
};
export declare const Navigation: ({ pageSize, setPageSize, pageNumber, setPageNumber, pages, refresh, }: NavigationProps) => import("react").JSX.Element;
export default Navigation;
