import {
  useReportes
} from '../context/ReportesContext';

import Card from '../components/Card';


function Reportes() {

  const {
    report,
    period,
    loading,
    error,
    changePeriod
  } = useReportes();


  const data = report || {};


  const appointments =
    Array.isArray(data.appointments)
      ? data.appointments
      : [];


  const incomes =
    Array.isArray(data.incomes)
      ? data.incomes
      : [];


  const services =
    Array.isArray(data.serviceReport)
      ? data.serviceReport
      : [];



  const totalIncome =
    Number(data.totalIncome || 0);


  const cashIncome =
    Number(data.cashIncome || 0);


  const cardIncome =
    Number(data.cardIncome || 0);


  const sinpeIncome =
    Number(data.sinpeIncome || 0);


  const totalAppointments =
    Number(data.totalAppointments || 0);


  const confirmedAppointments =
    Number(data.confirmedAppointments || 0);


  const pendingAppointments =
    Number(data.pendingAppointments || 0);


  const uniqueClients =
    Number(data.uniqueClients || 0);


  const activeServices =
    Number(data.activeServices || 0);


  const formatCurrency = (amount) => {

    return `₡${Number(
      amount || 0
    ).toLocaleString(
      'es-CR'
    )}`;

  };



  const getClientName = (client) => {

    if (!client) {
      return 'Cliente';
    }

    if (typeof client === 'string') {
      return client;
    }

    return (
      client.name ||
      client.fullName ||
      client.nombre ||
      'Cliente'
    );

  };



  return (

    <div>

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="mb-4">

        <p className="kb-dashboard-section-eyebrow">
          REPORTES
        </p>

        <h2 className="kb-dashboard-section-title">
          Reportes
        </h2>

        <p className="text-secondary mb-0">
          Consulta el rendimiento y actividad de K' Bellos Salón.
        </p>

      </div>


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
          FILTRO
      ====================================== */}

      <Card className="mb-4">

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3">

          <div>

            <p className="kb-dashboard-section-eyebrow mb-1">
              PERÍODO
            </p>

            <h3 className="h5 fw-semibold mb-0">
              Filtrar reporte
            </h3>

          </div>


          <div>

            <label
              htmlFor="report-period"
              className="form-label mb-1"
            >
              Período
            </label>

            <select
              id="report-period"
              className="form-select"
              value={period}
              onChange={(event) =>
                changePeriod(
                  event.target.value
                )
              }
              disabled={loading}
            >

              <option value="hoy">
                Hoy
              </option>

              <option value="semana">
                Esta semana
              </option>

              <option value="mes">
                Este mes
              </option>

              <option value="todo">
                Todo
              </option>

            </select>

          </div>

        </div>

      </Card>


      {/* =====================================
          CARGANDO
      ====================================== */}

      {loading ? (

        <Card>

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
              Generando reporte...
            </p>

          </div>

        </Card>

      ) : (

        <>


          {/* =================================
              INGRESOS
          ================================== */}

          <div className="row g-4 mb-4">

            {/* TOTAL */}

            <div className="col-12 col-sm-6 col-xl-3">

              <Card className="kb-stat-card">

                <span className="kb-stat-card-icon">
                  <i className="bi bi-cash-stack"></i>
                </span>

                <p className="kb-stat-card-label">
                  Ingresos totales
                </p>

                <h3 className="kb-stat-card-value">
                  {formatCurrency(totalIncome)}
                </h3>

                <p className="kb-stat-card-description">
                  {incomes.length} registros
                </p>

              </Card>

            </div>


            {/* EFECTIVO */}

            <div className="col-12 col-sm-6 col-xl-3">

              <Card className="kb-stat-card">

                <span className="kb-stat-card-icon">
                  <i className="bi bi-wallet2"></i>
                </span>

                <p className="kb-stat-card-label">
                  Efectivo
                </p>

                <h3 className="kb-stat-card-value">
                  {formatCurrency(cashIncome)}
                </h3>

                <p className="kb-stat-card-description">
                  Pagos en efectivo
                </p>

              </Card>

            </div>


            {/* TARJETA */}

            <div className="col-12 col-sm-6 col-xl-3">

              <Card className="kb-stat-card">

                <span className="kb-stat-card-icon">
                  <i className="bi bi-credit-card"></i>
                </span>

                <p className="kb-stat-card-label">
                  Tarjeta
                </p>

                <h3 className="kb-stat-card-value">
                  {formatCurrency(cardIncome)}
                </h3>

                <p className="kb-stat-card-description">
                  Pagos con tarjeta
                </p>

              </Card>

            </div>


            {/* SINPE */}

            <div className="col-12 col-sm-6 col-xl-3">

              <Card className="kb-stat-card">

                <span className="kb-stat-card-icon">
                  <i className="bi bi-phone"></i>
                </span>

                <p className="kb-stat-card-label">
                  SINPE
                </p>

                <h3 className="kb-stat-card-value">
                  {formatCurrency(sinpeIncome)}
                </h3>

                <p className="kb-stat-card-description">
                  Pagos por SINPE
                </p>

              </Card>

            </div>

          </div>


          {/* =================================
              CITAS
          ================================== */}

          <div className="row g-4 mb-4">

            {/* TOTAL */}

            <div className="col-12 col-sm-6 col-xl-3">

              <Card className="kb-stat-card">

                <span className="kb-stat-card-icon">
                  <i className="bi bi-calendar-check"></i>
                </span>

                <p className="kb-stat-card-label">
                  Total de citas
                </p>

                <h3 className="kb-stat-card-value">
                  {totalAppointments}
                </h3>

                <p className="kb-stat-card-description">
                  En el período
                </p>

              </Card>

            </div>


            {/* CONFIRMADAS */}

            <div className="col-12 col-sm-6 col-xl-3">

              <Card className="kb-stat-card">

                <span className="kb-stat-card-icon">
                  <i className="bi bi-check-circle"></i>
                </span>

                <p className="kb-stat-card-label">
                  Confirmadas
                </p>

                <h3 className="kb-stat-card-value">
                  {confirmedAppointments}
                </h3>

                <p className="kb-stat-card-description">
                  Citas confirmadas
                </p>

              </Card>

            </div>


            {/* PENDIENTES */}

            <div className="col-12 col-sm-6 col-xl-3">

              <Card className="kb-stat-card">

                <span className="kb-stat-card-icon">
                  <i className="bi bi-clock"></i>
                </span>

                <p className="kb-stat-card-label">
                  Pendientes
                </p>

                <h3 className="kb-stat-card-value">
                  {pendingAppointments}
                </h3>

                <p className="kb-stat-card-description">
                  Por confirmar
                </p>

              </Card>

            </div>


            {/* CLIENTES */}

            <div className="col-12 col-sm-6 col-xl-3">

              <Card className="kb-stat-card">

                <span className="kb-stat-card-icon">
                  <i className="bi bi-people"></i>
                </span>

                <p className="kb-stat-card-label">
                  Clientes atendidos
                </p>

                <h3 className="kb-stat-card-value">
                  {uniqueClients}
                </h3>

                <p className="kb-stat-card-description">
                  Clientes únicos
                </p>

              </Card>

            </div>

          </div>


          {/* =================================
              DETALLE
          ================================== */}

          <div className="row g-4">


            {/* =================================
                MÉTODOS DE PAGO
            ================================== */}

            <div className="col-12 col-lg-5">

              <Card>

                <div className="kb-dashboard-section-header">

                  <div>

                    <p className="kb-dashboard-section-eyebrow">
                      INGRESOS
                    </p>

                    <h3 className="kb-dashboard-section-title">
                      Métodos de pago
                    </h3>

                  </div>

                </div>


                <div className="kb-dashboard-summary">


                  {/* EFECTIVO */}

                  <div className="kb-dashboard-summary-item">

                    <span className="kb-dashboard-summary-icon">
                      <i className="bi bi-wallet2"></i>
                    </span>

                    <div>

                      <p className="kb-dashboard-summary-title">
                        Efectivo
                      </p>

                      <span className="kb-dashboard-summary-text">
                        {formatCurrency(cashIncome)}
                      </span>

                    </div>

                  </div>


                  {/* TARJETA */}

                  <div className="kb-dashboard-summary-item">

                    <span className="kb-dashboard-summary-icon">
                      <i className="bi bi-credit-card"></i>
                    </span>

                    <div>

                      <p className="kb-dashboard-summary-title">
                        Tarjeta
                      </p>

                      <span className="kb-dashboard-summary-text">
                        {formatCurrency(cardIncome)}
                      </span>

                    </div>

                  </div>


                  {/* SINPE */}

                  <div className="kb-dashboard-summary-item">

                    <span className="kb-dashboard-summary-icon">
                      <i className="bi bi-phone"></i>
                    </span>

                    <div>

                      <p className="kb-dashboard-summary-title">
                        SINPE
                      </p>

                      <span className="kb-dashboard-summary-text">
                        {formatCurrency(sinpeIncome)}
                      </span>

                    </div>

                  </div>


                </div>

              </Card>

            </div>


            {/* =================================
                SERVICIOS
            ================================== */}

            <div className="col-12 col-lg-7">

              <Card>

                <div className="kb-dashboard-section-header">

                  <div>

                    <p className="kb-dashboard-section-eyebrow">
                      SERVICIOS
                    </p>

                    <h3 className="kb-dashboard-section-title">
                      Servicios más solicitados
                    </h3>

                  </div>

                </div>


                {services.length === 0 ? (

                  <div className="text-center py-5">

                    <i className="bi bi-scissors fs-1 text-secondary"></i>

                    <p className="text-secondary mt-3 mb-0">
                      No hay datos para este período.
                    </p>

                  </div>

                ) : (

                  <div className="kb-appointments-list">

                    {services.map(
                      (service, index) => (

                        <div
                          className="kb-appointment-card"
                          key={
                            service.name ||
                            index
                          }
                        >

                          <div className="kb-appointment-avatar">

                            <i className="bi bi-scissors"></i>

                          </div>


                          <div className="kb-appointment-client">

                            <div>

                              <p className="kb-appointment-client-name">
                                {service.name}
                              </p>

                              <p className="kb-appointment-service">
                                Servicio realizado
                              </p>

                            </div>

                          </div>


                          <span className="kb-appointment-status kb-appointment-status-confirmed">

                            {service.count}

                            {service.count === 1
                              ? ' vez'
                              : ' veces'
                            }

                          </span>

                        </div>

                      )
                    )}

                  </div>

                )}

              </Card>

            </div>

          </div>


          {/* =================================
              INGRESOS REGISTRADOS
          ================================== */}

          <div className="mt-4">

            <Card>

              <div className="kb-dashboard-section-header">

                <div>

                  <p className="kb-dashboard-section-eyebrow">
                    DETALLE
                  </p>

                  <h3 className="kb-dashboard-section-title">
                    Ingresos registrados
                  </h3>

                </div>

              </div>


              {incomes.length === 0 ? (

                <div className="text-center py-5">

                  <i className="bi bi-cash-stack fs-1 text-secondary"></i>

                  <p className="text-secondary mt-3 mb-0">
                    No hay ingresos registrados en este período.
                  </p>

                </div>

              ) : (

                <div className="kb-appointments-list">

                  {incomes
                    .slice()
                    .sort(
                      (a, b) =>
                        new Date(b.date) -
                        new Date(a.date)
                    )
                    .map(
                      (item, index) => (

                        <div
                          className="kb-appointment-card"
                          key={
                            item._id ||
                            item.id ||
                            index
                          }
                        >

                          <div className="kb-appointment-time">
                            {item.date}
                          </div>


                          <div className="kb-appointment-client">

                            <div className="kb-appointment-avatar">

                              <i className="bi bi-person"></i>

                            </div>


                            <div>

                              <p className="kb-appointment-client-name">

                                {getClientName(
                                  item.client
                                )}

                              </p>


                              <p className="kb-appointment-service">
                                {item.service || 'Servicio'}
                              </p>

                            </div>

                          </div>


                          <div className="text-secondary">
                            {item.paymentMethod || '—'}
                          </div>


                          <div className="fw-semibold">

                            {formatCurrency(
                              item.amount
                            )}

                          </div>


                          <span className="kb-appointment-status kb-appointment-status-confirmed">
                            {item.status || 'Registrado'}
                          </span>

                        </div>

                      )
                    )}

                </div>

              )}

            </Card>

          </div>


          {/* =================================
              CITAS DEL PERÍODO
          ================================== */}

          <div className="mt-4">

            <Card>

              <div className="kb-dashboard-section-header">

                <div>

                  <p className="kb-dashboard-section-eyebrow">
                    AGENDA
                  </p>

                  <h3 className="kb-dashboard-section-title">
                    Citas del período
                  </h3>

                </div>

              </div>


              {appointments.length === 0 ? (

                <div className="text-center py-5">

                  <i className="bi bi-calendar-x fs-1 text-secondary"></i>

                  <p className="text-secondary mt-3 mb-0">
                    No hay citas registradas en este período.
                  </p>

                </div>

              ) : (

                <div className="kb-appointments-list">

                  {appointments.map(
                    (appointment, index) => (

                      <div
                        className="kb-appointment-card"
                        key={
                          appointment._id ||
                          appointment.id ||
                          index
                        }
                      >

                        <div className="kb-appointment-time">
                          {appointment.date}
                        </div>


                        <div className="kb-appointment-client">

                          <div className="kb-appointment-avatar">

                            <i className="bi bi-person"></i>

                          </div>


                          <div>

                            <p className="kb-appointment-client-name">

                              {getClientName(
                                appointment.client
                              )}

                            </p>


                            <p className="kb-appointment-service">

                              {appointment.service ||
                                'Servicio'}

                            </p>

                          </div>

                        </div>


                        <span
                          className={
                            `kb-appointment-status ${
                              appointment.status === 'Confirmada'
                                ? 'kb-appointment-status-confirmed'
                                : ''
                            }`
                          }
                        >
                          {appointment.status || 'Sin estado'}
                        </span>

                      </div>

                    )
                  )}

                </div>

              )}

            </Card>

          </div>


          {/* =================================
              RESUMEN FINAL
          ================================== */}

          <div className="mt-4">

            <Card>

              <div className="kb-dashboard-section-header">

                <div>

                  <p className="kb-dashboard-section-eyebrow">
                    RESUMEN
                  </p>

                  <h3 className="kb-dashboard-section-title">
                    Estado del negocio
                  </h3>

                </div>

              </div>


              <div className="row g-4">


                <div className="col-12 col-md-4">

                  <div className="p-3 border rounded">

                    <p className="text-secondary mb-1">
                      Ingresos
                    </p>

                    <h4 className="mb-0">
                      {formatCurrency(totalIncome)}
                    </h4>

                  </div>

                </div>


                <div className="col-12 col-md-4">

                  <div className="p-3 border rounded">

                    <p className="text-secondary mb-1">
                      Citas
                    </p>

                    <h4 className="mb-0">
                      {totalAppointments}
                    </h4>

                  </div>

                </div>


                <div className="col-12 col-md-4">

                  <div className="p-3 border rounded">

                    <p className="text-secondary mb-1">
                      Servicios activos
                    </p>

                    <h4 className="mb-0">
                      {activeServices}
                    </h4>

                  </div>

                </div>

              </div>

            </Card>

          </div>

        </>

      )}

    </div>

  );

}

export default Reportes;