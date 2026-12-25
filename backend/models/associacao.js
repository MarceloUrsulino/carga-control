const user = require('./user')
const exercicio = require('./exercicio')
const registro = require('./registro')

user.hasMany(exercicio, {foreignKey: 'userId'}) //um usuário tem muitos exercícios
exercicio.belongsTo(user, {foreignKey: 'userId'}) //um exercício pertence a um usuário

registro.belongsTo(user, {foreignKey: 'userId'})// um registro pertence a um usuário
user.hasMany(registro, {foreignKey: 'userId'})// um usuário tem muitos registros

exercicio.hasMany(registro, {onDelete: 'CASCADE', foreignKey: 'exercicioId'}) // um exercício tem muitos registros
registro.belongsTo(exercicio, {onDelete: 'CASCADE',foreignKey: 'exercicioId'})// um registro perence a um exercício

// onDelete CASCADE: ao apagar um exercício, o banco apaga junto todos os registros dele

