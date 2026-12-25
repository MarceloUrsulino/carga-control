const router = require('express').Router()
const registroController = require('../controllers/registroController')
const checkToken = require('../middleware/checkToken')

router.post('/', checkToken, registroController.criar)
router.get('/', checkToken, registroController.listar)
router.get('/ultimoRegistro', checkToken, registroController.ultimoRegistro)
router.patch('/:id', checkToken, registroController.atualizar)
router.delete('/:id', checkToken, registroController.deletar)

module.exports = router
