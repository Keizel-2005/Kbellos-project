import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';

import {
  useClientes
} from '../context/ClientesContext';

import {
  useAgenda
} from '../context/AgendaContext';

function Clientes() {

  const [search, setSearch] = useState('');

  const {
    clients,
    loading,
    error
  } = useClientes();

  const {
    appointments,
    loading: appointmentsLoading
  } = useAgenda();

  const searchValue =
    search.toLowerCase().trim();

  const filteredClients =
    clients.filter((client) => {

      const name =
        client.name || '';

      const phone =
        client.phone || '';

      return (
        name
          .toLowerCase()
          .includes(searchValue)
        ||
        phone
          .toLowerCase()
          .includes(searchValue)
      );

    });


  const getId = (value) => {

    if (!value) {
      return '';
    }

    if (typeof value === 'object') {

      return String(
        value._id ||
        value.id ||
        ''
      );

    }

    return String(value);

  };


  const normalizeText = (value) => {

    return String(value || '')
      .trim()
      .toLowerCase();

  };


  const getNextAppointment = (client) => {

    if (!Array.isArray(appointments)) {
      return null;
    }

    const clientId =
      getId(client);

    const clientName =
      normalizeText(client.name);

    const today =
      new Date()
        .toISOString()
        .split('T')[0];

    const clientAppointments =
      appointments.filter((appointment) => {

        if (!appointment) {
          return false;
        }


        if (!appointment.date) {
          return false;
        }

        if (appointment.date < today) {
          return false;
        }


        const appointmentClient =
          appointment.client;

        const appointmentClientId =
          getId(appointmentClient);


        if (
          clientId &&
          appointmentClientId &&
          clientId === appointmentClientId
        ) {

          return true;

        }


        let appointmentClientName = '';

        if (
          appointmentClient &&
          typeof appointmentClient === 'object'
        ) {

          appointmentClientName =
            normalizeText(
              appointmentClient.name
            );

        } else if (
          typeof appointmentClient === 'string'
        ) {

          appointmentClientName =
            normalizeText(
              appointmentClient
            );

        }

        if (
          clientName &&
          appointmentClientName &&
          clientName === appointmentClientName
        ) {

          return true;

        }

        return false;

      });


    clientAppointments.sort((a, b) => {

      const dateA =
        `${a.date || ''} ${a.time || ''}`;

      const dateB =
        `${b.date || ''} ${b.time || ''}`;

      return dateA.localeCompare(dateB);

    });

    return (
      clientAppointments[0] ||
      null
    );

  };


  const formatAppointmentDate = (date) => {

    if (!date) {
      return '';
    }

    const parts =
      date.split('-');

    if (parts.length !== 3) {
      return date;
    }

    const [
      year,
      month,
      day
    ] = parts;

    return `${day}/${month}/${year}`;

  };

  return (

    <div>

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">

        <div>

          <p className="kb-dashboard-section-eyebrow mb-1">
            GESTIÓN
          </p>

          <h2 className="kb-dashboard-section-title mb-1">
            Clientes
          </h2>

          <p className="text-secondary mb-0">
            Administra los clientes registrados en K' Bellos Salón.
          </p>

        </div>

        <Link
          to="/clientes/nuevo"
          className="kb-button kb-button-primary"
        >

          <i className="bi bi-person-plus"></i>

          Nuevo cliente

        </Link>

      </div>


      {/* =====================================
          BUSCADOR
      ====================================== */}

      <Card className="mb-4">

        <div className="row align-items-center g-3">

          <div className="col-12 col-md-8 col-lg-6">

            <div className="input-group">

              <span className="input-group-text bg-white">

                <i className="bi bi-search text-secondary"></i>

              </span>

              <input
                type="text"
                className="form-control"
                placeholder="Buscar por nombre o teléfono..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />

            </div>

          </div>

          <div className="col-12 col-md-4 col-lg-6 text-md-end">

            {!loading && (

              <span className="text-secondary small">

                {filteredClients.length}{' '}

                {filteredClients.length === 1
                  ? 'cliente encontrado'
                  : 'clientes encontrados'
                }

              </span>

            )}

          </div>

        </div>

      </Card>


      {/* =====================================
          ERROR
      ====================================== */}

      {error && (

        <div
          className="alert alert-danger d-flex align-items-center gap-2 mb-4"
          role="alert"
        >

          <i className="bi bi-exclamation-circle"></i>

          <span>
            {error}
          </span>

        </div>

      )}


      {/* =====================================
          CARGANDO
      ====================================== */}

      {loading && (

        <Card className="text-center py-5">

          <div
            className="spinner-border text-secondary mb-3"
            role="status"
          >

            <span className="visually-hidden">
              Cargando...
            </span>

          </div>

          <p className="text-secondary mb-0">
            Cargando clientes...
          </p>

        </Card>

      )}


      {/* =====================================
          CLIENTES
      ====================================== */}

      {!loading && (

        <div className="row g-4">

          {filteredClients.map((client) => {

            const nextAppointment =
              getNextAppointment(client);

            return (

              <div
                className="col-12 col-md-6 col-xl-4"
                key={client._id || client.id}
              >

                <Card className="h-100">

                  {/* ============================
                      INFORMACIÓN
                  ============================= */}

                  <div className="d-flex align-items-center gap-3">

                    <div className="kb-client-avatar">

                      {(client.name || '')
                        .split(' ')
                        .filter(Boolean)
                        .map((name) => name[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()
                      }

                    </div>

                    <div className="flex-grow-1">

                      <h3 className="kb-client-name mb-1">
                        {client.name}
                      </h3>

                      <p className="kb-client-phone mb-0">

                        <i className="bi bi-telephone me-1"></i>

                        {client.phone}

                      </p>

                    </div>

                  </div>


                  <hr className="my-3" />


                  {/* ============================
                      ÚLTIMA VISITA
                  ============================= */}

                  <div className="d-flex justify-content-between align-items-center">

                    <div>

                      <span className="d-block text-secondary small">
                        Última visita
                      </span>

                      <span className="fw-semibold small">
                        {client.lastVisit || 'Nuevo'}
                      </span>

                    </div>

                    <Link
                      to={`/clientes/${client._id}`}
                      className="btn btn-light btn-sm"
                    >

                      Ver perfil

                      <i className="bi bi-arrow-right ms-1"></i>

                    </Link>

                  </div>


                  {/* ============================
                      PRÓXIMA CITA
                  ============================= */}

                  <div className="mt-3 pt-3 border-top">

                    <span className="d-block text-secondary small mb-1">

                      <i className="bi bi-calendar-event me-1"></i>

                      Próxima cita

                    </span>

                    {appointmentsLoading ? (

                      <span className="text-secondary small">
                        Cargando citas...
                      </span>

                    ) : nextAppointment ? (

                      <div>

                        <div className="fw-semibold small">

                          {formatAppointmentDate(
                            nextAppointment.date
                          )}

                          {' · '}

                          {nextAppointment.time}

                        </div>

                        <div className="text-secondary small mt-1">

                          {nextAppointment.service}

                        </div>

                        <span
                          className={
                            `badge mt-2 ${
                              nextAppointment.status === 'Confirmada'
                                ? 'bg-success-subtle text-success'
                                : nextAppointment.status === 'Cancelada'
                                  ? 'bg-danger-subtle text-danger'
                                  : 'bg-warning-subtle text-warning-emphasis'
                            }`
                          }
                        >

                          {nextAppointment.status || 'Pendiente'}

                        </span>

                      </div>

                    ) : (

                      <span className="text-secondary small">

                        Sin citas próximas

                      </span>

                    )}

                  </div>

                </Card>

              </div>

            );

          })}


          {/* =================================
              SIN RESULTADOS
          ================================== */}

          {filteredClients.length === 0 && (

            <div className="col-12">

              <Card className="text-center py-5">

                <div className="kb-stat-card-icon mx-auto mb-3">

                  <i className="bi bi-search"></i>

                </div>

                <h3 className="h5 fw-semibold">
                  No encontramos clientes
                </h3>

                <p className="text-secondary mb-0">

                  {searchValue

                    ? 'Intenta buscar utilizando otro nombre o número de teléfono.'

                    : 'Todavía no hay clientes registrados.'
                  }

                </p>

              </Card>

            </div>

          )}

        </div>

      )}

    </div>

  );

}

export default Clientes;