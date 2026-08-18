import {
  Link
} from 'react-router-dom';

import {
  useState
} from 'react';

import Card from '../components/Card';

import {
  useGaleria
} from '../context/GaleriaContext';


function Galeria() {

  const {
    gallery,
    deleteImage
  } = useGaleria();


  const [
    searchTerm,
    setSearchTerm
  ] = useState('');

  const [
    categoryFilter,
    setCategoryFilter
  ] = useState('Todas');

  const [
    statusFilter,
    setStatusFilter
  ] = useState('Todos');


  const handleDelete = (image) => {

    const confirmed = window.confirm(
      `¿Estás seguro de eliminar "${image.title}"?`
    );

    if (!confirmed) {
      return;
    }

    deleteImage(image.id);

  };


  const filteredGallery = gallery.filter(
    (image) => {

      const search =
        searchTerm.toLowerCase();


      const matchesSearch =
        image.title
          .toLowerCase()
          .includes(search) ||

        image.category
          .toLowerCase()
          .includes(search) ||

        image.description
          .toLowerCase()
          .includes(search);


      const matchesCategory =
        categoryFilter === 'Todas' ||
        image.category === categoryFilter;


      const matchesStatus =
        statusFilter === 'Todos' ||
        image.status === statusFilter;


      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );

    }
  );


  const categories = [
    ...new Set(
      gallery.map(
        (image) => image.category
      )
    )
  ];



  const totalImages =
    gallery.length;


  const publishedImages =
    gallery.filter(
      (image) =>
        image.status === 'Publicado'
    ).length;


  const hiddenImages =
    gallery.filter(
      (image) =>
        image.status === 'Oculto'
    ).length;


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
          Galería
        </h2>

        <p className="text-secondary mb-0">
          Administra las imágenes de K' Bellos Salón.
        </p>

      </div>


      {/* =====================================
          ACCIONES
      ====================================== */}

      <div className="d-flex justify-content-end mb-4">

        <Link
          to="/galeria/nueva"
          className="kb-button kb-button-primary"
        >

          <i className="bi bi-plus-lg"></i>

          Nueva imagen

        </Link>

      </div>


      {/* =====================================
          ESTADÍSTICAS
      ====================================== */}

      <div className="row g-4 mb-4">


        {/* TOTAL */}

        <div className="col-12 col-sm-6 col-xl-4">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon">

              <i className="bi bi-images"></i>

            </div>

            <div>

              <p className="kb-agenda-stat-label">
                Total de imágenes
              </p>

              <h3 className="kb-agenda-stat-value">
                {totalImages}
              </h3>

            </div>

          </Card>

        </div>


        {/* PUBLICADAS */}

        <div className="col-12 col-sm-6 col-xl-4">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-confirmed">

              <i className="bi bi-eye"></i>

            </div>

            <div>

              <p className="kb-agenda-stat-label">
                Publicadas
              </p>

              <h3 className="kb-agenda-stat-value">
                {publishedImages}
              </h3>

            </div>

          </Card>

        </div>


        {/* OCULTAS */}

        <div className="col-12 col-sm-6 col-xl-4">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-cancelled">

              <i className="bi bi-eye-slash"></i>

            </div>

            <div>

              <p className="kb-agenda-stat-label">
                Ocultas
              </p>

              <h3 className="kb-agenda-stat-value">
                {hiddenImages}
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
              FOTOGRAFÍAS
            </p>

            <h3 className="kb-dashboard-section-title">
              Imágenes registradas
            </h3>

          </div>


          {/* =================================
              FILTROS
          ================================== */}

          <div className="d-flex flex-wrap gap-2">


            {/* BUSCAR */}

            <div>

              <label
                htmlFor="gallery-search"
                className="form-label mb-1"
              >
                Buscar
              </label>

              <div className="input-group">

                <span className="input-group-text">

                  <i className="bi bi-search"></i>

                </span>

                <input
                  id="gallery-search"
                  type="text"
                  className="form-control"
                  placeholder="Buscar imagen..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* CATEGORÍA */}

            <div>

              <label
                htmlFor="gallery-category"
                className="form-label mb-1"
              >
                Categoría
              </label>

              <select
                id="gallery-category"
                className="form-select"
                value={categoryFilter}
                onChange={(event) =>
                  setCategoryFilter(
                    event.target.value
                  )
                }
              >

                <option value="Todas">
                  Todas
                </option>

                {categories.map(
                  (category) => (

                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>

                  )
                )}

              </select>

            </div>


            {/* ESTADO */}

            <div>

              <label
                htmlFor="gallery-status"
                className="form-label mb-1"
              >
                Estado
              </label>

              <select
                id="gallery-status"
                className="form-select"
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(
                    event.target.value
                  )
                }
              >

                <option value="Todos">
                  Todos
                </option>

                <option value="Publicado">
                  Publicadas
                </option>

                <option value="Oculto">
                  Ocultas
                </option>

              </select>

            </div>

          </div>

        </div>


        {/* =====================================
            GALERÍA
        ====================================== */}

        {filteredGallery.length === 0 ? (

          <div className="text-center py-5">

            <i className="bi bi-images fs-1 text-secondary"></i>

            <p className="text-secondary mt-3 mb-1">
              No se encontraron imágenes.
            </p>

            <small className="text-secondary">
              Prueba con otro término de búsqueda
              o registra una nueva imagen.
            </small>

          </div>

        ) : (

          <div className="row g-4">

            {filteredGallery.map(
              (image) => (

                <div
                  key={image.id}
                  className="col-12 col-sm-6 col-lg-4 col-xl-3"
                >

                  <div className="card h-100 border-0 shadow-sm overflow-hidden">


                    {/* IMAGEN */}

                    <div
                      style={{
                        height: '220px',
                        backgroundColor: '#f5f5f5',
                        overflow: 'hidden'
                      }}
                    >

                      <img
                        src={image.image}
                        alt={image.title}
                        className="w-100 h-100"
                        style={{
                          objectFit: 'cover'
                        }}
                      />

                    </div>


                    {/* INFORMACIÓN */}

                    <div className="card-body">

                      <div className="d-flex justify-content-between align-items-start gap-2 mb-2">

                        <h5 className="mb-0 fw-semibold">

                          {image.title}

                        </h5>


                        <span
                          className={
                            image.status === 'Publicado'
                              ? 'kb-appointment-status kb-appointment-status-confirmed'
                              : 'kb-appointment-status kb-appointment-status-cancelled'
                          }
                        >

                          {image.status}

                        </span>

                      </div>


                      <p className="text-secondary small mb-2">

                        <i className="bi bi-tag me-1"></i>

                        {image.category}

                      </p>


                      {image.description && (

                        <p className="text-secondary small mb-3">

                          {image.description}

                        </p>

                      )}


                      {/* ACCIONES */}

                      <div className="d-flex gap-2 mt-auto">

                        <Link
                          to={`/galeria/${image.id}/editar`}
                          className="kb-button kb-button-outline grow"
                        >

                          <i className="bi bi-pencil"></i>

                          Editar

                        </Link>


                        <button
                          type="button"
                          className="kb-agenda-action-button kb-agenda-delete"
                          title="Eliminar imagen"
                          onClick={() =>
                            handleDelete(image)
                          }
                        >

                          <i className="bi bi-trash"></i>

                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </Card>

    </div>

  );

}

export default Galeria;