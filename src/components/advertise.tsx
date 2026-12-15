import React from "react";
import { ErrorBoundary } from "react-error-boundary";

const ReactAdsList = React.lazy(() => import("advertise_app/AdvertiseList"));

const ReactApp = () => {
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
