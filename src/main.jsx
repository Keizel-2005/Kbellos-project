import React from 'react';
import ReactDOM from 'react-dom/client';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import App from './App';

import './styles/global.css';
import './styles/components.css';

import {
  ClientesProvider
} from './context/ClientesContext';

import {
  AgendaProvider
} from './context/AgendaContext';

import {
  ServiciosProvider
} from './context/ServiciosContext';

import {
  GaleriaProvider
} from './context/GaleriaContext';

import {
  IngresosProvider
} from './context/IngresosContext';

import {
  ConfiguracionProvider
} from './context/ConfiguracionContext';

import {
  ReportesProvider
} from './context/ReportesContext';


ReactDOM.createRoot(
  document.getElementById('root')
).render(

  <React.StrictMode>

    <ClientesProvider>

      <AgendaProvider>

        <ServiciosProvider>

          <GaleriaProvider>

            <IngresosProvider>

              <ConfiguracionProvider>

                <ReportesProvider>

                  <App />

                </ReportesProvider>

              </ConfiguracionProvider>

            </IngresosProvider>

          </GaleriaProvider>

        </ServiciosProvider>

      </AgendaProvider>

    </ClientesProvider>

  </React.StrictMode>

);