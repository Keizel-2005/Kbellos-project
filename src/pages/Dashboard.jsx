import { Link } from 'react-router-dom';

import Card from '../components/Card';

import { useClientes } from '../context/ClientesContext';
import { useAgenda } from '../context/AgendaContext';
import { useServicios } from '../context/ServiciosContext';
import { useIngresos } from '../context/IngresosContext';

function Dashboard() {


  const { clients } =
    useClientes();

  const { appointments } =
    useAgenda();

  const { services } =
    useServicios();

  const { incomes } =
    useIngresos();


  const today =
    new Date()
      .toISOString()
      .split('T')[0];


  const appointmentsToday =
    appointments.filter(
      (appointment) =>
        appointment.date === today
    );


  const currentDate =
    new Date();

  const monthlyIncome =
    incomes
      .filter((income) => {

        const incomeDate =
          new Date(income.date);

        return (
          incomeDate.getMonth() ===
            currentDate.getMonth() &&

          incomeDate.getFullYear() ===
            currentDate.getFullYear()
        );

      })
      .reduce(
        (total, income) =>
          total +
          Number(income.amount || 0),
        0
      );


  const formattedIncome =
    monthlyIncome.toLocaleString(
      'es-CR',
      {
        style: 'currency',
        currency: 'CRC',
        maximumFractionDigits: 0
      }
    );


  const recentClients =
    [...clients]
      .reverse()
      .slice(0, 4);


  const upcomingAppointments =
    [...appointments]
      .filter(
        (appointment) =>
          appointment.date >= today &&
          appointment.status !== 'Cancelada'
      )
      .sort((a, b) => {

        const dateA =
          `${a.date || ''} ${a.time || ''}`;

        const dateB =
          `${b.date || ''} ${b.time || ''}`;

        return dateA.localeCompare(
          dateB
        );

      })
      .slice(0, 6);


  const getClientName = (appointment) => {

    if (
      appointment.client &&
      typeof appointment.client === 'object'
    ) {

      return (
        appointment.client.name ||
        'Cliente'
      );

    }

    return (
      appointment.client ||
      'Cliente'
    );

  };


  const getClientInitials = (appointment) => {

    const clientName =
      getClientName(appointment);

    return clientName
      .split(' ')
      .filter(Boolean)
      .map(
        (name) =>
          name[0]
      )
      .join('')
      .slice(0, 2)
      .toUpperCase();

  };
  

  const getAppointmentId = (appointment) => {

    return (
      appointment._id ||
      appointment.id
    );

  };

  return (

    <div>

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="mb-4">

        <p className="kb-dashboard-section-eyebrow">
          RESUMEN
        </p>

        <h2 className="kb-dashboard-section-title">
          Panel administrativo
        </h2>

        <p className="text-secondary mb-0">
          Aquí tienes un resumen de la actividad de K' Bellos Salón.
        </p>

      </div>


      {/* =====================================
          ESTADÍSTICAS
      ====================================== */}

      <div className="row g-4">


        {/* CLIENTES */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-stat-card">

            <div className="kb-stat-card-header">

              <span className="kb-stat-card-icon">

                <i className="bi bi-people"></i>

              </span>

            </div>

            <div className="kb-stat-card-content">

              <p className="kb-stat-card-label">
                Clientes registrados
              </p>

              <h3 className="kb-stat-card-value">
                {clients.length}
              </h3>

              <p className="kb-stat-card-description">
                Clientes en el sistema
              </p>

            </div>

          </Card>

        </div>


        {/* CITAS */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-stat-card">

            <div className="kb-stat-card-header">

              <span className="kb-stat-card-icon">

                <i className="bi bi-calendar-check"></i>

              </span>

            </div>

            <div className="kb-stat-card-content">

              <p className="kb-stat-card-label">
                Citas de hoy
              </p>

              <h3 className="kb-stat-card-value">
                {appointmentsToday.length}
              </h3>

              <p className="kb-stat-card-description">
                Citas programadas para hoy
              </p>

            </div>

          </Card>

        </div>


        {/* INGRESOS */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-stat-card">

            <div className="kb-stat-card-header">

              <span className="kb-stat-card-icon">

                <i className="bi bi-cash-stack"></i>

              </span>

            </div>

            <div className="kb-stat-card-content">

              <p className="kb-stat-card-label">
                Ingresos del mes
              </p>

              <h3 className="kb-stat-card-value">
                {formattedIncome}
              </h3>

              <p className="kb-stat-card-description">
                Total registrado este mes
              </p>

            </div>

          </Card>

        </div>


        {/* SERVICIOS */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-stat-card">

            <div className="kb-stat-card-header">

              <span className="kb-stat-card-icon">

                <i className="bi bi-scissors"></i>

              </span>

            </div>

            <div className="kb-stat-card-content">

              <p className="kb-stat-card-label">
                Servicios
              </p>

              <h3 className="kb-stat-card-value">
                {services.length}
              </h3>

              <p className="kb-stat-card-description">
                Servicios registrados
              </p>

            </div>

          </Card>

        </div>

      </div>


      {/* =====================================
          AGENDA
      ====================================== */}

      <div className="row g-4 mt-1">

        <div className="col-12">

          <Card className="kb-dashboard-section">

            <div className="kb-dashboard-section-header">

              <div>

                <p className="kb-dashboard-section-eyebrow">
                  AGENDA
                </p>

                <h3 className="kb-dashboard-section-title">
                  Próximas citas
                </h3>

              </div>


              <Link
                to="/agenda"
                className="kb-dashboard-section-link"
              >

                Ver agenda

                <i className="bi bi-arrow-right"></i>

              </Link>

            </div>


            <div className="kb-appointments-list">


              {upcomingAppointments.length === 0 ? (

                <div className="text-center py-5">

                  <i className="bi bi-calendar-x fs-1 text-secondary"></i>

                  <p className="text-secondary mt-3 mb-0">
                    No hay próximas citas.
                  </p>

                </div>

              ) : (

                upcomingAppointments.map(
                  (appointment) => (

                    <div
                      className="kb-appointment-card"
                      key={getAppointmentId(appointment)}
                    >


                      {/* HORA */}

                      <div className="kb-appointment-time">

                        {appointment.time}

                      </div>


                      {/* CLIENTE */}

                      <div className="kb-appointment-client">

                        <div className="kb-appointment-avatar">

                          {getClientInitials(
                            appointment
                          )}

                        </div>


                        <div>

                          <p className="kb-appointment-client-name">

                            {getClientName(
                              appointment
                            )}

                          </p>

                          <p className="kb-appointment-service">

                            {appointment.service}

                          </p>

                        </div>

                      </div>


                      {/* FECHA */}

                      <div className="text-secondary">

                        {appointment.date}

                      </div>


                      {/* ESTADO */}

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

                        {appointment.status || 'Pendiente'}

                      </span>

                    </div>

                  )
                )

              )}

            </div>

          </Card>

        </div>

      </div>


      {/* =====================================
          CLIENTES RECIENTES
      ====================================== */}

      <div className="row g-4 mt-1">


        <div className="col-12 col-lg-6">

          <Card className="kb-dashboard-section">

            <div className="kb-dashboard-section-header">

              <div>

                <p className="kb-dashboard-section-eyebrow">
                  CLIENTES
                </p>

                <h3 className="kb-dashboard-section-title">
                  Clientes recientes
                </h3>

              </div>


              <Link
                to="/clientes"
                className="kb-dashboard-section-link"
              >

                Ver clientes

                <i className="bi bi-arrow-right"></i>

              </Link>

            </div>


            {recentClients.length === 0 ? (

              <div className="text-center py-4">

                <i className="bi bi-people fs-1 text-secondary"></i>

                <p className="text-secondary mt-3 mb-0">
                  No hay clientes registrados.
                </p>

              </div>

            ) : (

              recentClients.map(
                (client) => (

                  <div
                    className="kb-client-card"
                    key={
                      client._id ||
                      client.id
                    }
                  >


                    {/* AVATAR */}

                    <div className="kb-client-avatar">

                      {(client.name || '')
                        .split(' ')
                        .filter(Boolean)
                        .map(
                          (name) =>
                            name[0]
                        )
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()
                      }

                    </div>


                    {/* INFORMACIÓN */}

                    <div className="kb-client-info">

                      <p className="kb-client-name">
                        {client.name}
                      </p>

                      <p className="kb-client-phone">
                        {client.phone || 'Sin teléfono'}
                      </p>

                    </div>


                    {/* VISITA */}

                    <span className="kb-client-last-visit">

                      {client.lastVisit || 'Nuevo'}

                    </span>

                  </div>

                )
              )

            )}

          </Card>

        </div>


        {/* =====================================
            RESUMEN DEL SISTEMA
        ====================================== */}

        <div className="col-12 col-lg-6">

          <Card className="kb-dashboard-section">

            <div className="kb-dashboard-section-header">

              <div>

                <p className="kb-dashboard-section-eyebrow">
                  RESUMEN
                </p>

                <h3 className="kb-dashboard-section-title">
                  Actividad del sistema
                </h3>

              </div>

            </div>


            <div className="kb-dashboard-summary">


              {/* CLIENTES */}

              <div className="kb-dashboard-summary-item">

                <span className="kb-dashboard-summary-icon">

                  <i className="bi bi-person-plus"></i>

                </span>

                <div>

                  <p className="kb-dashboard-summary-title">
                    Clientes
                  </p>

                  <span className="kb-dashboard-summary-text">
                    {clients.length} clientes registrados
                  </span>

                </div>

              </div>


              {/* CITAS */}

              <div className="kb-dashboard-summary-item">

                <span className="kb-dashboard-summary-icon">

                  <i className="bi bi-calendar-check"></i>

                </span>

                <div>

                  <p className="kb-dashboard-summary-title">
                    Agenda
                  </p>

                  <span className="kb-dashboard-summary-text">
                    {appointments.length} citas registradas
                  </span>

                </div>

              </div>


              {/* INGRESOS */}

              <div className="kb-dashboard-summary-item">

                <span className="kb-dashboard-summary-icon">

                  <i className="bi bi-cash-stack"></i>

                </span>

                <div>

                  <p className="kb-dashboard-summary-title">
                    Ingresos
                  </p>

                  <span className="kb-dashboard-summary-text">
                    {incomes.length} ingresos registrados
                  </span>

                </div>

              </div>


              {/* SERVICIOS */}

              <div className="kb-dashboard-summary-item">

                <span className="kb-dashboard-summary-icon">

                  <i className="bi bi-scissors"></i>

                </span>

                <div>

                  <p className="kb-dashboard-summary-title">
                    Servicios
                  </p>

                  <span className="kb-dashboard-summary-text">
                    {services.length} servicios registrados
                  </span>

                </div>

              </div>


            </div>

          </Card>

        </div>

      </div>


    </div>

  );

}

export default Dashboard;