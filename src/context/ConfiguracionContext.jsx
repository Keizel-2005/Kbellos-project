import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const ConfiguracionContext = createContext();


const initialSettings = {


  salon: {

    name: "K' Bellos Salón",

    phone: '8500-4751',

    email: 'info@kbellos.com',

    address: 'Tilarán, Costa Rica',

    description:
      'Salón de belleza especializado en cortes, coloración y tratamientos capilares.'

  },


  schedule: {

    monday: {
      enabled: true,
      open: '08:00',
      close: '18:00'
    },

    tuesday: {
      enabled: true,
      open: '08:00',
      close: '18:00'
    },

    wednesday: {
      enabled: true,
      open: '08:00',
      close: '18:00'
    },

    thursday: {
      enabled: true,
      open: '08:00',
      close: '18:00'
    },

    friday: {
      enabled: true,
      open: '08:00',
      close: '18:00'
    },

    saturday: {
      enabled: true,
      open: '08:00',
      close: '16:00'
    },

    sunday: {
      enabled: false,
      open: '08:00',
      close: '14:00'
    }

  },


  appointmentSettings: {

    defaultDuration: 60,

    allowSameDay: true,

    preventDuplicateTime: true

  },


  system: {

    currency: 'CRC',

    dateFormat: 'DD/MM/YYYY',

    notifications: true

  }

};


export function ConfiguracionProvider({
  children
}) {


  const [
    settings,
    setSettings
  ] = useState(() => {

    const savedSettings =
      localStorage.getItem(
        'kbellos_settings'
      );


    if (savedSettings) {

      try {

        const parsedSettings =
          JSON.parse(savedSettings);


        return {

          ...initialSettings,

          ...parsedSettings,

          salon: {
            ...initialSettings.salon,
            ...parsedSettings.salon
          },

          schedule: {
            ...initialSettings.schedule,
            ...parsedSettings.schedule
          },

          appointmentSettings: {
            ...initialSettings.appointmentSettings,
            ...parsedSettings.appointmentSettings
          },

          system: {
            ...initialSettings.system,
            ...parsedSettings.system
          }

        };

      } catch (error) {

        console.error(
          'Error al cargar la configuración:',
          error
        );

      }

    }


    return initialSettings;

  });


  useEffect(() => {

    localStorage.setItem(
      'kbellos_settings',
      JSON.stringify(settings)
    );

  }, [settings]);


  const updateSalon = (
    updatedSalon
  ) => {

    setSettings(
      (currentSettings) => ({

        ...currentSettings,

        salon: {

          ...currentSettings.salon,

          ...updatedSalon

        }

      })
    );

  };


  const updateSchedule = (
    day,
    updatedDay
  ) => {

    setSettings(
      (currentSettings) => ({

        ...currentSettings,

        schedule: {

          ...currentSettings.schedule,

          [day]: {

            ...currentSettings.schedule[day],

            ...updatedDay

          }

        }

      })
    );

  };


  const updateAppointmentSettings = (
    updatedSettings
  ) => {

    setSettings(
      (currentSettings) => ({

        ...currentSettings,

        appointmentSettings: {

          ...currentSettings.appointmentSettings,

          ...updatedSettings

        }

      })
    );

  };


  const updateSystem = (
    updatedSystem
  ) => {

    setSettings(
      (currentSettings) => ({

        ...currentSettings,

        system: {

          ...currentSettings.system,

          ...updatedSystem

        }

      })
    );

  };


  const resetSettings = () => {

    setSettings(
      initialSettings
    );

  };


  return (

    <ConfiguracionContext.Provider
      value={{

        settings,

        updateSalon,

        updateSchedule,

        updateAppointmentSettings,

        updateSystem,

        resetSettings

      }}
    >

      {children}

    </ConfiguracionContext.Provider>

  );

}


export function useConfiguracion() {

  return useContext(
    ConfiguracionContext
  );

}