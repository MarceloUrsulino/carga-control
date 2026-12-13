const router = require('express').Router()
const userController = require('../controllers/userController')
const app = require('../app')

router.post('/registro', userController.registro)

module.exports = router