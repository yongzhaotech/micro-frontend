import { Routes, Route, useLocation, Link } from "react-router-dom";
import { pages, routes } from "./constants";

const Navigation = () => {
  const location = useLocation();
  return (
    <nav aria-label="navigation">
      {Object.entries(pages).map(([name, path], index) => (
        <Link
          key={index}
          to={path}
          className={`nav-link${location.pathname === path ? " disabled" : ""}`}
          aria-disabled={location.pathname === path}
        >
          {name}
        </Link>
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
      <footer>Micro Frontend - React, NextJs</footer>
    </>
  );
};

export default App;
