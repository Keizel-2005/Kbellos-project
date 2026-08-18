import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const IngresosContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE_URL}/api/ingresos`;


export function IngresosProvider({
  children
}) {

  const [
    incomes,
    setIncomes
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    error,
    setError
  ] = useState('');


  const fetchIncomes = async () => {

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
          'No se pudieron cargar los ingresos.'
        );

      }

      setIncomes(
        Array.isArray(result.data)
          ? result.data
          : []
      );

    } catch (error) {

      console.error(
        'Error al cargar ingresos:',
        error
      );

      setError(
        error.message ||
        'No se pudieron cargar los ingresos.'
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchIncomes();

  }, []);


  const addIncome = async (
    incomeData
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
                incomeData.client,

              service:
                incomeData.service,

              date:
                incomeData.date,

              amount:
                Number(
                  incomeData.amount
                ),

              paymentMethod:
                incomeData.paymentMethod,

              status:
                incomeData.status ||
                'Pagado',

              notes:
                incomeData.notes || ''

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
          'No se pudo crear el ingreso.'
        );

      }


      const newIncome =
        result.data;


      setIncomes(
        (currentIncomes) => [

          newIncome,

          ...currentIncomes

        ]
      );


      return {

        success: true,

        data: newIncome

      };

    } catch (error) {

      console.error(
        'Error al crear ingreso:',
        error
      );


      setError(
        error.message ||
        'No se pudo crear el ingreso.'
      );


      return {

        success: false,

        message:
          error.message ||
          'No se pudo crear el ingreso.'

      };

    }

  };


  const updateIncome = async (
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

              amount:
                Number(
                  updatedData.amount
                ),

              paymentMethod:
                updatedData.paymentMethod,

              status:
                updatedData.status,

              notes:
                updatedData.notes || ''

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
          'No se pudo actualizar el ingreso.'
        );

      }


      const updatedIncome =
        result.data;


      setIncomes(
        (currentIncomes) =>

          currentIncomes.map(
            (income) =>

              String(
                income._id
              ) === String(id)

                ? updatedIncome

                : income

          )
      );


      return {

        success: true,

        data:
          updatedIncome

      };

    } catch (error) {

      console.error(
        'Error al actualizar ingreso:',
        error
      );


      setError(
        error.message ||
        'No se pudo actualizar el ingreso.'
      );


      return {

        success: false,

        message:
          error.message ||
          'No se pudo actualizar el ingreso.'

      };

    }

  };



  const deleteIncome = async (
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
          'No se pudo eliminar el ingreso.'
        );

      }


      setIncomes(
        (currentIncomes) =>

          currentIncomes.filter(
            (income) =>

              String(
                income._id
              ) !== String(id)

          )
      );


      return {

        success: true

      };

    } catch (error) {

      console.error(
        'Error al eliminar ingreso:',
        error
      );


      setError(
        error.message ||
        'No se pudo eliminar el ingreso.'
      );


      return {

        success: false,

        message:
          error.message ||
          'No se pudo eliminar el ingreso.'

      };

    }

  };


  const getIncomeById = (
    id
  ) => {

    return incomes.find(
      (income) =>

        String(
          income._id
        ) === String(id)
    );

  };


  return (

    <IngresosContext.Provider
      value={{

        incomes,

        loading,

        error,

        fetchIncomes,

        addIncome,

        updateIncome,

        deleteIncome,

        getIncomeById

      }}
    >

      {children}

    </IngresosContext.Provider>

  );

}


export function useIngresos() {

  return useContext(
    IngresosContext
  );

}