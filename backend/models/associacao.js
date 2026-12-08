const user = require('./user')
const compromisso = require('./compromisso')

user.hasMany(compromisso, {foreignKey: 'userId'})
compromisso.belongsTo(user, {foreignKey: 'userId'})