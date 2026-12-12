const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const registro = db.define('registro', {
    pesoMax: {
        type: DataTypes.DECIMAL(6,2),
        allowNull: false
    },
    repeticoes:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    data: {
        type: DataTypes.DATEONLY, // guarda dia mês e ano
        defaultValue: DataTypes.NOW, // se não informar a data preenche sozinho com a data de hoje
        allowNull: false
    },
    exercicioId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

},
{
    indexes: [    // não permite o mesmo exercício duas vezes no mesmo dia
        {
            unique: true,
            fields:['exercicioId', 'data']
        }

    ]
})

module.exports = registro