const { trace } = require('../app')
const exercicio = require('../models/exercicio')

// grupos musculares aceitos (mesmos valores do ENUM do model exercicio)
const checkGrupo = ['peito', 'costa', 'perna', 'braco', 'ombro']

module.exports = class exercicioController {
    static async criar(req,res){
        const {nome, grupo} = req.body 

        if(!nome){
            res.status(422).json({message: 'O nome do exercício é obrigatório.'})
            return
        }

        if(!grupo){
            res.status(422).json({message: 'O grupo muscular é obrigatório.'})
            return
        }

        const grupoMinusculo = grupo.toLowerCase() //converte tudo que o user mandar para minúsculo

        if(!checkGrupo.includes(grupoMinusculo)){
            res.status(422).json({message: 'Esse grupo muscular é inválido.'})
            return
        }

        try {

            await exercicio.create({
                nome,
                grupo: grupoMinusculo,
                userId: req.user.id //id do usuário logado
            })
            res.status(201).json({message: 'Exercício criado com sucesso.'})  

        } catch (error) {

            if(error.name === 'SequelizeUniqueConstraintError'){
                res.status(409).json({message: 'Você já tem esse exercício cadastrado.'})
                return
            }
            console.log(error)
            res.status(500).json({message: 'Erro ao tentar criar exercício.'})
        }
    }

    static async listar(req,res){
        //filtro por grupo muscular
        const {grupo} = req.query // pega o grupo da URL "req.query"
        const filtro = {userId: req.user.id}// filtro base: sempre só os exercícios do usuário logado
        if(grupo){
            filtro.grupo = grupo.toLowerCase() // em minúsculo pra bater com os valores do ENUM do banco
        }
        try {

            const listarExercicios = await exercicio.findAll({where:filtro})
            res.status(200).json(listarExercicios)

        } catch (error) {

            console.log(error)
            res.status(500).json({message: 'Erro ao tentar listar exercícios.'})
        }
    }

    static async atualizar(req,res){
        const {nome, grupo} = req.body
        const {id} = req.params

        if(!nome && !grupo){
            res.status(422).json({message: 'Nome ou grupo são obrigatórios.'})
            return
        }
        const dados = {} 

        if(nome){
            dados.nome = nome
        }

        if(grupo){
            const grupoMinusculo = grupo.toLowerCase()
            if(!checkGrupo.includes(grupoMinusculo)){
                res.status(422).json({message: 'Esse grupo muscular é inválido.'})
                return
            }
            dados.grupo = grupoMinusculo
        }

        try {

            const [linhas] = await exercicio.update(dados, {where: {id, userId: req.user.id}})
             if(linhas === 0){
                res.status(404).json({message: 'Exercício não encontrado.'})
                return
            }
            res.status(200).json({message: 'Exercício atualizado com sucesso.'})

        } catch (error) {
            if(error.name === 'SequelizeUniqueConstraintError'){
                res.status(409).json({message: 'Você já tem esse exercício cadastrado.'})
                return
            }
            console.log(error)
            res.status(500).json({message: 'Erro ao tentar atualizar'})
           
        }

    }

    static async deletar(req,res){
        const {id} = req.params

        try {
            
            const deletarExer = await exercicio.destroy({where: {id, userId: req.user.id}})
            if(deletarExer === 0){
                res.status(404).json({message: 'Exercício não encontrado.'})
                return
            }
            res.status(200).json({message: 'Exercício deletado com sucesso.'})

        } catch (error) {
            console.log(error)
            res.status(500).json({message: 'Erro ao tentar deletar exercício.'})
        }

    }
}