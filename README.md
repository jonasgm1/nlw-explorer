<h1 align="center"> Habits </h1>

<p align="center">
Um rastreador de hábitos feito com HTML, CSS e JavaScript puro.<br/>
Nasceu no NLW Setup (trilha Explorer) da Rocketseat e foi reescrito e ampliado como projeto próprio.
</p>

<p align="center">
  <a href="#-funcionalidades">Funcionalidades</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-como-rodar">Como rodar</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-como-usar">Como usar</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-como-funciona-por-dentro">Por dentro</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-passo-a-passo-da-construção">Passo a passo</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-publicação-no-github-pages">Publicação</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-próximas-ideias">Ideias</a>
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/static/v1?label=license&message=MIT&color=8B5CF6&labelColor=000000">
  <img alt="Sem dependências" src="https://img.shields.io/static/v1?label=depend%C3%AAncias&message=nenhuma&color=8B5CF6&labelColor=000000">
</p>

<p align="center">
  <img alt="Tela do Habits" src="./assets/Cover.png" width="100%">
</p>

🔗 **Acesse:** <https://jonasgm1.github.io/nlw-explorer/>

## ✨ Funcionalidades

- **Hábitos personalizados:** crie, renomeie, troque o ícone ou exclua hábitos (com sugestões de emoji).
- **Registro do dia:** uma coluna por dia, com dia da semana e data. O dia de hoje fica destacado.
- **Sequência 🔥:** cada hábito mostra quantos dias seguidos você o cumpriu.
- **Resumo de hoje:** data por extenso, quantos hábitos já foram cumpridos e barra de progresso.
- **Remover um dia** registrado por engano (botão × no topo da coluna).
- **Backup:** exporte seus dados para um arquivo `.json` e importe em outro navegador ou aparelho.
- **Salvamento automático** no navegador (`localStorage`).
- **Migração automática** dos dados da versão antiga (do NLW), sem perder nada.
- **Responsivo** e **acessível**: navegação por teclado, foco visível, rótulos para leitores de tela e respeito à preferência de “reduzir movimento”.
- **Sem dependências:** nenhuma biblioteca externa, só as fontes do Google Fonts.

### O que mudou em relação à versão do NLW

| Versão do evento                                           | Esta versão                                       |
| ---------------------------------------------------------- | ------------------------------------------------- |
| Usava a biblioteca `NLWSetup.js` via CDN                   | Lógica própria em `Script.js`                     |
| Datas sem ano (`MM-DD`): dezembro de 2025 e 2026 se misturavam | Datas completas (`AAAA-MM-DD`)                    |
| Dia registrado sem nada marcado sumia ao recarregar        | Todo dia registrado fica salvo                    |
| 5 hábitos fixos no HTML                                    | Hábitos criados, editados e excluídos pela tela   |
| Avisos com `alert()`                                       | Notificações discretas (toast)                    |
| Só a tabela                                                | Resumo do dia, progresso, sequências, backup      |
| Rolagem lateral da página inteira                          | Só a tabela rola, com a coluna de ícones fixa     |

O histórico completo está no [CHANGELOG](./CHANGELOG.md).

## 💻 Como rodar

Não há nada para instalar: é um site estático.

1. Clone o repositório:

   ```bash
   git clone https://github.com/jonasgm1/nlw-explorer.git
   ```

2. Entre na pasta:

   ```bash
   cd nlw-explorer
   ```

3. Suba um servidor local e acesse <http://localhost:8000>:

   ```bash
   python3 -m http.server 8000
   ```

   Outras opções: no VS Code, clique com o botão direito em `index.html` → **Open with Live Server**; ou dê dois cliques no `index.html`.

## 🧑‍💻 Como usar

1. **Registre o dia:** clique em **Registrar o meu dia**. Aparece uma coluna com a data de hoje.
2. **Marque os hábitos:** clique nos quadrados dos hábitos que você cumpriu. Eles ficam roxos e a barra de progresso enche.
3. **Acompanhe a sequência:** o selo 🔥 ao lado do ícone mostra quantos dias seguidos você manteve o hábito. Passe o mouse no ícone para ver também o total de dias.
4. **Crie um hábito:** clique em **✨ Novo hábito**, escolha um emoji (ou digite o seu), dê um nome e salve.
5. **Edite ou exclua:** clique no ícone de um hábito para renomeá-lo, trocar o emoji ou excluí-lo.
6. **Corrija um dia:** passe o mouse sobre a coluna e clique no **×** para removê-la.
7. **Faça backup:** no rodapé, **Exportar backup** baixa um `.json`; **Importar backup** restaura esse arquivo (substitui os dados atuais).

