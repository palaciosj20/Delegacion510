const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

router.get('/getall', usuariosController.getAllUsuarios);
router.get('/getbyid/:id', usuariosController.getUsuarioById);
router.post('/create', usuariosController.createUsuario);
router.put('/update/:id', usuariosController.updateUsuario);
router.delete('/delete/:id', usuariosController.deleteUsuario);

module.exports = router;