const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    timezone: '-03:00',
    dialectOptions: {
        allowPublicKeyRetrieval: true // só em desenvolvimento: libera a chave pública do MySQL; em produção usar ssl
    }
})

module.exports = sequelize