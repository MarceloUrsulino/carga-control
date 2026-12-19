const router = require('express').Router()
const exercicioController = require('../controllers/exercicioController')
const checkToken = require('../middleware/checkToken')


router.post('/', checkToken, exercicioController.criar)
router.get('/', checkToken, exercicioController.listar)

module.exports = router