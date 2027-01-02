import { useRef, useState } from "react";
import Ads from "./browse-ads";
import Drones from "./browse-drones";
import Drone from "./drone";
import { useTrack } from "../hooks/track_hook";

const BrowseAds = ({ children }: { children?: React.ReactNode }) => {
  useTrack("browse ads");
  return <Ads>{children}</Ads>;
};

const BrowseDrones = ({ children }: { children?: React.ReactNode }) => {
  useTrack("browse GTA fleet");
  return <Drones>{children}</Drones>;
};

const BrowseDrone = ({ children }: { children?: React.ReactNode }) => {
  useTrack("browse YYZ - GOH Drone");
  return <Drone>{children}</Drone>;
};

const Home = ({ isAuthenticated = false }: { isAuthenticated?: boolean }) => {
  const dialogAdsRef = useRef<HTMLDialogElement>(null);
  const dialogDronesRef = useRef<HTMLDialogElement>(null);
  const dialogDroneRef = useRef<HTMLDialogElement>(null);
  const [openAds, setOpenAds] = useState(false);
  const [openDrones, setOpenDrones] = useState(false);
  const [openDrone, setOpenDrone] = useState(false);
  const browseAds = () => {
    setOpenAds(true);
    dialogAdsRef.current?.showModal();
  };
  const browseDrones = () => {
    setOpenDrones(true);
    dialogDronesRef.current?.showModal();
  };
  const browseDrone = () => {
    setOpenDrone(true);
    dialogDroneRef.current?.showModal();
  };
  const closeDrone = () => {
    setOpenDrone(false);
    dialogDroneRef.current?.close();
  };
  const closeAds = () => {
    setOpenAds(false);
    dialogAdsRef.current?.close();
  };
  const closeDrones = () => {
    setOpenDrones(false);
    dialogDronesRef.current?.close();
  };

  useTrack();

  return (
    <>
      <article>
        <h2>Welcome to Micro Frontend Architecture</h2>
        {!isAuthenticated && (
          <div className="browse-button-container">
            <button onClick={browseAds} className="browse-button">
              Browse Ads
            </button>
            <button onClick={browseDrones} className="browse-button">
              GTA Fleet (50 Hz)
            </button>
            <button onClick={browseDrone} className="browse-button">
              YYZ - GOH Drone (50 Hz)
            </button>
          </div>
        )}
        <p>
          This platform brings together a React host and independently deployed
          React and Next.js applications using Module Federation. It
          demonstrates how frontend architecture, standards-based identity,
          backend services, and persistent data storage can work together as one
          application.
        </p>
        <h2>How It Works</h2>
        <p>
          The React host dynamically loads remote React and Next.js applications
          through Module Federation. Each frontend can be developed and released
          independently. Node.js and Express provide server-side APIs, with
          MySQL used to store application data.
        </p>
        <h2>Key Features</h2>
        <ul>
          <li>
            <strong>Micro frontends</strong>: React and Next.js remotes
            integrate with a React host and can be deployed separately
          </li>
          <li>
            <strong>Identity and access</strong>: OpenID Connect (OIDC), OAuth
            2.0, and single sign-on (SSO) support authentication across the
            applications
          </li>
          <li>
            <strong>Backend services</strong>: Node.js and Express provide
            application APIs and WebSocket support for real-time communication
          </li>
          <li>
            <strong>Data storage</strong>: MySQL backs the application with a
            relational database
          </li>
          <li>
            <strong>Drone tracking</strong>: Tactical Map provides single-drone
            and fleet views, with live positions, altitude, and telemetry status
            displayed on a map
          </li>
          <li>
            <strong>Automated CI/CD</strong>: All applications are continuously
            tested and deployed via GitHub Actions
          </li>
        </ul>
        <h2>Explore the Applications</h2>
        <p>
          Sign in with the Single sign-on button to enable the Remote React App
          and Remote NextJs App navigation buttons. The React remote features a
          marketplace where visitors can browse listings and post items they
          want to sell; the Next.js remote demonstrates a server-rendered
          application integrated into the same platform. Tactical Map includes a
          single-drone view and a multi-drone fleet view. The fleet view
          receives telemetry frames over a WebSocket and updates drone markers,
          connection health, active and stale track counts, and a Toronto
          geofence in real time. It also includes a control for simulating
          packet loss.
        </p>
        <h2>Single Sign-On (SSO)</h2>
        <p>
          The identity provider uses OpenID Connect for sign-in and OAuth 2.0
          authorization to grant applications access. After authentication, a
          shared sign-on experience lets users move between the host and remote
          applications without signing in again.
        </p>
      </article>
      <dialog ref={dialogAdsRef} className="drones">
        {openAds && (
          <BrowseAds>
            <div className="browse-button-container">
              <button onClick={closeAds} className="browse-button">
                Close
              </button>
              <span>Sign-in is required to use all features</span>
            </div>
          </BrowseAds>
        )}
      </dialog>
      <dialog ref={dialogDronesRef} className="drones">
        {openDrones && (
          <BrowseDrones>
            <div className="browse-button-container">
              <button onClick={closeDrones} className="browse-button">
                Close
              </button>
              <span>50 Hz live WSS telemetry</span>
            </div>
          </BrowseDrones>
        )}
      </dialog>
      <dialog ref={dialogDroneRef} className="drones">
        {openDrone && (
          <BrowseDrone>
            <div className="browse-button-container">
              <button onClick={closeDrone} className="browse-button">
                Close
              </button>
              <span>50 Hz live WSS telemetry</span>
            </div>
          </BrowseDrone>
        )}
      </dialog>
    </>
  );
};
export default Home;
