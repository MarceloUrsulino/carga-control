require('dotenv').config()

const app = require('./app')
const db = require('./db/conn')
const models = require('./models/associacao')


db.sync().then(() => {

    console.log('Conexão com o banco.')
    app.listen(3000)

}).catch(err =>{
    console.log(err)
} )