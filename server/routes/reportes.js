import express from 'express';
import Ingreso from '../models/Ingreso.js';
import Cita from '../models/Cita.js';
import Servicio from '../models/Servicio.js';

const router = express.Router();


router.get('/', async (req, res) => {

  try {

    const {
      period = 'mes'
    } = req.query;


    const now = new Date();

    const year =
      now.getFullYear();

    const month =
      String(
        now.getMonth() + 1
      ).padStart(2, '0');

    const day =
      String(
        now.getDate()
      ).padStart(2, '0');


    const todayString =
      `${year}-${month}-${day}`;

    let startDate = null;
    let endDate = null;


    if (period === 'hoy') {

      startDate =
        todayString;

      endDate =
        todayString;

    }


    else if (period === 'semana') {

      const start =
        new Date(now);

      const currentDay =
        start.getDay();

      const difference =
        currentDay === 0
          ? 6
          : currentDay - 1;


      start.setDate(
        start.getDate() -
        difference
      );


      const end =
        new Date(start);

      end.setDate(
        start.getDate() + 6
      );


      const startYear =
        start.getFullYear();

      const startMonth =
        String(
          start.getMonth() + 1
        ).padStart(2, '0');

      const startDay =
        String(
          start.getDate()
        ).padStart(2, '0');


      const endYear =
        end.getFullYear();

      const endMonth =
        String(
          end.getMonth() + 1
        ).padStart(2, '0');

      const endDay =
        String(
          end.getDate()
        ).padStart(2, '0');


      startDate =
        `${startYear}-${startMonth}-${startDay}`;

      endDate =
        `${endYear}-${endMonth}-${endDay}`;

    }


    else if (period === 'mes') {

      startDate =
        `${year}-${month}-01`;


      const lastDay =
        new Date(
          year,
          now.getMonth() + 1,
          0
        ).getDate();


      endDate =
        `${year}-${month}-${String(
          lastDay
        ).padStart(2, '0')}`;

    }


    else if (period === 'todo') {

      startDate = null;

      endDate = null;

    }


    let dateFilter = {};


    if (startDate && endDate) {

      dateFilter = {

        $gte: startDate,

        $lte: endDate

      };

    }


    const incomeQuery =
      startDate && endDate
        ? { date: dateFilter }
        : {};


    const appointmentQuery =
      startDate && endDate
        ? { date: dateFilter }
        : {};


    const [
      incomes,
      appointments,
      services
    ] = await Promise.all([

      Ingreso
        .find(incomeQuery)

        // IMPORTANTE:
        // Traer los datos del cliente
        // en lugar de solamente su ObjectId.
        .populate(
          'client',
          'name phone email'
        )

        .sort({
          date: -1,
          createdAt: -1
        })

        .lean(),


      Cita
        .find(appointmentQuery)
        .populate(
          'client',
          'name phone email'
        )

        .sort({
          date: -1,
          time: 1
        })

        .lean(),

      Servicio
        .find({})
        .lean()

    ]);


    const totalIncome =
      incomes.reduce(
        (total, income) =>
          total +
          Number(
            income.amount || 0
          ),
        0
      );


    const cashIncome =
      incomes
        .filter(
          income =>
            income.paymentMethod ===
            'Efectivo'
        )
        .reduce(
          (total, income) =>
            total +
            Number(
              income.amount || 0
            ),
          0
        );


    const cardIncome =
      incomes
        .filter(
          income =>
            income.paymentMethod ===
            'Tarjeta'
        )
        .reduce(
          (total, income) =>
            total +
            Number(
              income.amount || 0
            ),
          0
        );


    const sinpeIncome =
      incomes
        .filter(
          income =>
            income.paymentMethod ===
            'SINPE'
        )
        .reduce(
          (total, income) =>
            total +
            Number(
              income.amount || 0
            ),
          0
        );


    const totalAppointments =
      appointments.length;


    const confirmedAppointments =
      appointments.filter(
        appointment =>
          appointment.status ===
          'Confirmada'
      ).length;


    const pendingAppointments =
      appointments.filter(
        appointment =>
          appointment.status ===
          'Pendiente'
      ).length;


    const clientIds =
      appointments
        .map(
          appointment =>
            appointment.client?._id ||
            appointment.client?.id ||
            appointment.client
        )
        .filter(Boolean)
        .map(
          client =>
            String(client)
        );


    const uniqueClients =
      new Set(
        clientIds
      ).size;


    const serviceMap = {};


    appointments.forEach(
      appointment => {

        const service =
          appointment.service;


        if (!service) {
          return;
        }


        const serviceName =
          typeof service === 'object'
            ? service.name
            : service;


        if (!serviceName) {
          return;
        }


        if (!serviceMap[serviceName]) {

          serviceMap[serviceName] = {

            name:
              serviceName,

            count:
              0

          };

        }


        serviceMap[
          serviceName
        ].count += 1;

      }
    );


    const serviceReport =
      Object.values(
        serviceMap
      ).sort(
        (a, b) =>
          b.count -
          a.count
      );


    const activeServices =
      services.filter(
        service =>
          service.status ===
          'Activo'
      ).length;


    res.json({

      success: true,

      data: {

        period,

        totalIncome,

        cashIncome,

        cardIncome,

        sinpeIncome,

        totalAppointments,

        confirmedAppointments,

        pendingAppointments,

        uniqueClients,

        activeServices,

        serviceReport,

        incomes,

        appointments

      }

    });

  } catch (error) {

    console.error(
      'Error al generar reporte:',
      error
    );


    res.status(500).json({

      success: false,

      message:
        'No se pudo generar el reporte.',

      error:
        error.message

    });

  }

});

export default router;