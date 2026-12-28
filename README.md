# Carga Control

API e página web para registrar a **carga máxima** levantada em cada exercício na academia. A ideia é abrir o app antes do treino e ver, de cara, quanto aumentar de peso no dia, com base no último registro.

Projeto pessoal, feito para uso próprio e para praticar back-end com Node.js.

## O que o app faz

- Cria exercícios (nome e grupo muscular: peito, costa, perna, braço e ombro)
- Registra a carga máxima e as repetições, **um registro por exercício por dia**
- Mostra a carga de referência de cada exercício (o registro mais recente) e o histórico
- Permite editar e excluir exercícios e registros (ao excluir um exercício, os registros dele também são apagados)
- Filtra e busca exercícios por grupo muscular e por nome
- Página única, responsiva, pensada para uso no celular
- **PWA**: pode ser instalado na tela inicial do celular e abre como um app.

## Tecnologias

- **Node.js** e **Express**
- **Sequelize** com **MySQL** (em produção, TiDB Cloud, que é compatível com MySQL)
- **JWT** para autenticação e **bcrypt** para as senhas
- **express-rate-limit** nas rotas de login
- **Jest** para testes
- Front-end em HTML, CSS e JavaScript puros, servido pela própria API (com service worker para o modo PWA)

> Back-end desenvolvido por mim. O front-end foi gerado com auxílio de IA (Claud), já que meu foco é o back end.

## Segurança

- Senhas guardadas com hash (bcrypt) e login por token (JWT, válido por 4 horas)
- O `userId` sempre vem do token, nunca do corpo da requisição. Toda consulta filtra pelo dono do dado
- Limite de tentativas no login
- Conexão com o banco criptografada (TLS)
- Segredos ficam em variáveis de ambiente, nunca no código

## Como rodar localmente

Pré-requisitos: Node.js e um banco MySQL.

```bash
cd backend
npm install
```

Crie um arquivo `.env` dentro de `backend/` com as variáveis abaixo, usando os dados do seu banco:

```
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=
JWT_SECRET=
```

Depois:

```bash
npm run dev
```

A aplicação sobe em `http://localhost:3000` e já serve a página. As tabelas são criadas automaticamente na primeira execução.

## Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| POST | `/user/login` | Login, devolve o token |
| GET | `/exercicio` | Lista exercícios (filtro opcional `?grupo=`) |
| POST | `/exercicio` | Cria um exercício |
| PATCH | `/exercicio/:id` | Edita nome e grupo |
| DELETE | `/exercicio/:id` | Exclui o exercício e seus registros |
| GET | `/registro` | Lista os registros do usuário |
| POST | `/registro` | Cria o registro do dia |
| PATCH | `/registro/:id` | Edita carga e repetições |
| DELETE | `/registro/:id` | Exclui um registro |

As rotas de exercício e registro exigem o cabeçalho `Authorization: Bearer <token>`.

A rota de criação de conta existe no código, mas está **desativada** no deploy, já que o app é de uso pessoal.

## Deploy

- API e página: Render (plano gratuito)
- Banco: TiDB Cloud Starter

## Próximos passos

- Recuperação de senha
- ...
