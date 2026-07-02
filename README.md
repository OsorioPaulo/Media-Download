# Media Downloader

Um downloader de mídia moderno desenvolvido com **HTML, CSS, JavaScript, Node.js e Express.js**.

O objetivo do projeto é oferecer uma interface rápida, simples e intuitiva para analisar links públicos de diferentes plataformas e disponibilizar opções de download quando permitido.

> **Status:** Em desenvolvimento

---

# Tecnologias

* HTML5
* CSS3
* JavaScript (Vanilla)
* Node.js
* Express.js
* FFmpeg

---

# Objetivos

* Interface simples e moderna
* Código limpo e organizado
* Arquitetura escalável
* Alta performance
* Fácil manutenção
* Responsivo para computadores e dispositivos móveis

---

# Estrutura do Projeto

```
media-downloader/

│
├── public/
│   ├── css/
│   │     style.css
│   │
│   ├── js/
│   │     app.js
│   │
│   ├── images/
│   │
│   └── index.html
│
├── server/
│   ├── controllers/
│   ├── providers/
│   ├── routes/
│   ├── services/
│   └── utils/
│
├── server.js
├── package.json
└── README.md
```

---

# Funcionalidades

* Inserção de URL
* Análise do conteúdo
* Exibição de miniatura (thumbnail)
* Título do conteúdo
* Duração
* Formatos disponíveis
* Qualidades disponíveis
* Download quando suportado
* Barra de progresso
* Mensagens de status
* Interface responsiva
* Tema escuro

---

# Funcionalidades Futuras

* Suporte a múltiplas plataformas
* Download em lote
* Download de playlists
* Download de canais completos
* Conversão de formatos
* Download de legendas
* Integração com armazenamento em nuvem
* API pública
* PWA (Progressive Web App)

---

# Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/media-downloader.git
```

Entre na pasta:

```bash
cd media-downloader
```

Instale as dependências:

```bash
npm install
```

Execute o servidor:

```bash
npm start
```

O projeto estará disponível em:

```
http://localhost:3000
```

---

# Scripts

```bash
npm start
```

Inicia o servidor.

```bash
npm run dev
```

Inicia o servidor em modo de desenvolvimento (caso o projeto utilize Nodemon).

---

# Arquitetura

A aplicação segue uma arquitetura em camadas:

```
Frontend

↓

Express Routes

↓

Controllers

↓

Services

↓

Providers

↓

FFmpeg / Outros módulos
```

Essa separação facilita a manutenção, os testes e a adição de novas funcionalidades.

---

# Organização do Código

* **Routes:** definição das rotas da API.
* **Controllers:** tratamento das requisições.
* **Services:** regras de negócio.
* **Providers:** integração com diferentes plataformas.
* **Utils:** funções auxiliares.
* **Public:** interface do utilizador.

---

# Interface

A aplicação foi projetada com foco em:

* velocidade;
* simplicidade;
* boa experiência do utilizador (UX);
* design moderno;
* responsividade.

---

# Segurança

O projeto busca seguir boas práticas de desenvolvimento, incluindo:

* validação de URLs recebidas;
* tratamento de erros;
* organização modular;
* prevenção contra entradas inválidas.

# Aviso Legal

Esta aplicação destina-se a facilitar o acesso a conteúdos quando o download é permitido pelo proprietário do conteúdo ou pela plataforma de origem.

O utilizador é responsável por respeitar os direitos autorais, os termos de utilização e a legislação aplicável ao utilizar esta aplicação.

# Licença

Este projeto está licenciado sob a licença MIT.

---

## Desenvolvedor

Desenvolvido por **Osório Paulo**.
