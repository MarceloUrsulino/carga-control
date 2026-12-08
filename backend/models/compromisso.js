const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const compromisso =  db.define('compromisso', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    data: {
        type: DataTypes.DATEONLY
        
    },
    hora: {
        type: DataTypes.TIME
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
    
})

module.exports = compromisso