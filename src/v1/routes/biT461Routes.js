const express = require('express')
const BiT461Controller = require('../../controllers/biT461Controller')

const router = express.Router()

router
  .get('/', BiT461Controller.getInventario)
  .get('/general', BiT461Controller.findGeneral)
  .get('/consulta', BiT461Controller.findAllRecords)
  .get('/without/fill', BiT461Controller.findAllWithOutFill)
  .get('/actualizar/existencias', BiT461Controller.postActualizarExistencias)

module.exports = router