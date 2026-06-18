# Projeto Login com React + Vite e Express

Este projeto demonstra um fluxo simples de autenticação utilizando **React (frontend)** e **Express + JWT (backend)**.

##  Funcionalidades já implementadas

- **Login**: formulário em React que envia email e senha para o servidor.
- **Buscar usuário**: rota protegida `/perfil` que retorna informações do usuário autenticado.
- **Token JWT**: ao fazer login, o servidor gera um token que é armazenado no `localStorage`.  
  Isso evita a necessidade de refazer login a cada requisição, enquanto o token estiver válido.

##  Fluxo de autenticação

1. O usuário informa email e senha no frontend.
2. O backend valida as credenciais e gera um **JWT** com tempo de expiração configurado.
3. O token é salvo no `localStorage` do navegador.
4. Requisições subsequentes enviam o token no header `Authorization: Bearer <token>`.
5. O backend valida o token e retorna os dados do usuário.

##  O que falta implementar

- **Sign Up (Cadastro)**: atualmente só existe login com credenciais fixas (`admin@email.com` / `123`).  
  Seria necessário criar uma rota de cadastro para novos usuários e salvar em um banco de dados.

##  Como usar este repositório

Para rodar o projeto, é importante separar o **frontend** e o **backend**:

- O **frontend (React + Vite)** deve permanecer neste repositório.
- O **backend (Express + JWT)** deve ser colocado em outro projeto/pasta, rodando separadamente.  
  Assim, quem quiser usar este repo precisa:
  1. Clonar este repositório para o frontend.
  2. Criar um servidor Node/Express separado com as rotas de login e perfil.
  3. Configurar o `SECRET` do JWT no backend.
  4. Ajustar a URL do `axios.post` no frontend para apontar para o servidor backend.

## 🛠️ Tecnologias utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Express](https://expressjs.com/)
- [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken)
- [axios](https://axios-http.com/)

---

© feito por [srjuninn](https://github.com/srjuninn)
