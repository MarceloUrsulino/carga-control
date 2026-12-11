const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const serie = db.define('serie', {
    peso: {
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    repeticoes:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    data: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    exercicioId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
})

module.exports = serie