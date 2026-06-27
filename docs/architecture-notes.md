# Architecture Notes

Notas sobre limites de componentes, fluxo de dados e escolhas de implementação feitas durante a evolução incremental da aplicação.


## 2026-04-01 â€” initialize devlog project

- Limite observado: estado permanece no contexto e apresentaÃ§Ã£o fica nos componentes.
- RelaÃ§Ã£o com o cÃ³digo: `.gitignore`, `README.md`, `package.json` concentra a responsabilidade introduzida em `503c09c`.

## 2026-04-02 â€” configure typescript environment

- Limite observado: tipos de domÃ­nio sÃ£o reutilizados sem duplicar contratos.
- RelaÃ§Ã£o com o cÃ³digo: `tsconfig.app.json`, `tsconfig.json`, `tsconfig.node.json` concentra a responsabilidade introduzida em `70641dc`.

## 2026-04-04 â€” configure eslint rules

- Limite observado: componentes reutilizÃ¡veis recebem dados por propriedades claras.
- RelaÃ§Ã£o com o cÃ³digo: `eslint.config.js`, `package.json` concentra a responsabilidade introduzida em `00eb02b`.

## 2026-04-05 â€” add tailwind design foundation

- Limite observado: utilitÃ¡rios puros concentram cÃ¡lculos que podem ser testados.
- RelaÃ§Ã£o com o cÃ³digo: `src/index.css` concentra a responsabilidade introduzida em `559f473`.

## 2026-04-07 â€” add date and duration utilities

- Limite observado: tipos de domÃ­nio sÃ£o reutilizados sem duplicar contratos.
- RelaÃ§Ã£o com o cÃ³digo: `src/utils/date.ts` concentra a responsabilidade introduzida em `d6a9f61`.

## 2026-04-08 â€” add local storage persistence hook

- Limite observado: efeitos externos ficam isolados em hooks e operaÃ§Ãµes explÃ­citas.
- RelaÃ§Ã£o com o cÃ³digo: `src/hooks/useLocalStorage.ts` concentra a responsabilidade introduzida em `5deb1b2`.

## 2026-04-12 â€” create reusable card component

- Limite observado: utilitÃ¡rios puros concentram cÃ¡lculos que podem ser testados.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/ui/Card.tsx` concentra a responsabilidade introduzida em `95f697e`.

## 2026-04-14 â€” add accessible modal component

- Limite observado: estado permanece no contexto e apresentaÃ§Ã£o fica nos componentes.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/ui/Modal.tsx` concentra a responsabilidade introduzida em `279af9e`.

## 2026-04-19 â€” add navigation sidebar

- Limite observado: efeitos externos ficam isolados em hooks e operaÃ§Ãµes explÃ­citas.
- RelaÃ§Ã£o com o cÃ³digo: `src/App.tsx`, `src/components/layout/AppShell.tsx`, `src/components/layout/Sidebar.tsx` concentra a responsabilidade introduzida em `fe5dfd7`.

## 2026-04-20 â€” add contextual application header

- Limite observado: componentes reutilizÃ¡veis recebem dados por propriedades claras.
- RelaÃ§Ã£o com o cÃ³digo: `src/App.tsx`, `src/components/layout/AppShell.tsx`, `src/components/layout/Header.tsx` concentra a responsabilidade introduzida em `cb516f9`.

## 2026-04-22 â€” implement persistent theme hook

- Limite observado: estado permanece no contexto e apresentaÃ§Ã£o fica nos componentes.
- RelaÃ§Ã£o com o cÃ³digo: `src/hooks/useTheme.ts` concentra a responsabilidade introduzida em `0fcb139`.

## 2026-04-23 â€” add light and dark theme control

- Limite observado: tipos de domÃ­nio sÃ£o reutilizados sem duplicar contratos.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/layout/AppShell.tsx`, `src/components/ui/ThemeToggle.tsx` concentra a responsabilidade introduzida em `2f34754`.

## 2026-04-28 â€” add project activity statistics

- Limite observado: componentes reutilizÃ¡veis recebem dados por propriedades claras.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/dashboard/StatCard.tsx`, `src/utils/stats.ts` concentra a responsabilidade introduzida em `c9b47dd`.

