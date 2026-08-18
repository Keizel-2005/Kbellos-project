import { useState } from 'react';
import {
  Link,
  useNavigate
} from 'react-router-dom';

import Card from '../components/Card';

import {
  useClientes
} from '../context/ClientesContext';

function NuevoCliente() {

  const navigate = useNavigate();


  const {
    addClient
  } = useClientes();


  const [
    formData,
    setFormData
  ] = useState({

    name: '',

    phone: '',

    email: '',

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

    setFormData((currentData) => ({

      ...currentData,

      [name]: value

    }));

    setError('');

  };


  const handleSubmit = async (event) => {

    event.preventDefault();

    setError('');


    if (saving) {
      return;
    }


    if (!formData.name.trim()) {

      setError(
        'El nombre del cliente es obligatorio.'
      );

      return;

    }

    if (!formData.phone.trim()) {

      setError(
        'El teléfono del cliente es obligatorio.'
      );

      return;

    }


    try {

      setSaving(true);

      const result =
        await addClient({

          name:
            formData.name.trim(),

          phone:
            formData.phone.trim(),

          email:
            formData.email.trim(),

          notes:
            formData.notes.trim()

        });


      if (!result || !result.success) {

        setError(
          result?.message ||
          'No se pudo guardar el cliente.'
        );

        return;

      }


      navigate('/clientes');

    } catch (error) {

      console.error(
        'Error al guardar cliente:',
        error
      );

      setError(
        'Ocurrió un error al guardar el cliente.'
      );

    } finally {

      setSaving(false);

    }

  };

  return (

    <div>

      {/* =====================================
          VOLVER
      ====================================== */}

      <div className="mb-4">

        <Link
          to="/clientes"
          className="kb-dashboard-section-link"
        >

          <i className="bi bi-arrow-left"></i>

          Volver a clientes

        </Link>

      </div>


      {/* =====================================
          HEADER
      ====================================== */}

      <div className="mb-4">

        <p className="kb-dashboard-section-eyebrow">
          CLIENTES
        </p>

        <h2 className="kb-dashboard-section-title">
          Nuevo cliente
        </h2>

        <p className="text-secondary mb-0">
          Registra un nuevo cliente en K' Bellos Salón.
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
              className="alert alert-danger d-flex align-items-center gap-2"
              role="alert"
            >

              <i className="bi bi-exclamation-circle"></i>

              <span>
                {error}
              </span>

            </div>

          )}


          <div className="row g-4">


            {/* ================================
                NOMBRE
            ================================= */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="name"
                className="form-label fw-semibold"
              >
                Nombre completo
              </label>


              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="Ej. María González"
                value={formData.name}
                onChange={handleChange}
                disabled={saving}
              />

            </div>


            {/* ================================
                TELÉFONO
            ================================= */}

            <div className="col-12 col-md-6">

              <label
                htmlFor="phone"
                className="form-label fw-semibold"
              >
                Teléfono
              </label>


              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-control"
                placeholder="Ej. 8888-1234"
                value={formData.phone}
                onChange={handleChange}
                disabled={saving}
              />

            </div>


            {/* ================================
                CORREO
            ================================= */}

            <div className="col-12">

              <label
                htmlFor="email"
                className="form-label fw-semibold"
              >

                Correo electrónico

                <span className="text-secondary fw-normal">

                  {' '}(opcional)

                </span>

              </label>


              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="Ej. maria@email.com"
                value={formData.email}
                onChange={handleChange}
                disabled={saving}
              />

            </div>


            {/* ================================
                NOTAS
            ================================= */}

            <div className="col-12">

              <label
                htmlFor="notes"
                className="form-label fw-semibold"
              >

                Notas

                <span className="text-secondary fw-normal">

                  {' '}(opcional)

                </span>

              </label>


              <textarea
                id="notes"
                name="notes"
                className="form-control"
                rows="4"
                placeholder="Información adicional del cliente..."
                value={formData.notes}
                onChange={handleChange}
                disabled={saving}
              />

            </div>


          </div>


          {/* =================================
              ACCIONES
          ================================== */}

          <div className="d-flex flex-column flex-sm-row justify-content-end gap-2 mt-4 pt-4 border-top">


            <Link
              to="/clientes"
              className="btn btn-light"
            >

              Cancelar

            </Link>


            <button
              type="submit"
              className="kb-button kb-button-primary"
              disabled={saving}
            >

              {saving ? (

                <>

                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>

                  Guardando...

                </>

              ) : (

                <>

                  <i className="bi bi-person-plus"></i>

                  Guardar cliente

                </>

              )}

            </button>


          </div>


        </form>

      </Card>

    </div>

  );

}

export default NuevoCliente;