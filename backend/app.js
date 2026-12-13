const express = require('express')
const routes = require('./routes/userRoutes')
const app = express()
app.use(express.json())

app.use('/user', (routes))



module.exports = app