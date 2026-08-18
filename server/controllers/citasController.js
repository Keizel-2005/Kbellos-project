import mongoose from 'mongoose';
import Cita from '../models/Cita.js';
import Cliente from '../models/Cliente.js';


export const getCitas = async (req, res) => {

  try {

    const citas = await Cita.find()
      .populate(
        'client',
        'name phone email'
      )
      .sort({
        date: 1,
        time: 1
      });

    res.json({
      success: true,
      data: citas
    });

  } catch (error) {

    console.error(
      'Error al obtener citas:',
      error
    );

    res.status(500).json({
      success: false,
      message:
        'No se pudieron obtener las citas.'
    });

  }

};


export const getCitaById = async (req, res) => {
  try {

    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {

      return res.status(400).json({
        success: false,
        message:
          'El identificador de la cita no es válido.'
      });

    }

    const cita = await Cita.findById(
      req.params.id
    ).populate(
      'client',
      'name phone email'
    );


    if (!cita) {

      return res.status(404).json({
        success: false,
        message:
          'La cita no existe.'
      });

    }


    res.json({
      success: true,
      data: cita
    });

  } catch (error) {

    console.error(
      'Error al obtener la cita:',
      error
    );

    res.status(500).json({
      success: false,
      message:
        'No se pudo obtener la cita.'
    });

  }

};


export const createCita = async (req, res) => {

  try {

    const {
      client,
      service,
      date,
      time,
      status,
      notes
    } = req.body;


    if (!client) {

      return res.status(400).json({
        success: false,
        message:
          'Debes seleccionar un cliente.'
      });

    }


    if (
      !mongoose.Types.ObjectId.isValid(client)
    ) {

      return res.status(400).json({
        success: false,
        message:
          'El cliente seleccionado no tiene un identificador válido.'
      });

    }


    const clientExists =
      await Cliente.findById(client);


    if (!clientExists) {

      return res.status(404).json({
        success: false,
        message:
          'El cliente seleccionado no existe.'
      });

    }


    if (
      !service ||
      !service.trim()
    ) {

      return res.status(400).json({
        success: false,
        message:
          'Debes seleccionar un servicio.'
      });

    }


    if (!date) {

      return res.status(400).json({
        success: false,
        message:
          'Debes seleccionar una fecha.'
      });

    }


    const today =
      new Date()
        .toISOString()
        .split('T')[0];


    if (date < today) {

      return res.status(400).json({
        success: false,
        message:
          'No se puede crear una cita en una fecha pasada.'
      });

    }


    if (!time) {

      return res.status(400).json({
        success: false,
        message:
          'Debes seleccionar una hora.'
      });

    }


    const citaStatus =
      status || 'Pendiente';


    const estadosPermitidos = [
      'Pendiente',
      'Confirmada',
      'Cancelada'
    ];


    if (
      !estadosPermitidos.includes(
        citaStatus
      )
    ) {

      return res.status(400).json({
        success: false,
        message:
          'El estado de la cita no es válido.'
      });

    }


    const citaExistente =
      await Cita.findOne({
        date,
        time
      });


    if (citaExistente) {

      return res.status(409).json({
        success: false,
        message:
          'Ya existe una cita programada para esa fecha y hora.'
      });

    }


    const nuevaCita =
      await Cita.create({

        client,

        service:
          service.trim(),

        date,

        time,

        status:
          citaStatus,

        notes:
          notes?.trim() || ''

      });


    const citaCreada =
      await Cita.findById(
        nuevaCita._id
      ).populate(
        'client',
        'name phone email'
      );


    res.status(201).json({

      success: true,

      message:
        'Cita creada correctamente.',

      data:
        citaCreada

    });

  } catch (error) {

    console.error(
      'Error al crear cita:',
      error
    );


    if (
      error.name === 'ValidationError'
    ) {

      return res.status(400).json({

        success: false,

        message:
          'Los datos de la cita no son válidos.'

      });

    }


    res.status(500).json({

      success: false,

      message:
        error.message ||
        'No se pudo crear la cita.'

    });

  }

};


