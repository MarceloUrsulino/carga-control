const express = require('express')
const userRoutes = require('./routes/userRoutes')
const exercicioRoutes = require('./routes/exercicioRoutes')
const registroRoutes = require('./routes/registroRoutes')
const cors = require('cors')
const app = express()

app.use(express.json())
app.use(cors())

app.use('/user', (userRoutes))
app.use('/exercicio', (exercicioRoutes))
app.use('/registro', (registroRoutes))

module.exports = app