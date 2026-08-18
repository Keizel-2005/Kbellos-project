import {
  Link,
  useNavigate
} from 'react-router-dom';

import {
  useState
} from 'react';

import Card from '../components/Card';

import {
  useServicios
} from '../context/ServiciosContext';


function NuevoServicio() {

  const navigate = useNavigate();


  const {
    services = [],
    addService,
    loading,
    error: serviceError
  } = useServicios();


  const [
    formData,
    setFormData
  ] = useState({

    name: '',

    category: '',

    price: '',

    duration: '',

    status: 'Activo'

  });


  const [
    error,
    setError
  ] = useState('');


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;



    if (name === 'duration') {

      const cleanValue = value
        .replace(/[^\d:]/g, '')
        .replace(/(.*):.*:/, '$1:');


      setFormData((currentData) => ({

        ...currentData,

        duration: cleanValue

      }));

      setError('');

      return;

    }


    setFormData((currentData) => ({

      ...currentData,

      [name]: value

    }));


    setError('');

  };


  const durationToMinutes = (value) => {

    if (!value) {
      return NaN;
    }


    const duration =
      value.trim();



    if (duration.includes(':')) {

      const parts =
        duration.split(':');


      if (parts.length !== 2) {
        return NaN;
      }


      const hours =
        Number(parts[0]);

      const minutes =
        Number(parts[1]);


      if (
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes)
      ) {

        return NaN;

      }


      if (
        hours < 0 ||
        minutes < 0 ||
        minutes > 59
      ) {

        return NaN;

      }


      const totalMinutes =
        (hours * 60) + minutes;


      return totalMinutes;

    }


    const oldMinutes =
      Number(duration);


    if (
      Number.isInteger(oldMinutes) &&
      oldMinutes > 0
    ) {

      return oldMinutes;

    }


    return NaN;

  };



  const handleSubmit = async (event) => {

    event.preventDefault();

    setError('');


    if (!formData.name.trim()) {

      setError(
        'Debes ingresar el nombre del servicio.'
      );

      return;

    }


    if (!formData.category) {

      setError(
        'Debes seleccionar una categoría.'
      );

      return;

    }


    const price =
      Number(formData.price);


    if (
      !formData.price ||
      Number.isNaN(price) ||
      price <= 0
    ) {

      setError(
        'El precio debe ser mayor que cero.'
      );

      return;

    }


    const duration =
      durationToMinutes(
        formData.duration
      );


    if (
      Number.isNaN(duration) ||
      duration <= 0
    ) {

      setError(
        'Ingresa una duración válida. Ejemplo: 1:00, 2:30 o 4:30.'
      );

      return;

    }


    const serviceExists =
      services.some(
        (service) =>

          String(
            service?.name || ''
          )
            .trim()
            .toLowerCase() ===

          formData.name
            .trim()
            .toLowerCase()

      );


    if (serviceExists) {

      setError(
        'Ya existe un servicio con ese nombre.'
      );

      return;

    }


    const result =
      await addService({

        name:
          formData.name.trim(),

        category:
          formData.category,

        price,

        duration,

        status:
          formData.status

      });



    if (!result?.success) {

      setError(
        result?.message ||
        serviceError ||
        'No se pudo crear el servicio.'
      );

      return;

    }


    navigate('/servicios');

  };


  return (

    <div>


      {/* =====================================
          HEADER
      ====================================== */}

      <div className="mb-4">

        <p className="kb-dashboard-section-eyebrow">
          SERVICIOS
        </p>

        <h2 className="kb-dashboard-section-title">
          Nuevo servicio
        </h2>

        <p className="text-secondary mb-0">
          Registra un nuevo servicio para K' Bellos Salón.
        </p>

      </div>


      {/* =====================================
          FORMULARIO
      ====================================== */}

      <Card>

        <form
          onSubmit={handleSubmit}
        >


          {/* =====================================
              ERROR
          ====================================== */}

          {(error || serviceError) && (

            <div
              className="alert alert-danger d-flex align-items-center gap-2 mb-4"
              role="alert"
            >

              <i className="bi bi-exclamation-circle"></i>

              <span>
                {error || serviceError}
              </span>

            </div>

          )}


          {/* =====================================
              NOMBRE
          ====================================== */}

          <div className="mb-4">

            <label
              htmlFor="name"
              className="form-label fw-semibold"
            >
              Nombre del servicio
            </label>


            <input
              id="name"
              name="name"
              type="text"
              className="form-control"
              placeholder="Ej. Corte de cabello"
              value={formData.name}
              onChange={handleChange}
              required
            />

          </div>


          {/* =====================================
              CATEGORÍA
          ====================================== */}

          <div className="mb-4">

            <label
              htmlFor="category"
              className="form-label fw-semibold"
            >
              Categoría
            </label>


            <select
              id="category"
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
              required
            >

              <option value="">
                Selecciona una categoría
              </option>

              <option value="Corte">
                Corte
              </option>

              <option value="Peinado">
                Peinado
              </option>

              <option value="Coloración">
                Coloración
              </option>

              <option value="Tratamiento">
                Tratamiento
              </option>

              <option value="Alisado">
                Alisado
              </option>

            </select>

          </div>


          {/* =====================================
              PRECIO Y DURACIÓN
          ====================================== */}

          <div className="row g-4">


            {/* PRECIO */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="price"
                className="form-label fw-semibold"
              >
                Precio
              </label>


              <div className="input-group">

                <span className="input-group-text">
                  ₡
                </span>

                <input
                  id="price"
                  name="price"
                  type="number"
                  className="form-control"
                  placeholder="15000"
                  min="1"
                  step="1"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* DURACIÓN */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="duration"
                className="form-label fw-semibold"
              >
                Duración
              </label>


              <div className="input-group">

                <input
                  id="duration"
                  name="duration"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  className="form-control"
                  placeholder="3:30"
                  value={formData.duration}
                  onChange={handleChange}
                  maxLength="5"
                  required
                />

                <span className="input-group-text">
                  horas
                </span>

              </div>

              <small className="text-secondary">
                Ejemplo: 1:00, 2:30 o 3:30
              </small>

            </div>

          </div>


          {/* =====================================
              ESTADO
          ====================================== */}

          <div className="mt-4 mb-4">

            <label
              htmlFor="status"
              className="form-label fw-semibold"
            >
              Estado del servicio
            </label>


            <select
              id="status"
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >

              <option value="Activo">
                Activo
              </option>

              <option value="Inactivo">
                Inactivo
              </option>

            </select>

          </div>


          {/* =====================================
              BOTONES
          ====================================== */}

          <div className="d-flex flex-wrap gap-2 mt-4">

            <button
              type="submit"
              className="kb-button kb-button-primary"
              disabled={loading}
            >

              <i
                className={
                  loading
                    ? 'bi bi-hourglass-split'
                    : 'bi bi-check-lg'
                }
              ></i>

              {loading
                ? 'Guardando...'
                : 'Guardar servicio'
              }

            </button>


            <Link
              to="/servicios"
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

export default NuevoServicio;