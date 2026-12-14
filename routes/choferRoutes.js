const express = require('express');
const router = express.Router();
const choferController = require('../controllers/choferController');

router.get('/getall', choferController.getAllChoferes);
router.get('/getbyid/:id', choferController.getChoferById);
router.post('/create', choferController.createChofer);
router.put('/update/:id', choferController.updateChofer);
router.put('/cambiocoche/:id', choferController.cambioCocheChofer);
router.delete('/delete/:id', choferController.deleteChofer);

module.exports = router;