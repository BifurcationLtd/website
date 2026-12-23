# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Проект

Уеб сайтът на „Бифуркация“ ЕООД: React 19 + TypeScript, React Router в режим framework върху Vite. Няма сървър (`ssr: false`): при build всяка страница става готов HTML. Няма CI или настроено публикуване.

```bash
npm run dev         # локален сървър с презареждане
npm run build       # статичен сайт в build/client/ (това се публикува, не build/server/)
npm run preview     # преглед на готовия build
npm run typecheck   # генерира и типовете ./+types/* на страниците
npm run lint
npm test            # всички тестове; един: npx vitest run app/components/theme.test.ts
npm run design      # обновява app/styles/tokens.css от ../design/tokens.json
```

## Структура

- Два езика: български на `/`, английски на `/en`. Езикът идва само от адреса; всички текстове са в `app/i18n.ts`, а TypeScript не допуска липсващ превод. Вътрешните връзки минават през `localPath(lang, "/about")`.
- Нова страница: файл в `app/routes/`, ред в `pages` в `app/routes.ts` (важи и за двата езика), връзка в `app/routes/site.tsx`. Страници без параметри се генерират автоматично; пътища с параметри трябва да се добавят в `prerender` в `react-router.config.ts`.
- Кодът на страниците се изпълнява и при build в Node: `window`, `document` и `localStorage` само в ефекти и обработчици. `action` и `headers` не са позволени, защото няма сървър.
- `app/root.tsx` е HTML рамката и страницата за грешки, `app/routes/site.tsx` е лентата и футърът (извън `root.tsx`, за да няма разминаване при hydration на `__spa-fallback.html`); `app/routes/not-found.tsx` е страницата за ненамерен адрес. Хостингът трябва да връща `__spa-fallback.html` (със статус 404) за непознати адреси.
- `app/styles/tokens.css` е генериран, не го редактирай. В CSS ползвай само променливите оттам (`var(--brand)`, `var(--space-4)`, `var(--text-h1)`).
- Живият фон е `app/components/Backdrop.tsx` (canvas, в `root.tsx`, за да не се създава наново при смяна на езика) с една сцена на тема: светлата е полукръг с гънки (`ringScene.ts`, `folds.ts`), тъмната е шарка на Тюринг (`turingScene.ts`, `turing.ts`). Реални данни ще се вържат на мястото на `randomFold` и `excessAt`; засега движението е случайно.
- Тема: „Нощна“ е светлата, „Лайм“ е тъмната. По подразбиране следва системата; бутонът записва избора в `localStorage` и слага `data-theme` на `<html>`. Скрипт в `<head>` го прилага преди първото рисуване.
- Шрифтовете в `app/fonts/` са WOFF2 от `../design/fonts/`, съкратени до латиница и кирилица. Не ползвай Google Fonts.
- `../design/` е извън това хранилище; нужна е само за `npm run design`, не и за build.
- TypeScript е на 6.0, защото `typescript-eslint` още не поддържа 7.

## Дизайн система на Бифуркация
- Цветове и типография: ../design/tokens.json (палитри „Нощна“ и „Лайм“)
- Не измисляй нови цветове
- Графики: ../design/charts/bifurcation.R и bifurcation.py
- Лога: ../design/logo/new/
- Лаймът (#D4FF3A) е само върху черен или много тъмен фон
- Пълните правила: https://claude.ai/artifact/9ZYw7tS38PELZEyGcBpLS6


<!-- BEGIN BEADS INTEGRATION v:1 profile:minimal hash:1105d646 -->
## Beads Issue Tracker

This project uses **bd (beads)** for issue tracking. Run `bd prime` to see full workflow context and commands.

### Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --claim  # Claim work
bd close <id>         # Complete work
```

### Rules

- Use `bd` for ALL task tracking — do NOT use TodoWrite, TaskCreate, or markdown TODO lists
- Run `bd prime` for detailed command reference and session close protocol
- Use `bd remember` for persistent knowledge — do NOT use MEMORY.md files

**Architecture in one line:** issues live in a local Dolt DB; sync uses `refs/dolt/data` on your git remote; `.beads/issues.jsonl` is a passive export. See https://github.com/gastownhall/beads/blob/main/docs/core-concepts/sync-concepts.md for details and anti-patterns.

## Agent Context Profiles

The managed Beads block is task-tracking guidance, not permission to override repository, user, or orchestrator instructions.

- **Conservative (default)**: Use `bd` for task tracking. Do not run git commits, git pushes, or Dolt remote sync unless explicitly asked. At handoff, report changed files, validation, and suggested next commands.
- **Minimal**: Keep tool instruction files as pointers to `bd prime`; use the same conservative git policy unless active instructions say otherwise.
- **Team-maintainer**: Only when the repository explicitly opts in, agents may close beads, run quality gates, commit, and push as part of session close. A current "do not commit" or "do not push" instruction still wins.

## Session Completion

This protocol applies when ending a Beads implementation workflow. It is subordinate to explicit user, repository, and orchestrator instructions.

1. **File issues for remaining work** - Create beads for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **Handle git/sync by active profile**:
   ```bash
   # Conservative/minimal/default: report status and proposed commands; wait for approval.
   git status

   # Team-maintainer opt-in only, unless current instructions forbid it:
   git pull --rebase
   git push
   git status
   ```
5. **Hand off** - Summarize changes, validation, issue status, and any blocked sync/commit/push step

**Critical rules:**
- Explicit user or orchestrator instructions override this Beads block.
- Do not commit or push without clear authority from the active profile or the current user request.
- If a required sync or push is blocked, stop and report the exact command and error.
<!-- END BEADS INTEGRATION -->
