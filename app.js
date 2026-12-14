const express = require('express');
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

api.use(express.json());
api.use(apiKeyAuth);

// Montaje de rutas
api.use('/api/cambios', cambiosRoutes);
api.use('/api/choferes', choferRoutes);
api.use('/api/coches', cocheRoutes);
api.use('/api/horarios', horariosRoutes);
api.use('/api/siniestros', siniestrosRoutes);
api.use('/api/suspensiones', suspensionesRoutes);
api.use('/api/usuarios', usuariosRoutes);
api.use('/api/vacaciones', vacacionesRoutes);

module.exports = api;