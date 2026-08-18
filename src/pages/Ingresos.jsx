import {
  Link
} from 'react-router-dom';

import {
  useMemo,
  useState
} from 'react';

import Card from '../components/Card';

import {
  useIngresos
} from '../context/IngresosContext';


function Ingresos() {

  const {
    incomes = [],
    deleteIncome,
    loading,
    error
  } = useIngresos();


  const [
    searchTerm,
    setSearchTerm
  ] = useState('');


  const [
    selectedDate,
    setSelectedDate
  ] = useState('');


  const [
    paymentFilter,
    setPaymentFilter
  ] = useState('Todos');



  const formatCurrency = (
    amount
  ) => {

    return `₡${Number(
      amount || 0
    ).toLocaleString(
      'es-CR'
    )}`;

  };


  const getClientName = (
    income
  ) => {

    if (
      income?.client &&
      typeof income.client === 'object'
    ) {

      return (
        income.client.name ||
        income.client.fullName ||
        'Cliente'
      );

    }


    if (
      typeof income?.client === 'string'
    ) {

      return income.client;

    }


    return 'Cliente';

  };


  const normalizeDate = (
    date
  ) => {

    if (!date) {
      return '';
    }


    if (
      typeof date === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {

      return date;

    }


    const parsedDate =
      new Date(date);


    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {

      return '';

    }


    return parsedDate
      .toISOString()
      .split('T')[0];

  };

  const formatDate = (
    date
  ) => {

    const normalizedDate =
      normalizeDate(date);


    if (!normalizedDate) {
      return '—';
    }


    return new Date(
      `${normalizedDate}T00:00:00`
    ).toLocaleDateString(
      'es-CR',
      {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }
    );

  };


  const handleDelete = async (
    income
  ) => {

    const clientName =
      getClientName(
        income
      );


    const confirmed =
      window.confirm(
        `¿Estás seguro de eliminar el ingreso de ${clientName}?`
      );


    if (!confirmed) {
      return;
    }


    const incomeId =
      income?._id ||
      income?.id;


    if (!incomeId) {

      window.alert(
        'No se pudo identificar el ingreso.'
      );

      return;

    }


    try {

      const result =
        await deleteIncome(
          incomeId
        );


      if (!result?.success) {

        window.alert(
          result?.message ||
          'No se pudo eliminar el ingreso.'
        );

      }

    } catch (error) {

      console.error(
        'Error al eliminar ingreso:',
        error
      );


      window.alert(
        'No se pudo eliminar el ingreso.'
      );

    }

  };


  const filteredIncomes =
    useMemo(() => {

      const search =
        searchTerm
          .toLowerCase()
          .trim();


      return incomes

        .filter(
          (income) => {

            const clientName =
              getClientName(
                income
              );


            const service =
              String(
                income.service || ''
              );


            const matchesSearch =

              clientName
                .toLowerCase()
                .includes(search)

              ||

              service
                .toLowerCase()
                .includes(search);


            const matchesDate =
              !selectedDate ||
              normalizeDate(
                income.date
              ) === selectedDate;


            const matchesPayment =
              paymentFilter === 'Todos' ||
              income.paymentMethod ===
              paymentFilter;


            return (
              matchesSearch &&
              matchesDate &&
              matchesPayment
            );

          }
        )


        .sort(
          (a, b) => {

            const dateA =
              normalizeDate(
                a.date
              );


            const dateB =
              normalizeDate(
                b.date
              );


            if (
              dateA !== dateB
            ) {

              return dateB.localeCompare(
                dateA
              );

            }


            return (
              new Date(
                b.createdAt || 0
              ).getTime()

              -

              new Date(
                a.createdAt || 0
              ).getTime()
            );

          }
        );

    }, [
      incomes,
      searchTerm,
      selectedDate,
      paymentFilter
    ]);


  const today =
    new Date()
      .toISOString()
      .split('T')[0];



  const totalIncome =
    incomes.reduce(
      (
        total,
        income
      ) =>
        total +
        Number(
          income.amount || 0
        ),
      0
    );


  const todayIncome =
    incomes

      .filter(
        (income) =>
          normalizeDate(
            income.date
          ) === today
      )

      .reduce(
        (
          total,
          income
        ) =>
          total +
          Number(
            income.amount || 0
          ),
        0
      );


  const currentMonth =
    today.substring(
      0,
      7
    );


  const monthIncome =
    incomes

      .filter(
        (income) =>
          normalizeDate(
            income.date
          ).startsWith(
            currentMonth
          )
      )

      .reduce(
        (
          total,
          income
        ) =>
          total +
          Number(
            income.amount || 0
          ),
        0
      );


  const averageIncome =
    incomes.length > 0

      ? totalIncome /
        incomes.length

      : 0;



  return (

    <div>


      {/* =====================================
          HEADER
      ====================================== */}

      <div className="mb-4">

        <p className="kb-dashboard-section-eyebrow">
          FINANZAS
        </p>


        <h2 className="kb-dashboard-section-title">
          Ingresos
        </h2>


        <p className="text-secondary mb-0">
          Registra y administra los ingresos de K' Bellos Salón.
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
          ACCIONES
      ====================================== */}

      <div className="d-flex justify-content-end mb-4">

        <Link
          to="/ingresos/nuevo"
          className="kb-button kb-button-primary"
        >

          <i className="bi bi-plus-lg"></i>

          Nuevo ingreso

        </Link>

      </div>


      {/* =====================================
          ESTADÍSTICAS
      ====================================== */}

      <div className="row g-4 mb-4">


        {/* TOTAL */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon">

              <i className="bi bi-cash-stack"></i>

            </div>


            <div>

              <p className="kb-agenda-stat-label">
                Ingresos totales
              </p>


              <h3 className="kb-agenda-stat-value">

                {formatCurrency(
                  totalIncome
                )}

              </h3>

            </div>

          </Card>

        </div>


        {/* HOY */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-confirmed">

              <i className="bi bi-calendar-day"></i>

            </div>


            <div>

              <p className="kb-agenda-stat-label">
                Ingresos de hoy
              </p>


              <h3 className="kb-agenda-stat-value">

                {formatCurrency(
                  todayIncome
                )}

              </h3>

            </div>

          </Card>

        </div>


        {/* MES */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-pending">

              <i className="bi bi-graph-up-arrow"></i>

            </div>


            <div>

              <p className="kb-agenda-stat-label">
                Ingresos del mes
              </p>


              <h3 className="kb-agenda-stat-value">

                {formatCurrency(
                  monthIncome
                )}

              </h3>

            </div>

          </Card>

        </div>


        {/* PROMEDIO */}

        <div className="col-12 col-sm-6 col-xl-3">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-cancelled">

              <i className="bi bi-calculator"></i>

            </div>


            <div>

              <p className="kb-agenda-stat-label">
                Promedio por servicio
              </p>


              <h3 className="kb-agenda-stat-value">

                {formatCurrency(
                  averageIncome
                )}

              </h3>

            </div>

          </Card>

        </div>

      </div>


      {/* =====================================
          LISTADO
      ====================================== */}

      <Card>


        {/* =====================================
            ENCABEZADO
        ====================================== */}

        <div className="kb-agenda-header">

          <div>

            <p className="kb-dashboard-section-eyebrow">
              MOVIMIENTOS
            </p>


            <h3 className="kb-dashboard-section-title">
              Ingresos registrados
            </h3>

          </div>


          {/* =================================
              FILTROS
          ================================== */}

          <div className="d-flex flex-wrap gap-2">


            {/* BUSCAR */}

            <div>

              <label
                htmlFor="income-search"
                className="form-label mb-1"
              >
                Buscar
              </label>


              <div className="input-group">

                <span className="input-group-text">

                  <i className="bi bi-search"></i>

                </span>


                <input
                  id="income-search"
                  type="text"
                  className="form-control"
                  placeholder="Cliente o servicio..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* FECHA */}

            <div>

              <label
                htmlFor="income-date"
                className="form-label mb-1"
              >
                Fecha
              </label>


              <input
                id="income-date"
                type="date"
                className="form-control"
                value={selectedDate}
                onChange={(event) =>
                  setSelectedDate(
                    event.target.value
                  )
                }
              />

            </div>


            {/* MÉTODO */}

            <div>

              <label
                htmlFor="income-payment"
                className="form-label mb-1"
              >
                Método
              </label>


              <select
                id="income-payment"
                className="form-select"
                value={paymentFilter}
                onChange={(event) =>
                  setPaymentFilter(
                    event.target.value
                  )
                }
              >

                <option value="Todos">
                  Todos
                </option>


                <option value="Efectivo">
                  Efectivo
                </option>


                <option value="Tarjeta">
                  Tarjeta
                </option>


                <option value="SINPE">
                  SINPE
                </option>

              </select>

            </div>

          </div>

        </div>


        {/* =====================================
            LISTA
        ====================================== */}

        <div className="kb-appointments-list">


          {/* =================================
              CARGANDO
          ================================== */}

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
                Cargando ingresos...
              </p>

            </div>


          ) : filteredIncomes.length === 0 ? (


            /* =================================
               SIN INGRESOS
            ================================== */

            <div className="text-center py-5">

              <i className="bi bi-cash-stack fs-1 text-secondary"></i>


              <p className="text-secondary mt-3 mb-1">
                No se encontraron ingresos.
              </p>


              <small className="text-secondary">
                {searchTerm ||
                selectedDate ||
                paymentFilter !== 'Todos'

                  ? 'Prueba con otros filtros.'

                  : 'Registra un nuevo ingreso para comenzar.'
                }
              </small>

            </div>


          ) : (


            /* =================================
               INGRESOS
            ================================== */

            filteredIncomes.map(
              (income) => {

                const incomeId =
                  income._id ||
                  income.id;


                const clientName =
                  getClientName(
                    income
                  );


                return (

                  <div
                    key={incomeId}
                    className="kb-appointment-card"
                  >


                    {/* =================================
                        ICONO
                    ================================== */}

                    <div className="kb-appointment-avatar">

                      <i className="bi bi-cash-stack"></i>

                    </div>


                    {/* =================================
                        CLIENTE
                    ================================== */}

                    <div className="kb-appointment-client">

                      <div>

                        <p className="kb-appointment-client-name">

                          {clientName}

                        </p>


                        <p className="kb-appointment-service">

                          {income.service || 'Servicio'}

                        </p>


                        {income.notes && (

                          <small className="text-secondary">

                            <i className="bi bi-sticky me-1"></i>

                            {income.notes}

                          </small>

                        )}

                      </div>

                    </div>


                    {/* =================================
                        FECHA
                    ================================== */}

                    <div className="text-secondary">

                      <i className="bi bi-calendar3 me-1"></i>

                      {formatDate(
                        income.date
                      )}

                    </div>


                    {/* =================================
                        MÉTODO
                    ================================== */}

                    <div className="text-secondary">

                      <i className="bi bi-credit-card me-1"></i>

                      {income.paymentMethod || '—'}

                    </div>


                    {/* =================================
                        MONTO
                    ================================== */}

                    <div className="fw-semibold">

                      {formatCurrency(
                        income.amount
                      )}

                    </div>


                    {/* =================================
                        ESTADO
                    ================================== */}

                    <span
                      className={

                        income.status ===
                        'Pagado'

                          ? 'kb-appointment-status kb-appointment-status-confirmed'

                          : income.status ===
                            'Cancelado'

                            ? 'kb-appointment-status kb-appointment-status-cancelled'

                            : 'kb-appointment-status kb-appointment-status-pending'

                      }
                    >

                      {income.status || 'Pagado'}

                    </span>


                    {/* =================================
                        ACCIONES
                    ================================== */}

                    <div className="kb-agenda-actions">


                      {/* EDITAR */}

                      <Link
                        to={`/ingresos/${incomeId}/editar`}
                        className="kb-agenda-action-button"
                        title="Editar ingreso"
                      >

                        <i className="bi bi-pencil"></i>

                      </Link>


                      {/* ELIMINAR */}

                      <button
                        type="button"
                        className="kb-agenda-action-button kb-agenda-delete"
                        title="Eliminar ingreso"
                        onClick={() =>
                          handleDelete(
                            income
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

export default Ingresos;