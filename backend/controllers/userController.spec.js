const userController = require('../controllers/userController')

describe('Registro', () => {
    test('Retorna 422 se o campo do email estiver vazio', async () =>{
        const req = {
            body: {
                nome: 'Lil',
                email: '',
                senha: 'teste01'
            }
        }
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        }
        await userController.registro(req,res)

        expect(res.status).toHaveBeenCalledWith(422)
        expect(res.json).toHaveBeenCalledWith({message: 'O e-mail é obrigatório.'})
    })
})

