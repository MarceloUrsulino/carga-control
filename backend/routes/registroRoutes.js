const router = require('express').Router()
const registroController = require('../controllers/registroController')
const checkToken = require('../middleware/checkToken')

router.post('/', checkToken, registroController.criar)
router.get('/', checkToken, registroController.listar)

module.exports = router
