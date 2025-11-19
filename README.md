# 🍕 Pizzaria — Sistema Completo (Backend + Frontend)

Projeto fullstack para gerenciamento de uma pizzaria, dividido em **backend (Node.js)** e **frontend (Next.js)**.
Inclui autenticação JWT, gerenciamento de usuários, mesas, pedidos e produtos, utilizando PostgreSQL com Prisma ORM.

---

## 🚀 Tecnologias Utilizadas

### **Backend**

* Node.js
* Express
* Prisma ORM
* PostgreSQL
* JSON Web Token (JWT)
* BcryptJS
* Cors

### **Frontend**

* Next.js
* React
* Axios
* Context API (para autenticação)
* Cookies (persistência de sessão)

---

## 🗄️ Banco de Dados (PostgreSQL + Prisma)

O projeto utiliza **Prisma ORM** para modelagem de dados e comunicação com o banco PostgreSQL.

Modelos principais:

* User
* Product
* Category
* Order
* ItemOrder

---

## 🔐 Autenticação

A autenticação é feita com **JWT (JSON Web Token)**.

### Fluxo de autenticação:

1. Usuário faz login.
2. Backend gera um token JWT.
3. Frontend armazena o token (cookies).
4. Rotas privadas só permitem acesso com:

   ```
   Authorization: Bearer <token>
   ```

Middleware verifica:

* validade do token
* usuário autorizado

---

## 📌 Funcionalidades

### **Autenticação**

* Login
* Logout
* Persistência do token
* Rotas privadas

### **Pedidos**

* Abrir mesa
* Criar pedido
* Adicionar itens
* Enviar para cozinha
* Finalizar pedido

### **Produtos**

* Cadastro
* Listagem
* Categorias

### **Usuários**

* Cadastro de funcionários

---

## 📦 Rotas Principais (Backend)

| Método | Rota                | Descrição                     |
| ------ | ------------------- | ----------------------------- |
| POST   | `/users`            | Criar usuário                 |
| POST   | `/session`          | Login                         |
| GET    | `/me`               | Dados do usuário logado       |
| POST   | `/category`         | Criar categoria               |
| GET    | `/category`         | Listar categorias             |
| POST   | `/product`          | Criar produto                 |
| GET    | `/product/category` | Listar produtos por categoria |
| POST   | `/order`            | Criar ordem / mesa            |
| POST   | `/order/add`        | Adicionar item                |
| POST   | `/order/send`       | Enviar pedido                 |
| GET    | `/orders`           | Listar pedidos prontos        |

---
Desenvolvedor Fullstack
📧 [contato@exemplo.com](mailto:contato@exemplo.com)
