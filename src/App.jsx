import { NavLink, Outlet } from "react-router-dom";
import "./App.css";

export default function App() {
  return (
    <div className="layout">
      <nav className="nav">
        <div className="container nav-inner">
          <div className="brand">TP4</div>
          <div className="links">
            <NavLink to="/" end className="link">Inicio</NavLink>
            <NavLink to="/servicios" className="link">Servicios</NavLink>
            <NavLink to="/contacto" className="link">Contacto</NavLink>
            <NavLink to="/api" className="link">API</NavLink>
          </div>
        </div>
      </nav>

      <div className="page">
        <div className="container">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

