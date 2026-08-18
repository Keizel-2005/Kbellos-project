import {
  useState
} from 'react';

import {
  Navigate,
  useLocation,
  useNavigate
} from 'react-router-dom';

import Card from '../components/Card';

import {
  useAuth
} from '../context/AuthContext';


function Login() {

  const {
    isAuthenticated,
    login
  } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();


  const [
    formData,
    setFormData
  ] = useState({

    username: '',
    password: ''

  });


  const [
    error,
    setError
  ] = useState('');



  if (isAuthenticated) {

    return (

      <Navigate
        to="/dashboard"
        replace
      />

    );

  }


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



  const handleSubmit = (event) => {

    event.preventDefault();

    setError('');


    if (!formData.username.trim()) {

      setError(
        'Ingresa tu usuario.'
      );

      return;

    }


    if (!formData.password) {

      setError(
        'Ingresa tu contraseña.'
      );

      return;

    }


    const result = login(

      formData.username.trim(),

      formData.password

    );


    if (!result.success) {

      setError(
        result.message
      );

      return;

    }


    const destination =
      location.state?.from?.pathname ||
      '/dashboard';


    navigate(
      destination,
      {
        replace: true
      }
    );

  };


  return (

    <div
      className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-3"
    >

      <div
        className="w-100"
        style={{
          maxWidth: '430px'
        }}
      >

        <div className="text-center mb-4">

          <p className="kb-dashboard-section-eyebrow">
            K' BELLOS SALÓN
          </p>

          <h1 className="fw-bold mb-2">
            Iniciar sesión
          </h1>

          <p className="text-secondary mb-0">
            Accede al panel administrativo.
          </p>

        </div>


        <Card>

          <form
            onSubmit={handleSubmit}
          >

            {error && (

              <div
                className="alert alert-danger"
                role="alert"
              >

                <i className="bi bi-exclamation-circle me-2"></i>

                {error}

              </div>

            )}


            {/* USUARIO */}

            <div className="mb-3">

              <label
                htmlFor="username"
                className="form-label fw-semibold"
              >
                Usuario
              </label>

              <input
                id="username"
                name="username"
                type="text"
                className="form-control"
                placeholder="admin"
                value={formData.username}
                onChange={handleChange}
                autoComplete="username"
              />

            </div>


            {/* CONTRASEÑA */}

            <div className="mb-4">

              <label
                htmlFor="password"
                className="form-label fw-semibold"
              >
                Contraseña
              </label>

              <input
                id="password"
                name="password"
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
              />

            </div>


            <button
              type="submit"
              className="kb-button kb-button-primary w-100"
            >

              <i className="bi bi-box-arrow-in-right"></i>

              Iniciar sesión

            </button>

          </form>

        </Card>


        <p className="text-center text-secondary small mt-3 mb-0">
          Panel administrativo de K' Bellos Salón
        </p>

      </div>

    </div>

  );

}

export default Login;