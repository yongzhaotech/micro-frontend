import React from "react";
import { ErrorBoundary } from "react-error-boundary";

// @ts-expect-error Provided by the runtime module-federation configuration.
const DronesApp = React.lazy(() => import("drones_app/DronesApp"));

const Drones = ({ children }: { children?: React.ReactNode }) => {
  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <React.Suspense fallback={null}>
        {children ? (
          <>
            {children}
            <DronesApp />
          </>
        ) : (
          <dialog className="drones" open>
            <DronesApp />
          </dialog>
        )}
      </React.Suspense>
    </ErrorBoundary>
  );
};

export default Drones;
