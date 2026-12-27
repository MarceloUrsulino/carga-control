const router = require('express').Router()
const userController = require('../controllers/userController')
const checkToken = require('../middleware/checkToken')
const rateLimiter = require('../middleware/rateLimit')


//router.post('/registro', rateLimiter, userController.registro)
router.post('/login', rateLimiter, userController.login)


module.exports = router