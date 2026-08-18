import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'dns';
import fs from 'fs';
import path from 'path';

import connectDatabase from './config/database.js';

import clientesRoutes from './routes/clientes.js';
import citasRoutes from './routes/citas.js';
import serviciosRoutes from './routes/servicios.js';
import ingresosRoutes from './routes/ingresos.js';
import reportesRoutes from './routes/reportes.js';
import galeriaRoutes from './routes/galeria.js';

dotenv.config();


dns.setServers([
  '8.8.8.8',
  '8.8.4.4'
]);


const app = express();

const PORT =
  process.env.PORT || 5000;
const DIST_DIR = path.resolve(process.cwd(), 'dist');


app.use(
  cors()
);

app.use(
  express.json()
);


app.use(
  '/api/clientes',
  clientesRoutes
);


app.use(
  '/api/citas',
  citasRoutes
);


app.use(
  '/api/servicios',
  serviciosRoutes
);


app.use(
  '/api/ingresos',
  ingresosRoutes
);


app.use(
  '/api/reportes',
  reportesRoutes
);


app.use(
  '/api/galeria',
  galeriaRoutes
);


app.get(
  '/api',
  (req, res) => {

    res.json({

      success: true,

      message:
        "API de K' Bellos funcionando correctamente."

    });

  }
);

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
      return next();
    }

    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}


const startServer = async () => {

  try {

    await connectDatabase();

    app.listen(
      PORT,
      '0.0.0.0',
      () => {

        console.log('');
        console.log('============================================');
        console.log("   K' BELLOS SALÓN - API");
        console.log('============================================');

        console.log(
          `Servidor ejecutándose en http://0.0.0.0:${PORT}`
        );

        console.log('');

        console.log(
          `Clientes:  http://localhost:${PORT}/api/clientes`
        );

        console.log(
          `Citas:     http://localhost:${PORT}/api/citas`
        );

        console.log(
          `Servicios: http://localhost:${PORT}/api/servicios`
        );

        console.log(
          `Ingresos:  http://localhost:${PORT}/api/ingresos`
        );

        console.log(
          `Reportes:  http://localhost:${PORT}/api/reportes`
        );
        console.log(
  `Galería:   http://localhost:${PORT}/api/galeria`
       );

        console.log('');

        console.log('============================================');

      }
    );

  } catch (error) {

    console.error(
      'No se pudo iniciar el servidor.',
      error
    );

    process.exit(1);

  }

};

startServer();