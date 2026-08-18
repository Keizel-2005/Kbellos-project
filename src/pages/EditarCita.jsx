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
  useClientes
} from '../context/ClientesContext';

import {
  useServicios
} from '../context/ServiciosContext';

import {
  useAgenda
} from '../context/AgendaContext';


function EditarCita() {

  const navigate = useNavigate();

  const { id } = useParams();


  const {
    clients
  } = useClientes();


  const {
    services
  } = useServicios();


  const {
    appointments,
    updateAppointment,
    loading,
    error: agendaError
  } = useAgenda();


  const appointment =
    appointments.find(
      (item) =>
        String(
          item._id || item.id
        ) === String(id)
    );


  const appointmentId =
    appointment?._id ||
    appointment?.id;



  const [
    formData,
    setFormData
  ] = useState({

    client: '',

    service: '',

    date: '',

    time: '',

    status: 'Pendiente'

  });


  const [
    error,
    setError
  ] = useState('');


  const [
    saving,
    setSaving
  ] = useState(false);



  const timeSlots = [

    '09:00',
    '09:30',

    '10:00',
    '10:30',

    '11:00',
    '11:30',

    '12:00',
    '12:30',

    '13:00',
    '13:30',

    '14:00',
    '14:30',

    '15:00',
    '15:30',

    '16:00',
    '16:30',

    '17:00'

  ];



  useEffect(() => {

    if (!appointment) {
      return;
    }



    let clientId = '';


    if (
      appointment.client &&
      typeof appointment.client === 'object'
    ) {

      clientId =
        appointment.client._id ||
        appointment.client.id ||
        '';

    } else {

      clientId =
        appointment.client || '';

    }


    setFormData({

      client:
        String(clientId),

      service:
        appointment.service || '',

      date:
        appointment.date || '',

      time:
        appointment.time || '',

      status:
        appointment.status ||
        'Pendiente'

    });


    setError('');

  }, [appointment]);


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


  const occupiedTimes =
    appointments
      .filter(
        (item) => {

          const itemId =
            item._id || item.id;

          return (

            item.date ===
              formData.date

            &&

            String(itemId) !==
              String(appointmentId)

          );

        }
      )
      .map(
        (item) =>
          item.time
      );



  const isTimeOccupied = (time) => {

    return occupiedTimes.includes(time);

  };


  const handleSubmit = async (event) => {

    event.preventDefault();


    if (!appointment) {
      return;
    }


    setError('');


    if (!formData.client) {

      setError(
        'Debes seleccionar un cliente.'
      );

      return;

    }


    if (!formData.service) {

      setError(
        'Debes seleccionar un servicio.'
      );

      return;

    }



    if (!formData.date) {

      setError(
        'Debes seleccionar una fecha para la cita.'
      );

      return;

    }


    const today =
      new Date()
        .toISOString()
        .split('T')[0];


    if (formData.date < today) {

      setError(
        'No puedes guardar una cita en una fecha pasada.'
      );

      return;

    }


    if (!formData.time) {

      setError(
        'Debes seleccionar una hora para la cita.'
      );

      return;

    }


    const appointmentExists =
      appointments.some(
        (item) => {

          const itemId =
            item._id || item.id;


          return (

            String(itemId) !==
              String(appointmentId)

            &&

            item.date ===
              formData.date

            &&

            item.time ===
              formData.time

          );

        }
      );


    if (appointmentExists) {

      setError(
        'Ya existe otra cita programada para esa fecha y hora. Selecciona otro horario.'
      );

      return;

    }



    const updatedData = {

      client:
        formData.client,

      service:
        formData.service,

      date:
        formData.date,

      time:
        formData.time,

      status:
        formData.status

    };



    setSaving(true);


    try {

      const result =
        await updateAppointment(
          appointmentId,
          updatedData
        );



      if (!result?.success) {

        setError(
          result?.message ||
          agendaError ||
          'No se pudo actualizar la cita.'
        );

        return;

      }



      navigate(
        '/agenda',
        {
          state: {

            selectedDate:
              formData.date

          }
        }
      );


    } catch (error) {

      console.error(
        'Error al actualizar cita:',
        error
      );


      setError(
        'No se pudo actualizar la cita.'
      );


    } finally {

      setSaving(false);

    }

  };



  if (!appointment) {

    return (

      <div>

        <div className="mb-4">

          <p className="kb-dashboard-section-eyebrow">
            AGENDA
          </p>

          <h2 className="kb-dashboard-section-title">
            Cita no encontrada
          </h2>

          <p className="text-secondary mb-0">
            La cita que intentas editar no existe
            o fue eliminada.
          </p>

        </div>


        <Card>

          <div className="text-center py-5">

            <i className="bi bi-calendar-x fs-1 text-secondary"></i>


            <p className="text-secondary mt-3">
              No se encontró la cita solicitada.
            </p>


            <Link
              to="/agenda"
              className="kb-button kb-button-primary"
            >

              <i className="bi bi-arrow-left"></i>

              Volver a la agenda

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
          AGENDA
        </p>

        <h2 className="kb-dashboard-section-title">
          Editar cita
        </h2>

        <p className="text-secondary mb-0">
          Modifica los datos de la cita seleccionada.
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

          {(error || agendaError) && (

            <div
              className="alert alert-danger d-flex align-items-center gap-2 mb-4"
              role="alert"
            >

              <i className="bi bi-exclamation-circle"></i>

              <span>
                {error || agendaError}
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
              required
            >

              <option value="">
                Selecciona un cliente
              </option>


              {clients.map(
                (client) => {

                  const clientId =
                    client._id ||
                    client.id;


                  return (

                    <option
                      key={clientId}
                      value={clientId}
                    >

                      {client.name}

                    </option>

                  );

                }
              )}

            </select>

          </div>


          {/* =================================
              SERVICIO
          ================================== */}

          <div className="mb-4">

            <label
              htmlFor="service"
              className="form-label fw-semibold"
            >
              Servicio
            </label>


            <select
              id="service"
              name="service"
              className="form-select"
              value={formData.service}
              onChange={handleChange}
              required
            >

              <option value="">
                Selecciona un servicio
              </option>


              {services
                .filter(
                  (service) =>
                    service.status !==
                    'Inactivo'
                )
                .map(
                  (service) => {

                    const serviceId =
                      service._id ||
                      service.id;


                    return (

                      <option
                        key={serviceId}
                        value={service.name}
                      >

                        {service.name}

                      </option>

                    );

                  }
                )}

            </select>

          </div>


          {/* =================================
              FECHA Y HORA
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
                min={
                  new Date()
                    .toISOString()
                    .split('T')[0]
                }
                onChange={handleChange}
                required
              />

            </div>


            {/* HORA */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="time"
                className="form-label fw-semibold"
              >
                Hora
              </label>


              <select
                id="time"
                name="time"
                className="form-select"
                value={formData.time}
                onChange={handleChange}
                required
                disabled={!formData.date}
              >

                <option value="">

                  {!formData.date
                    ? 'Primero selecciona una fecha'
                    : 'Selecciona un horario'
                  }

                </option>


                {timeSlots.map(
                  (time) => {

                    const occupied =
                      isTimeOccupied(time);


                    return (

                      <option
                        key={time}
                        value={time}
                        disabled={occupied}
                      >

                        {occupied
                          ? `${time} — Ocupado`
                          : `${time} — Disponible`
                        }

                      </option>

                    );

                  }
                )}

              </select>


              {formData.date && (

                <small className="text-secondary d-block mt-2">

                  <i className="bi bi-info-circle me-1"></i>

                  Los horarios marcados como
                  <strong> Ocupado </strong>
                  ya tienen una cita registrada.

                </small>

              )}

            </div>

          </div>


          {/* =================================
              RESUMEN HORARIOS
          ================================== */}

          {formData.date && (

            <div className="mt-4">

              <div className="d-flex align-items-center gap-2 flex-wrap">


                <span className="badge bg-success-subtle text-success">

                  <i className="bi bi-check-circle me-1"></i>

                  {
                    timeSlots.filter(
                      (time) =>
                        !isTimeOccupied(time)
                    ).length
                  }

                  {' '}
                  disponibles

                </span>


                <span className="badge bg-danger-subtle text-danger">

                  <i className="bi bi-x-circle me-1"></i>

                  {
                    timeSlots.filter(
                      (time) =>
                        isTimeOccupied(time)
                    ).length
                  }

                  {' '}
                  ocupados

                </span>

              </div>

            </div>

          )}


          {/* =================================
              ESTADO
          ================================== */}

          <div className="mt-4 mb-4">

            <label
              htmlFor="status"
              className="form-label fw-semibold"
            >
              Estado de la cita
            </label>


            <select
              id="status"
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >

              <option value="Pendiente">
                Pendiente
              </option>

              <option value="Confirmada">
                Confirmada
              </option>

              <option value="Cancelada">
                Cancelada
              </option>

            </select>

          </div>


          {/* =================================
              BOTONES
          ================================== */}

          <div className="d-flex flex-wrap gap-2 mt-4">


            <button
              type="submit"
              className="kb-button kb-button-primary"
              disabled={saving}
            >

              <i
                className={
                  saving
                    ? 'bi bi-hourglass-split'
                    : 'bi bi-check-lg'
                }
              ></i>


              {saving
                ? 'Guardando...'
                : 'Guardar cambios'
              }

            </button>


            <Link
              to="/agenda"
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

export default EditarCita;