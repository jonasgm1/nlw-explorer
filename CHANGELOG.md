# Changelog

Mudanças do projeto Habits, da mais recente para a mais antiga.

## [2.0.0] - 2026-12-11

Versão autoral: o app deixa de depender da biblioteca do evento e ganha funcionalidades próprias.

### Adicionado

- Criar, editar e excluir hábitos pela tela, com sugestões de emoji.
- Sequência de dias seguidos (🔥) em cada hábito e total de dias no tooltip.
- Resumo do dia: data por extenso, hábitos cumpridos hoje e barra de progresso.
- Dia da semana no topo de cada coluna e destaque para o dia de hoje.
- Botão para remover um dia registrado por engano.
- Exportar e importar backup em JSON.
- Notificações (toast) no lugar de `alert()`.
- Estado vazio explicando como começar.
- Rodapé com backup e créditos.
- Suporte a `prefers-reduced-motion`, foco visível e rótulos para leitores de tela.

### Alterado

- Lógica reescrita em `Script.js`, sem a biblioteca `NLWSetup.js`.
- Dados agora em `habits@v2`, com datas completas `AAAA-MM-DD`.
- Só a tabela rola na horizontal; a coluna de ícones fica fixa.
- Header fixo com `position: sticky`; layout responsivo revisado.
- Capa do README trocada por uma captura de tela real do app.

### Corrigido

- Datas sem ano: dias do mesmo mês de anos diferentes se misturavam.
- Um dia registrado sem nenhum hábito marcado sumia ao recarregar a página.

### Migração

- Dados antigos em `NLWSetup@Habits` são convertidos automaticamente na primeira abertura.

## [1.0.0] - 2026-12-11

Conclusão da versão do NLW Setup.

- Correções no HTML (div sobrando, fontes duplicadas) e carregamento da Roboto Mono.
- Favicon, hover e foco nos botões, coluna de hábitos fixa e layout responsivo.
- O dia passa a ser salvo assim que é registrado.
- `settings/` renomeada para `.vscode/`.
- README com passo a passo.
