const router = require('express').Router()
const registroController = require('../controllers/registroController')
const checkToken = require('../middleware/checkToken')

router.post('/', checkToken, registroController.criar)

module.exports = router
