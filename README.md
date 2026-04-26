# Teste Técnico C2P — Cadastro de Clientes

Aplicação para gerenciar clientes, com autenticação JWT.

**Stack:** Django + Django REST Framework + SQLite + React (Vite) + Axios.

---

## ✨ Funcionalidades

- Login (JWT)
- CRUD completo de clientes (criar, listar, detalhar, editar, excluir)
- Cards com totais (total / ativos / inativos)
- Busca por nome, email ou cidade
- Validação de telefone, UF e e-mail no backend
- Seed para popular o banco com 1 usuário admin e 15 clientes fictícios
- Endpoints protegidos por autenticação

---

## 📦 Pré-requisitos

- Python 3.12+
- Node.js 18+
- Git

---

## 🔙 Backend (Django)

```bash
cd backend

# 1. Criar e ativar virtualenv
python -m venv .venv
source .venv/bin/activate           # Windows: .venv\Scripts\activate

# 2. Instalar dependências
pip install -r requirements.txt

# 3. Configurar variáveis de ambiente
cp .env.example .env
# (edite o .env e troque DJANGO_SECRET_KEY por uma chave aleatória)

# 4. Banco de dados
python manage.py migrate

# 5. Popular dados iniciais (cria admin + 15 clientes)
python manage.py seed

# 6. Rodar
python manage.py runserver
```

API disponível em **http://localhost:8000/api/**.

### Gerar uma SECRET_KEY nova
```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

---

## 🎨 Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

App disponível em **http://localhost:5173/**.

---

## 🔑 Credenciais de acesso

| Campo   | Valor      |
|---------|------------|
| usuário | `admin`    |
| senha   | `admin123` |

> Criadas automaticamente pelo comando `python manage.py seed`.

---

## 🌐 Endpoints principais

| Método | URL                            | Descrição                  |
|--------|--------------------------------|----------------------------|
| POST   | `/api/token/`                  | Login (retorna JWT)        |
| POST   | `/api/token/refresh/`          | Renova access token        |
| GET    | `/api/clientes/`               | Lista clientes             |
| POST   | `/api/clientes/`               | Cria cliente               |
| GET    | `/api/clientes/{id}/`          | Detalha cliente            |
| PUT    | `/api/clientes/{id}/`          | Atualiza cliente           |
| PATCH  | `/api/clientes/{id}/`          | Atualização parcial        |
| DELETE | `/api/clientes/{id}/`          | Remove cliente             |

Todas as rotas de `/api/clientes/` exigem header `Authorization: Bearer <access_token>`.

---

## 🗂️ Estrutura

```
test-c2p/
├── backend/
│   ├── core/                # settings, urls, wsgi
│   ├── clientes/            # app principal (model, serializer, views, seed)
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── App.jsx          # Login + Clientes (CRUD + cards + busca)
    │   ├── api.js           # axios + interceptor JWT
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

---

## 📋 Modelo `Cliente`

| Campo            | Tipo        | Notas                            |
|------------------|-------------|----------------------------------|
| id               | int         | PK                               |
| nome             | string(160) | obrigatório                      |
| email            | string      | obrigatório, único               |
| telefone         | string(20)  | 10 ou 11 dígitos (validação)     |
| endereco         | text        | opcional                         |
| cidade           | string(100) | opcional                         |
| estado           | string(2)   | UF, 2 letras maiúsculas          |
| ativo            | bool        | default True                     |
| data_criacao     | datetime    | auto                             |
| data_atualizacao | datetime    | auto                             |

---

## 🛠️ Tecnologias

**Backend**
- Django 4.2
- Django REST Framework
- djangorestframework-simplejwt
- django-cors-headers
- python-dotenv
- SQLite

**Frontend**
- React 19
- Vite
- Axios



## PASSO A PASSO ADICIONAL 
Clonar projeto
cd backend && pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py seed
python manage.py runserver
Em outro terminal: cd frontend && npm install && npm run dev
Acessar http://localhost:5173
Login: admin / admin123