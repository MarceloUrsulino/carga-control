const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const exercicio =  db.define('exercicio', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    grupo: {
        type: DataTypes.ENUM('peito', 'costa', 'perna', 'braco', 'ombro'), // permite adicionar apenas esses nomes 
        allowNull: false
        
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
},
{
    indexes: [     // não permite o mesmo nome de exercício duas vezes para o mesmo usuário
        {
            unique: true,
            fields: ['nome', 'userId']
        }
    ]
    
})

module.exports = exercicio