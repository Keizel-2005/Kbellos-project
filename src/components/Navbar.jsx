import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="kb-navbar">
      <div className="container">
        <div className="kb-navbar-content">

          <a
            href="/"
            className="kb-navbar-brand"
            onClick={closeMenu}
          >
            <span className="kb-navbar-brand-icon">
              <i className="bi bi-scissors"></i>
            </span>

            <span>
              K' Bellos <strong>Salón</strong>
            </span>
          </a>

          <button
            className="kb-navbar-toggle"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <i
              className={`bi ${
                menuOpen ? 'bi-x-lg' : 'bi-list'
              }`}
            ></i>
          </button>

          <div
            className={`kb-navbar-menu ${
              menuOpen ? 'kb-navbar-menu-open' : ''
            }`}
          >
            <a
              href="/"
              className="kb-navbar-link active"
              onClick={closeMenu}
            >
              Inicio
            </a>

            <a
              href="#servicios"
              className="kb-navbar-link"
              onClick={closeMenu}
            >
              Servicios
            </a>

            <a
              href="#galeria"
              className="kb-navbar-link"
              onClick={closeMenu}
            >
              Galería
            </a>

            <a
              href="#nosotros"
              className="kb-navbar-link"
              onClick={closeMenu}
            >
              Nosotros
            </a>

            <a
              href="#contacto"
              className="kb-navbar-link"
              onClick={closeMenu}
            >
              Contacto
            </a>

            <a
              href="/login"
              className="kb-navbar-login"
              onClick={closeMenu}
            >
              Iniciar sesión
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;