> Os dados ficam só no seu navegador. Se limpar os dados do site ou trocar de navegador, use o backup para levar seu histórico junto.

## 🔍 Como funciona por dentro

### Estrutura de arquivos

```
nlw-explorer/
├── assets/
│   ├── Cover.png      # captura de tela usada no README
│   ├── favicon.svg    # ícone da aba do navegador
│   ├── logo.svg       # logo "habits"
│   └── plus.svg       # ícone do botão de registrar
├── .vscode/           # configurações e extensões recomendadas do VS Code
├── index.html         # estrutura da página e do diálogo de hábito
├── Style.css          # estilos (variáveis, tabela, diálogo, toast, responsivo)
├── Script.js          # toda a lógica do app
├── CHANGELOG.md       # histórico de versões
└── README.md
```

### Formato dos dados

Tudo fica em `localStorage`, na chave `habits@v2`:

```json
{
  "habits": [
    { "id": "run", "emoji": "🏃🏽‍♂️", "name": "Correr" },
    { "id": "meditar-mj3k2a", "emoji": "🧘", "name": "Meditar" }
  ],
  "entries": {
    "2026-12-10": ["run"],
    "2026-12-11": ["run", "meditar-mj3k2a"],
    "2026-12-12": []
  }
}
```

- `habits`: a lista de hábitos, na ordem em que aparecem.
- `entries`: cada dia registrado (`AAAA-MM-DD`) e os hábitos cumpridos nele. Um dia com lista vazia continua registrado.
- O backup exportado tem exatamente esse formato.

Se existir a chave antiga `NLWSetup@Habits` (formato `{ "run": ["12-11"] }`), ela é convertida na primeira vez que a página abre. Como o formato antigo não tinha ano, datas “no futuro” são consideradas do ano anterior.

### Organização do `Script.js`

| Bloco           | O que faz                                                                   |
| --------------- | --------------------------------------------------------------------------- |
| Datas           | `toKey`, `fromKey`, `addDays`: converte datas sem problemas de fuso horário |
| Estado          | `loadState`, `saveState`, `isValidState`, `migrateLegacy`                   |
| Estatísticas    | `currentStreak` (dias seguidos até hoje ou ontem) e `totalDone`             |
| Renderização    | `renderHabits`, `renderDays`, `renderSummary`: redesenham a tela a partir do estado |
| Ações           | registrar dia, marcar hábito, remover dia                                   |
| Hábitos         | diálogo de criar, editar e excluir                                          |
| Backup          | exportar e importar JSON                                                    |
| Eventos         | liga os botões e usa *event delegation* no formulário                       |

A regra é simples: **toda ação altera o `state`, salva e chama a renderização**. A tela nunca é a fonte da verdade.

## 🧭 Passo a passo da construção

Roteiro para recriar o projeto do zero até esta versão.

### 1. Ambiente

