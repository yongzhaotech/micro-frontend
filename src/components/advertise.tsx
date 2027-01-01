import Ads from "./browse-ads";
import { useTrack } from "../hooks/track_hook";

const ReactApp = () => {
  useTrack();
  return (
    <>
      <h2>
        <a href="https://react.app.test">Remote React Application</a>
      </h2>
      <Ads />
    </>
  );
};

export default ReactApp;
