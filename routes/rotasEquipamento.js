var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js')

router.get('/dashboard', controllerEquipamento.dashboard);
router.get('/povoamento', controllerEquipamento.povoamento);
router.get('/altera/:id', controllerEquipamento.altera_get);
router.get('/consulta/:id', controllerEquipamento.consulta);
router.post('/altera/:id', controllerEquipamento.altera_post);

module.exports = router;
