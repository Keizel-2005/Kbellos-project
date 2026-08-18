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
  useGaleria
} from '../context/GaleriaContext';


function EditarImagen() {

  const navigate = useNavigate();

  const {
    id
  } = useParams();


  const {
    gallery,
    updateImage
  } = useGaleria();


  const image = gallery.find(
    (item) =>
      String(item.id) === String(id)
  );


  const [
    formData,
    setFormData
  ] = useState({

    title: '',

    category: '',

    image: '',

    description: '',

    status: 'Publicado'

  });


  const [
    error,
    setError
  ] = useState('');


  useEffect(() => {

    if (!image) {
      return;
    }


    setFormData({

      title: image.title || '',

      category: image.category || '',

      image: image.image || '',

      description: image.description || '',

      status: image.status || 'Publicado'

    });

  }, [image]);


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;


    setFormData((currentData) => ({

      ...currentData,

      [name]: value

    }));


    setError('');

  };


  const handleSubmit = (event) => {

    event.preventDefault();

    setError('');


    if (!image) {
      return;
    }


    if (!formData.title.trim()) {

      setError(
        'Debes ingresar un título para la imagen.'
      );

      return;

    }


    if (!formData.category) {

      setError(
        'Debes seleccionar una categoría.'
      );

      return;

    }


    if (!formData.image.trim()) {

      setError(
        'Debes ingresar la URL de la imagen.'
      );

      return;

    }


    updateImage(

      image.id,

      {

        title: formData.title.trim(),

        category: formData.category,

        image: formData.image.trim(),

        description:
          formData.description.trim(),

        status: formData.status

      }

    );


    navigate('/galeria');

  };


  if (!image) {

    return (

      <div>

        <div className="mb-4">

          <p className="kb-dashboard-section-eyebrow">
            GALERÍA
          </p>

          <h2 className="kb-dashboard-section-title">
            Imagen no encontrada
          </h2>

          <p className="text-secondary mb-0">
            La imagen que intentas editar no existe
            o fue eliminada.
          </p>

        </div>


        <Card>

          <div className="text-center py-5">

            <i className="bi bi-image fs-1 text-secondary"></i>

            <p className="text-secondary mt-3">
              No se encontró la imagen solicitada.
            </p>

            <Link
              to="/galeria"
              className="kb-button kb-button-primary"
            >

              <i className="bi bi-arrow-left"></i>

              Volver a la galería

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
          GALERÍA
        </p>

        <h2 className="kb-dashboard-section-title">
          Editar imagen
        </h2>

        <p className="text-secondary mb-0">
          Modifica los datos de la imagen seleccionada.
        </p>

      </div>


      {/* =====================================
          FORMULARIO
      ====================================== */}

      <Card>

        <form onSubmit={handleSubmit}>


          {/* ERROR */}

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
              TÍTULO
          ====================================== */}

          <div className="mb-4">

            <label
              htmlFor="title"
              className="form-label fw-semibold"
            >
              Título
            </label>

            <input
              id="title"
              name="title"
              type="text"
              className="form-control"
              value={formData.title}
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

              <option value="Cortes">
                Cortes
              </option>

              <option value="Coloración">
                Coloración
              </option>

              <option value="Peinados">
                Peinados
              </option>

              <option value="Balayage">
                Balayage
              </option>

              <option value="Tratamientos">
                Tratamientos
              </option>

              <option value="Salón">
                Salón
              </option>

            </select>

          </div>


          {/* =====================================
              URL IMAGEN
          ====================================== */}

          <div className="mb-4">

            <label
              htmlFor="image"
              className="form-label fw-semibold"
            >
              URL de la imagen
            </label>

            <input
              id="image"
              name="image"
              type="url"
              className="form-control"
              value={formData.image}
              onChange={handleChange}
              required
            />

          </div>


          {/* =====================================
              VISTA PREVIA
          ====================================== */}

          {formData.image && (

            <div className="mb-4">

              <label className="form-label fw-semibold">
                Vista previa
              </label>

              <div
                style={{
                  maxWidth: '400px',
                  height: '240px',
                  overflow: 'hidden',
                  borderRadius: '12px'
                }}
              >

                <img
                  src={formData.image}
                  alt={formData.title}
                  className="w-100 h-100"
                  style={{
                    objectFit: 'cover'
                  }}
                />

              </div>

            </div>

          )}


          {/* =====================================
              DESCRIPCIÓN
          ====================================== */}

          <div className="mb-4">

            <label
              htmlFor="description"
              className="form-label fw-semibold"
            >
              Descripción
            </label>

            <textarea
              id="description"
              name="description"
              className="form-control"
              rows="4"
              value={formData.description}
              onChange={handleChange}
            />

          </div>


          {/* =====================================
              ESTADO
          ====================================== */}

          <div className="mb-4">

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

              <option value="Publicado">
                Publicado
              </option>

              <option value="Oculto">
                Oculto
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
            >

              <i className="bi bi-check-lg"></i>

              Guardar cambios

            </button>


            <Link
              to="/galeria"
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

export default EditarImagen;