1. Instale o [VS Code](https://code.visualstudio.com/) e o [Git](https://git-scm.com/).
2. Crie a pasta com `index.html`, `Style.css`, `Script.js` e `assets/`.
3. (Opcional) Copie a pasta `.vscode/` para ter as mesmas configurações (Prettier, tema Omni, Live Server).
4. Baixe logo e ícones do [layout no Figma](https://www.figma.com/community/file/1195327109778210238).

### 2. HTML

1. Esqueleto com `lang="pt-BR"`, fontes **Inter** e **Roboto Mono**, favicon e CSS.
2. `header` com o logo e os botões **Novo hábito** e **Registrar o meu dia**.
3. `section.summary` com a data, o texto de progresso e a barra (`role="progressbar"`).
4. `section.board` com o `form#form-habits`: uma coluna `.habits` (lista dos ícones) e a `div#days` vazia, que o JavaScript preenche.
5. `footer` com exportar/importar (o importar é um `<input type="file">` escondido, aberto por um `<label>`).
6. `<dialog>` com um `<form method="dialog">` para criar/editar hábito. Cada botão tem um `value` (`save`, `cancel`, `delete`) que vira o `returnValue` do diálogo.
7. Uma `div.toast` com `aria-live="polite"` para as notificações.

### 3. CSS

1. Reset e variáveis em `:root` (cores, tamanho da célula, espaçamentos).
2. Header `position: sticky` no topo.
3. A tabela rola só na horizontal (`.board { overflow-x: auto }`) e a coluna de ícones fica fixa com `position: sticky; left: ...`.
4. Cabeçalho das colunas com altura fixa (`--head`) para os ícones ficarem alinhados às linhas de quadrados.
5. Checkboxes viram quadrados com `appearance: none`, roxos quando `:checked`.
6. Selo 🔥 com `position: absolute` no canto do ícone.
7. Estilo do `dialog` e do `::backdrop`, toast com transição de opacidade.
8. `@media (max-width: 640px)`: células menores, botões só com ícone.
9. `@media (prefers-reduced-motion: reduce)`: desliga as animações.

### 4. JavaScript

1. Funções de data trabalhando com `AAAA-MM-DD` em horário local.
2. Um único objeto `state` carregado do `localStorage` (com validação e migração da versão antiga).
3. Funções `render*` que montam a tela com `document.createElement` e `textContent` (nunca `innerHTML` com texto do usuário, para evitar injeção de HTML).
4. Ações que alteram o `state`, chamam `saveState()` e redesenham.
5. `currentStreak`: começa em hoje (ou ontem, se hoje ainda não foi marcado) e volta um dia por vez enquanto o hábito estiver feito.
6. Diálogo: `showModal()` para abrir; no evento `close`, lê o `returnValue` e salva ou exclui.
7. Backup: `Blob` + link temporário para baixar; `file.text()` + `JSON.parse` + validação para importar.

### 5. Testar

1. Abra a página (veja [Como rodar](#-como-rodar)).
2. **Registrar o meu dia** cria a coluna de hoje; clicar de novo mostra o aviso “já está registrado”.
3. Marque quadrados e recarregue (`F5`): tudo continua lá, inclusive um dia sem nada marcado.
4. Crie, edite e exclua um hábito.
5. Marque o mesmo hábito em dias seguidos e confira o 🔥.
6. Exporte o backup, apague os dados e importe de volta.
7. Teste no modo celular do DevTools (`F12`).
8. Para zerar tudo, rode no console: `localStorage.removeItem("habits@v2")`.

### 6. Versionar

```bash
git add .
```

```bash
git commit -m "Minha mensagem"
```

```bash
git push
```

## 🌐 Publicação no GitHub Pages

1. No GitHub, abra o repositório → **Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
3. Selecione a branch `main`, a pasta `/ (root)` e clique em **Save**.
4. Em alguns minutos o site fica em `https://SEU-USUARIO.github.io/nlw-explorer/`.

> Não é preciso criar nenhum arquivo em `.github/workflows/`: o GitHub Pages publica sozinho. Este repositório **não usa** workflows do GitHub Actions (veja `AGENTS.md`).

## 💡 Próximas ideias

- Reordenar hábitos arrastando.
- Mapa de calor do ano, no estilo do GitHub.
- Marcar dias anteriores que não foram registrados.
- Metas semanais (ex.: correr 3× por semana) em vez de diárias.
- Instalar como app (PWA) e funcionar offline.
- Tema claro.

## 🚀 Tecnologias

- HTML, CSS e JavaScript (sem frameworks nem bibliotecas)
- APIs do navegador: `localStorage`, `<dialog>`, `Intl.DateTimeFormat`, `Intl.Segmenter`, `Blob`
- Git, GitHub e GitHub Pages
- Figma ([layout original](https://www.figma.com/community/file/1195327109778210238))

## 🙏 Créditos

Projeto iniciado no **NLW Setup**, da [Rocketseat](https://www.rocketseat.com.br/). Layout base de Rocketseat no Figma. Reescrita e novas funcionalidades por [@jonasgm1](https://github.com/jonasgm1).

## :memo: Licença

Esse projeto está sob a licença MIT.
