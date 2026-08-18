import {
  Link,
  useNavigate
} from 'react-router-dom';

import {
  useState
} from 'react';

import Card from '../components/Card';

import {
  useGaleria
} from '../context/GaleriaContext';


function NuevoImagen() {

  const navigate = useNavigate();

  const {
    addImage
  } = useGaleria();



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


    addImage({

      title: formData.title.trim(),

      category: formData.category,

      image: formData.image.trim(),

      description: formData.description.trim(),

      status: formData.status

    });


    navigate('/galeria');

  };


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
          Nueva imagen
        </h2>

        <p className="text-secondary mb-0">
          Agrega una nueva imagen a la galería
          de K' Bellos Salón.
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
              placeholder="Ej. Balayage moderno"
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
              placeholder="https://ejemplo.com/imagen.jpg"
              value={formData.image}
              onChange={handleChange}
              required
            />

            <small className="text-secondary">
              Por ahora utilizaremos una URL para
              la imagen. Más adelante podemos agregar
              carga de archivos.
            </small>

          </div>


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
              placeholder="Describe brevemente el trabajo realizado..."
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

              <i className="bi bi-image"></i>

              Guardar imagen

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

export default NuevoImagen;