import Ingreso from '../models/Ingreso.js';

export const getReporteGeneral = async (req, res) => {

  try {

    const ahora = new Date();

    const inicioHoy = new Date(
      ahora.getFullYear(),
      ahora.getMonth(),
      ahora.getDate()
    );

    const inicioManana = new Date(
      ahora.getFullYear(),
      ahora.getMonth(),
      ahora.getDate() + 1
    );

    const inicioMes = new Date(
      ahora.getFullYear(),
      ahora.getMonth(),
      1
    );

    const inicioMesSiguiente = new Date(
      ahora.getFullYear(),
      ahora.getMonth() + 1,
      1
    );


    const ingresos = await Ingreso.find()
      .populate('client', 'name')
      .sort({
        date: -1
      });


    const ingresosTotales =
      ingresos.reduce(
        (total, ingreso) =>
          total +
          Number(
            ingreso.amount || 0
          ),
        0
      );


    const ingresosHoy =
      ingresos
        .filter((ingreso) => {

          const fecha =
            new Date(ingreso.date);

          return (
            fecha >= inicioHoy &&
            fecha < inicioManana
          );

        })
        .reduce(
          (total, ingreso) =>
            total +
            Number(
              ingreso.amount || 0
            ),
          0
        );


    const ingresosMes =
      ingresos
        .filter((ingreso) => {

          const fecha =
            new Date(ingreso.date);

          return (
            fecha >= inicioMes &&
            fecha < inicioMesSiguiente
          );

        })
        .reduce(
          (total, ingreso) =>
            total +
            Number(
              ingreso.amount || 0
            ),
          0
        );


    const cantidadIngresos =
      ingresos.length;


    const promedioIngreso =
      cantidadIngresos > 0

        ? ingresosTotales /
          cantidadIngresos

        : 0;


    const ingresosPorMetodo = {

      Efectivo: 0,

      Tarjeta: 0,

      SINPE: 0

    };


    ingresos.forEach((ingreso) => {

      const metodo =
        ingreso.paymentMethod;

      if (
        Object.prototype.hasOwnProperty.call(
          ingresosPorMetodo,
          metodo
        )
      ) {

        ingresosPorMetodo[metodo] +=
          Number(
            ingreso.amount || 0
          );

      }

    });


    const ingresosPorServicio = {};


    ingresos.forEach((ingreso) => {

      const servicio =
        ingreso.service ||
        'Sin servicio';

      if (
        !ingresosPorServicio[servicio]
      ) {

        ingresosPorServicio[servicio] = 0;

      }

      ingresosPorServicio[servicio] +=
        Number(
          ingreso.amount || 0
        );

    });


    const ingresosPorDia = {};


    ingresos.forEach((ingreso) => {

      const fecha =
        new Date(ingreso.date);

      const fechaFormateada =
        fecha.toISOString()
          .split('T')[0];


      if (
        !ingresosPorDia[fechaFormateada]
      ) {

        ingresosPorDia[fechaFormateada] = 0;

      }

      ingresosPorDia[fechaFormateada] +=
        Number(
          ingreso.amount || 0
        );

    });


    res.status(200).json({

      success: true,

      data: {

        resumen: {

          ingresosTotales,

          ingresosHoy,

          ingresosMes,

          cantidadIngresos,

          promedioIngreso

        },

        ingresosPorMetodo,

        ingresosPorServicio,

        ingresosPorDia,

        ingresos

      }

    });

  } catch (error) {

    console.error(
      'Error al obtener reporte general:',
      error
    );

    res.status(500).json({

      success: false,

      message:
        'No se pudo generar el reporte.'

    });

  }

};