const express = require('express');
const path = require('path');
require('dotenv').config();
const apiKeyAuth = require('./middleware/checkapiKey');

// Require de todas las rutas
const cambiosRoutes = require('./routes/cambiosRoutes');
const choferRoutes = require('./routes/choferRoutes');
const cocheRoutes = require('./routes/cocheRoutes');
const horariosRoutes = require('./routes/horariosRoutes');
const siniestrosRoutes = require('./routes/siniestrosRoutes');
const suspensionesRoutes = require('./routes/suspensionesRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');
const vacacionesRoutes = require('./routes/vacacionesRoutes');

const api = express();

// 1. Middlewares de parseo y archivos estáticos (públicos para que cargue el frontend)
api.use(express.json());
api.use(express.urlencoded({ extended: true }));
api.use(express.static(path.join(__dirname, 'frontend')));

// 2. Autenticación por API Key (solo protege las rutas /api/*)
api.use('/api', apiKeyAuth);

// 3. Montaje de rutas
api.use('/api/cambios', cambiosRoutes);
api.use('/api/choferes', choferRoutes);
api.use('/api/coches', cocheRoutes);
api.use('/api/horarios', horariosRoutes);
api.use('/api/siniestros', siniestrosRoutes);
api.use('/api/suspensiones', suspensionesRoutes);
api.use('/api/usuarios', usuariosRoutes);
api.use('/api/vacaciones', vacacionesRoutes);

module.exports = api;