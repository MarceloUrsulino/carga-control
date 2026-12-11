const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const exercicio =  db.define('exercicio', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    grupo: {
        type: DataTypes.STRING
        
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
    
})

module.exports = compromisso