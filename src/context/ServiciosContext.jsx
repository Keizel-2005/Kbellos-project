import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const ServiciosContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE_URL}/api/servicios`;


export function ServiciosProvider({ children }) {

  const [
    services,
    setServices
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    error,
    setError
  ] = useState('');


  const fetchServices = async () => {

    try {

      setLoading(true);
      setError('');

      const response =
        await fetch(API_URL);

      const result =
        await response.json();

      if (!response.ok || !result.success) {

        throw new Error(
          result.message ||
          'No se pudieron obtener los servicios.'
        );

      }

      setServices(
        result.data || []
      );

    } catch (error) {

      console.error(
        'Error al obtener servicios:',
        error
      );

      setError(
        error.message ||
        'No se pudieron cargar los servicios.'
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchServices();

  }, []);


  const addService = async (serviceData) => {

    try {

      setError('');

      const response =
        await fetch(API_URL, {

          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({

            name:
              serviceData.name,

            category:
              serviceData.category,

            duration:
              Number(serviceData.duration),

            price:
              Number(serviceData.price),

            status:
              serviceData.status || 'Activo'

          })

        });


      const result =
        await response.json();


      if (!response.ok || !result.success) {

        throw new Error(
          result.message ||
          'No se pudo crear el servicio.'
        );

      }


      setServices((currentServices) => [

        result.data,

        ...currentServices

      ]);


      return {
        success: true,
        data: result.data
      };


    } catch (error) {

      console.error(
        'Error al crear servicio:',
        error
      );

      setError(
        error.message ||
        'No se pudo crear el servicio.'
      );

      return {
        success: false,
        message:
          error.message ||
          'No se pudo crear el servicio.'
      };

    }

  };


  const updateService = async (
    id,
    updatedData
  ) => {

    try {

      setError('');


      const response =
        await fetch(
          `${API_URL}/${id}`,
          {

            method: 'PUT',

            headers: {
              'Content-Type': 'application/json'
            },

            body: JSON.stringify({

              name:
                updatedData.name,

              category:
                updatedData.category,

              duration:
                Number(updatedData.duration),

              price:
                Number(updatedData.price),

              status:
                updatedData.status

            })

          }
        );


      const result =
        await response.json();


      if (!response.ok || !result.success) {

        throw new Error(
          result.message ||
          'No se pudo actualizar el servicio.'
        );

      }


      setServices((currentServices) =>

        currentServices.map(
          (service) =>

            String(service._id || service.id) ===
            String(id)

              ? result.data

              : service

        )

      );


      return {
        success: true,
        data: result.data
      };


    } catch (error) {

      console.error(
        'Error al actualizar servicio:',
        error
      );

      setError(
        error.message ||
        'No se pudo actualizar el servicio.'
      );

      return {
        success: false,
        message:
          error.message ||
          'No se pudo actualizar el servicio.'
      };

    }

  };


  const deleteService = async (id) => {

    try {

      setError('');


      const response =
        await fetch(
          `${API_URL}/${id}`,
          {
            method: 'DELETE'
          }
        );


      const result =
        await response.json();


      if (!response.ok || !result.success) {

        throw new Error(
          result.message ||
          'No se pudo eliminar el servicio.'
        );

      }


      setServices((currentServices) =>

        currentServices.filter(
          (service) =>

            String(
              service._id || service.id
            ) !== String(id)

        )

      );


      return {
        success: true
      };


    } catch (error) {

      console.error(
        'Error al eliminar servicio:',
        error
      );

      setError(
        error.message ||
        'No se pudo eliminar el servicio.'
      );

      return {
        success: false,
        message:
          error.message ||
          'No se pudo eliminar el servicio.'
      };

    }

  };


  const getServiceById = (id) => {

    return services.find(
      (service) =>

        String(
          service._id || service.id
        ) === String(id)

    );

  };


  return (

    <ServiciosContext.Provider
      value={{

        services,

        loading,

        error,

        addService,

        updateService,

        deleteService,

        getServiceById,

        fetchServices

      }}
    >

      {children}

    </ServiciosContext.Provider>

  );

}

export function useServicios() {

  return useContext(
    ServiciosContext
  );

}