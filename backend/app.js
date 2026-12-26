const express = require('express')
const userRoutes = require('./routes/userRoutes')
const exercicioRoutes = require('./routes/exercicioRoutes')
const registroRoutes = require('./routes/registroRoutes')
const cors = require('cors')
const app = express()
const path = require('path')

app.set('trust proxy', 1)// confia no proxy do servidor (1 nível) para o rate limit enxergar o IP real de cada pessoa


app.use(express.json())
app.use(cors())

app.use(express.static(path.join(__dirname, '..', 'frontend')))// serve a página (pasta frontend) pela própria API, assim a página e a API ficam no mesmo endereço

app.use('/user', (userRoutes))
app.use('/exercicio', (exercicioRoutes))
app.use('/registro', (registroRoutes))

module.exports = app