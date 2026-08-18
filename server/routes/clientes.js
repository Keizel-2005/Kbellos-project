import express from 'express';
import Cliente from '../models/Cliente.js';

const router = express.Router();

router.get('/', async (req, res) => {

  try {

    const clientes = await Cliente
      .find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: clientes
    });

  } catch (error) {

    console.error(
      'Error al obtener clientes:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al obtener los clientes.'
    });

  }

});


router.get('/:id', async (req, res) => {

  try {

    const cliente =
      await Cliente.findById(
        req.params.id
      );

    if (!cliente) {

      return res.status(404).json({
        success: false,
        message: 'Cliente no encontrado.'
      });

    }

    res.json({
      success: true,
      data: cliente
    });

  } catch (error) {

    console.error(
      'Error al obtener cliente:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al obtener el cliente.'
    });

  }

});


router.post('/', async (req, res) => {

  try {

    const {
      name,
      phone,
      email,
      notes
    } = req.body;

    if (!name || !name.trim()) {

      return res.status(400).json({
        success: false,
        message: 'El nombre es obligatorio.'
      });

    }

    if (!phone || !phone.trim()) {

      return res.status(400).json({
        success: false,
        message: 'El teléfono es obligatorio.'
      });

    }

    const clienteExistente =
      await Cliente.findOne({
        phone: phone.trim()
      });

    if (clienteExistente) {

      return res.status(409).json({
        success: false,
        message: 'Ya existe un cliente con ese teléfono.'
      });

    }

    const nuevoCliente =
      await Cliente.create({

        name: name.trim(),

        phone: phone.trim(),

        email:
          email
            ? email.trim()
            : '',

        notes:
          notes
            ? notes.trim()
            : '',

        lastVisit: 'Nuevo'

      });

    res.status(201).json({
      success: true,
      data: nuevoCliente
    });

  } catch (error) {

    console.error(
      'Error al crear cliente:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al crear el cliente.'
    });

  }

});


router.put('/:id', async (req, res) => {

  try {

    const {
      name,
      phone,
      email,
      notes,
      lastVisit
    } = req.body;

    const cliente =
      await Cliente.findByIdAndUpdate(

        req.params.id,

        {
          name:
            name !== undefined
              ? name.trim()
              : undefined,

          phone:
            phone !== undefined
              ? phone.trim()
              : undefined,

          email:
            email !== undefined
              ? email.trim()
              : undefined,

          notes:
            notes !== undefined
              ? notes.trim()
              : undefined,

          lastVisit:
            lastVisit !== undefined
              ? lastVisit
              : undefined
        },

        {
          new: true,
          runValidators: true
        }

      );

    if (!cliente) {

      return res.status(404).json({
        success: false,
        message: 'Cliente no encontrado.'
      });

    }

    res.json({
      success: true,
      data: cliente
    });

  } catch (error) {

    console.error(
      'Error al actualizar cliente:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al actualizar el cliente.'
    });

  }

});


router.delete('/:id', async (req, res) => {

  try {

    const cliente =
      await Cliente.findByIdAndDelete(
        req.params.id
      );

    if (!cliente) {

      return res.status(404).json({
        success: false,
        message: 'Cliente no encontrado.'
      });

    }

    res.json({
      success: true,
      message: 'Cliente eliminado correctamente.'
    });

  } catch (error) {

    console.error(
      'Error al eliminar cliente:',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Error al eliminar el cliente.'
    });

  }

});

export default router;