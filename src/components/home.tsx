const Home = () => {
  return (
    <article>
      <h2>Welcome to Micro Frontend Architecture</h2>
      <p>
        This platform demonstrates a modern approach to building scalable web
        applications using Module Federation. The system combines multiple
        independent applications into a cohesive user experience while
        maintaining complete autonomy in deployment and development.
      </p>
      <h2>How It Works</h2>
      <p>
        This micro frontend setup consists of a host application (React) that
        dynamically loads remote applications (React, NextJs). Each remote
        module operates independently with its own build process, dependencies,
        and release cycle. This allows independent applications to be developed,
        tested, and deployed without blocking other parts of the system.
      </p>
      <h2>Key Features</h2>
      <ul>
        <li>
          Independent Deployment: Each remote app can be deployed separately
        </li>
        <li>
          Shared Dependencies: React, React-DOM, and other common libraries are
          shared to reduce bundle size
        </li>
        <li>
          Modular Development: Applications can work on features in isolation
        </li>
        <li>
          Seamless Integration: Remote applications integrate seamlessly into
          the host application
        </li>
      </ul>
      <h2>Explore the Applications</h2>
      <p>
        Navigate to "Remote React App" to see the React-based marketplace where
        users can browse and interact with advertised listings. Try the "Remote
        NextJS App" to experience server-side rendering capabilities integrated
        into the micro frontend ecosystem.
      </p>
    </article>
  );
};
export default Home;
