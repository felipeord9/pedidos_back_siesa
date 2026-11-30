const { Sequelize } = require('sequelize')

const { config } = require('../config/config')
const setupModels = require('../db/models')

const options = {
  dialect: "mssql",
  dialectOptions: {
    options: {
      encrypt: false,
      trustServerCertificate: true,
      requestTimeout: 80000,
    },
  },
}

const sqlServer = new Sequelize(config.dbSQLServerUrl, options)

setupModels(sqlServer)

module.exports = sqlServer