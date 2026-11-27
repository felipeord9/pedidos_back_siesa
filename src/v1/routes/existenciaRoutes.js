const express = require('express')
const ExistenciaController = require('../../controllers/existenciaController')

const router = express.Router()

router
  .get('/', ExistenciaController.findAllExistencias)

module.exports = router