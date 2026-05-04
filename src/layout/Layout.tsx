// src/layout/Layout.tsx
import { NavLink, Outlet } from "react-router-dom";

const Layout: React.FC = () => {
  return (
    <div className="app-container">

     {/*
      <header className="bg-dark text-white w-100">
        <div className="container-fluid py-3 d-flex align-items-center">

          <div className="d-flex align-items-center">
            <h4 className="m-0 me-4">MyApp</h4>
            <NavLink className="text-white me-3" to="/">Home</NavLink>
            <NavLink className="text-white me-3" to="/about">About</NavLink>
            <NavLink className="text-white me-3" to="/chatagent">My Chat Agent</NavLink>
          </div>

          <div className="ms-auto">
            <NavLink className="text-white me-3" to="/login">Login</NavLink>
            <NavLink className="text-white" to="/register">Register</NavLink>
          </div>

        </div>
      </header>
    */}
    
      {/* 🔷 BODY */}
      <main className="main-content">
        <div className="container-fluid">
          <Outlet />
        </div>
      </main>

      {/* 🔷 FOOTER (Full Width) */}
      <footer className="bg-dark text-white text-center py-3 w-100">
        <p className="m-0">© 2026 MyApp | All Rights Reserved</p>
      </footer>

    </div>
  );
};

export default Layout;