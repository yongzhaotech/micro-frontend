import { useEffect } from "react";
import { OIDC } from "../constants";

export const useTrack = () => {
  useEffect(() => {
    (async () => {
      await fetch(`${OIDC.AUTHORITY}/request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "hits", uri: window.location.href }),
      });
    })();
  }, []);
};
