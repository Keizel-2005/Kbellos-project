import express from 'express';

import {
  getIngresos,
  getIngresoById,
  createIngreso,
  updateIngreso,
  deleteIngreso
} from '../controllers/ingresosController.js';

const router = express.Router();


router.get(
  '/',
  getIngresos
);


router.get(
  '/:id',
  getIngresoById
);


router.post(
  '/',
  createIngreso
);


router.put(
  '/:id',
  updateIngreso
);


router.delete(
  '/:id',
  deleteIngreso
);

export default router;