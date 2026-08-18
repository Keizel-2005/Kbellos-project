import {
  Link
} from 'react-router-dom';

import {
  useState
} from 'react';

import Card from '../components/Card';

import {
  useServicios
} from '../context/ServiciosContext';


function Servicios() {

  const {
    services = [],
    deleteService,
    loading,
    error
  } = useServicios();


  const [
    searchTerm,
    setSearchTerm
  ] = useState('');

  const [
    statusFilter,
    setStatusFilter
  ] = useState('Todos');


  const getServiceId = (service) => {

    return (
      service?._id ||
      service?.id ||
      ''
    );

  };


  const formatDuration = (duration) => {

    const totalMinutes =
      Number(duration);

    if (
      !Number.isFinite(totalMinutes) ||
      totalMinutes <= 0
    ) {

      return '0:00';

    }

    const hours =
      Math.floor(
        totalMinutes / 60
      );

    const minutes =
      totalMinutes % 60;


    if (hours === 0) {

      return `0:${String(
        minutes
      ).padStart(2, '0')}`;

    }


    return `${hours}:${String(
      minutes
    ).padStart(2, '0')}`;

  };


  const handleDelete = async (
    service
  ) => {

    const confirmed =
      window.confirm(
        `¿Estás seguro de eliminar el servicio "${service.name}"?`
      );

    if (!confirmed) {
      return;
    }


    const serviceId =
      getServiceId(service);


    if (!serviceId) {

      window.alert(
        'No se pudo identificar el servicio.'
      );

      return;

    }


    try {

      const result =
        await deleteService(
          serviceId
        );


      if (!result?.success) {

        window.alert(
          result?.message ||
          'No se pudo eliminar el servicio.'
        );

      }

    } catch (error) {

      console.error(
        'Error al eliminar servicio:',
        error
      );

      window.alert(
        'No se pudo eliminar el servicio.'
      );

    }

  };


  const normalizedSearch =
    searchTerm
      .toLowerCase()
      .trim();


  const filteredServices =
    services.filter(
      (service) => {

        const name =
          String(
            service?.name || ''
          ).toLowerCase();


        const category =
          String(
            service?.category || ''
          ).toLowerCase();


        const status =
          service?.status || '';


        const matchesSearch =
          name.includes(
            normalizedSearch
          ) ||
          category.includes(
            normalizedSearch
          );


        const matchesStatus =
          statusFilter === 'Todos' ||
          status === statusFilter;


        return (
          matchesSearch &&
          matchesStatus
        );

      }
    );



  const totalServices =
    services.length;


  const activeServices =
    services.filter(
      (service) =>
        service?.status === 'Activo'
    ).length;


  const inactiveServices =
    services.filter(
      (service) =>
        service?.status === 'Inactivo'
    ).length;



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
          Servicios
        </h2>

        <p className="text-secondary mb-0">
          Administra los servicios que ofrece K' Bellos Salón.
        </p>

      </div>


      {/* =====================================
          ACCIONES
      ====================================== */}

      <div className="d-flex justify-content-end mb-4">

        <Link
          to="/servicios/nuevo"
          className="kb-button kb-button-primary"
        >

          <i className="bi bi-plus-lg"></i>

          Nuevo servicio

        </Link>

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
          ESTADÍSTICAS
      ====================================== */}

      <div className="row g-4 mb-4">


        {/* TOTAL */}

        <div className="col-12 col-sm-6 col-xl-4">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon">

              <i className="bi bi-scissors"></i>

            </div>

            <div>

              <p className="kb-agenda-stat-label">
                Total de servicios
              </p>

              <h3 className="kb-agenda-stat-value">
                {totalServices}
              </h3>

            </div>

          </Card>

        </div>


        {/* ACTIVOS */}

        <div className="col-12 col-sm-6 col-xl-4">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-confirmed">

              <i className="bi bi-check-circle"></i>

            </div>

            <div>

              <p className="kb-agenda-stat-label">
                Servicios activos
              </p>

              <h3 className="kb-agenda-stat-value">
                {activeServices}
              </h3>

            </div>

          </Card>

        </div>


        {/* INACTIVOS */}

        <div className="col-12 col-sm-6 col-xl-4">

          <Card className="kb-agenda-stat-card">

            <div className="kb-agenda-stat-icon kb-agenda-stat-cancelled">

              <i className="bi bi-x-circle"></i>

            </div>

            <div>

              <p className="kb-agenda-stat-label">
                Servicios inactivos
              </p>

              <h3 className="kb-agenda-stat-value">
                {inactiveServices}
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
              CATÁLOGO
            </p>

            <h3 className="kb-dashboard-section-title">
              Servicios registrados
            </h3>

          </div>


          {/* FILTROS */}

          <div className="d-flex flex-wrap gap-2">


            {/* BUSCAR */}

            <div>

              <label
                htmlFor="service-search"
                className="form-label mb-1"
              >
                Buscar
              </label>


              <div className="input-group">

                <span className="input-group-text">

                  <i className="bi bi-search"></i>

                </span>


                <input
                  id="service-search"
                  type="text"
                  className="form-control"
                  placeholder="Buscar servicio..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* ESTADO */}

            <div>

              <label
                htmlFor="service-status"
                className="form-label mb-1"
              >
                Estado
              </label>


              <select
                id="service-status"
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

                <option value="Activo">
                  Activos
                </option>

                <option value="Inactivo">
                  Inactivos
                </option>

              </select>

            </div>

          </div>

        </div>


        {/* =====================================
            LISTADO
        ====================================== */}

        <div className="kb-appointments-list">


          {/* ===================================
              CARGANDO
          =================================== */}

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
                Cargando servicios...
              </p>

            </div>


          ) : filteredServices.length === 0 ? (


            /* ================================
               SIN RESULTADOS
            ================================= */

            <div className="text-center py-5">

              <i className="bi bi-scissors fs-1 text-secondary"></i>

              <p className="text-secondary mt-3 mb-1">
                No se encontraron servicios.
              </p>

              <small className="text-secondary">
                Prueba con otro término de búsqueda o registra un nuevo servicio.
              </small>

            </div>


          ) : (


            /* ================================
               SERVICIOS
            ================================= */

            filteredServices.map(
              (service) => {

                const serviceId =
                  getServiceId(
                    service
                  );


                return (

                  <div
                    key={serviceId}
                    className="kb-appointment-card"
                  >


                    {/* ICONO */}

                    <div className="kb-appointment-avatar">

                      <i className="bi bi-scissors"></i>

                    </div>


                    {/* INFORMACIÓN */}

                    <div className="kb-appointment-client">

                      <div>

                        <p className="kb-appointment-client-name">
                          {service.name}
                        </p>

                        <p className="kb-appointment-service">
                          {service.category || 'Sin categoría'}
                        </p>

                      </div>

                    </div>


                    {/* DURACIÓN */}

                    <div className="text-secondary">

                      <i className="bi bi-clock me-1"></i>

                      {formatDuration(
                        service.duration
                      )}

                    </div>


                    {/* PRECIO */}

                    <div className="fw-semibold">

                      ₡{Number(
                        service.price || 0
                      ).toLocaleString(
                        'es-CR'
                      )}

                    </div>


                    {/* ESTADO */}

                    <span
                      className={
                        service.status === 'Activo'

                          ? 'kb-appointment-status kb-appointment-status-confirmed'

                          : 'kb-appointment-status kb-appointment-status-cancelled'
                      }
                    >

                      {service.status || 'Inactivo'}

                    </span>


                    {/* ACCIONES */}

                    <div className="kb-agenda-actions">


                      {/* EDITAR */}

                      <Link
                        to={`/servicios/${serviceId}/editar`}
                        className="kb-agenda-action-button"
                        title="Editar servicio"
                      >

                        <i className="bi bi-pencil"></i>

                      </Link>


                      {/* ELIMINAR */}

                      <button
                        type="button"
                        className="kb-agenda-action-button kb-agenda-delete"
                        title="Eliminar servicio"
                        onClick={() =>
                          handleDelete(
                            service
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

export default Servicios;