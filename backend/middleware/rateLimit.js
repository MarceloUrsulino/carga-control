
//limite de tentativa de login 
const { rateLimit } = require('express-rate-limit')

const limiter = rateLimit({
    windowMs:15 * 60 * 1000, // dentro de 15 minutos
    limit: 10, // mesmo IP 10 tentativas
    message: {error: 'Muitas tentativas, tente novamente mais tarde.'}, 
    standardHeaders: 'draft-8',
    legacyHeaders: false    
})

module.exports = limiter