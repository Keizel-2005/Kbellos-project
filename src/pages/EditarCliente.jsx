import { useState } from 'react';
import {
  Link,
  useNavigate,
  useParams
} from 'react-router-dom';

import Card from '../components/Card';
import { useClientes } from '../context/ClientesContext';

function EditarCliente() {

  const { id } = useParams();

  const navigate = useNavigate();

  const {
    clients,
    updateClient
  } = useClientes();


  const client = clients.find(
    (item) =>
      String(item._id || item.id) === String(id)
  );


  const [formData, setFormData] = useState(() => {

    if (!client) {

      return {
        name: '',
        phone: '',
        email: '',
        notes: ''
      };

    }

    return {
      name: client.name || '',
      phone: client.phone || '',
      email: client.email || '',
      notes: client.notes || ''
    };

  });

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);


  if (!client) {

    return (

      <div>

        <div className="mb-4">

          <Link
            to="/clientes"
            className="kb-dashboard-section-link"
          >

            <i className="bi bi-arrow-left"></i>

            Volver a clientes

          </Link>

        </div>


        <Card className="text-center py-5">

          <div className="kb-stat-card-icon mx-auto mb-3">

            <i className="bi bi-person-x"></i>

          </div>


          <h2 className="h5 fw-semibold">
            Cliente no encontrado
          </h2>


          <p className="text-secondary mb-4">
            No existe un cliente con este identificador.
          </p>


          <Link
            to="/clientes"
            className="kb-button kb-button-primary"
          >

            <i className="bi bi-arrow-left"></i>

            Volver a clientes

          </Link>

        </Card>

      </div>

    );

  }


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;

    setFormData((currentData) => ({

      ...currentData,

      [name]: value

    }));

  };


  const handleSubmit = async (event) => {

    event.preventDefault();

    setError('');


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

    const clientId =
      client._id || client.id;

    try {

      setSaving(true);

      const result = await updateClient(
        clientId,
        {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          notes: formData.notes.trim()
        }
      );


      if (!result.success) {

        setError(
          result.message ||
          'No se pudieron guardar los cambios.'
        );

        return;

      }


      navigate(`/clientes/${clientId}`);

    } catch (error) {

      console.error(
        'Error al actualizar cliente:',
        error
      );

      setError(
        'Ocurrió un error al guardar los cambios.'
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
          to={`/clientes/${client._id || client.id}`}
          className="kb-dashboard-section-link"
        >

          <i className="bi bi-arrow-left"></i>

          Volver al perfil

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

          Editar cliente

        </h2>


        <p className="text-secondary mb-0">

          Actualiza la información de {client.name}.

        </p>

      </div>


      {/* =====================================
          FORMULARIO
      ====================================== */}

      <Card>

        <form onSubmit={handleSubmit}>


          {/* =================================
              ERROR
          ================================== */}

          {error && (

            <div
              className="alert alert-danger"
              role="alert"
            >

              <i className="bi bi-exclamation-circle me-2"></i>

              {error}

            </div>

          )}


          <div className="row g-4">


            {/* ===============================
                NOMBRE
            ================================ */}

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


            {/* ===============================
                TELÉFONO
            ================================ */}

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


            {/* ===============================
                CORREO
            ================================ */}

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


            {/* ===============================
                NOTAS
            ================================ */}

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
              to={`/clientes/${client._id || client.id}`}
              className="btn btn-light"
              style={{
                pointerEvents: saving
                  ? 'none'
                  : 'auto'
              }}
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
                  <i className="bi bi-check-lg"></i>

                  Guardar cambios

                </>

              )}

            </button>

          </div>


        </form>

      </Card>

    </div>

  );

}

export default EditarCliente;