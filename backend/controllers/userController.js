const user =  require('../models/user')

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
    }
}