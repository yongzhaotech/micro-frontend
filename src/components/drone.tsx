import React from "react";
import { ErrorBoundary } from "react-error-boundary";

// @ts-expect-error Provided by the runtime module-federation configuration.
const DroneApp = React.lazy(() => import("drones_app/DroneApp"));

const Drone = ({ children }: { children?: React.ReactNode }) => {
  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <React.Suspense fallback={null}>
        {children}
        <DroneApp />
      </React.Suspense>
    </ErrorBoundary>
  );
};

export default Drone;
