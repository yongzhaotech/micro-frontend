import { useRef, useState } from "react";
import Ads from "./browse-ads";
import { useTrack } from "../hooks/track_hook";

const BrowseAds = ({ children }: { children?: React.ReactNode }) => {
  useTrack("browse ads");
  return <Ads>{children}</Ads>;
};

const Home = ({ isAuthenticated = false }: { isAuthenticated?: boolean }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openAds, setOpenAds] = useState(false);
  const browseAds = () => {
    setOpenAds(true);
    dialogRef.current?.showModal();
  };
  const closeAds = () => {
    setOpenAds(false);
    dialogRef.current?.close();
  };

  useTrack();
  return (
    <>
      <article>
        <h2>Welcome to Micro Frontend Architecture</h2>
        {!isAuthenticated && (
          <button onClick={browseAds} className="browse-ads-button">
            Browse Ads
          </button>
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
            Micro frontends: React and Next.js remotes integrate with a React
            host and can be deployed separately
          </li>
          <li>
            Identity and access: OpenID Connect (OIDC), OAuth 2.0, and single
            sign-on (SSO) support authentication across the applications
          </li>
          <li>
            Backend services: Node.js and Express provide application APIs and WebSocket support for real-time communication
          </li>
          <li>
            Data storage: MySQL backs the application with a relational database
          </li>
          <li>
            Drone tracking: Tactical Map provides single-drone and fleet views,
            with live positions, altitude, and telemetry status displayed on a
            map
          </li>
        </ul>
        <h2>Explore the Applications</h2>
        <p>
          Sign in with the Single sign-on button to enable the Remote React App
          and Remote NextJs App navigation buttons. The React remote features a
          marketplace where visitors can browse listings and post items they
          want to sell; the Next.js remote demonstrates a server-rendered
          application integrated into the same platform. Tactical Map includes
          a single-drone view and a multi-drone fleet view. The fleet view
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
      <dialog ref={dialogRef}>
        {openAds && (
          <BrowseAds>
            <button onClick={closeAds} className="browse-ads-button">
              Close
            </button>
            <p>Sign-in is required to use all features.</p>
          </BrowseAds>
        )}
      </dialog>
    </>
  );
};
export default Home;
