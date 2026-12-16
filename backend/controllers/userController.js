const user =  require('../models/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

module.exports = class userController{
    static async registro(req,res) {
        const { nome, email, senha, confirmacao } = req.body

        if(!nome){
            res.status(422).json( {message: 'O nome é obrigatório.'})
            return
        }
        if(!email){
            res.status(422).json( {message: 'O e-mail é obrigatório.'})
            return
        }
        if(!senha){
            res.status(422).json({message: 'A senha é obrigatória.'})
            return
        }
        if(!confirmacao){
            res.status(422).json({message: 'A confirmação é obrigatória.'})
            return
        }
        if(senha !== confirmacao){
            res.status(422).json({message: 'A senha e a confirmação precisam ser iguais.'})
            return
        }
    try{
        const userExiste = await user.findOne({where: {email: email}})
        if(userExiste){
            res.status(422).json({message: 'E-mail já cadastrado, por favor utilize outro e-mail.'})
            return

        }
        //hasheando a senha com bcrypt
        const salt = await bcrypt.genSalt(12)
        const senhaHash = await bcrypt.hash(senha, salt)

        await user.create({
            nome,
            email,
            senha: senhaHash
        })
        res.status(201).json({message: 'Usuário criado.'})

    }catch(error){
        console.log(error)
        res.status(500).json({message: 'Erro ao tentar registrar.'})
    }

    }
    static async login(req,res){
        const {senha, email} = req.body
         
        if(!senha || !email){
            res.status(422).json({message: 'Senha ou email vazios, tente novamente.'})
            return
        }
        try {
            const userExiste = await user.findOne({where: {email: email}})
            if(!userExiste){
                res.status(422).json({message: 'Usuário não encontrado ou senha incorreta.'})
                return
            }
            const checkSenha = await bcrypt.compare(senha, userExiste.senha)//comparando a senha com o hash do banco
            if(!checkSenha){
                res.status(422).json({message: 'Usuário não encontrado ou senha incorreta.'})
                return
            }

            const token = jwt.sign({
                id: userExiste.id
            }, process.env.JWT_SECRET, {expiresIn: '4h'})

            res.status(200).json({message: 'Você está conectado.', token, id: userExiste.id})
            
        } catch (error) {
            console.log(error)
            res.status(500).json({message: 'Erro ao tentar logar.'})
        }
        
    }
    
   
}

