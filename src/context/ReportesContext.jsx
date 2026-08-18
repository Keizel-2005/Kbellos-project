import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const ReportesContext =
  createContext();

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE_URL}/api/reportes`;


export function ReportesProvider({
  children
}) {

  const [
    report,
    setReport
  ] = useState(null);

  const [
    period,
    setPeriod
  ] = useState('mes');

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    error,
    setError
  ] = useState('');


  const fetchReport = async (
    selectedPeriod = period
  ) => {

    try {

      setLoading(true);

      setError('');


      const response =
        await fetch(
          `${API_URL}?period=${selectedPeriod}`
        );


      const result =
        await response.json();


      if (
        !response.ok ||
        !result.success
      ) {

        throw new Error(
          result.message ||
          'No se pudo cargar el reporte.'
        );

      }


      console.log(
        'REPORTE RECIBIDO:',
        result.data
      );


      setReport(
        result.data || null
      );


    } catch (error) {

      console.error(
        'Error al cargar reporte:',
        error
      );


      setError(
        error.message ||
        'No se pudo cargar el reporte.'
      );


      setReport(null);


    } finally {

      setLoading(false);

    }

  };


  const changePeriod = (
    newPeriod
  ) => {

    setPeriod(newPeriod);

    fetchReport(
      newPeriod
    );

  };


  useEffect(() => {

    fetchReport(
      period
    );

  }, []);


  return (

    <ReportesContext.Provider
      value={{

        report,

        period,

        loading,

        error,

        fetchReport,

        changePeriod

      }}
    >

      {children}

    </ReportesContext.Provider>

  );

}


export function useReportes() {

  return useContext(
    ReportesContext
  );

}