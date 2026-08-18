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
  useServicios
} from '../context/ServiciosContext';


function EditarServicio() {

  const navigate = useNavigate();

  const { id } = useParams();


  const {
    services = [],
    updateService,
    loading,
    error: serviceError
  } = useServicios();



  const service = services.find(
    (item) =>
      String(item?._id || item?.id) === String(id)
  );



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



  const minutesToDuration = (value) => {

    const totalMinutes =
      Number(value);


    if (
      !Number.isFinite(totalMinutes) ||
      totalMinutes <= 0
    ) {

      return '';

    }


    const hours =
      Math.floor(
        totalMinutes / 60
      );


    const minutes =
      totalMinutes % 60;


    return `${hours}:${String(
      minutes
    ).padStart(2, '0')}`;

  };



  const durationToMinutes = (value) => {

    if (!value) {
      return NaN;
    }


    const cleanValue =
      String(value).trim();



    if (cleanValue.includes(':')) {

      const parts =
        cleanValue.split(':');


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
      Number(cleanValue);


    if (
      Number.isInteger(oldMinutes) &&
      oldMinutes > 0
    ) {

      return oldMinutes;

    }


    return NaN;

  };



  useEffect(() => {

    if (!service) {
      return;
    }


    setFormData({

      name:
        service.name || '',

      category:
        service.category || '',

      price:
        service.price ?? '',

      duration:
        minutesToDuration(
          service.duration
        ),

      status:
        service.status || 'Activo'

    });


    setError('');

  }, [service]);


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;


    if (name === 'duration') {

      const cleanValue =
        value
          .replace(/[^\d:]/g, '')
          .replace(/(.*):.*:/, '$1:');


      setFormData((currentData) => ({

        ...currentData,

        duration:
          cleanValue

      }));


      setError('');

      return;

    }


    setFormData((currentData) => ({

      ...currentData,

      [name]:
        value

    }));


    setError('');

  };


  const handleSubmit = async (event) => {

    event.preventDefault();

    setError('');



    if (!service) {

      setError(
        'No se encontró el servicio que intentas editar.'
      );

      return;

    }


    const serviceId =
      service._id || service.id;


    if (!serviceId) {

      setError(
        'No se pudo identificar el servicio.'
      );

      return;

    }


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
      !Number.isFinite(price) ||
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
      !Number.isFinite(duration) ||
      duration <= 0
    ) {

      setError(
        'La duración debe tener un formato válido, por ejemplo 1:00, 2:30 o 4:30.'
      );

      return;

    }


    const normalizedName =
      formData.name
        .trim()
        .toLowerCase();


    const serviceExists =
      services.some(
        (item) => {

          const itemId =
            item?._id || item?.id;


          const itemName =
            String(
              item?.name || ''
            )
              .trim()
              .toLowerCase();


          return (
            String(itemId) !==
              String(serviceId) &&
            itemName ===
              normalizedName
          );

        }
      );


    if (serviceExists) {

      setError(
        'Ya existe otro servicio con ese nombre.'
      );

      return;

    }


    try {

      await updateService(

        serviceId,

        {

          name:
            formData.name.trim(),

          category:
            formData.category,

          price,

          // MongoDB guarda minutos

          duration,

          status:
            formData.status

        }

      );


      navigate('/servicios');


    } catch (error) {

      console.error(
        'Error al actualizar servicio:',
        error
      );


      setError(
        error?.message ||
        'No se pudo actualizar el servicio.'
      );

    }

  };


  if (!loading && !service) {

    return (

      <div>

        <div className="mb-4">

          <Link
            to="/servicios"
            className="kb-dashboard-section-link"
          >

            <i className="bi bi-arrow-left"></i>

            Volver a servicios

          </Link>

        </div>


        <Card>

          <div className="text-center py-5">

            <i className="bi bi-scissors fs-1 text-secondary"></i>


            <h2 className="h5 fw-semibold mt-3">
              Servicio no encontrado
            </h2>


            <p className="text-secondary mb-4">
              El servicio que intentas editar no existe o fue eliminado.
            </p>


            <Link
              to="/servicios"
              className="kb-button kb-button-primary"
            >

              <i className="bi bi-arrow-left"></i>

              Volver a servicios

            </Link>

          </div>

        </Card>

      </div>

    );

  }


  if (loading && !service) {

    return (

      <div>

        <Card>

          <div className="text-center py-5">

            <div
              className="spinner-border"
              role="status"
            >

              <span className="visually-hidden">
                Cargando...
              </span>

            </div>


            <p className="text-secondary mt-3 mb-0">
              Cargando servicio...
            </p>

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
          SERVICIOS
        </p>


        <h2 className="kb-dashboard-section-title">
          Editar servicio
        </h2>


        <p className="text-secondary mb-0">
          Modifica los datos del servicio seleccionado.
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
              disabled={loading}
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
              disabled={loading}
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
                  disabled={loading}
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
                  maxLength="5"
                  value={formData.duration}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />


                <span className="input-group-text">
                  horas
                </span>

              </div>


              <small className="text-secondary">
                Usa el formato horas:minutos. Ejemplo: 3:30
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
              disabled={loading}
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

              {loading ? (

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

                  <i className="bi bi-check-lg"></i>

                  Guardar cambios

                </>

              )}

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

export default EditarServicio;