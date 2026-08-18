import {
  Link,
  useNavigate,
  useParams
} from 'react-router-dom';

import {
  useEffect,
  useState
} from 'react';

import Card from '../components/Card';

import {
  useIngresos
} from '../context/IngresosContext';

import {
  useClientes
} from '../context/ClientesContext';


function EditarIngreso() {

  const {
    id
  } = useParams();


  const navigate =
    useNavigate();


  const {
    incomes = [],
    updateIncome,
    loading: incomesLoading
  } = useIngresos();


  const {
    clients = [],
    fetchClients,
    loading: clientsLoading
  } = useClientes();



  const income =
    incomes.find(
      (item) =>
        String(
          item._id
        ) === String(id)
    );



  useEffect(() => {

    fetchClients();

  }, []);


  const [
    formData,
    setFormData
  ] = useState({

    client: '',

    service: '',

    date: '',

    amount: '',

    paymentMethod: 'Efectivo',

    status: 'Pagado',

    notes: ''

  });


  useEffect(() => {

    if (!income) {
      return;
    }


    setFormData({

      client:
        income.client?._id ||
        income.client ||
        '',

      service:
        income.service ||
        '',

      date:
        income.date
          ? String(
              income.date
            ).substring(
              0,
              10
            )
          : '',

      amount:
        income.amount ||
        '',

      paymentMethod:
        income.paymentMethod ||
        'Efectivo',

      status:
        income.status ||
        'Pagado',

      notes:
        income.notes ||
        ''

    });

  }, [income]);


  const [
    error,
    setError
  ] = useState('');



  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;


    setFormData(
      (currentData) => ({

        ...currentData,

        [name]:
          value

      })
    );


    setError('');

  };



  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();

    setError('');



    if (!income) {

      setError(
        'No se encontró el ingreso que deseas editar.'
      );

      return;

    }


    if (!formData.client) {

      setError(
        'Debes seleccionar un cliente.'
      );

      return;

    }


    if (!formData.service.trim()) {

      setError(
        'Debes ingresar el servicio realizado.'
      );

      return;

    }


    if (!formData.date) {

      setError(
        'Debes seleccionar una fecha.'
      );

      return;

    }


    const amount =
      Number(
        formData.amount
      );


    if (
      !formData.amount ||
      Number.isNaN(amount) ||
      amount <= 0
    ) {

      setError(
        'Debes ingresar un monto válido mayor a ₡0.'
      );

      return;

    }


    try {

      const result =
        await updateIncome(

          id,

          {

            client:
              formData.client,

            service:
              formData.service.trim(),

            date:
              formData.date,

            amount,

            paymentMethod:
              formData.paymentMethod,

            status:
              formData.status,

            notes:
              formData.notes.trim()

          }

        );


      if (!result?.success) {

        setError(
          result?.message ||
          'No se pudo actualizar el ingreso.'
        );

        return;

      }


      navigate(
        '/ingresos'
      );

    } catch (error) {

      console.error(
        'Error al actualizar ingreso:',
        error
      );


      setError(
        error.message ||
        'No se pudo actualizar el ingreso.'
      );

    }

  };



  if (
    incomesLoading &&
    !income
  ) {

    return (

      <div>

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
              Cargando ingreso...
            </p>

          </div>

        </Card>

      </div>

    );

  }


  if (!income) {

    return (

      <div>

        <div className="mb-4">

          <Link
            to="/ingresos"
            className="kb-dashboard-section-link"
          >

            <i className="bi bi-arrow-left"></i>

            Volver a ingresos

          </Link>

        </div>


        <Card>

          <div className="text-center py-5">

            <div className="kb-stat-card-icon mx-auto mb-3">

              <i className="bi bi-cash-stack"></i>

            </div>


            <h2 className="h5 fw-semibold">
              Ingreso no encontrado
            </h2>


            <p className="text-secondary mb-4">
              No existe un ingreso con este identificador.
            </p>


            <Link
              to="/ingresos"
              className="kb-button kb-button-primary"
            >

              <i className="bi bi-arrow-left"></i>

              Volver a ingresos

            </Link>

          </div>

        </Card>

      </div>

    );

  }


  return (

    <div>


      {/* =====================================
          HEADER
      ====================================== */}

      <div className="mb-4">

        <p className="kb-dashboard-section-eyebrow">
          INGRESOS
        </p>


        <h2 className="kb-dashboard-section-title">
          Editar ingreso
        </h2>


        <p className="text-secondary mb-0">
          Modifica la información del ingreso registrado.
        </p>

      </div>


      {/* =====================================
          FORMULARIO
      ====================================== */}

      <Card>

        <form
          onSubmit={handleSubmit}
        >


          {/* =================================
              ERROR
          ================================== */}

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


          {/* =================================
              CLIENTE
          ================================== */}

          <div className="mb-4">

            <label
              htmlFor="client"
              className="form-label fw-semibold"
            >
              Cliente
            </label>


            <select
              id="client"
              name="client"
              className="form-select"
              value={formData.client}
              onChange={handleChange}
              disabled={clientsLoading}
            >

              <option value="">

                {clientsLoading
                  ? 'Cargando clientes...'
                  : 'Selecciona un cliente'
                }

              </option>


              {clients.map(
                (client) => (

                  <option
                    key={client._id}
                    value={client._id}
                  >

                    {client.name}

                  </option>

                )
              )}

            </select>


            {!clientsLoading &&
              clients.length === 0 && (

                <small className="text-secondary d-block mt-2">

                  No hay clientes registrados.
                  Primero debes crear un cliente.

                </small>

              )}

          </div>


          {/* =================================
              SERVICIO
          ================================== */}

          <div className="mb-4">

            <label
              htmlFor="service"
              className="form-label fw-semibold"
            >
              Servicio realizado
            </label>


            <input
              id="service"
              name="service"
              type="text"
              className="form-control"
              placeholder="Ej. Corte de cabello"
              value={formData.service}
              onChange={handleChange}
            />

          </div>


          {/* =================================
              FECHA + MONTO
          ================================== */}

          <div className="row g-4">


            {/* FECHA */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="date"
                className="form-label fw-semibold"
              >
                Fecha
              </label>


              <input
                id="date"
                name="date"
                type="date"
                className="form-control"
                value={formData.date}
                onChange={handleChange}
              />

            </div>


            {/* MONTO */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="amount"
                className="form-label fw-semibold"
              >
                Monto
              </label>


              <div className="input-group">

                <span className="input-group-text">
                  ₡
                </span>


                <input
                  id="amount"
                  name="amount"
                  type="number"
                  min="1"
                  step="1"
                  className="form-control"
                  placeholder="0"
                  value={formData.amount}
                  onChange={handleChange}
                />

              </div>

            </div>

          </div>


          {/* =================================
              MÉTODO + ESTADO
          ================================== */}

          <div className="row g-4 mt-1">


            {/* MÉTODO */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="paymentMethod"
                className="form-label fw-semibold"
              >
                Método de pago
              </label>


              <select
                id="paymentMethod"
                name="paymentMethod"
                className="form-select"
                value={formData.paymentMethod}
                onChange={handleChange}
              >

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


            {/* ESTADO */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="status"
                className="form-label fw-semibold"
              >
                Estado
              </label>


              <select
                id="status"
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >

                <option value="Pagado">
                  Pagado
                </option>


                <option value="Pendiente">
                  Pendiente
                </option>

              </select>

            </div>

          </div>


          {/* =================================
              NOTAS
          ================================== */}

          <div className="mt-4">

            <label
              htmlFor="notes"
              className="form-label fw-semibold"
            >
              Notas
            </label>


            <textarea
              id="notes"
              name="notes"
              className="form-control"
              rows="4"
              placeholder="Notas adicionales sobre el ingreso..."
              value={formData.notes}
              onChange={handleChange}
            />

          </div>


          {/* =================================
              BOTONES
          ================================== */}

          <div className="d-flex flex-wrap gap-2 mt-4">


            <button
              type="submit"
              className="kb-button kb-button-primary"
            >

              <i className="bi bi-check-lg"></i>

              Guardar cambios

            </button>


            <Link
              to="/ingresos"
              className="kb-button kb-button-outline"
            >

              <i className="bi bi-x-lg"></i>

              Cancelar

            </Link>

          </div>


        </form>

      </Card>

    </div>

  );

}

export default EditarIngreso;