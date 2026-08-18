import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const AgendaContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE_URL}/api/citas`;


export function AgendaProvider({
  children
}) {

  const [
    appointments,
    setAppointments
  ] = useState([]);


  const [
    loading,
    setLoading
  ] = useState(true);


  const [
    error,
    setError
  ] = useState('');


  const fetchAppointments = async () => {

    try {

      setLoading(true);
      setError('');


      const response =
        await fetch(API_URL);


      const result =
        await response.json();


      if (
        !response.ok ||
        !result.success
      ) {

        throw new Error(
          result.message ||
          'No se pudieron cargar las citas.'
        );

      }


      setAppointments(
        Array.isArray(result.data)
          ? result.data
          : []
      );


    } catch (error) {

      console.error(
        'Error al cargar citas:',
        error
      );


      setError(
        error.message ||
        'No se pudieron cargar las citas.'
      );


    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchAppointments();

  }, []);


  const addAppointment = async (
    appointmentData
  ) => {

    try {

      setError('');


      const response =
        await fetch(
          API_URL,
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json'
            },

            body: JSON.stringify({

              client:
                appointmentData.client,

              service:
                appointmentData.service,

              date:
                appointmentData.date,

              time:
                appointmentData.time,

              status:
                appointmentData.status ||
                'Pendiente',

              notes:
                appointmentData.notes ||
                ''

            })
          }
        );


      const result =
        await response.json();


      if (
        !response.ok ||
        !result.success
      ) {

        throw new Error(
          result.message ||
          'No se pudo crear la cita.'
        );

      }


      const newAppointment =
        result.data;


      setAppointments(
        (currentAppointments) => [

          ...currentAppointments,
          newAppointment

        ]
      );


      return {

        success: true,

        data:
          newAppointment

      };


    } catch (error) {

      console.error(
        'Error al crear cita:',
        error
      );


      setError(
        error.message ||
        'No se pudo crear la cita.'
      );


      return {

        success: false,

        message:
          error.message ||
          'No se pudo crear la cita.'

      };

    }

  };


  const updateAppointment = async (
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
              'Content-Type':
                'application/json'
            },

            body: JSON.stringify({

              client:
                updatedData.client,

              service:
                updatedData.service,

              date:
                updatedData.date,

              time:
                updatedData.time,

              status:
                updatedData.status ||
                'Pendiente',

              notes:
                updatedData.notes ||
                ''

            })
          }
        );


      const result =
        await response.json();


      if (
        !response.ok ||
        !result.success
      ) {

        throw new Error(
          result.message ||
          'No se pudo actualizar la cita.'
        );

      }


      const updatedAppointment =
        result.data;


      setAppointments(
        (currentAppointments) =>

          currentAppointments.map(
            (appointment) => {

              const appointmentId =
                appointment._id ||
                appointment.id;


              return (
                String(appointmentId) ===
                String(id)
              )
                ? updatedAppointment
                : appointment;

            }
          )

      );


      return {

        success: true,

        data:
          updatedAppointment

      };


    } catch (error) {

      console.error(
        'Error al actualizar cita:',
        error
      );


      setError(
        error.message ||
        'No se pudo actualizar la cita.'
      );


      return {

        success: false,

        message:
          error.message ||
          'No se pudo actualizar la cita.'

      };

    }

  };

  const deleteAppointment = async (
    id
  ) => {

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


      if (
        !response.ok ||
        !result.success
      ) {

        throw new Error(
          result.message ||
          'No se pudo eliminar la cita.'
        );

      }


      setAppointments(
        (currentAppointments) =>

          currentAppointments.filter(
            (appointment) => {

              const appointmentId =
                appointment._id ||
                appointment.id;


              return (
                String(appointmentId) !==
                String(id)
              );

            }
          )

      );


      return {
        success: true
      };


    } catch (error) {

      console.error(
        'Error al eliminar cita:',
        error
      );


      setError(
        error.message ||
        'No se pudo eliminar la cita.'
      );


      return {

        success: false,

        message:
          error.message ||
          'No se pudo eliminar la cita.'

      };

    }

  };

  return (

    <AgendaContext.Provider
      value={{

        appointments,

        loading,

        error,

        fetchAppointments,

        addAppointment,

        updateAppointment,

        deleteAppointment

      }}
    >

      {children}

    </AgendaContext.Provider>

  );

}

export function useAgenda() {

  return useContext(
    AgendaContext
  );

}