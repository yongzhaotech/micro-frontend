import React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useTrack } from "../hooks/track_hook";

// @ts-expect-error Provided by the runtime module-federation configuration.
const DronesApp = React.lazy(() => import("drones_app/DronesApp"));

const Drones = () => {
  useTrack();
  return (
    <>
      <h2>
        <a href="https://drones.laoye-frontend.ca">Drones React Application</a>
      </h2>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <React.Suspense fallback={<p >Loading drones fleet</p>}>
        <dialog className="drones" open>
          <DronesApp />
        </dialog>
        </React.Suspense>
      </ErrorBoundary>
    </>
  );
};

export default Drones;
