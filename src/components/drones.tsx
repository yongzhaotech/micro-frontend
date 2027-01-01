import Drones from "./browse-drones";
import { useTrack } from "../hooks/track_hook";

const DronesApp = () => {
  useTrack();
  return (
    <>
      <h2>
        <a href="https://drones.laoye-frontend.ca">Drones React Application</a>
      </h2>
      <Drones />
    </>
  );
};

export default DronesApp;