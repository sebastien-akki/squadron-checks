## 0.2.2 · 2026-12-11

- Built with the extension library of Squadron 0.86: nothing changes in use.

## 0.2.1 · 2026-12-09

- The panel and the chip on the agent's row follow the language chosen in Squadron's preferences, even before the panel is first opened.
- Needs Squadron 0.86.0 or later.

## 0.2.0 · 2026-12-07

- The panel opens on the verdict, with Run again and Ask the agent to fix, then two tabs: Problems and Checks.
- A tag per check filters its problems, and a search narrows them by file or message. With a filter on, Ask the agent to fix sends only the problems shown.
- Each `file:line` opens the file at that line in Squadron's editor.
- The Checks tab shows the Docker image each check ran in, where the PHP version comes from, and turns the checks at the end of each turn on or off.
- A check that could not run shows in red with what it said, and old results are dimmed while a new check runs.
- The panel and the chip on the agent's row follow your language, English by default; the message that asks the agent to fix is always in English.
- Needs Squadron 0.70.0 or later.

## 0.1.0 · 2026-11-24

- First version: at the end of each agent turn, php -l, PHPStan, PHP-CS-Fixer, YAML and Twig lint, composer validate and ESLint on the files the agent changed, each with the project's own config, in Docker.
- A green or red chip on the agent's row, the details in the Checks panel, and Ask the agent to fix.
- Agents can run the checks themselves with `checks_run`.
