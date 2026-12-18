import { useEffect } from "react";
import { OIDC } from "../constants";

export const useTrack = (url?: string) => {
  useEffect(() => {
    (async () => {
      try {
        void fetch(`${OIDC.AUTHORITY}/request`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ action: "hits", uri: url ?? window.location.href }),
        });
      } catch (error) {
        console.error("Tracking error:", error);
      }
    })();
  }, [url]);
};
