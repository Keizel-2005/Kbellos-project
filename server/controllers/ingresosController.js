import Ingreso from '../models/Ingreso.js';

export const getIngresos = async (req, res) => {

  try {

    const ingresos = await Ingreso
      .find()
      .populate(
        'client',
        'name phone email'
      )
      .sort({
        date: -1,
        createdAt: -1
      });

    res.status(200).json({
      success: true,
      data: ingresos
    });

  } catch (error) {

    console.error(
      'Error al obtener ingresos:',
      error
    );

    res.status(500).json({
      success: false,
      message:
        'No se pudieron obtener los ingresos.'
    });

  }

};


export const getIngresoById = async (
  req,
  res
) => {

  try {

    const ingreso = await Ingreso
      .findById(req.params.id)
      .populate(
        'client',
        'name phone email'
      );

    if (!ingreso) {

      return res.status(404).json({
        success: false,
        message:
          'Ingreso no encontrado.'
      });

    }

    res.status(200).json({
      success: true,
      data: ingreso
    });

  } catch (error) {

    console.error(
      'Error al obtener ingreso:',
      error
    );

    res.status(500).json({
      success: false,
      message:
        'No se pudo obtener el ingreso.'
    });

  }

};


export const createIngreso = async (
  req,
  res
) => {

  try {

    const {
      client,
      service,
      amount,
      date,
      paymentMethod,
      status,
      notes
    } = req.body;


    if (
      !client ||
      !service ||
      amount === undefined ||
      !date ||
      !paymentMethod
    ) {

      return res.status(400).json({
        success: false,
        message:
          'Cliente, servicio, monto, fecha y método de pago son obligatorios.'
      });

    }


    const ingreso =
      await Ingreso.create({

        client,

        service,

        amount: Number(amount),

        date,

        paymentMethod,

        status:
          status || 'Pagado',

        notes:
          notes || ''

      });


    const populatedIngreso =
      await Ingreso
        .findById(ingreso._id)
        .populate(
          'client',
          'name phone email'
        );


    res.status(201).json({
      success: true,
      message:
        'Ingreso creado correctamente.',
      data: populatedIngreso
    });

  } catch (error) {

    console.error(
      'Error al crear ingreso:',
      error
    );

    res.status(500).json({
      success: false,
      message:
        'No se pudo crear el ingreso.'
    });

  }

};


export const updateIngreso = async (
  req,
  res
) => {

  try {

    const {
      client,
      service,
      amount,
      date,
      paymentMethod,
      status,
      notes
    } = req.body;


    const updatedIngreso =
      await Ingreso.findByIdAndUpdate(

        req.params.id,

        {
          client,
          service,
          amount:
            amount !== undefined
              ? Number(amount)
              : undefined,
          date,
          paymentMethod,
          status,
          notes
        },

        {
          new: true,
          runValidators: true
        }

      ).populate(
        'client',
        'name phone email'
      );


    if (!updatedIngreso) {

      return res.status(404).json({
        success: false,
        message:
          'Ingreso no encontrado.'
      });

    }


    res.status(200).json({
      success: true,
      message:
        'Ingreso actualizado correctamente.',
      data: updatedIngreso
    });

  } catch (error) {

    console.error(
      'Error al actualizar ingreso:',
      error
    );

    res.status(500).json({
      success: false,
      message:
        'No se pudo actualizar el ingreso.'
    });

  }

};


export const deleteIngreso = async (
  req,
  res
) => {

  try {

    const deletedIngreso =
      await Ingreso.findByIdAndDelete(
        req.params.id
      );


    if (!deletedIngreso) {

      return res.status(404).json({
        success: false,
        message:
          'Ingreso no encontrado.'
      });

    }


    res.status(200).json({
      success: true,
      message:
        'Ingreso eliminado correctamente.'
    });

  } catch (error) {

    console.error(
      'Error al eliminar ingreso:',
      error
    );

    res.status(500).json({
      success: false,
      message:
        'No se pudo eliminar el ingreso.'
    });

  }

};