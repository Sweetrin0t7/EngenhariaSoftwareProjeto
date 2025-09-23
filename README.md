# 🚗 CarboRide 

## 🚀 Como rodar o projeto localmente

### 📋 Pré-requisitos
- Node.js (versão 14 ou superior)
- npm 

### 1. 📥 Clonar o repositório
```bash
git clone https://github.com/Sweetrin0t7/EngenhariaSoftwareProjeto
```

### 2. 📂 Entrar na pasta do backend
```bash
cd backend
```

### 3. 📦 Instalar dependências
```bash
npm install
```

### 4. ⚙️ Configurar variáveis de ambiente
Crie um arquivo `.env` na raiz do backend com base no `.env.example`:

```env
PORT=3000
JWT_SECRET=sua_chave_secreta
DB_FILE=./src/database/carboride.db
```

> ⚠️ **Importante:** O arquivo `.env` não deve ser commitado. Ele já está listado no `.gitignore`.

### 5. 🏃 Rodar em modo desenvolvimento
```bash
npm run dev
```

✅ O servidor será iniciado em `http://localhost:3000`

