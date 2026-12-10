import React from "react";
import { ErrorBoundary } from "react-error-boundary";

// @ts-expect-error - Module "advertise_app/AdvertiseList" does not have type definitions
const ReactAdsList = React.lazy(() => import("advertise_app/AdvertiseList"));

const ReactApp = () => {
  return (
    <>
      <h2>Micro Frontend - remote React Application</h2>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <React.Suspense fallback={null}>
          <ReactAdsList />
        </React.Suspense>
      </ErrorBoundary>
    </>
  );
};

export default ReactApp;
