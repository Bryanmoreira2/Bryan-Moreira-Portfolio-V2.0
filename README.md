# 🚀 Bryan Moreira — Portfolio V2.0

> Portfólio profissional desenvolvido para apresentar projetos reais, com foco em performance, escalabilidade e organização de código.

Aplicação moderna com conteúdo dinâmico via CMS, permitindo gerenciar projetos sem necessidade de alterar o código.

🔗 **Acesse o projeto online:** https://seu-link-aqui.com

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias](#tecnologias)
- [Funcionalidades](#funcionalidades)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Como Rodar Localmente](#como-rodar-localmente)
- [Configurar o Sanity (CMS)](#configurar-o-sanity-cms)
- [Adicionar Projetos](#adicionar-projetos)
- [Configurar o Envio de E-mail (EmailJS)](#configurar-o-envio-de-e-mail-emailjs)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Build para Produção](#build-para-produção)
- [Contato](#contato)

---

## 📖 Sobre o Projeto

Portfólio profissional de **Bryan Moreira**, Desenvolvedor Full Stack, com foco em criar soluções digitais escaláveis e de alta performance.

A versão 2.0 foi completamente reconstruída com uma arquitetura moderna e conteúdo dinâmico gerenciado via **Sanity CMS** — basta publicar um novo projeto no Sanity e ele aparece automaticamente no portfólio, incluindo os contadores de estatísticas na seção "Sobre".

**Demo ao vivo:** `npm run dev` → [http://localhost:5173](http://localhost:5173)

---

## 🛠️ Tecnologias

| Camada        | Tecnologia                                                         |
|---------------|--------------------------------------------------------------------|
| UI Framework  | [React 19](https://react.dev) + [TypeScript](https://typescriptlang.org) |
| Bundler       | [Vite](https://vitejs.dev) com plugin SWC                         |
| Animações     | [Framer Motion](https://www.framer.com/motion/)                   |
| CMS           | [Sanity.io](https://sanity.io) (conteúdo headless)                |
| E-mail        | [EmailJS](https://emailjs.com) (formulário de contato)            |
| Ícones        | [Lucide React](https://lucide.dev) + [Simple Icons](https://simpleicons.org) |
| Linter        | [Biome](https://biomejs.dev)                                       |
| Estilização   | CSS Modules (vanilla)                                              |

---

## ✨ Funcionalidades

- **Seção Hero** — apresentação animada com call-to-action
- **Sobre Mim** — stats dinâmicos:
  - Número de projetos puxado em tempo real do Sanity CMS
  - Número de tecnologias calculado automaticamente do array de skills
- **Habilidades** — carrossel infinito no desktop, grid com "ver mais" no mobile
- **Projetos** — cards carregados dinamicamente do Sanity, com link de acesso e GitHub
- **Contato** — formulário que envia e-mail via EmailJS; WhatsApp só abre ao clicar no número
- **Footer** — links para GitHub, WhatsApp, LinkedIn e Twitter
- **Favicon** personalizado com as iniciais "BM"
- Layout totalmente **responsivo** (mobile-first)

---

## 📁 Estrutura de Pastas

```
bryan-portfolio-v2.0/
├── public/
│   └── favicon.svg            # Favicon personalizado (iniciais BM)
├── sanity/                    # Studio do Sanity CMS (projeto separado)
│   ├── schemaTypes/           # Schemas dos documentos (project, etc.)
│   ├── sanity.config.ts
│   └── sanity.cli.ts
├── src/
│   ├── assets/                # Imagens estáticas (avatar, etc.)
│   ├── components/
│   │   ├── Bootloader/        # Tela de carregamento inicial
│   │   └── Navbar/            # Barra de navegação
│   ├── hook/
│   │   └── useProjects.ts     # Hook que busca projetos do Sanity
│   ├── pages/
│   │   ├── Hero/
│   │   ├── About/             # Stats dinâmicos (projetos + skills)
│   │   ├── Skills/            # Carrossel de tecnologias
│   │   ├── Projects/          # Cards de projetos (Sanity)
│   │   ├── Contact/           # Formulário EmailJS + links de contato
│   │   └── Footer/            # Redes sociais + navegação
│   ├── services/
│   │   ├── sanity.ts          # Configuração do cliente Sanity
│   │   └── sanityImage.ts     # Helper para URLs de imagem
│   ├── styles/                # CSS global / tokens
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
└── package.json
```

---

## ▶️ Como Rodar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org) v18 ou superior
- [npm](https://npmjs.com) ou [pnpm](https://pnpm.io)

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/Bryanmoreira2/portfolio-v2.git

# 2. Acesse a pasta do projeto
cd bryan-portfolio-v2.0

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse em: **http://localhost:5173**

---

## 🎨 Configurar o Sanity (CMS)

O Sanity Studio controla todo o conteúdo dinâmico (projetos).

### Opção 1 — Studio online (recomendado)

Acesse direto no navegador sem instalar nada:

```
https://io9r7iks.sanity.studio
```

### Opção 2 — Studio local

```bash
# Em um terminal separado
cd sanity
npm install
npm run dev
```

Acesse em: **http://localhost:3333**

---

## 📂 Adicionar Projetos

1. Acesse o Sanity Studio (link acima)
2. No menu lateral clique em **"project"**
3. Clique em **"+ Create"**
4. Preencha os campos:

| Campo    | Descrição                              |
|----------|----------------------------------------|
| `title`  | Nome do projeto                        |
| `type`   | Categoria (ex: `Web App`, `Mobile`)    |
| `tags`   | Tecnologias usadas (ex: `React`, `TS`) |
| `desc`   | Descrição curta do projeto             |
| `image`  | Thumbnail do projeto                   |
| `link`   | URL do projeto em produção             |
| `github` | Link do repositório no GitHub          |
| `order`  | Ordem de exibição (menor = primeiro)   |

5. Clique em **"Publish"** ✅

> 💡 O contador de projetos na seção **Sobre Mim** atualiza automaticamente!

---

## 📧 Configurar o Envio de E-mail (EmailJS)

O formulário de contato usa o [EmailJS](https://emailjs.com) para enviar e-mails sem backend.

### Passos

1. Crie uma conta em [emailjs.com](https://emailjs.com)
2. Crie um **Serviço** (Gmail, Outlook, etc.) → copie o `SERVICE_ID`
3. Crie um **Template** com as variáveis abaixo → copie o `TEMPLATE_ID`
4. Vá em **Account → API Keys** → copie a `PUBLIC_KEY`

### Variáveis do template

```
Nome:     {{name}}
E-mail:   {{email}}
Assunto:  {{subject}}
Mensagem: {{message}}
Para:     {{to_email}}
```

### Onde configurar

Edite o arquivo `src/pages/Contact/Contactsection.tsx`:

```ts
const EMAILJS_SERVICE_ID  = "seu_service_id";
const EMAILJS_TEMPLATE_ID = "seu_template_id";
const EMAILJS_PUBLIC_KEY  = "sua_public_key";
```

---

## 🏗️ Build para Produção

```bash
# Gera a pasta /dist otimizada
npm run build

# Pré-visualiza o build localmente
npm run preview
```

---

## 📞 Contato

| Canal     | Link                                                    |
|-----------|---------------------------------------------------------|
| GitHub    | [github.com/Bryanmoreira2](https://github.com/Bryanmoreira2) |
| WhatsApp  | [+55 (19) 99135-8506](https://wa.me/5519991358506)      |
| E-mail    | suporte@bryanmoreira.blog                               |
| LinkedIn  | linkedin.com/in/bryanmoreira                            |

---

<p align="center">
  Feito com ❤️ por <strong>Bryan Moreira</strong> · React + TypeScript + Sanity
</p>