## 2026-05-03 â€” create dashboard overview

- Limite observado: utilitÃ¡rios puros concentram cÃ¡lculos que podem ser testados.
- RelaÃ§Ã£o com o cÃ³digo: `src/App.tsx`, `src/pages/Dashboard.tsx` concentra a responsabilidade introduzida em `28ec32a`.

## 2026-05-08 â€” add project form

- Limite observado: tipos de domÃ­nio sÃ£o reutilizados sem duplicar contratos.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/projects/ProjectForm.tsx` concentra a responsabilidade introduzida em `d924db1`.

## 2026-05-11 â€” implement project creation

- Limite observado: efeitos externos ficam isolados em hooks e operaÃ§Ãµes explÃ­citas.
- RelaÃ§Ã£o com o cÃ³digo: `src/context/DevLogContext.tsx`, `src/main.tsx`, `src/pages/Projects.tsx` concentra a responsabilidade introduzida em `5d4d16d`.

## 2026-05-13 â€” add project deletion confirmation

- Limite observado: utilitÃ¡rios puros concentram cÃ¡lculos que podem ser testados.
- RelaÃ§Ã£o com o cÃ³digo: `src/context/DevLogContext.tsx`, `src/pages/Projects.tsx` concentra a responsabilidade introduzida em `6a572d2`.

## 2026-05-15 â€” filter projects by status

- Limite observado: estado permanece no contexto e apresentaÃ§Ã£o fica nos componentes.
- RelaÃ§Ã£o com o cÃ³digo: `src/pages/Projects.tsx` concentra a responsabilidade introduzida em `5bb57d3`.

## 2026-05-17 â€” visualize project progress

- Limite observado: efeitos externos ficam isolados em hooks e operaÃ§Ãµes explÃ­citas.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/ui/ProgressBar.tsx`, `src/pages/Projects.tsx` concentra a responsabilidade introduzida em `2eceeb8`.

## 2026-05-18 â€” sort projects by recent activity

- Limite observado: componentes reutilizÃ¡veis recebem dados por propriedades claras.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/ui/ProgressBar.tsx`, `src/pages/Projects.tsx` concentra a responsabilidade introduzida em `10ebc63`.

## 2026-05-21 â€” add development activity form

- Limite observado: estado permanece no contexto e apresentaÃ§Ã£o fica nos componentes.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/journal/EntryForm.tsx` concentra a responsabilidade introduzida em `aab390d`.

## 2026-05-23 â€” persist journal activities

- Limite observado: tipos de domÃ­nio sÃ£o reutilizados sem duplicar contratos.
- RelaÃ§Ã£o com o cÃ³digo: `src/context/DevLogContext.tsx`, `src/pages/Journal.tsx` concentra a responsabilidade introduzida em `0688b13`.

## 2026-05-25 â€” filter activities by type and date

- Limite observado: componentes reutilizÃ¡veis recebem dados por propriedades claras.
- RelaÃ§Ã£o com o cÃ³digo: `src/pages/Journal.tsx` concentra a responsabilidade introduzida em `ea0f195`.

## 2026-05-26 â€” create technologies catalog

- Limite observado: utilitÃ¡rios puros concentram cÃ¡lculos que podem ser testados.
- RelaÃ§Ã£o com o cÃ³digo: `src/App.tsx`, `src/pages/Technologies.tsx` concentra a responsabilidade introduzida em `2429269`.

## 2026-05-28 â€” persist technology management

- Limite observado: tipos de domÃ­nio sÃ£o reutilizados sem duplicar contratos.
- RelaÃ§Ã£o com o cÃ³digo: `src/context/DevLogContext.tsx`, `src/pages/Technologies.tsx` concentra a responsabilidade introduzida em `5d29775`.

