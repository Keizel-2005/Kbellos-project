import {
  Link,
  useNavigate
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


function NuevoIngreso() {

  const navigate = useNavigate();


  const {
    addIncome
  } = useIngresos();


  const {
    clients = [],
    fetchClients,
    loading: clientsLoading
  } = useClientes();



  const [
    formData,
    setFormData
  ] = useState({

    client: '',

    service: '',

    date:
      new Date()
        .toISOString()
        .split('T')[0],

    amount: '',

    paymentMethod: 'Efectivo',

    status: 'Pagado',

    notes: ''

  });


  const [
    error,
    setError
  ] = useState('');


  const [
    saving,
    setSaving
  ] = useState(false);



  useEffect(() => {

    fetchClients();

  }, []);


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;


    setFormData(
      (currentData) => ({

        ...currentData,

        [name]: value

      })
    );


    setError('');

  };



  const handleSubmit = async (event) => {

    event.preventDefault();


    if (saving) {
      return;
    }


    setError('');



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
      Number(formData.amount);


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

      setSaving(true);


      const result =
        await addIncome({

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

        });



      if (!result?.success) {

        setError(
          result?.message ||
          'No se pudo guardar el ingreso.'
        );

        return;

      }



      navigate('/ingresos');

    } catch (error) {

      console.error(
        'Error al guardar ingreso:',
        error
      );


      setError(
        error.message ||
        'No se pudo guardar el ingreso.'
      );

    } finally {

      setSaving(false);

    }

  };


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
          Nuevo ingreso
        </h2>


        <p className="text-secondary mb-0">
          Registra un nuevo ingreso del salón.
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
              disabled={
                clientsLoading ||
                saving
              }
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
              disabled={saving}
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
                disabled={saving}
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
                  disabled={saving}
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
                disabled={saving}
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
                disabled={saving}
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
              disabled={saving}
            />

          </div>


          {/* =================================
              BOTONES
          ================================== */}

          <div className="d-flex flex-wrap gap-2 mt-4">


            <button
              type="submit"
              className="kb-button kb-button-primary"
              disabled={
                saving ||
                clientsLoading ||
                clients.length === 0
              }
            >

              {saving ? (

                <>

                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>

                  Guardando...

                </>

              ) : (

                <>

                  <i className="bi bi-cash-stack"></i>

                  Guardar ingreso

                </>

              )}

            </button>


            <Link
              to="/ingresos"
              className="kb-button kb-button-outline"
              style={{
                pointerEvents:
                  saving
                    ? 'none'
                    : 'auto'
              }}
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

export default NuevoIngreso;