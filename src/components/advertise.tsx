import React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useTrack } from "../hooks/track_hook";

const ReactAdsList = React.lazy(() => import("advertise_app/AdvertiseList"));

const ReactApp = () => {
  useTrack();
  return (
    <>
      <h2>
        <a href="https://react.laoye-frontend.ca">
          Remote React Application
        </a>
      </h2>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <React.Suspense fallback={null}>
          <ReactAdsList />
        </React.Suspense>
      </ErrorBoundary>
    </>
  );
};

export default ReactApp;
