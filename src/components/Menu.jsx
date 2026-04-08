import { NavLink } from 'react-router-dom';

function Menu() {
  return (
    <header className="topbar">
      <div className="topbar__intro">
        <p className="eyebrow">Panel administrativo</p>
        <h1 className="topbar__title">Sistema de gestion</h1>
        <p className="topbar__text">
          Administra usuarios, productos, clientes y proveedores desde un mismo lugar.
        </p>
      </div>

      <nav className="topbar__nav">
        <NavLink to="/" className={({ isActive }) => `nav-pill${isActive ? ' active' : ''}`} end>
          Inicio
        </NavLink>
        <NavLink to="/usuarios" className={({ isActive }) => `nav-pill${isActive ? ' active' : ''}`}>
          Usuarios
        </NavLink>
        <NavLink to="/productos" className={({ isActive }) => `nav-pill${isActive ? ' active' : ''}`}>
          Productos
        </NavLink>
        <NavLink to="/clientes" className={({ isActive }) => `nav-pill${isActive ? ' active' : ''}`}>
          Clientes
        </NavLink>
        <NavLink
          to="/proveedores"
          className={({ isActive }) => `nav-pill${isActive ? ' active' : ''}`}
        >
          Proveedores
        </NavLink>
      </nav>
    </header>
  );
}

export default Menu;
