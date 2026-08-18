import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {

  res.json({
    success: true,
    message: 'Ruta de galería funcionando correctamente.'
  });

});

export default router;