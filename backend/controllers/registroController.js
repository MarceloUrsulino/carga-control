
const { where } = require('sequelize')
const exercicio = require('../models/exercicio')
const registro = require('../models/registro')

module.exports = class registroController{
    static async criar(req,res){
        const {pesoMax, repeticoes, exercicioId} = req.body

        if(!pesoMax || !repeticoes || !exercicioId){
            res.status(422).json({message: 'Peso, repetições ou exercício vazio.'})
            return
        }

        if(pesoMax < 0 || repeticoes < 0 ){
            res.status(422).json({message: 'Peso ou repetições inválido.'})
            return
        }

        try {
            const chekDono = await exercicio.findOne({where: { id: exercicioId,userId: req.user.id}})
            if(!chekDono){
                res.status(404).json({message: 'Exercício não encontrado.'})
                return
            }

            await registro.create({
                pesoMax,
                repeticoes,
                exercicioId,
                userId: req.user.id
            })
            res.status(201).json({message: 'Registro criado com sucesso.'})

        } catch (error) {
            if(error.name === 'SequelizeUniqueConstraintError'){
                res.status(409).json({message: 'Você já registrou esse exercício hoje.'})
                return
            }
            console.log(error)
            res.status(500).json({message: 'Erro ao tentar criar o registro.'})
        }
        
    }

    static async listar(req,res){

        const {exercicioId} = req.query
        const filtro = {userId: req.user.id}// filtro base: sempre só os registros do usuário logado

        if(exercicioId){
            filtro.exercicioId = exercicioId
        }
        try {
            const listarRegistros = await registro.findAll({include: [{model: exercicio, attributes: ['nome', 'grupo']}], order: [[ 'data', 'DESC']], where: filtro})
            res.status(200).json(listarRegistros)
        } catch (error) {
            console.log(error)
            res.status(500).json({message: 'Erro ao tentar listar registros.'})
        }
    }
    static async ultimoRegistro(req,res){
        const { exercicioId } = req.query
        const filtro = {userId: req.user.id}

        if(!exercicioId){
            
            res.status(422).json({message: 'Exercício vazio.'})
            return
        }
        filtro.exercicioId = exercicioId
        try {
            const buscaUltimoExer = await registro.findOne({order: [['data', 'DESC']], where: filtro})
            res.status(200).json(buscaUltimoExer)
            
        } catch (error) {
            console.log(error)
            res.status(500).json({message: 'Erro ao tentar buscar último registro.'})
        }
    }

    static async atualizar(req,res){
        const {pesoMax, repeticoes} = req.body
        const {id} = req.params

        if(!pesoMax && !repeticoes){
            res.status(422).json({message: 'Peso ou repetições vazios, tente novamente.'})
            return
        }
        if(pesoMax < 0 || repeticoes < 0){
            res.status(422).json({message: 'Peso ou repetições inválidos.'})
            return
        }

        const dados = {pesoMax, repeticoes}
        
        try {
            const [linhas] = await registro.update(dados, {where: {id, userId: req.user.id}})
            if(linhas === 0){
                res.status(404).json({message: 'Registro não encontrado.'})
                return
            }
            res.status(200).json({message: 'Registro atualizado.'})

        } catch (error) {

            console.log(error)
            res.status(500).json({message: 'Erro ao tentar atualizar registro.'})
        }
       
    }

    static async deletar(req,res){
        const {id} = req.params

        try {
            const deletarReg = await registro.destroy({where: {id, userId: req.user.id}})
            if(deletarReg === 0){
                res.status(404).json({message: 'Registro não encontrado.'})
                return
            }
            res.status(200).json({message: 'Registro deletado com sucesso.'})
            
        } catch (error) {
            console.log(error)
            res.status(500).json({message: 'Erro ao tentar deletar registro.'})
        }
    }
    
}