## 2026-05-29 â€” add technology search and sorting

- Limite observado: efeitos externos ficam isolados em hooks e operaÃ§Ãµes explÃ­citas.
- RelaÃ§Ã£o com o cÃ³digo: `src/pages/Technologies.tsx` concentra a responsabilidade introduzida em `774b176`.

## 2026-05-31 â€” add empty states

- Limite observado: utilitÃ¡rios puros concentram cÃ¡lculos que podem ser testados.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/ui/EmptyState.tsx`, `src/pages/Journal.tsx` concentra a responsabilidade introduzida em `2f944d1`.

## 2026-06-01 â€” correct statistics placeholder rendering

- Limite observado: estado permanece no contexto e apresentaÃ§Ã£o fica nos componentes.
- RelaÃ§Ã£o com o cÃ³digo: `src/App.tsx` concentra a responsabilidade introduzida em `a519b27`.

## 2026-06-05 â€” improve form validation

- Limite observado: efeitos externos ficam isolados em hooks e operaÃ§Ãµes explÃ­citas.
- RelaÃ§Ã£o com o cÃ³digo: `src/context/DevLogContext.tsx`, `src/utils/validation.ts` concentra a responsabilidade introduzida em `69f1183`.

## 2026-06-08 â€” add reusable accessible form field

- Limite observado: componentes reutilizÃ¡veis recebem dados por propriedades claras.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/ui/Field.tsx` concentra a responsabilidade introduzida em `abe7112`.

## 2026-06-11 â€” create statistics page

- Limite observado: estado permanece no contexto e apresentaÃ§Ã£o fica nos componentes.
- RelaÃ§Ã£o com o cÃ³digo: `src/App.tsx`, `src/pages/Statistics.tsx` concentra a responsabilidade introduzida em `460a65d`.

## 2026-06-13 â€” visualize activity trends

- Limite observado: tipos de domÃ­nio sÃ£o reutilizados sem duplicar contratos.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/statistics/ActivityChart.tsx`, `src/pages/Statistics.tsx` concentra a responsabilidade introduzida em `cb5f027`.

## 2026-06-15 â€” implement global search

- Limite observado: componentes reutilizÃ¡veis recebem dados por propriedades claras.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/layout/AppShell.tsx`, `src/components/search/GlobalSearch.tsx` concentra a responsabilidade introduzida em `ecb10c8`.

## 2026-06-16 â€” add global search keyboard shortcut

- Limite observado: utilitÃ¡rios puros concentram cÃ¡lculos que podem ser testados.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/search/GlobalSearch.tsx` concentra a responsabilidade introduzida em `e8c5d58`.

## 2026-06-21 â€” add data export and import

- Limite observado: tipos de domÃ­nio sÃ£o reutilizados sem duplicar contratos.
- RelaÃ§Ã£o com o cÃ³digo: `src/components/settings/DataManager.tsx`, `src/context/DevLogContext.tsx`, `src/pages/Statistics.tsx` concentra a responsabilidade introduzida em `8df8635`.

## 2026-06-23 â€” cover statistics and validation utilities

- Limite observado: efeitos externos ficam isolados em hooks e operaÃ§Ãµes explÃ­citas.
- RelaÃ§Ã£o com o cÃ³digo: `package.json`, `src/utils/stats.test.ts`, `src/utils/validation.test.ts` concentra a responsabilidade introduzida em `96ef55f`.

## 2026-06-25 â€” improve responsive accessibility

- Limite observado: utilitÃ¡rios puros concentram cÃ¡lculos que podem ser testados.
- RelaÃ§Ã£o com o cÃ³digo: `src/index.css` concentra a responsabilidade introduzida em `5198c6e`.

## 2026-06-26 â€” finalize development configuration

- Limite observado: estado permanece no contexto e apresentaÃ§Ã£o fica nos componentes.
- RelaÃ§Ã£o com o cÃ³digo: `eslint.config.js`, `package.json` concentra a responsabilidade introduzida em `3d862c6`.
