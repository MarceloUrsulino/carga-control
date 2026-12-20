const router = require('express').Router()
const exercicioController = require('../controllers/exercicioController')
const checkToken = require('../middleware/checkToken')


router.post('/', checkToken, exercicioController.criar)
router.get('/', checkToken, exercicioController.listar)
router.patch('/:id', checkToken, exercicioController.atualizar)
router.delete('/:id', checkToken, exercicioController.deletar)


module.exports = router