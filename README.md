# API de usuários e autenticação

Projeto em Node.js com NestJS que implementa criação, login e consultas de
usuários por meio de microsserviços.

## Arquitetura

```text
Cliente HTTP
    |
    v
API Gateway (porta 3000)
    |
    | TCP
    v
User Service (porta 3001)
    |
    v
MySQL (porta 3306)
```

- **API Gateway:** recebe HTTP, libera CORS, documenta os endpoints, gera e
  valida tokens JWT.
- **User Service:** microsserviço NestJS TCP responsável pelos usuários,
  senhas e validação das credenciais.
- **MySQL:** persistência com Sequelize. A tabela é criada automaticamente.

## Credenciais de teste

O usuário abaixo é criado automaticamente quando o serviço inicia:

```text
E-mail: teste@teste.com
Senha: 12345678
```

O banco usa valores padrão de desenvolvimento:

```text
Host: 127.0.0.1
Porta: 3306
Banco: prova_programacao_avancada
Usuário: root
Senha: root
```

Esses valores estão em hardcode como padrão para facilitar a avaliação, mas
podem ser substituídos pelas variáveis do arquivo `.env`.

## Como executar

Requisitos: Node.js 18 ou superior, npm e Docker.

```bash
docker compose up -d
npm install
npm run dev
```

Aguarde o MySQL ficar saudável antes de iniciar os serviços. Caso queira
configurar os valores manualmente:

```bash
copy .env.example .env
```

## Documentação Swagger

Com a aplicação em execução, acesse:

```text
http://localhost:3000/docs
```

## Endpoints

| Método | Endpoint | Autenticação | Descrição |
| --- | --- | --- | --- |
| `GET` | `/health` | Não | Verifica se o Gateway está ativo |
| `POST` | `/users` | Não | Cria um usuário |
| `POST` | `/auth/login` | Não | Autentica e retorna um JWT |
| `GET` | `/users` | Bearer JWT | Consulta todos os usuários |
| `GET` | `/users/:id` | Bearer JWT | Consulta um usuário pelo ID |

## Exemplos

Criar usuário:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Maria Silva\",\"email\":\"maria@email.com\",\"password\":\"12345678\"}"
```

Realizar login:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"teste@teste.com\",\"password\":\"12345678\"}"
```

Copie o valor de `accessToken` e consulte os usuários:

```bash
curl http://localhost:3000/users \
  -H "Authorization: Bearer SEU_TOKEN"
```

## Scripts

```bash
npm run dev
npm run build
npm test
```

As senhas nunca são retornadas pela API e são persistidas usando hash bcrypt.
