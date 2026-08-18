import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';


import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';


import DashboardLayout from './layouts/DashboardLayout';


import Dashboard from './pages/Dashboard';


import Clientes from './pages/Clientes';
import NuevoCliente from './pages/NuevoCliente';
import ClienteDetalle from './pages/ClienteDetalle';
import EditarCliente from './pages/EditarCliente';


import Agenda from './pages/Agenda';
import NuevaCita from './pages/NuevaCita';
import EditarCita from './pages/EditarCita';


import Servicios from './pages/Servicios';
import NuevoServicio from './pages/NuevoServicio';
import EditarServicio from './pages/EditarServicio';


import Galeria from './pages/Galeria';
import NuevoImagen from './pages/NuevoImagen';
import EditarImagen from './pages/EditarImagen';


import Ingresos from './pages/Ingresos';
import NuevoIngreso from './pages/NuevoIngreso';
import EditarIngreso from './pages/EditarIngreso';


import Reportes from './pages/Reportes';


import Configuracion from './pages/Configuracion';

import PublicRoute from './components/PublicRoute';

function Placeholder({ title }) {

  return (
    <div className="container py-5">

      <p className="text-uppercase fw-semibold mb-2">
        K' Bellos Salón
      </p>

      <h1 className="display-5 fw-bold mb-3">
        {title}
      </h1>

      <p className="text-secondary">
        Esta sección será desarrollada próximamente.
      </p>

    </div>
  );
}



function App() {

  return (

    <AuthProvider>

      <BrowserRouter>

        <Routes>

          {/* =====================================
              LOGIN
          ====================================== */}

          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />


          {/* =====================================
              INICIO
              Redirige al dashboard
          ====================================== */}

          <Route
            path="/"
            element={
              <Navigate
                to="/dashboard"
                replace
              />
            }
          />


          {/* =====================================
              DASHBOARD
          ====================================== */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />


          {/* =====================================
              CLIENTES
          ====================================== */}

          <Route
            path="/clientes"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Clientes />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/clientes/nuevo"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <NuevoCliente />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/clientes/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <ClienteDetalle />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/clientes/:id/editar"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <EditarCliente />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />


          {/* =====================================
              AGENDA
          ====================================== */}

          <Route
            path="/agenda"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Agenda />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/agenda/nueva"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <NuevaCita />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/agenda/:id/editar"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <EditarCita />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />


          {/* =====================================
              SERVICIOS
          ====================================== */}

          <Route
            path="/servicios"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Servicios />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/servicios/nuevo"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <NuevoServicio />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/servicios/:id/editar"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <EditarServicio />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />


          {/* =====================================
              GALERÍA
          ====================================== */}

          <Route
            path="/galeria"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Galeria />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/galeria/nueva"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <NuevoImagen />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/galeria/:id/editar"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <EditarImagen />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />


          {/* =====================================
              INGRESOS
          ====================================== */}

          <Route
            path="/ingresos"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Ingresos />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/ingresos/nuevo"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <NuevoIngreso />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/ingresos/:id/editar"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <EditarIngreso />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />


          {/* =====================================
              REPORTES
          ====================================== */}

          <Route
            path="/reportes"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Reportes />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />


          {/* =====================================
              CONFIGURACIÓN
          ====================================== */}

          <Route
            path="/configuracion"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Configuracion />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />


          {/* =====================================
              RUTA NO ENCONTRADA
          ====================================== */}

          <Route
            path="*"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Placeholder
                    title="Página no encontrada"
                  />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

        </Routes>

      </BrowserRouter>

    </AuthProvider>

  );
}

export default App;