<h1 align="center"> Habits </h1>

<p align="center">
Projeto da trilha <strong>Explorer</strong> do NLW Setup, evento gratuito da Rocketseat para ensino de tecnologias web.
</p>

<p align="center">
  <a href="#-tecnologias">Tecnologias</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-projeto">Projeto</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-como-rodar">Como rodar</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-passo-a-passo-da-construção">Passo a passo</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-publicação-no-github-pages">Publicação</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-layout">Layout</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#memo-licença">Licença</a>
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/static/v1?label=license&message=MIT&color=49AA26&labelColor=000000">
</p>

<br>

<p align="center">
  <img alt="Projeto Habits" src="./assets/Cover.png" width="100%">
</p>

## 🚀 Tecnologias

- HTML e CSS
- JavaScript
- [NLWSetup.js](https://github.com/maykbrito/libs/tree/main/NLWSetup) (biblioteca que monta a tabela de hábitos)
- `localStorage` do navegador
- Git e GitHub (e GitHub Pages)
- Figma

## 💻 Projeto

O Habits é um app para acompanhar hábitos diários. Você registra o dia de hoje, marca os hábitos que cumpriu e os dados ficam salvos no navegador, mesmo depois de fechar a página.

Hábitos rastreados:

| Ícone | Hábito         | `data-name` |
| :---: | -------------- | ----------- |
|  🏃🏽‍♂️  | Correr         | `run`       |
|  💧   | Beber água     | `water`     |
|  🍎   | Comer bem      | `food`      |
|  📰   | Ler notícias   | `journal`   |
|  💊   | Tomar remédios | `takePills` |

### Funcionalidades

- Botão **Registrar o meu dia** adiciona uma coluna com a data de hoje (`dd/mm`).
- Avisa se o dia de hoje já foi registrado, sem duplicar a coluna.
- Cada quadrado marcado fica roxo; os dados são salvos automaticamente.
- Coluna de ícones fixa à esquerda ao rolar os dias para o lado.
- Layout responsivo: em telas pequenas o botão mostra só o ícone ➕.

### Estrutura de arquivos

```
nlw-explorer/
├── assets/
│   ├── Cover.png      # imagem de capa do README
│   ├── favicon.svg    # ícone da aba do navegador
│   ├── logo.svg       # logo "habits"
│   └── plus.svg       # ícone do botão
├── .vscode/           # configurações e extensões recomendadas do VS Code
├── index.html         # estrutura da página
├── Style.css          # estilos
├── Script.js          # lógica (adicionar dia, salvar e carregar)
└── README.md
```

## ▶️ Como rodar

Não há nada para instalar: é um site estático.

1. Clone o repositório:

   ```bash
   git clone https://github.com/jonasgm1/nlw-explorer.git
   ```

2. Entre na pasta:

   ```bash
   cd nlw-explorer
   ```

3. Abra o projeto de uma destas formas:
   - **VS Code + Live Server:** abra a pasta no VS Code, instale a extensão recomendada *Live Server*, clique com o botão direito em `index.html` e escolha **Open with Live Server**.
   - **Servidor do Python:** rode o comando abaixo e acesse <http://localhost:8000>.

     ```bash
     python3 -m http.server 8000
     ```

   - **Direto no navegador:** dê dois cliques em `index.html`.

> É preciso estar conectado à internet, porque as fontes (Google Fonts) e a biblioteca `NLWSetup.js` são carregadas por CDN.

## 🧭 Passo a passo da construção

Roteiro para refazer o projeto do zero até a versão final.

### 1. Preparar o ambiente

1. Instale o [VS Code](https://code.visualstudio.com/) e o [Git](https://git-scm.com/).
2. Crie a pasta do projeto e, dentro dela, os arquivos `index.html`, `Style.css`, `Script.js` e a pasta `assets/`.
3. (Opcional) Copie a pasta `.vscode/` deste repositório para ter as mesmas configurações (Prettier, tema Omni, Live Server).
4. Baixe os ícones e o logo do [layout no Figma](https://www.figma.com/community/file/1195327109778210238) e salve em `assets/`.

### 2. Estrutura HTML (`index.html`)

1. Crie o esqueleto com `!` + `Tab` no VS Code e mude o idioma para `lang="pt-BR"`.
2. No `<head>`, importe as fontes **Inter** (600) e **Roboto Mono** (400) do Google Fonts, o favicon e o `Style.css`.
3. No `<body>`, crie o `<header>` com o logo e o botão **Registrar o meu dia** (com o ícone `plus.svg`).
4. Crie o `<form id="form-habits">` com:
   - uma `div.habits` contendo uma `div.habit` por hábito, cada uma com um `data-name` único (`run`, `water`, ...);
   - uma `div.days` vazia, que a biblioteca vai preencher com os dias.
5. No fim do `<body>`, carregue a biblioteca e depois o seu script, nesta ordem:

   ```html
   <script src="https://cdn.jsdelivr.net/gh/maykbrito/libs/NLWSetup/source/NLWSetup.js"></script>
   <script src="./Script.js"></script>
   ```

### 3. Estilos (`Style.css`)

1. Faça o reset (`margin: 0`, `padding: 0`, `box-sizing: border-box`).
2. Defina as cores como variáveis em `:root` (fundo `#09090a`, roxo `#8b5cf6`, etc.).
3. Deixe o `header` fixo no topo (`position: fixed`) com `display: flex` e `justify-content: space-between`.
4. Estilize o botão com borda roxa, `gap` entre ícone e texto, `cursor: pointer` e efeito de `:hover`.
5. Coloque o formulário em `display: flex` com `padding-top` suficiente para não ficar embaixo do header.
6. Empilhe os hábitos (`flex-direction: column`, `gap: 24px`) e deixe a coluna fixa com `position: sticky; left: 0`.
7. Coloque os dias lado a lado (`.days { display: flex; gap: 48px }`) e use **Roboto Mono** na data.
8. Transforme os checkboxes em quadrados: `appearance: none`, 64×64px, borda arredondada; e roxo quando `:checked`.
9. Adicione a `@media (max-width: 570px)` para esconder o texto do botão e reduzir os espaçamentos.

### 4. Lógica (`Script.js`)

1. Selecione o formulário e crie a instância da biblioteca:

   ```js
   const form = document.querySelector("#form-habits")
   const nlwSetup = new NLWSetup(form)
   ```

2. No clique do botão, pegue a data de hoje no formato `dd/mm`, verifique se ela já existe e adicione:

   ```js
   const today = new Date().toLocaleDateString("pt-BR").slice(0, -5)
   if (nlwSetup.dayExists(today)) return alert("Dia de hoje já adicionado. 🔴")
   nlwSetup.addDay(today)
   ```

3. Sempre que algum quadrado mudar (evento `change` do form) e ao adicionar um dia, salve os dados:

   ```js
   localStorage.setItem("NLWSetup@Habits", JSON.stringify(nlwSetup.data))
   ```

4. Ao abrir a página, carregue o que estava salvo:

   ```js
   const data = JSON.parse(localStorage.getItem("NLWSetup@Habits")) || {}
   nlwSetup.setData(data)
   nlwSetup.load()
   ```

### 5. Testar

1. Abra a página (veja [Como rodar](#-como-rodar)).
2. Clique em **Registrar o meu dia**: deve aparecer a coluna com a data de hoje.
3. Clique de novo: deve aparecer o aviso de dia já adicionado.
4. Marque alguns quadrados e recarregue a página (`F5`): as marcações devem continuar lá.
5. Diminua a janela (ou use o modo celular do DevTools, `F12`) e confira o layout responsivo.
6. Para zerar os dados, rode no console do navegador: `localStorage.removeItem("NLWSetup@Habits")`.

### 6. Versionar com Git

1. Inicie o repositório e faça o primeiro commit:

   ```bash
   git init
   ```

   ```bash
   git add .
   ```

   ```bash
   git commit -m "Projeto Habits"
   ```

2. Crie um repositório no GitHub, conecte e envie:

   ```bash
   git remote add origin https://github.com/SEU-USUARIO/nlw-explorer.git
   ```

   ```bash
   git branch -M main
   ```

   ```bash
   git push -u origin main
   ```

## 🌐 Publicação no GitHub Pages

1. No repositório do GitHub, vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/ (root)` e clique em **Save**.
4. Em alguns minutos o site fica disponível em `https://SEU-USUARIO.github.io/nlw-explorer/` (neste repositório: <https://jonasgm1.github.io/nlw-explorer/>).

> Não é preciso criar nenhum arquivo em `.github/workflows/`: o próprio GitHub Pages cuida da publicação. Este repositório **não usa** workflows de GitHub Actions (veja `AGENTS.md`).

## 🔖 Layout

Você pode visualizar o layout do projeto através [DESSE LINK](https://www.figma.com/community/file/1195327109778210238). É necessário ter conta no [Figma](https://figma.com) para acessá-lo.

## :memo: Licença

Esse projeto está sob a licença MIT.

---
