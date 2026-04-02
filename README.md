# DevLog — Developer Activity Journal

Um diário de atividades para organizar projetos, estudos, tecnologias e a evolução cotidiana de quem desenvolve software.

> **Nota sobre o histórico:** o histórico retroativo deste repositório foi criado intencionalmente como demonstração e teste de Git. As datas e a densidade variável de commits representam uma evolução simulada e controlada do produto.

## Recursos

- dashboard com indicadores e atividades recentes;
- projetos com criação, edição, exclusão, busca, status e progresso;
- diário com duração, tipo, tags, associação a projetos e timeline;
- filtros por período e tipo de atividade;
- catálogo pesquisável de tecnologias e níveis de proficiência;
- estatísticas, gráfico de atividade e heatmap de consistência;
- pesquisa global (`Ctrl/Cmd + K`), tema claro/escuro e layout responsivo;
- persistência automática via LocalStorage;
- exportação e importação de backup JSON.

## Tecnologias

React 19, TypeScript, Vite, Tailwind CSS 4, ESLint e Vitest. A aplicação não depende de backend: os dados ficam no navegador do usuário.

## Como executar

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Acesse o endereço informado pelo Vite. Para gerar e conferir a versão de produção:

```bash
npm run lint
npm run test
npm run build
npm run preview
```

## Estrutura principal

```text
src/
├── components/   # UI, layout e componentes de domínio
├── context/      # estado central e operações persistentes
├── data/         # dados iniciais de demonstração
├── hooks/        # LocalStorage e tema
├── pages/        # telas principais
├── types/        # tipos de domínio
└── utils/        # datas, estatísticas e validação
```

## Privacidade e backup

Projetos e registros não saem do dispositivo. Limpar os dados do site no navegador remove o conteúdo salvo; use **Estatísticas → Backup dos dados** para exportar um arquivo antes disso.

## Verificação do histórico

O script PowerShell em `scripts/verify-git-history.ps1` compara o histórico com as 57 datas esperadas, exige ao menos quatro commits não vazios por dia e verifica autor, committer e timezone `-05:00`.
