# 🚗 CarboRide

## 🗃️ Banco de Dados (SQLite)

O backend utiliza SQLite como banco de dados local. O arquivo do banco não é versionado no Git, garantindo segurança e evitando conflitos.

### 📌 Onde fica o banco?

Você define o caminho através do `.env`:
```env
DB_FILE=./src/database/carboride.db
```

### 📌 O arquivo `carboride.db` não existe no repositório — o que fazer?

❗ **Nada.** O arquivo será criado automaticamente quando você rodar:
```bash
npm run migrate
```

SQLite cria o arquivo vazio caso ele não exista.

## 🗄️ Estrutura de migrations

O sistema de migrations é simples e funciona assim:

### Arquivos importantes:

| Arquivo | Função |
|---------|--------|
| `src/config/db.js` | Apenas abre a conexão com o SQLite (não cria tabelas) |
| `src/database/schema.sql` | Contém todas as instruções SQL de criação das tabelas |
| `src/database/migrate.js` | Executa o schema e cria o banco e tabelas |
| `.env` | Define o caminho do arquivo `.db` |

### Tabelas criadas pelo `schema.sql`:

- `users`
- `driver_status`
- `rides_requests`
- `rides`

### ▶ Como rodar as migrations
```bash
npm run migrate
```

Isso irá:

1. Criar o arquivo `carboride.db` (caso não exista)
2. Criar todas as tabelas definidas no `schema.sql`
3. Exibir "✔ Banco migrado com sucesso!"

## 🚀 Como rodar o projeto localmente

### 📋 Pré-requisitos

- Node.js (14+)
- npm

### 1. Clonar o repositório
```bash
git clone https://github.com/Sweetrin0t7/EngenhariaSoftwareProjeto
```

### 2. Entrar no backend
```bash
cd backend
```

### 3. Instalar dependências
```bash
npm install
```

### 4. Criar o `.env`

Crie um arquivo `.env` baseado no `.env.example`:
```env
PORT=3000
JWT_SECRET=sua_chave_secreta
DB_FILE=./src/database/carboride.db
```

⚠️ O arquivo `.env` e o arquivo `.db` não são versionados no Git.

### 5. Criar o banco e as tabelas (obrigatório antes de rodar o server)
```bash
npm run migrate
```

### 6. Rodar o servidor
```bash
npm run dev
```

O servidor ficará disponível em:

👉 **http://localhost:3000**