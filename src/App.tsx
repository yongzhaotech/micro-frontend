import { Routes, Route, useLocation, Link } from "react-router-dom";
import { type RouteProps } from "./types";
import { pages, routes } from "./constants";
import { useAuth } from "./hooks/auth-hook";

type NavProps = {
  isAuthenticated: boolean;
  isSigningOut: boolean;
  userName?: string;
  signIn: () => Promise<void>;
  signOut: () => void;
};

const filterRoutes =
  (isAuthenticated: boolean) =>
  ({ isProtected = false }: RouteProps) =>
    !isProtected || isAuthenticated;

const Navigation = ({
  isAuthenticated,
  userName,
  isSigningOut,
  signIn,
  signOut,
}: NavProps) => {
  const location = useLocation();
  return (
    <nav aria-label="navigation">
      {Object.entries(pages).map(([name, path], index) => (
        <Link
          key={index}
          to={path}
          className={`nav-link${!isAuthenticated || location.pathname === path ? " disabled" : ""}`}
          aria-disabled={!isAuthenticated || location.pathname === path}
        >
          {name}
        </Link>
      ))}
      {!isAuthenticated && (
        <button onClick={signIn} className="sign-in-button">
          Single sign-on
        </button>
      )}
      {isAuthenticated && (
        <button onClick={signOut} className="sign-out-button" disabled={isSigningOut}>
          {isSigningOut ? "Signing out..." : "Single sign-out"}
        </button>
      )}
      {isAuthenticated && userName && (
        <span className="user-name">Hello, {userName}</span>
      )}
    </nav>
  );
};

const App = () => {
  const {
    isAuthenticated,
    signOut,
    signIn,
    isSigningOut,
    user: { name: userName } = {},
  } = useAuth();

  return (
    <>
      <header>
        <h1>Micro Frontend - remote applications</h1>
        <Navigation
          isAuthenticated={isAuthenticated}
          isSigningOut={isSigningOut}
          userName={userName}
          signIn={signIn}
          signOut={signOut}
        />
      </header>
      <div className="overflow-container">
        <div className="side-nav">
          <a href="https://react.laoye-frontend.ca">Remote React</a>
          <a href="https://nextjs.laoye-frontend.ca">Remote NextJs</a>
        </div>
        <div className="content-area">
          <Routes>
            {routes
              .filter(filterRoutes(isAuthenticated))
              .map(({ path, component: Component }) => (
                <Route key={path} path={path} element={<Component />} />
              ))}
          </Routes>
        </div>
      </div>
      <footer>Micro Frontend - React, NextJs</footer>
    </>
  );
};

export default App;
