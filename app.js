const express = require('express');
require('dotenv').config();
const apiKeyAuth = require('./middleware/checkapiKey');
const cambiosRoutes = require('./routes/cambiosRoutes');
const path = require('path');
//aca van los require de las rutas papito

const api = express();
//api.use(apiKeyAuth);
api.use(express.static(path.join(__dirname, 'frontend')));

api.use(express.json())

//aca van los api.use() de las rutas papito
api.use('/api/cambios', cambiosRoutes);
module.exports=api;