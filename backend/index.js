require('dotenv').config()

const app = require('./app')
const db = require('./db/conn')
const models = require('./models/associacao')


db.sync().then(() => {

    console.log('Conexão com o banco.')
    app.listen(process.env.PORT || 3000)// usa a porta definida pelo servidor; no computador local usa a 3000.

}).catch(err =>{
    console.log(err)
} )