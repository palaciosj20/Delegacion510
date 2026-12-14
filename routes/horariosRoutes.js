const express = require('express');
const router = express.Router();
const horariosController = require('../controllers/horariosController');

router.get('/getall', horariosController.getAllHorarios);
router.get('/getbyid/:id', horariosController.getHorarioById);
router.post('/create', horariosController.createHorario);
router.put('/update/:id', horariosController.updateHorario);
router.delete('/delete/:id', horariosController.deleteHorario);

module.exports = router;