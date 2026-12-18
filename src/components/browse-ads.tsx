import React from "react";
import { ErrorBoundary } from "react-error-boundary";

const ReactAdsList = React.lazy(() => import("advertise_app/AdvertiseList"));

const Ads = ({children}: {children?: React.ReactNode}) => {
  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <React.Suspense fallback={null}>
        {children}
        <ReactAdsList />
      </React.Suspense>
    </ErrorBoundary>
  );
};

export default Ads;
