import {
  useState
} from 'react';

import Card from '../components/Card';

import {
  useConfiguracion
} from '../context/ConfiguracionContext';

function Configuracion() {

  const {
    settings,
    updateSalon,
    updateSchedule,
    updateAppointmentSettings,
    updateSystem,
    resetSettings
  } = useConfiguracion();


  const [
    saved,
    setSaved
  ] = useState(false);


  const handleSave = () => {

    setSaved(true);

    setTimeout(() => {

      setSaved(false);

    }, 2500);

  };


  const handleSalonChange = (event) => {

    const {
      name,
      value
    } = event.target;

    updateSalon({

      [name]: value

    });

  };


  const handleScheduleChange = (
    day,
    field,
    value
  ) => {

    updateSchedule(day, {

      [field]: value

    });

  };


  const days = [

    {
      key: 'monday',
      label: 'Lunes'
    },

    {
      key: 'tuesday',
      label: 'Martes'
    },

    {
      key: 'wednesday',
      label: 'Miércoles'
    },

    {
      key: 'thursday',
      label: 'Jueves'
    },

    {
      key: 'friday',
      label: 'Viernes'
    },

    {
      key: 'saturday',
      label: 'Sábado'
    },

    {
      key: 'sunday',
      label: 'Domingo'
    }

  ];


  return (

    <div>

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="mb-4">

        <p className="kb-dashboard-section-eyebrow">
          ADMINISTRACIÓN
        </p>

        <h2 className="kb-dashboard-section-title">
          Configuración
        </h2>

        <p className="text-secondary mb-0">
          Administra la información y preferencias de K' Bellos Salón.
        </p>

      </div>


      {/* =====================================
          MENSAJE GUARDADO
      ====================================== */}

      {saved && (

        <div
          className="alert alert-success d-flex align-items-center gap-2 mb-4"
          role="alert"
        >

          <i className="bi bi-check-circle"></i>

          <span>
            Los cambios se guardaron correctamente.
          </span>

        </div>

      )}


      {/* =====================================
          INFORMACIÓN DEL SALÓN
      ====================================== */}

      <Card className="mb-4">

        <div className="mb-4">

          <p className="kb-dashboard-section-eyebrow">
            INFORMACIÓN
          </p>

          <h3 className="kb-dashboard-section-title">
            Información del salón
          </h3>

          <p className="text-secondary mb-0">
            Datos generales de K' Bellos Salón.
          </p>

        </div>


        <div className="row g-4">

          {/* NOMBRE */}

          <div className="col-12 col-md-6">

            <label
              htmlFor="salon-name"
              className="form-label fw-semibold"
            >
              Nombre del salón
            </label>

            <input
              id="salon-name"
              name="name"
              type="text"
              className="form-control"
              value={settings.salon.name}
              onChange={handleSalonChange}
            />

          </div>


          {/* TELÉFONO */}

          <div className="col-12 col-md-6">

            <label
              htmlFor="salon-phone"
              className="form-label fw-semibold"
            >
              Teléfono
            </label>

            <input
              id="salon-phone"
              name="phone"
              type="tel"
              className="form-control"
              value={settings.salon.phone}
              onChange={handleSalonChange}
            />

          </div>


          {/* CORREO */}

          <div className="col-12 col-md-6">

            <label
              htmlFor="salon-email"
              className="form-label fw-semibold"
            >
              Correo electrónico
            </label>

            <input
              id="salon-email"
              name="email"
              type="email"
              className="form-control"
              value={settings.salon.email}
              onChange={handleSalonChange}
            />

          </div>


          {/* DIRECCIÓN */}

          <div className="col-12 col-md-6">

            <label
              htmlFor="salon-address"
              className="form-label fw-semibold"
            >
              Dirección
            </label>

            <input
              id="salon-address"
              name="address"
              type="text"
              className="form-control"
              value={settings.salon.address}
              onChange={handleSalonChange}
            />

          </div>


          {/* DESCRIPCIÓN */}

          <div className="col-12">

            <label
              htmlFor="salon-description"
              className="form-label fw-semibold"
            >
              Descripción
            </label>

            <textarea
              id="salon-description"
              name="description"
              className="form-control"
              rows="4"
              value={settings.salon.description}
              onChange={handleSalonChange}
            />

          </div>

        </div>

      </Card>


      {/* =====================================
          HORARIO
      ====================================== */}

      <Card className="mb-4">

        <div className="mb-4">

          <p className="kb-dashboard-section-eyebrow">
            HORARIO
          </p>

          <h3 className="kb-dashboard-section-title">
            Horario de atención
          </h3>

          <p className="text-secondary mb-0">
            Define los días y horarios en los que el salón atiende clientes.
          </p>

        </div>


        <div className="d-flex flex-column gap-3">

          {days.map((day) => {

            const dayData =
              settings.schedule[day.key];

            return (

              <div
                key={day.key}
                className="border rounded p-3"
              >

                <div className="row align-items-center g-3">

                  {/* DÍA */}

                  <div className="col-12 col-md-3">

                    <div className="form-check">

                      <input
                        id={`day-${day.key}`}
                        type="checkbox"
                        className="form-check-input"
                        checked={dayData.enabled}
                        onChange={(event) =>
                          handleScheduleChange(
                            day.key,
                            'enabled',
                            event.target.checked
                          )
                        }
                      />

                      <label
                        htmlFor={`day-${day.key}`}
                        className="form-check-label fw-semibold"
                      >
                        {day.label}
                      </label>

                    </div>

                  </div>


                  {/* APERTURA */}

                  <div className="col-12 col-md-4">

                    <label className="form-label mb-1">
                      Apertura
                    </label>

                    <input
                      type="time"
                      className="form-control"
                      value={dayData.open}
                      disabled={!dayData.enabled}
                      onChange={(event) =>
                        handleScheduleChange(
                          day.key,
                          'open',
                          event.target.value
                        )
                      }
                    />

                  </div>


                  {/* CIERRE */}

                  <div className="col-12 col-md-4">

                    <label className="form-label mb-1">
                      Cierre
                    </label>

                    <input
                      type="time"
                      className="form-control"
                      value={dayData.close}
                      disabled={!dayData.enabled}
                      onChange={(event) =>
                        handleScheduleChange(
                          day.key,
                          'close',
                          event.target.value
                        )
                      }
                    />

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      </Card>


      {/* =====================================
          PREFERENCIAS DE AGENDA
      ====================================== */}

      <Card className="mb-4">

        <div className="mb-4">

          <p className="kb-dashboard-section-eyebrow">
            AGENDA
          </p>

          <h3 className="kb-dashboard-section-title">
            Preferencias de agenda
          </h3>

          <p className="text-secondary mb-0">
            Configura el comportamiento de las citas.
          </p>

        </div>


        {/* DURACIÓN */}

        <div className="mb-4">

          <label
            htmlFor="appointment-duration"
            className="form-label fw-semibold"
          >
            Duración predeterminada de las citas
          </label>

          <select
            id="appointment-duration"
            className="form-select"
            value={
              settings.appointmentSettings.defaultDuration
            }
            onChange={(event) =>
              updateAppointmentSettings({

                defaultDuration:
                  Number(event.target.value)

              })
            }
          >

            <option value="30">
              30 minutos
            </option>

            <option value="45">
              45 minutos
            </option>

            <option value="60">
              60 minutos
            </option>

            <option value="90">
              90 minutos
            </option>

            <option value="120">
              120 minutos
            </option>

          </select>

        </div>


        {/* MISMO DÍA */}

        <div className="form-check mb-3">

          <input
            id="allow-same-day"
            type="checkbox"
            className="form-check-input"
            checked={
              settings.appointmentSettings.allowSameDay
            }
            onChange={(event) =>
              updateAppointmentSettings({

                allowSameDay:
                  event.target.checked

              })
            }
          />

          <label
            htmlFor="allow-same-day"
            className="form-check-label fw-semibold"
          >
            Permitir citas para el mismo día
          </label>

        </div>


        {/* DUPLICADOS */}

        <div className="form-check">

          <input
            id="prevent-duplicate"
            type="checkbox"
            className="form-check-input"
            checked={
              settings.appointmentSettings.preventDuplicateTime
            }
            onChange={(event) =>
              updateAppointmentSettings({

                preventDuplicateTime:
                  event.target.checked

              })
            }
          />

          <label
            htmlFor="prevent-duplicate"
            className="form-check-label fw-semibold"
          >
            Evitar horarios duplicados
          </label>

        </div>

      </Card>


      {/* =====================================
          PREFERENCIAS DEL SISTEMA
      ====================================== */}

      <Card className="mb-4">

        <div className="mb-4">

          <p className="kb-dashboard-section-eyebrow">
            SISTEMA
          </p>

          <h3 className="kb-dashboard-section-title">
            Preferencias del sistema
          </h3>

          <p className="text-secondary mb-0">
            Configura las opciones generales del sistema.
          </p>

        </div>


        <div className="row g-4">

          {/* MONEDA */}

          <div className="col-12 col-md-6">

            <label
              htmlFor="currency"
              className="form-label fw-semibold"
            >
              Moneda
            </label>

            <select
              id="currency"
              className="form-select"
              value={settings.system.currency}
              onChange={(event) =>
                updateSystem({

                  currency:
                    event.target.value

                })
              }
            >

              <option value="CRC">
                Colones costarricenses (₡)
              </option>

              <option value="USD">
                Dólares estadounidenses ($)
              </option>

            </select>

          </div>


          {/* FORMATO FECHA */}

          <div className="col-12 col-md-6">

            <label
              htmlFor="date-format"
              className="form-label fw-semibold"
            >
              Formato de fecha
            </label>

            <select
              id="date-format"
              className="form-select"
              value={settings.system.dateFormat}
              onChange={(event) =>
                updateSystem({

                  dateFormat:
                    event.target.value

                })
              }
            >

              <option value="DD/MM/YYYY">
                DD/MM/YYYY
              </option>

              <option value="MM/DD/YYYY">
                MM/DD/YYYY
              </option>

              <option value="YYYY-MM-DD">
                YYYY-MM-DD
              </option>

            </select>

          </div>

        </div>


        {/* NOTIFICACIONES */}

        <div className="form-check mt-4">

          <input
            id="notifications"
            type="checkbox"
            className="form-check-input"
            checked={
              settings.system.notifications
            }
            onChange={(event) =>
              updateSystem({

                notifications:
                  event.target.checked

              })
            }
          />

          <label
            htmlFor="notifications"
            className="form-check-label fw-semibold"
          >
            Activar notificaciones
          </label>

        </div>

      </Card>


      {/* =====================================
          ACCIONES
      ====================================== */}

      <Card>

        <div className="d-flex flex-wrap gap-2">

          <button
            type="button"
            className="kb-button kb-button-primary"
            onClick={handleSave}
          >

            <i className="bi bi-check-lg"></i>

            Guardar cambios

          </button>


          <button
            type="button"
            className="kb-button kb-button-outline"
            onClick={() => {

              const confirmed =
                window.confirm(
                  '¿Restaurar toda la configuración a sus valores iniciales?'
                );

              if (confirmed) {

                resetSettings();

              }

            }}
          >

            <i className="bi bi-arrow-counterclockwise"></i>

            Restaurar valores

          </button>

        </div>

      </Card>

    </div>

  );

}

export default Configuracion;