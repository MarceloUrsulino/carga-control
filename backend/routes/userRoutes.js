const router = require('express').Router()
const userController = require('../controllers/userController')
const checkToken = require('../middleware/checkToken')


router.post('/registro', userController.registro)
router.post('/login', userController.login)


module.exports = router