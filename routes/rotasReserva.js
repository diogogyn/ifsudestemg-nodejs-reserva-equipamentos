var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js')

router.get('/cria/:id', controllerReserva.cria_get);
router.post('/cria/:id', controllerReserva.cria_post);

router.get('/gerenciamento', controllerReserva.gerenciamento);

router.get('/pendente/:id', controllerReserva.pendente);
router.get('/cancelada/:id', controllerReserva.cancelada);
router.get('/confirmada/:id', controllerReserva.confirmada);

module.exports = router;
