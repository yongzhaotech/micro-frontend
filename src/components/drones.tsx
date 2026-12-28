import { useTrack } from "../hooks/track_hook";

const DronesApp = () => {
  useTrack();
  return (
    <>
      <h2>
        <a href="https://drones.laoye-frontend.ca">Drones React Application</a>
      </h2>
      <p>
        Explore the Drones React Application for managing and tracking drones.
      </p>
    </>
  );
};

export default DronesApp;
