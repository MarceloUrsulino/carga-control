const express = require('express')
const userRoutes = require('./routes/userRoutes')
const exercicioRoutes = require('./routes/exercicioRoutes')
const registroRoutes = require('./routes/registroRoutes')
const app = express()

app.use(express.json())

app.use('/user', (userRoutes))
app.use('/exercicio', (exercicioRoutes))
app.use('/registro', (registroRoutes))

module.exports = app