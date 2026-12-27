const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    timezone: '-03:00',
    port: process.env.DB_PORT,
    dialectOptions: {
        //confing de segurança de rede (criptografia SSL/TLS) usada na conexão com bancos de dados na nuvem
        ssl: { rejectUnauthorized: true }
    }
})

module.exports = sequelize