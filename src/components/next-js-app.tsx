import React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useTrack } from "../hooks/track_hook";

const NextAdsList = React.lazy(() => import("next_js_app/AdsList"));

const NextJsApp = () => {
  useTrack();
  return (
    <>
      <h2>Micro Frontend - remote NextJs Application</h2>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <React.Suspense fallback={null}>
          <NextAdsList />
        </React.Suspense>
      </ErrorBoundary>
    </>
  );
};

export default NextJsApp;
