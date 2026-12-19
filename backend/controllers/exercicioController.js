const user = require('../models/exercicio')
const exercicio = require('../models/exercicio')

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

        //Trata erro se o user mandar um grupo que não existe na tabela EXERCICIO coluna grupo
        const checkGrupo = ['peito', 'costa', 'perna', 'braco', 'ombro']
        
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
            res.status(201).json({message: 'criado com sucesso.'})  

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

        try {

            const listarExercicios = await exercicio.findAll({where: {userId: req.user.id}})
            res.status(200).json(listarExercicios)

        } catch (error) {

            console.log(error)
            res.status(500).json({message: 'Erro ao tentar listar exercícios.'})

        }
    }

}