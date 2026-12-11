const user = require('./user')
const compromisso = require('./exercicio')

user.hasMany(compromisso, {foreignKey: 'userId'})
compromisso.belongsTo(user, {foreignKey: 'userId'})