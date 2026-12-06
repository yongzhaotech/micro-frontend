import type { AdSummary } from "@/utils/http";
import "../app/globals.css";
type ListProps = {
    ads: AdSummary[];
};
export declare const AdList: ({ ads: list }: ListProps) => import("react").JSX.Element;
declare const AdsClient: () => import("react").JSX.Element;
export default AdsClient;