export const updateCita = async (req, res) => {

  try {

    const {
      client,
      service,
      date,
      time,
      status,
      notes
    } = req.body;

    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {

      return res.status(400).json({

        success: false,

        message:
          'El identificador de la cita no es válido.'

      });

    }

    if (!client) {

      return res.status(400).json({

        success: false,

        message:
          'Debes seleccionar un cliente.'

      });

    }


    if (
      !mongoose.Types.ObjectId.isValid(client)
    ) {

      return res.status(400).json({

        success: false,

        message:
          'El cliente seleccionado no tiene un identificador válido.'

      });

    }


    const clientExists =
      await Cliente.findById(client);


    if (!clientExists) {

      return res.status(404).json({

        success: false,

        message:
          'El cliente seleccionado no existe.'

      });

    }


    if (
      !service ||
      !service.trim()
    ) {

      return res.status(400).json({

        success: false,

        message:
          'Debes seleccionar un servicio.'

      });

    }


    if (!date) {

      return res.status(400).json({

        success: false,

        message:
          'Debes seleccionar una fecha.'

      });

    }


    const today =
      new Date()
        .toISOString()
        .split('T')[0];


    if (date < today) {

      return res.status(400).json({

        success: false,

        message:
          'No se puede guardar una cita en una fecha pasada.'

      });

    }


    if (!time) {

      return res.status(400).json({

        success: false,

        message:
          'Debes seleccionar una hora.'

      });

    }


    const citaStatus =
      status || 'Pendiente';


    const estadosPermitidos = [
      'Pendiente',
      'Confirmada',
      'Cancelada'
    ];


    if (
      !estadosPermitidos.includes(
        citaStatus
      )
    ) {

      return res.status(400).json({

        success: false,

        message:
          'El estado de la cita no es válido.'

      });

    }


    const citaExistente =
      await Cita.findOne({

        date,

        time,

        _id: {
          $ne: req.params.id
        }

      });


    if (citaExistente) {

      return res.status(409).json({

        success: false,

        message:
          'Ya existe otra cita programada para esa fecha y hora.'

      });

    }


    const citaActualizada =
      await Cita.findByIdAndUpdate(

        req.params.id,

        {

          client,

          service:
            service.trim(),

          date,

          time,

          status:
            citaStatus,

          notes:
            notes?.trim() || ''

        },

        {

          new: true,

          runValidators: true

        }

      ).populate(

        'client',

        'name phone email'

      );


    if (!citaActualizada) {

      return res.status(404).json({

        success: false,

        message:
          'La cita no existe.'

      });

    }


    res.json({

      success: true,

      message:
        'Cita actualizada correctamente.',

      data:
        citaActualizada

    });

  } catch (error) {

    console.error(
      'Error al actualizar cita:',
      error
    );


    if (
      error.name === 'ValidationError'
    ) {

      return res.status(400).json({

        success: false,

        message:
          'Los datos de la cita no son válidos.'

      });

    }


    res.status(500).json({

      success: false,

      message:
        error.message ||
        'No se pudo actualizar la cita.'

    });

  }

};


export const deleteCita = async (req, res) => {

  try {

    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {

      return res.status(400).json({

        success: false,

        message:
          'El identificador de la cita no es válido.'

      });

    }

    const deletedCita =
      await Cita.findByIdAndDelete(
        req.params.id
      );


    if (!deletedCita) {

      return res.status(404).json({

        success: false,

        message:
          'La cita no existe.'

      });

    }


    res.json({

      success: true,

      message:
        'Cita eliminada correctamente.'

    });

  } catch (error) {

    console.error(
      'Error al eliminar cita:',
      error
    );


    res.status(500).json({

      success: false,

      message:
        'No se pudo eliminar la cita.'

    });

  }

};