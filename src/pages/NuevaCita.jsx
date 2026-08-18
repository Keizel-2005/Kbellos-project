import {
  Link,
  useNavigate,
  useLocation
} from 'react-router-dom';

import {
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


function NuevaCita() {

  const navigate = useNavigate();

  const location = useLocation();


  const {
    clients = []
  } = useClientes();


  const {
    services = []
  } = useServicios();


  const {
    appointments = [],
    addAppointment,
    error: agendaError
  } = useAgenda();


  const selectedDateFromAgenda =
    location.state?.selectedDate || '';



  const today =
    new Date()
      .toISOString()
      .split('T')[0];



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



  const [
    formData,
    setFormData
  ] = useState({

    client: '',

    service: '',

    date:
      selectedDateFromAgenda || today,

    time: '',

    status: 'Pendiente',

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
        (appointment) =>
          appointment.date ===
          formData.date
      )

      .map(
        (appointment) =>
          appointment.time
      );



  const isTimeOccupied = (time) => {

    return occupiedTimes.includes(time);

  };



  const handleSubmit = async (event) => {

    event.preventDefault();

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


    if (formData.date < today) {

      setError(
        'No puedes agendar una cita en una fecha pasada.'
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
        (appointment) => (

          appointment.date ===
            formData.date &&

          appointment.time ===
            formData.time

        )
      );


    if (appointmentExists) {

      setError(
        'Ya existe una cita programada para esa fecha y hora. Selecciona otro horario.'
      );

      return;

    }



    setSaving(true);


    try {

      const result =
        await addAppointment({

          client:
            formData.client,

          service:
            formData.service,

          date:
            formData.date,

          time:
            formData.time,

          status:
            formData.status,

          notes:
            formData.notes.trim()

        });


      if (!result?.success) {

        setError(
          result?.message ||
          'No se pudo crear la cita.'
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
        'Error al crear cita:',
        error
      );


      setError(
        error.message ||
        'No se pudo crear la cita.'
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
          AGENDA
        </p>

        <h2 className="kb-dashboard-section-title">
          Nueva cita
        </h2>

        <p className="text-secondary mb-0">
          Registra una nueva cita para un cliente.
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


          {/* =====================================
              CLIENTE
          ====================================== */}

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
              disabled={saving}
            >

              <option value="">
                Selecciona un cliente
              </option>


              {clients.map((client) => {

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

              })}

            </select>


            {clients.length === 0 && (

              <small className="text-secondary d-block mt-2">

                <i className="bi bi-info-circle me-1"></i>

                No hay clientes registrados.

              </small>

            )}

          </div>


          {/* =====================================
              SERVICIO
          ====================================== */}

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
              disabled={saving}
            >

              <option value="">
                Selecciona un servicio
              </option>


              {services

                .filter(
                  (service) =>
                    service.status !== 'Inactivo'
                )

                .map((service) => {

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

                })}

            </select>


            {services.length === 0 && (

              <small className="text-secondary d-block mt-2">

                <i className="bi bi-info-circle me-1"></i>

                No hay servicios registrados.

              </small>

            )}

          </div>


          {/* =====================================
              FECHA
          ====================================== */}

          <div className="mb-4">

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
              min={today}
              onChange={handleChange}
              required
              disabled={saving}
            />

          </div>


          {/* =====================================
              HORA
          ====================================== */}

          <div className="mb-4">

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
              disabled={
                !formData.date ||
                saving
              }
            >

              <option value="">

                {!formData.date
                  ? 'Primero selecciona una fecha'
                  : 'Selecciona un horario'
                }

              </option>


              {timeSlots.map((time) => {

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

              })}

            </select>


            {formData.date && (

              <div className="mt-2">

                <small className="text-secondary">

                  <i className="bi bi-info-circle me-1"></i>

                  Los horarios marcados como
                  <strong> Ocupado </strong>
                  ya tienen una cita registrada.

                </small>

              </div>

            )}

          </div>


          {/* =====================================
              RESUMEN DE HORARIOS
          ====================================== */}

          {formData.date && (

            <div className="mb-4">

              <div className="d-flex align-items-center gap-2 flex-wrap">

                <span
                  className="badge bg-success-subtle text-success"
                >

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


                <span
                  className="badge bg-danger-subtle text-danger"
                >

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


          {/* =====================================
              ESTADO
          ====================================== */}

          <div className="mb-4">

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
              disabled={saving}
            >

              <option value="Pendiente">
                Pendiente
              </option>

              <option value="Confirmada">
                Confirmada
              </option>

            </select>

          </div>


          {/* =====================================
              NOTAS
          ====================================== */}

          <div className="mb-4">

            <label
              htmlFor="notes"
              className="form-label fw-semibold"
            >

              Notas

              <span className="text-secondary fw-normal">
                {' '} (opcional)
              </span>

            </label>


            <textarea
              id="notes"
              name="notes"
              className="form-control"
              rows="4"
              placeholder="Ej. Cliente solicita un acabado específico..."
              value={formData.notes}
              onChange={handleChange}
              maxLength="500"
              disabled={saving}
            />


            <small className="text-secondary">

              {formData.notes.length}/500 caracteres

            </small>

          </div>


          {/* =====================================
              BOTONES
          ====================================== */}

          <div className="d-flex flex-wrap gap-2 mt-4">

            <button
              type="submit"
              className="kb-button kb-button-primary"
              disabled={
                saving ||
                clients.length === 0 ||
                services.length === 0
              }
            >

              <i
                className={
                  saving
                    ? 'bi bi-hourglass-split'
                    : 'bi bi-calendar-check'
                }
              ></i>


              {saving
                ? 'Guardando...'
                : 'Guardar cita'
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

export default NuevaCita;