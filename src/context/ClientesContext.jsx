import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const ClientesContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE_URL}/api/clientes`;


export function ClientesProvider({ children }) {

  const [clients, setClients] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');


  const fetchClients = async () => {

    try {

      setLoading(true);

      setError('');

      const response = await fetch(API_URL);

      const result = await response.json();

      if (!response.ok || !result.success) {

        throw new Error(
          result.message ||
          'No se pudieron cargar los clientes.'
        );

      }

      setClients(result.data);

    } catch (error) {

      console.error(
        'Error al cargar clientes:',
        error
      );

      setError(
        'No se pudieron cargar los clientes.'
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchClients();

  }, []);


  const addClient = async (clientData) => {

    try {

      setError('');

      const response = await fetch(
        API_URL,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({

            name: clientData.name,

            phone: clientData.phone,

            email:
              clientData.email || '',

            notes:
              clientData.notes || ''

          })
        }
      );

      const result =
        await response.json();

      if (!response.ok || !result.success) {

        throw new Error(
          result.message ||
          'No se pudo crear el cliente.'
        );

      }

      const newClient =
        result.data;

      setClients((currentClients) => [

        newClient,

        ...currentClients

      ]);

      return {
        success: true,
        data: newClient
      };

    } catch (error) {

      console.error(
        'Error al crear cliente:',
        error
      );

      setError(
        error.message ||
        'No se pudo crear el cliente.'
      );

      return {
        success: false,
        message:
          error.message ||
          'No se pudo crear el cliente.'
      };

    }

  };


  const updateClient = async (
    id,
    updatedData
  ) => {

    try {

      setError('');

      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: 'PUT',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify(
            updatedData
          )
        }
      );

      const result =
        await response.json();

      if (!response.ok || !result.success) {

        throw new Error(
          result.message ||
          'No se pudo actualizar el cliente.'
        );

      }

      const updatedClient =
        result.data;

      setClients((currentClients) =>

        currentClients.map((client) =>

          String(client._id) === String(id)

            ? updatedClient

            : client

        )

      );

      return {
        success: true,
        data: updatedClient
      };

    } catch (error) {

      console.error(
        'Error al actualizar cliente:',
        error
      );

      setError(
        error.message ||
        'No se pudo actualizar el cliente.'
      );

      return {
        success: false,
        message:
          error.message ||
          'No se pudo actualizar el cliente.'
      };

    }

  };

  const deleteClient = async (id) => {

    try {

      setError('');

      const response = await fetch(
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
          'No se pudo eliminar el cliente.'
        );

      }

      setClients((currentClients) =>

        currentClients.filter(
          (client) =>
            String(client._id) !==
            String(id)
        )

      );

      return {
        success: true
      };

    } catch (error) {

      console.error(
        'Error al eliminar cliente:',
        error
      );

      setError(
        error.message ||
        'No se pudo eliminar el cliente.'
      );

      return {
        success: false,
        message:
          error.message ||
          'No se pudo eliminar el cliente.'
      };

    }

  };


  return (

    <ClientesContext.Provider
      value={{

        clients,

        loading,

        error,

        fetchClients,

        addClient,

        updateClient,

        deleteClient

      }}
    >

      {children}

    </ClientesContext.Provider>

  );

}


export function useClientes() {

  return useContext(
    ClientesContext
  );

}