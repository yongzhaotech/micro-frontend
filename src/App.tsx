import { Routes, Route, useLocation, Link } from "react-router-dom";
import { type RouteProps } from "./types";
import { routes } from "./constants";
import { useAuth } from "./hooks/auth-hook";

type NavProps = {
  isAuthenticated: boolean;
  isSigningOut: boolean;
  userName?: string;
  signIn: () => Promise<void>;
  signOut: () => void;
};

type ButtonProps = {
  active: boolean;
  isAuthenticated: boolean;
  name: string;
  path: string;
  ssoPath: string;
  isProtected?: boolean;
};

const filterRoutes =
  (isAuthenticated: boolean) =>
  ({ isProtected = false }: RouteProps) =>
    !isProtected || isAuthenticated;

const filterLabels = ({ label }: RouteProps) => !!label;

const Button = ({
  active,
  isAuthenticated,
  isProtected = false,
  name,
  path,
  ssoPath,
}: ButtonProps) => {
  // const onClick = () => {
  //   document.location.assign(ssoPath);
  // };

  if (isProtected && !isAuthenticated) {
    return (
      // <button onClick={onClick} className="sign-in-button">
      //   {name}
      // </button>
      <a href={ssoPath} className="nav-link">
        {name}
      </a>
    );
  }

  return (
    <Link
      to={path}
      className={`nav-link${active ? " disabled" : ""}`}
      aria-disabled={active}
    >
      {name}
    </Link>
  );
};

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
      {routes
        .filter(filterLabels)
        .map(({ label: name, path, isProtected, ssoPath }) => (
          <Button
            key={path}
            path={path}
            active={location.pathname === path}
            isAuthenticated={isAuthenticated}
            name={name as string}
            ssoPath={ssoPath as string}
            isProtected={isProtected}
          />
        ))}
      {!isAuthenticated && (
        <button onClick={signIn} className="sign-in-button">
          Single sign-on
        </button>
      )}
      {isAuthenticated && (
        <button
          onClick={signOut}
          className="sign-out-button"
          disabled={isSigningOut}
        >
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
