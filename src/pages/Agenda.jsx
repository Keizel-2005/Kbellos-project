import {
  Link,
  useLocation
} from 'react-router-dom';

import {
  useEffect,
  useState
} from 'react';

import Card from '../components/Card';

import {
  useAgenda
} from '../context/AgendaContext';

import {
  useClientes
} from '../context/ClientesContext';


function Agenda() {

  const location = useLocation();


  const {
    appointments = [],
    deleteAppointment,
    loading,
    error
  } = useAgenda();


  const {
    clients = []
  } = useClientes();


  const today =
    new Date()
      .toISOString()
      .split('T')[0];


  const [
    selectedDate,
    setSelectedDate
  ] = useState(
    location.state?.selectedDate || today
  );


  const [
    statusFilter,
    setStatusFilter
  ] = useState('Todas');


  useEffect(() => {

    if (
      location.state?.selectedDate
    ) {

      setSelectedDate(
        location.state.selectedDate
      );

      setStatusFilter('Todas');

    }

  }, [
    location.state?.selectedDate
  ]);



  const getClientName = (appointment) => {


    if (
      appointment?.client &&
      typeof appointment.client === 'object'
    ) {

      return (
        appointment.client.name ||
        appointment.client.fullName ||
        'Cliente'
      );

    }


    if (
      appointment?.client
    ) {

      const clientId =
        String(
          appointment.client
        );


      const foundClient =
        clients.find(
          (client) =>
            String(
              client._id ||
              client.id
            ) === clientId
        );


      if (foundClient) {

        return (
          foundClient.name ||
          foundClient.fullName ||
          'Cliente'
        );

      }

    }


    return 'Cliente';

  };


  const handleDelete = async (
    appointment
  ) => {

    const clientName =
      getClientName(
        appointment
      );


    const confirmed =
      window.confirm(
        `¿Estás seguro de eliminar la cita de ${clientName}?`
      );


    if (!confirmed) {
      return;
    }


    const appointmentId =
      appointment._id ||
      appointment.id;


    if (!appointmentId) {

      window.alert(
        'No se pudo identificar la cita.'
      );

      return;

    }


    try {

      const result =
        await deleteAppointment(
          appointmentId
        );


      if (!result?.success) {

        window.alert(
          result?.message ||
          'No se pudo eliminar la cita.'
        );

      }

    } catch (error) {

      console.error(
        'Error al eliminar cita:',
        error
      );


      window.alert(
        'No se pudo eliminar la cita.'
      );

    }

  };


  const changeDate = (days) => {

    const currentDate =
      new Date(
        `${selectedDate}T00:00:00`
      );


    currentDate.setDate(
      currentDate.getDate() + days
    );


    const newDate =
      currentDate
        .toISOString()
        .split('T')[0];


    setSelectedDate(
      newDate
    );


    setStatusFilter(
      'Todas'
    );

  };


  const goToToday = () => {

    setSelectedDate(
      today
    );


    setStatusFilter(
      'Todas'
    );

  };


  const isToday =
    selectedDate === today;



  const appointmentsByDate =
    Array.isArray(appointments)

      ? appointments.filter(
          (appointment) =>
            appointment.date ===
            selectedDate
        )

      : [];




  const filteredAppointments =
    appointmentsByDate

      .filter(
        (appointment) => {

          if (
            statusFilter === 'Todas'
          ) {

            return true;

          }

          return (
            appointment.status ===
            statusFilter
          );

        }
      )

      .sort(
        (a, b) =>
          String(
            a.time || ''
          ).localeCompare(
            String(
              b.time || ''
            )
          )
      );


 

  const totalAppointments =
    appointmentsByDate.length;


  const confirmedAppointments =
    appointmentsByDate.filter(
      (appointment) =>
        appointment.status ===
        'Confirmada'
    ).length;


  const pendingAppointments =
    appointmentsByDate.filter(
      (appointment) =>
        appointment.status ===
        'Pendiente'
    ).length;


  const cancelledAppointments =
    appointmentsByDate.filter(
      (appointment) =>
        appointment.status ===
        'Cancelada'
    ).length;


  

  const formattedDate =
    new Date(
      `${selectedDate}T00:00:00`
    ).toLocaleDateString(
      'es-CR',
      {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }
    );



  return (

    <div>


      <div className="mb-4">

        <p className="kb-dashboard-section-eyebrow">
          AGENDA
        </p>

        <h2 className="kb-dashboard-section-title">
          Agenda de citas
        </h2>

        <p className="text-secondary mb-0">
          Administra las citas programadas de K' Bellos Salón.
        </p>

      </div>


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


      <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4">

        <div>

          <label
            htmlFor="agenda-date"
            className="form-label fw-semibold mb-1"
          >
            Fecha
          </label>


          <div className="d-flex align-items-center gap-2">

            {/* DÍA ANTERIOR */}

            <button
              type="button"
              className="kb-agenda-action-button"
              onClick={() =>
                changeDate(-1)
              }
              title="Día anterior"
            >

              <i className="bi bi-chevron-left"></i>

            </button>


            {/* FECHA */}

            <input
              id="agenda-date"
              type="date"
              className="form-control"
              value={selectedDate}
              onChange={(event) => {

                setSelectedDate(
                  event.target.value
                );

                setStatusFilter(
                  'Todas'
                );

              }}
            />


            {/* DÍA SIGUIENTE */}

            <button
              type="button"
              className="kb-agenda-action-button"
              onClick={() =>
                changeDate(1)
              }
              title="Día siguiente"
            >

              <i className="bi bi-chevron-right"></i>

            </button>


            {/* HOY */}

            <button
              type="button"
              className="kb-button kb-button-outline"
              onClick={goToToday}
              disabled={isToday}
            >

              <i className="bi bi-calendar-check"></i>

              Hoy

            </button>

          </div>

        </div>


        {/* NUEVA CITA */}

        <Link
          to="/agenda/nueva"
          state={{
            selectedDate
          }}
          className="kb-button kb-button-primary"
        >

          <i className="bi bi-plus-lg"></i>

          Nueva cita

        </Link>

      </div>


      <Card className="mb-4">

        <div className="d-flex align-items-center gap-3">

          <div className="kb-agenda-date-icon">

            <i className="bi bi-calendar3"></i>

          </div>


          <div>

            <p className="text-secondary mb-1">

              {isToday
                ? 'Hoy'
                : 'Fecha seleccionada'
              }

            </p>


            <h3 className="kb-agenda-selected-date mb-0 text-capitalize">

              {formattedDate}

            </h3>

          </div>

        </div>

      </Card>



      <div className="row g-4 mb-4">

        {/* TOTAL */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon">

              <i className="bi bi-calendar-week"></i>

            </div>


            <div>

              <p className="kb-agenda-stat-label">
                Citas del día
              </p>

              <h3 className="kb-agenda-stat-value">
                {totalAppointments}
              </h3>

            </div>

          </Card>

        </div>


        {/* CONFIRMADAS */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-confirmed">

              <i className="bi bi-calendar-check"></i>

            </div>


            <div>

              <p className="kb-agenda-stat-label">
                Confirmadas
              </p>

              <h3 className="kb-agenda-stat-value">
                {confirmedAppointments}
              </h3>

            </div>

          </Card>

        </div>


        {/* PENDIENTES */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-pending">

              <i className="bi bi-clock"></i>

            </div>


            <div>

              <p className="kb-agenda-stat-label">
                Pendientes
              </p>

              <h3 className="kb-agenda-stat-value">
                {pendingAppointments}
              </h3>

            </div>

          </Card>

        </div>


        {/* CANCELADAS */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-cancelled">

              <i className="bi bi-calendar-x"></i>

            </div>


            <div>

              <p className="kb-agenda-stat-label">
                Canceladas
              </p>

              <h3 className="kb-agenda-stat-value">
                {cancelledAppointments}
              </h3>

            </div>

          </Card>

        </div>

      </div>



      <Card>

        <div className="kb-agenda-header">

          <div>

            <p className="kb-dashboard-section-eyebrow">
              CITAS
            </p>

            <h3 className="kb-dashboard-section-title">
              Citas programadas
            </h3>

          </div>


          {/* FILTRO */}

          <div className="kb-agenda-filter">

            <label
              htmlFor="status-filter"
              className="form-label mb-1"
            >
              Estado
            </label>


            <select
              id="status-filter"
              className="form-select"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value
                )
              }
            >

              <option value="Todas">
                Todas
              </option>

              <option value="Confirmada">
                Confirmadas
              </option>

              <option value="Pendiente">
                Pendientes
              </option>

              <option value="Cancelada">
                Canceladas
              </option>

            </select>

          </div>

        </div>



        <div className="kb-appointments-list">

          {/* CARGANDO */}

          {loading ? (

            <div className="text-center py-5">

              <div
                className="spinner-border text-secondary"
                role="status"
              >

                <span className="visually-hidden">
                  Cargando...
                </span>

              </div>


              <p className="text-secondary mt-3 mb-0">
                Cargando citas...
              </p>

            </div>

          ) : filteredAppointments.length === 0 ? (


            <div className="text-center py-5">

              <i className="bi bi-calendar-x fs-1 text-secondary"></i>


              <p className="text-secondary mt-3 mb-1">

                {appointmentsByDate.length === 0

                  ? 'No hay citas para esta fecha.'

                  : 'No hay citas que coincidan con el estado seleccionado.'

                }

              </p>


              <small className="text-secondary">

                {appointmentsByDate.length === 0

                  ? 'Puedes seleccionar otra fecha o registrar una nueva cita.'

                  : 'Prueba seleccionando otro estado.'

                }

              </small>

            </div>

          ) : (


            filteredAppointments.map(
              (appointment) => {

                const appointmentId =
                  appointment._id ||
                  appointment.id;


                const clientName =
                  getClientName(
                    appointment
                  );


                const clientInitials =
                  clientName
                    .split(' ')
                    .filter(Boolean)
                    .map(
                      (name) =>
                        name[0]
                    )
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();


                return (

                  <div
                    key={appointmentId}
                    className="kb-appointment-card"
                  >

                    {/* =================================
                        HORA
                    ================================== */}

                    <div className="kb-appointment-time">

                      {appointment.time}

                    </div>


                    {/* =================================
                        CLIENTE
                    ================================== */}

                    <div className="kb-appointment-client">

                      <div className="kb-appointment-avatar">

                        {clientInitials}

                      </div>


                      <div>

                        <p className="kb-appointment-client-name">

                          {clientName}

                        </p>


                        <p className="kb-appointment-service">

                          {appointment.service}

                        </p>


                        {/* NOTAS */}

                        {appointment.notes && (

                          <small className="text-secondary">

                            <i className="bi bi-sticky me-1"></i>

                            {appointment.notes}

                          </small>

                        )}

                      </div>

                    </div>


                    {/* =================================
                        ESTADO
                    ================================== */}

                    <span
                      className={

                        appointment.status ===
                        'Confirmada'

                          ? 'kb-appointment-status kb-appointment-status-confirmed'

                          : appointment.status ===
                            'Cancelada'

                            ? 'kb-appointment-status kb-appointment-status-cancelled'

                            : 'kb-appointment-status kb-appointment-status-pending'

                      }
                    >

                      {appointment.status}

                    </span>


                    {/* =================================
                        ACCIONES
                    ================================== */}

                    <div className="kb-agenda-actions">

                      {/* EDITAR */}

                      <Link
                        to={`/agenda/${appointmentId}/editar`}
                        className="kb-agenda-action-button"
                        title="Editar cita"
                      >

                        <i className="bi bi-pencil"></i>

                      </Link>


                      {/* ELIMINAR */}

                      <button
                        type="button"
                        className="kb-agenda-action-button kb-agenda-delete"
                        title="Eliminar cita"
                        onClick={() =>
                          handleDelete(
                            appointment
                          )
                        }
                      >

                        <i className="bi bi-trash"></i>

                      </button>

                    </div>

                  </div>

                );

              }
            )

          )}

        </div>

      </Card>

    </div>

  );

}

export default Agenda;