import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Sidebar() {

  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const { logout } = useAuth();


  const closeSidebar = () => {
    setIsOpen(false);
  };


  const handleLogout = () => {

    closeSidebar();

    logout();

    navigate('/login', {
      replace: true
    });

  };


  return (

    <>

      <button
        type="button"
        className="kb-sidebar-mobile-toggle"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menú"
      >

        <i className="bi bi-list"></i>

      </button>


      <div
        className={`kb-sidebar-overlay ${isOpen ? 'show' : ''}`}
        onClick={closeSidebar}
      ></div>



      <aside
        className={`kb-sidebar ${isOpen ? 'kb-sidebar-open' : ''}`}
      >



        <div className="kb-sidebar-header">

          <NavLink
            to="/"
            className="kb-sidebar-brand"
            onClick={closeSidebar}
          >

            <span className="kb-sidebar-brand-icon">

              <i className="bi bi-scissors"></i>

            </span>


            <div>

              <span className="kb-sidebar-brand-name">
                K' Bellos
              </span>

              <span className="kb-sidebar-brand-subtitle">
                Salón
              </span>

            </div>

          </NavLink>

        </div>



        <nav className="kb-sidebar-nav">

          <p className="kb-sidebar-section-title">
            PRINCIPAL
          </p>


          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `kb-sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={closeSidebar}
          >

            <i className="bi bi-grid-1x2"></i>

            <span>
              Inicio
            </span>

          </NavLink>


          <NavLink
            to="/clientes"
            className={({ isActive }) =>
              `kb-sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={closeSidebar}
          >

            <i className="bi bi-people"></i>

            <span>
              Clientes
            </span>

          </NavLink>


          <NavLink
            to="/agenda"
            className={({ isActive }) =>
              `kb-sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={closeSidebar}
          >

            <i className="bi bi-calendar3"></i>

            <span>
              Agenda
            </span>

          </NavLink>


          <NavLink
            to="/servicios"
            className={({ isActive }) =>
              `kb-sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={closeSidebar}
          >

            <i className="bi bi-scissors"></i>

            <span>
              Servicios
            </span>

          </NavLink>


          <NavLink
            to="/galeria"
            className={({ isActive }) =>
              `kb-sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={closeSidebar}
          >

            <i className="bi bi-images"></i>

            <span>
              Galería
            </span>

          </NavLink>



          <p className="kb-sidebar-section-title kb-sidebar-section-spaced">
            ADMINISTRACIÓN
          </p>


          <NavLink
            to="/ingresos"
            className={({ isActive }) =>
              `kb-sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={closeSidebar}
          >

            <i className="bi bi-cash-stack"></i>

            <span>
              Ingresos
            </span>

          </NavLink>


          <NavLink
            to="/reportes"
            className={({ isActive }) =>
              `kb-sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={closeSidebar}
          >

            <i className="bi bi-bar-chart"></i>

            <span>
              Reportes
            </span>

          </NavLink>


          <NavLink
            to="/configuracion"
            className={({ isActive }) =>
              `kb-sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={closeSidebar}
          >

            <i className="bi bi-gear"></i>

            <span>
              Configuración
            </span>

          </NavLink>

        </nav>



        <div className="kb-sidebar-footer">

          <button
            type="button"
            className="kb-sidebar-logout"
            onClick={handleLogout}
          >

            <i className="bi bi-box-arrow-right"></i>

            <span>
              Cerrar sesión
            </span>

          </button>

        </div>


      </aside>

    </>

  );

}

export default Sidebar;