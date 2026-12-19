const jwt = require('jsonwebtoken')

const checkToken = (req,res, next) => {
    if(!req.headers.authorization){
        res.status(401).json({message: 'Acesso negado.'})
        return
    }

    const authHeader = req.headers.authorization //pega o texto do header
    const token = authHeader.split(" ")[1] //separa e pega o segundo segundo pedaço do header

    try {

        const verified = jwt.verify(token, process.env.JWT_SECRET, {algorithms: ['HS256']})
        req.user = verified
        next()
       
    } catch (error) {

        if(error.name === 'TokenExpiredError'){
            res.status(401).json({message: 'Token expirado.'})
            return
        }else{
            res.status(401).json({message: 'Token inválido.'})
            return
        }
    }
}

module.exports = checkToken

