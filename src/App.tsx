import { Routes, Route } from "react-router-dom";
import { pages, routes } from "./constants";
import { useLocation } from "react-router-dom";

const Navigation = () => {
  const location = useLocation();
  return (
    <nav aria-label="navigation">
      {Object.entries(pages).map(([name, path], index) => (
        <a
          key={index}
          href={path}
          className={`nav-link${location.pathname === path ? " disabled" : ""}`}
          aria-disabled={location.pathname === path}
        >
          {name}
        </a>
      ))}
    </nav>
  );
};

const App = () => {
  return (
    <>
      <header>
        <h1>Micro Frontend - remote applications</h1>
        <Navigation />
      </header>
      <div className="overflow-container">
        <Routes>
          {routes.map((route, index) => (
            <Route
              key={index}
              path={route.path}
              element={<route.component />}
            />
          ))}
        </Routes>
      </div>
      <footer>Micro Frontend - remote applications</footer>
    </>
  );
};

export default App;
