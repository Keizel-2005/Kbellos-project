import {
  useParams,
  Link,
  useNavigate
} from 'react-router-dom';

import {
  useClientes
} from '../context/ClientesContext';

import {
  useAgenda
} from '../context/AgendaContext';

function ClienteDetalle() {

  const {
    id
  } = useParams();

  const navigate = useNavigate();

  const {
    clients,
    deleteClient
  } = useClientes();

  const {
    appointments,
    loading: appointmentsLoading
  } = useAgenda();


  const client = clients.find(
    (item) =>
      String(item._id || item.id) === String(id)
  );


  const handleDelete = async () => {

    if (!client) {
      return;
    }

    const confirmed = window.confirm(
      `¿Estás seguro de eliminar a ${client.name}?`
    );

    if (!confirmed) {
      return;
    }

    const result = await deleteClient(
      client._id || client.id
    );

    if (result.success) {
      navigate('/clientes');
    }

  };


  if (!client) {

    return (

      <div>

        <div className="mb-4">

          <Link
            to="/clientes"
            className="kb-dashboard-section-link"
          >

            <i className="bi bi-arrow-left"></i>

            Volver a clientes

          </Link>

        </div>

        <div className="card border-0 shadow-sm">

          <div className="card-body text-center py-5">

            <div className="kb-stat-card-icon mx-auto mb-3">

              <i className="bi bi-person-x"></i>

            </div>

            <h2 className="h5 fw-semibold">
              Cliente no encontrado
            </h2>

            <p className="text-secondary mb-4">
              No existe un cliente con este identificador.
            </p>

            <Link
              to="/clientes"
              className="kb-button kb-button-primary"
            >

              <i className="bi bi-arrow-left"></i>

              Volver a clientes

            </Link>

          </div>

        </div>

      </div>

    );

  }


  const clientId =
    String(client._id || client.id || '');


  const initials =
    (client.name || '')
      .split(' ')
      .filter(Boolean)
      .map((name) => name[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();


  const now = new Date();

  const today =
    now.toISOString().split('T')[0];

  const currentTime =
    now.toTimeString().slice(0, 5);


  const getAppointmentClientId = (
    appointment
  ) => {

    if (!appointment) {
      return '';
    }

    const appointmentClient =
      appointment.client;


    if (
      appointmentClient &&
      typeof appointmentClient === 'object'
    ) {

      return String(
        appointmentClient._id ||
        appointmentClient.id ||
        ''
      );

    }


    return String(
      appointmentClient || ''
    );

  };


  const clientAppointments =
    appointments
      .filter((appointment) => {

        const appointmentClientId =
          getAppointmentClientId(
            appointment
          );

        return (
          appointmentClientId === clientId
        );

      })
      .sort((a, b) => {

        const dateA =
          `${a.date || '9999-12-31'}T${a.time || '00:00'}`;

        const dateB =
          `${b.date || '9999-12-31'}T${b.time || '00:00'}`;

        return (
          new Date(dateB) -
          new Date(dateA)
        );

      });


  const upcomingAppointments =
    clientAppointments
      .filter((appointment) => {

        if (
          appointment.status === 'Cancelada'
        ) {
          return false;
        }

        if (
          appointment.date > today
        ) {
          return true;
        }

        if (
          appointment.date === today &&
          appointment.time >= currentTime
        ) {
          return true;
        }

        return false;

      })
      .sort((a, b) => {

        const dateA =
          `${a.date}T${a.time || '00:00'}`;

        const dateB =
          `${b.date}T${b.time || '00:00'}`;

        return (
          new Date(dateA) -
          new Date(dateB)
        );

      });

  const nextAppointment =
    upcomingAppointments[0] || null;



  const pastAppointments =
    clientAppointments
      .filter((appointment) => {

        if (
          appointment.status === 'Cancelada'
        ) {
          return false;
        }

        if (
          appointment.date < today
        ) {
          return true;
        }

        if (
          appointment.date === today &&
          appointment.time < currentTime
        ) {
          return true;
        }

        return false;

      })
      .sort((a, b) => {

        const dateA =
          `${a.date}T${a.time || '00:00'}`;

        const dateB =
          `${b.date}T${b.time || '00:00'}`;

        return (
          new Date(dateB) -
          new Date(dateA)
        );

      });

  const lastAppointment =
    pastAppointments[0] || null;


  const formatDate = (date) => {

    if (!date) {
      return 'Sin fecha';
    }

    return new Date(
      `${date}T00:00:00`
    ).toLocaleDateString(
      'es-CR',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }
    );

  };


  const getStatusClass = (status) => {

    if (status === 'Confirmada') {

      return (
        'kb-appointment-status ' +
        'kb-appointment-status-confirmed'
      );

    }

    if (status === 'Cancelada') {

      return (
        'kb-appointment-status ' +
        'kb-appointment-status-cancelled'
      );

    }

    return (
      'kb-appointment-status ' +
      'kb-appointment-status-pending'
    );

  };


  const getAppointmentClientName = (
    appointment
  ) => {

    if (!appointment) {
      return 'Cliente';
    }

    if (
      appointment.client &&
      typeof appointment.client === 'object'
    ) {

      return (
        appointment.client.name ||
        client.name
      );

    }

    return client.name;

  };


  return (

    <div>

      {/* =====================================
          VOLVER
      ====================================== */}

      <div className="mb-4">

        <Link
          to="/clientes"
          className="kb-dashboard-section-link"
        >

          <i className="bi bi-arrow-left"></i>

          Volver a clientes

        </Link>

      </div>


      {/* =====================================
          PERFIL
      ====================================== */}

      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">

            <div className="d-flex align-items-center gap-3">

              <div className="kb-client-avatar">

                {initials}

              </div>

              <div>

                <p className="kb-dashboard-section-eyebrow mb-1">
                  PERFIL DEL CLIENTE
                </p>

                <h2 className="mb-1">
                  {client.name}
                </h2>

                <p className="text-secondary mb-0">
                  Cliente registrado en K' Bellos Salón.
                </p>

              </div>

            </div>


            <div className="d-flex flex-wrap gap-2">

              <Link
                to={`/clientes/${clientId}/editar`}
                className="kb-button kb-button-outline"
              >

                <i className="bi bi-pencil"></i>

                Editar cliente

              </Link>


              <button
                type="button"
                className="kb-button"
                onClick={handleDelete}
                style={{
                  backgroundColor:
                    'rgba(244, 67, 54, 0.08)',
                  color:
                    'var(--danger)'
                }}
              >

                <i className="bi bi-trash"></i>

                Eliminar

              </button>

            </div>

          </div>


          <hr className="my-4" />


          {/* DATOS DEL CLIENTE */}

          <div className="row g-4">

            <div className="col-12 col-md-4">

              <span className="d-block text-secondary small mb-1">
                Nombre completo
              </span>

              <strong>
                {client.name}
              </strong>

            </div>


            <div className="col-12 col-md-4">

              <span className="d-block text-secondary small mb-1">
                Teléfono
              </span>

              <strong>

                <i className="bi bi-telephone me-2"></i>

                {client.phone || 'Sin teléfono'}

              </strong>

            </div>


            <div className="col-12 col-md-4">

              <span className="d-block text-secondary small mb-1">
                Última visita
              </span>

              <strong>

                {appointmentsLoading ? (

                  'Cargando...'

                ) : lastAppointment ? (

                  formatDate(
                    lastAppointment.date
                  )

                ) : (

                  client.lastVisit ||
                  'Sin visitas'

                )}

              </strong>

            </div>


            {client.email && (

              <div className="col-12 col-md-4">

                <span className="d-block text-secondary small mb-1">
                  Correo electrónico
                </span>

                <strong>

                  <i className="bi bi-envelope me-2"></i>

                  {client.email}

                </strong>

              </div>

            )}


            {client.notes && (

              <div className="col-12">

                <span className="d-block text-secondary small mb-1">
                  Notas
                </span>

                <p className="mb-0">
                  {client.notes}
                </p>

              </div>

            )}

          </div>

        </div>

      </div>


      {/* =====================================
          RESUMEN DE CITAS
      ====================================== */}

      <div className="row g-4 mt-1">

        {/* TOTAL */}

        <div className="col-12 col-sm-6 col-xl-4">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body">

              <div className="kb-agenda-stat-icon">

                <i className="bi bi-calendar-week"></i>

              </div>

              <p className="kb-agenda-stat-label mt-3">
                Total de citas
              </p>

              <h3 className="kb-agenda-stat-value">

                {appointmentsLoading
                  ? '...'
                  : clientAppointments.length
                }

              </h3>

            </div>

          </div>

        </div>


        {/* PRÓXIMA CITA */}

        <div className="col-12 col-sm-6 col-xl-4">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body">

              <div className="kb-agenda-stat-icon kb-agenda-stat-confirmed">

                <i className="bi bi-calendar-check"></i>

              </div>

              <p className="kb-agenda-stat-label mt-3">
                Próxima cita
              </p>

              <h3 className="h5 fw-semibold">

                {appointmentsLoading ? (

                  'Cargando...'

                ) : nextAppointment ? (

                  formatDate(
                    nextAppointment.date
                  )

                ) : (

                  'Sin citas próximas'

                )}

              </h3>

              {nextAppointment && (

                <p className="text-secondary mb-0">

                  {nextAppointment.time}
                  {' · '}
                  {nextAppointment.service}

                </p>

              )}

            </div>

          </div>

        </div>


        {/* SERVICIO MÁS RECIENTE */}

        <div className="col-12 col-sm-6 col-xl-4">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body">

              <div className="kb-agenda-stat-icon kb-agenda-stat-pending">

                <i className="bi bi-scissors"></i>

              </div>

              <p className="kb-agenda-stat-label mt-3">
                Servicio más reciente
              </p>

              <h3 className="h5 fw-semibold">

                {lastAppointment
                  ? lastAppointment.service
                  : 'Sin servicios registrados'
                }

              </h3>

              {lastAppointment && (

                <p className="text-secondary mb-0">

                  {formatDate(
                    lastAppointment.date
                  )}

                </p>

              )}

            </div>

          </div>

        </div>

      </div>


      {/* =====================================
          HISTORIAL DE CITAS
      ====================================== */}

      <div className="card border-0 shadow-sm mt-4">

        <div className="card-body p-4">

          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">

            <div>

              <p className="kb-dashboard-section-eyebrow mb-1">
                HISTORIAL
              </p>

              <h3 className="kb-dashboard-section-title mb-1">
                Historial de citas
              </h3>

              <p className="text-secondary mb-0">
                Todas las citas registradas para {client.name}.
              </p>

            </div>


            <Link
              to="/agenda/nueva"
              state={{
                clientId: clientId,
                selectedDate:
                  nextAppointment?.date ||
                  today
              }}
              className="kb-button kb-button-primary"
            >

              <i className="bi bi-plus-lg"></i>

              Nueva cita

            </Link>

          </div>


          {appointmentsLoading ? (

            <div className="text-center py-5">

              <div
                className="spinner-border text-secondary mb-3"
                role="status"
              >

                <span className="visually-hidden">
                  Cargando...
                </span>

              </div>

              <p className="text-secondary mb-0">
                Cargando citas...
              </p>

            </div>

          ) : clientAppointments.length === 0 ? (

            <div className="text-center py-5">

              <i className="bi bi-calendar-x fs-1 text-secondary"></i>

              <p className="text-secondary mt-3 mb-1">
                Este cliente todavía no tiene citas.
              </p>

              <small className="text-secondary">
                Puedes registrar una nueva cita usando el botón superior.
              </small>

            </div>

          ) : (

            <div className="kb-appointments-list">

              {clientAppointments.map(
                (appointment) => (

                  <div
                    key={
                      appointment.id ||
                      appointment._id
                    }
                    className="kb-appointment-card"
                  >

                    {/* FECHA */}

                    <div
                      className="kb-appointment-time"
                      style={{
                        minWidth: '105px'
                      }}
                    >

                      {formatDate(
                        appointment.date
                      )}

                      <small className="d-block text-secondary">
                        {appointment.time}
                      </small>

                    </div>


                    {/* SERVICIO / CLIENTE */}

                    <div className="kb-appointment-client">

                      <div className="kb-appointment-avatar">

                        <i className="bi bi-scissors"></i>

                      </div>

                      <div>

                        <p className="kb-appointment-client-name">
                          {appointment.service}
                        </p>

                        <p className="kb-appointment-service">

                          {getAppointmentClientName(
                            appointment
                          )}

                        </p>

                      </div>

                    </div>


                    {/* ESTADO */}

                    <span
                      className={getStatusClass(
                        appointment.status
                      )}
                    >

                      {appointment.status || 'Pendiente'}

                    </span>


                    {/* ACCIONES */}

                    <div className="kb-agenda-actions">

                      <Link
                        to={`/agenda/${
                          appointment.id ||
                          appointment._id
                        }/editar`}
                        className="kb-agenda-action-button"
                        title="Editar cita"
                      >

                        <i className="bi bi-pencil"></i>

                      </Link>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default ClienteDetalle;