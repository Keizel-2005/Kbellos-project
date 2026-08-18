import express from 'express';
import Servicio from '../models/Servicio.js';

const router = express.Router();

router.get('/', async (req, res) => {

  try {

    const servicios = await Servicio
      .find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: servicios
    });

  } catch (error) {

    console.error(
      'Error al obtener servicios:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al obtener los servicios.'
    });

  }

});


router.get('/:id', async (req, res) => {

  try {

    const servicio =
      await Servicio.findById(
        req.params.id
      );

    if (!servicio) {

      return res.status(404).json({
        success: false,
        message: 'Servicio no encontrado.'
      });

    }

    res.json({
      success: true,
      data: servicio
    });

  } catch (error) {

    console.error(
      'Error al obtener servicio:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al obtener el servicio.'
    });

  }

});


router.post('/', async (req, res) => {

  try {

    const {
      name,
      category,
      duration,
      price,
      status
    } = req.body;

    if (!name || !name.trim()) {

      return res.status(400).json({
        success: false,
        message: 'El nombre del servicio es obligatorio.'
      });

    }

    if (!category || !category.trim()) {

      return res.status(400).json({
        success: false,
        message: 'La categoría es obligatoria.'
      });

    }

    const serviceDuration =
      Number(duration);

    if (
      !Number.isFinite(serviceDuration) ||
      serviceDuration <= 0
    ) {

      return res.status(400).json({
        success: false,
        message: 'La duración debe ser mayor que cero.'
      });

    }

    const servicePrice =
      Number(price);

    if (
      !Number.isFinite(servicePrice) ||
      servicePrice <= 0
    ) {

      return res.status(400).json({
        success: false,
        message: 'El precio debe ser mayor que cero.'
      });

    }

    const servicioExistente =
      await Servicio.findOne({
        name: name.trim()
      });

    if (servicioExistente) {

      return res.status(409).json({
        success: false,
        message: 'Ya existe un servicio con ese nombre.'
      });

    }

    const nuevoServicio =
      await Servicio.create({

        name:
          name.trim(),

        category:
          category.trim(),

        duration:
          serviceDuration,

        price:
          servicePrice,

        status:
          status === 'Inactivo'
            ? 'Inactivo'
            : 'Activo'

      });

    res.status(201).json({
      success: true,
      data: nuevoServicio
    });

  } catch (error) {

    console.error(
      'Error al crear servicio:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al crear el servicio.'
    });

  }

});

router.put('/:id', async (req, res) => {

  try {

    const {
      name,
      category,
      duration,
      price,
      status
    } = req.body;

    if (
      name !== undefined &&
      !name.trim()
    ) {

      return res.status(400).json({
        success: false,
        message: 'El nombre del servicio es obligatorio.'
      });

    }

    if (
      category !== undefined &&
      !category.trim()
    ) {

      return res.status(400).json({
        success: false,
        message: 'La categoría es obligatoria.'
      });

    }

    if (duration !== undefined) {

      const serviceDuration =
        Number(duration);

      if (
        !Number.isFinite(serviceDuration) ||
        serviceDuration <= 0
      ) {

        return res.status(400).json({
          success: false,
          message: 'La duración debe ser mayor que cero.'
        });

      }

    }

    if (price !== undefined) {

      const servicePrice =
        Number(price);

      if (
        !Number.isFinite(servicePrice) ||
        servicePrice <= 0
      ) {

        return res.status(400).json({
          success: false,
          message: 'El precio debe ser mayor que cero.'
        });

      }

    }

    if (name !== undefined) {

      const servicioExistente =
        await Servicio.findOne({

          name: name.trim(),

          _id: {
            $ne: req.params.id
          }

        });

      if (servicioExistente) {

        return res.status(409).json({
          success: false,
          message: 'Ya existe un servicio con ese nombre.'
        });

      }

    }

    const updateData = {};

    if (name !== undefined) {
      updateData.name = name.trim();
    }

    if (category !== undefined) {
      updateData.category = category.trim();
    }

    if (duration !== undefined) {
      updateData.duration = Number(duration);
    }

    if (price !== undefined) {
      updateData.price = Number(price);
    }

    if (status !== undefined) {
      updateData.status = status;
    }

    const servicio =
      await Servicio.findByIdAndUpdate(

        req.params.id,

        updateData,

        {
          new: true,
          runValidators: true
        }

      );

    if (!servicio) {

      return res.status(404).json({
        success: false,
        message: 'Servicio no encontrado.'
      });

    }

    res.json({
      success: true,
      data: servicio
    });

  } catch (error) {

    console.error(
      'Error al actualizar servicio:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al actualizar el servicio.'
    });

  }

});

router.delete('/:id', async (req, res) => {

  try {

    const servicio =
      await Servicio.findByIdAndDelete(
        req.params.id
      );

    if (!servicio) {

      return res.status(404).json({
        success: false,
        message: 'Servicio no encontrado.'
      });

    }

    res.json({
      success: true,
      message: 'Servicio eliminado correctamente.'
    });

  } catch (error) {

    console.error(
      'Error al eliminar servicio:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al eliminar el servicio.'
    });

  }

});

export default router;