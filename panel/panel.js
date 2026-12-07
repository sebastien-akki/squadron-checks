const me = Math.random().toString(36).slice(2)
const lang = [...(navigator.languages ?? []), navigator.language, 'en'].map((l) => (l || '').slice(0, 2).toLowerCase()).find((l) => l === 'en' || l === 'fr')
const fr = lang === 'fr'
document.documentElement.lang = lang
const send = (type, extra = {}) => squadron.send({ ...extra, type, to: me, lang })

const rules = new Intl.PluralRules(lang)
const plural = (n, [one, many]) => `${n} ${rules.select(n) === 'one' ? one : many}`
const relative = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' })
const list = (items) => new Intl.ListFormat(lang, { type: 'conjunction' }).format(items)

const T = fr
  ? {
      files: ['fichier modifié', 'fichiers modifiés'],
      problems: ['problème', 'problèmes'],
      checks: ['contrôle', 'contrôles'],
      now: 'à l’instant',
      allPass: 'Tous les contrôles passent',
      couldNotRun: (labels) => `${list(labels)} ${labels.length > 1 ? 'n’ont' : 'n’a'} pas pu tourner`,
      checking: (files) => `Contrôle de ${files}…`,
      previous: 'Les résultats ci-dessous sont ceux du contrôle précédent.',
      problemsIn: (problems, checks) => `${problems} dans ${checks}`,
      runAgain: 'Relancer',
      fix: 'Demander à l’agent de corriger',
      fixSome: (k) => `Demander à l’agent d’en corriger ${k}`,
      fixSomeTitle: (k) => (k === 1 ? 'Seulement le problème affiché' : `Seulement les ${k} problèmes affichés`),
      inserted: (problems) => `Ajouté à votre message : ${problems} à corriger par l’agent.`,
      stale: 'Les résultats ont changé : vérifiez-les, puis redemandez.',
      noProblem: (files) => `Aucun problème dans ${files}`,
      passed: (labels, when) => `${list(labels)} ${labels.length > 1 ? 'ont réussi' : 'a réussi'} ${when}.`,
      checkingTitle: 'Contrôle des fichiers modifiés…',
      checkingText: 'Chaque contrôle tourne dans Docker, sans réseau, avec la configuration du projet. Le premier contrôle d’une version de PHP télécharge son image.',
      never: 'Pas encore de contrôle pour cet agent',
      neverText: 'Ils tournent à la fin de chacun de ses tours quand il a modifié des fichiers, sur ces fichiers seulement, dans Docker.',
      runNow: 'Lancer les contrôles',
      off: 'Les contrôles automatiques sont coupés',
      offText: 'Rien ne tourne à la fin des tours de cet agent. Lancez-les maintenant, ou réactivez-les pour tous les agents.',
      turnOn: 'Réactiver',
      noFiles: 'Aucun fichier modifié',
      noFilesText: (when) => `Rien ne diffère de la branche principale dans le dossier de cet agent, commité ou non. Contrôlé ${when}.`,
      nothing: 'Aucun contrôle ne s’applique',
      nothingText: (n, when) => `${n === 1 ? 'Le fichier modifié n’est pas' : `Aucun des ${n} fichiers modifiés n’est`} du PHP, YAML, Twig, Composer ou JavaScript. Contrôlé ${when}.`,
      cantStart: 'Les contrôles n’ont pas pu démarrer',
      nothingChecked: 'Rien n’a été contrôlé.',
      tryAgain: 'Réessayer',
      tagsLabel: 'Contrôles de ce lancement',
      tagPassed: (label) => `${label} : réussi`,
      notUsed: 'Pas utilisé par ce projet',
      failed: 'n’a pas pu tourner',
      showOnly: (label, what) => `${label}, ${what}. N’afficher que ce contrôle`,
      filter: 'Filtrer par fichier ou message',
      filterLabel: 'Filtrer les problèmes',
      noMatch: 'Aucun problème ne correspond au filtre.',
      clear: 'Effacer les filtres',
      stopped: 'L’outil s’est arrêté avant de donner un résultat. Ce qu’il a dit :',
      wholeProject: 'Tout le projet',
      open: 'Ouvrir dans l’éditeur',
      openWhere: (where) => `Ouvrir ${where} dans l’éditeur`,
      pillPassed: 'Réussi',
      pillFailed: 'N’a pas pu tourner',
      pillUnused: 'Pas utilisé',
      image: 'Image Docker',
      show: 'Voir',
      tabProblems: 'Problèmes',
      tabChecks: 'Contrôles',
      views: 'Vues des contrôles',
      phpFrom: { lando: (v) => `PHP ${v} vient de .lando.yml`, composer: (v) => `PHP ${v} vient de composer.json`, default: (v) => `Ni .lando.yml ni composer.json ne donnent de version : PHP ${v}`, setting: () => 'L’image PHP est celle des réglages' },
      lando: ' ; Docker a déjà l’image Lando de cette version. ',
      download: (image) => ` ; le premier contrôle télécharge ${image}. `,
      how: 'Chaque contrôle tourne dans un conteneur sans réseau, avec la configuration du projet, sous votre utilisateur. Les fichiers : ce que la branche a modifié depuis qu’elle a quitté la branche principale, plus ce qui n’est pas commité.',
      auto: 'Contrôler à la fin de chaque tour d’agent',
      autoHint: 'Seulement quand l’agent a changé quelque chose depuis le dernier contrôle.',
      what: {
        lint: 'Syntaxe des fichiers PHP modifiés',
        phpstan: 'Analyse statique avec la configuration PHPStan du projet',
        cs: 'Style du code avec la configuration PHP-CS-Fixer du projet',
        yaml: 'Fichiers YAML avec vendor/bin/yaml-lint',
        twig: 'Gabarits Twig avec bin/console lint:twig',
        composer: 'composer.json et composer.lock',
        eslint: 'L’ESLint du projet et sa configuration',
      },
    }
  : {
      files: ['changed file', 'changed files'],
      problems: ['problem', 'problems'],
      checks: ['check', 'checks'],
      now: 'just now',
      allPass: 'All checks pass',
      couldNotRun: (labels) => `${list(labels)} could not run`,
      checking: (files) => `Checking ${files}…`,
      previous: 'The results below are from the previous run.',
      problemsIn: (problems, checks) => `${problems} in ${checks}`,
      runAgain: 'Run again',
      fix: 'Ask the agent to fix',
      fixSome: (k) => `Ask the agent to fix ${k}`,
      fixSomeTitle: (k) => (k === 1 ? 'Only the problem shown' : `Only the ${k} problems shown`),
      inserted: (problems) => `Added to your message: ${problems} for the agent to fix.`,
      stale: 'The results changed: check them, then ask again.',
      noProblem: (files) => `No problem in ${files}`,
      passed: (labels, when) => `${list(labels)} passed ${when}.`,
      checkingTitle: 'Checking the changed files…',
      checkingText: 'Each check runs in Docker, without network, with the project’s own config. The first run of a PHP version downloads its image.',
      never: 'No check for this agent yet',
      neverText: 'They run at the end of each of its turns when it changed files, on those files only, in Docker.',
      runNow: 'Run checks now',
      off: 'Automatic checks are off',
      offText: 'Nothing runs at the end of this agent’s turns. Run them now, or turn them back on for every agent.',
      turnOn: 'Turn on',
      noFiles: 'No changed file',
      noFilesText: (when) => `Nothing differs from the main branch in this agent’s folder, committed or not. Checked ${when}.`,
      nothing: 'No check applies',
      nothingText: (n, when) => `${n === 1 ? 'The changed file is not' : `None of the ${n} changed files is`} PHP, YAML, Twig, Composer or JavaScript. Checked ${when}.`,
      cantStart: 'Checks could not start',
      nothingChecked: 'Nothing was checked.',
      tryAgain: 'Try again',
      tagsLabel: 'Checks of this run',
      tagPassed: (label) => `${label} passed`,
      notUsed: 'Not used by this project',
      failed: 'could not run',
      showOnly: (label, what) => `${label}, ${what}. Show only this check`,
      filter: 'Filter by file or message',
      filterLabel: 'Filter problems',
      noMatch: 'No problem matches the filter.',
      clear: 'Clear filters',
      stopped: 'The tool stopped before giving a result. What it said:',
      wholeProject: 'Whole project',
      open: 'Open in the editor',
      openWhere: (where) => `Open ${where} in the editor`,
      pillPassed: 'Passed',
      pillFailed: 'Could not run',
      pillUnused: 'Not used',
      image: 'Docker image',
      show: 'Show',
      tabProblems: 'Problems',
      tabChecks: 'Checks',
      views: 'Checks views',
      phpFrom: { lando: (v) => `PHP ${v} comes from .lando.yml`, composer: (v) => `PHP ${v} comes from composer.json`, default: (v) => `Neither .lando.yml nor composer.json gives a version: PHP ${v}`, setting: () => 'The PHP image is the one set in the settings' },
      lando: '; Docker already has Lando’s image of that version. ',
      download: (image) => `; the first run downloads ${image}. `,
      how: 'Each check runs in a container without network, with the project’s own config, as you. The files: what the branch changed since it left the main branch, plus what is not committed.',
      auto: 'Check at the end of each agent turn',
      autoHint: 'Only when the agent changed something since the last check.',
      what: {
        lint: 'Syntax of the changed PHP files',
        phpstan: 'Static analysis with the project’s PHPStan config',
        cs: 'Code style with the project’s PHP-CS-Fixer config',
        yaml: 'YAML files with vendor/bin/yaml-lint',
        twig: 'Twig templates with bin/console lint:twig',
        composer: 'composer.json and composer.lock',
        eslint: 'The project’s ESLint and config',
      },
    }

const ICONS = {
  update: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 4v5h-5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/>',
  jump: '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
  message: '<path d="M5 5h14v10H10l-5 4z"/>',
  file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  spin: '<circle cx="12" cy="12" r="9" opacity="0.25"/><path d="M21 12a9 9 0 0 0-9-9"/>',
}

function icon(name, size = 14) {
  const t = document.createElement('template')
  t.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${name === 'spin' ? ' class="spin"' : ''}>${ICONS[name]}</svg>`
  return t.content.firstChild
}

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else if (k in el && !k.startsWith('aria')) el[k] = v
    else el.setAttribute(k, v)
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false))
  return el
}

function when(at) {
  const minutes = Math.round((at - Date.now()) / 60000)
  if (minutes > -1) return T.now
  if (minutes > -60) return relative.format(minutes, 'minute')
  if (minutes > -1440) return relative.format(Math.round(minutes / 60), 'hour')
  return new Date(at).toLocaleString(lang)
}

const state = { agent: null, run: null, auto: true, running: false, error: '', note: null, tab: 'problems', filter: new Set(), query: '' }
let noteTimer = 0

const count = (run) => (run ? run.outcomes.reduce((n, o) => n + o.problems.length, 0) : 0)
const shown = (run) => run.outcomes.filter((o) => o.status !== 'Skipped')
const by = (run, status) => (run ? run.outcomes.filter((o) => o.status === status) : [])
const labels = (outcomes) => outcomes.map((o) => o.label)
const quiet = (run) => !count(run) && !by(run, 'Failed').length

function rerun() {
  state.running = true
  state.error = ''
  render()
  send('run')
}

const filtering = () => state.tab === 'problems' && (state.filter.size > 0 || state.query.trim() !== '')

function visible(run) {
  const q = state.query.trim().toLowerCase()
  return [...by(run, 'Problems'), ...by(run, 'Failed')]
    .filter((o) => !state.filter.size || state.filter.has(o.id))
    .map((o) => ({ ...o, problems: o.problems.flatMap((p, i) => (!q || `${p.file} ${p.message}`.toLowerCase().includes(q) ? [{ ...p, key: `${o.id}:${i}` }] : [])) }))
    .filter((o) => (o.status === 'Failed' ? !q || `${o.label} ${o.note}`.toLowerCase().includes(q) : o.problems.length))
}

const shownKeys = (run) => visible(run).flatMap((o) => o.problems.map((p) => p.key))

function fix() {
  send('fix', { sig: state.run.sig, ...(filtering() ? { only: shownKeys(state.run) } : {}) })
}

function openFile(p) {
  send('open', { file: p.file, line: p.line })
}

function setNote(note) {
  state.note = note
  render()
  clearTimeout(noteTimer)
  noteTimer = setTimeout(() => {
    state.note = null
    render()
  }, 4000)
}

function setAuto(on) {
  squadron.setOption('auto', on)
  state.auto = on
  render()
}

function show(id) {
  state.tab = 'problems'
  state.filter.clear()
  state.query = ''
  render()
  document.getElementById('g-' + id)?.scrollIntoView({ block: 'start' })
}

function runButton(label = T.runAgain) {
  return h('button', { disabled: state.running || !state.agent, onclick: rerun }, icon('update'), label)
}

const hasResults = (run) => run && run.files > 0 && shown(run).length > 0

function summary() {
  const run = state.run
  const n = count(run)
  const failed = by(run, 'Failed')
  const meta = `${plural(run.files, T.files)} · ${when(run.at)}`
  let mark = h('div', { className: 'mark ok' }, icon('check', 16))
  let title = T.allPass
  let detail = [meta, failed.length > 0 && h('span', { className: 'err' }, ` · ${T.couldNotRun(labels(failed))}`)]
  if (state.running) {
    mark = h('div', { className: 'mark' }, icon('spin', 16))
    title = T.checking(plural(run.files, T.files))
    detail = T.previous
  } else if (n > 0) {
    mark = h('div', { className: 'mark err' }, icon('alert', 16))
    title = T.problemsIn(plural(n, T.problems), plural(by(run, 'Problems').length, T.checks))
  } else if (failed.length) {
    mark = h('div', { className: 'mark err' }, icon('alert', 16))
    title = T.couldNotRun(labels(failed))
    detail = meta
  }
  return [
    h('header', { className: 'summary' }, mark, h('div', { className: 't' }, h('h1', {}, title), h('p', {}, detail)), h('div', { className: 'actions' }, runButton(), n > 0 && fixButton())),
    state.note && h('p', { className: 'note' + (state.note.error ? ' err' : ''), role: state.note.error ? 'alert' : 'status' }, icon(state.note.error ? 'alert' : 'check'), state.note.text),
  ]
}

function fixButton() {
  if (!filtering()) return h('button', { className: 'primary', disabled: state.running, onclick: fix }, icon('message'), T.fix)
  const k = shownKeys(state.run).length
  return k > 0 && h('button', { className: 'primary', disabled: state.running, title: T.fixSomeTitle(k), onclick: fix }, icon('message'), T.fixSome(k))
}

function empty(markIcon, title, text, ...actions) {
  return h('section', { className: 'empty' }, h('div', { className: 'mark' }, icon(markIcon, 20)), h('h2', {}, title), h('p', {}, text), h('div', { className: 'actions' }, actions))
}

function place(p) {
  if (!p.file) return h('span', { className: 'loc nofile' }, T.wholeProject)
  const where = p.line ? `${p.file}:${p.line}` : p.file
  return h('button', { className: 'loc', title: T.open, 'aria-label': T.openWhere(where), onclick: () => openFile(p) }, icon('jump', 12), where)
}

const ORDER = { Problems: 0, Failed: 1, Ok: 2, Skipped: 3 }
const sorted = (run) => [...run.outcomes].sort((a, b) => ORDER[a.status] - ORDER[b.status])

function toggleFilter(id) {
  state.filter.has(id) ? state.filter.delete(id) : state.filter.add(id)
  render()
}

function clearFilters() {
  state.filter.clear()
  state.query = ''
  render()
}

function tag(o) {
  const n = o.problems.length
  if (o.status === 'Ok') return h('span', { className: 'tag ok', title: T.tagPassed(o.label) }, o.label, icon('check', 12))
  if (o.status === 'Skipped') return h('span', { className: 'tag off', title: T.notUsed }, o.label, h('span', { className: 'v' }, '–'))
  const what = o.status === 'Problems' ? plural(n, T.problems) : T.failed
  return h(
    'button',
    { className: 'tag ' + (o.status === 'Problems' ? 'err' : 'fail'), 'aria-pressed': String(state.filter.has(o.id)), 'aria-label': T.showOnly(o.label, what), onclick: () => toggleFilter(o.id) },
    o.label,
    h('span', { className: 'v' }, o.status === 'Problems' ? n : '!'),
  )
}

function search() {
  return h(
    'div',
    { className: 'search' },
    icon('search'),
    h('input', { id: 'q', type: 'search', placeholder: T.filter, 'aria-label': T.filterLabel, value: state.query, oninput: (e) => ((state.query = e.target.value), render()) }),
  )
}

function problemsTab(run) {
  const tags = h('div', { className: 'tags', role: 'group', 'aria-label': T.tagsLabel }, sorted(run).map(tag))
  if (quiet(run)) return [tags, empty('check', T.noProblem(plural(run.files, T.files)), T.passed(labels(shown(run)), when(run.at)), runButton())]
  const groups = visible(run)
  if (!groups.length) return [tags, h('div', { className: 'nomatch' }, h('span', {}, T.noMatch), h('button', { className: 'sm', onclick: clearFilters }, T.clear))]
  return [
    tags,
    groups.map((o) =>
      h(
        'section',
        { className: 'group', id: 'g-' + o.id, 'aria-label': o.label },
        o.status === 'Failed'
          ? [
              h('h2', { className: 'label err' }, o.label, h('span', { className: 'n err' }, T.failed)),
              h('div', { className: 'list failed' }, h('div', { className: 'row' }, h('div', { className: 'msg' }, T.stopped), h('pre', {}, o.note))),
            ]
          : [
              h('h2', { className: 'label' }, o.label, h('span', { className: 'n err' }, o.problems.length)),
              h(
                'ul',
                { className: 'list' },
                o.problems.map((p) => h('li', { className: 'row' }, h('div', { className: 'msg' }, p.message), place(p))),
              ),
            ],
      ),
    ),
  ]
}

function pill(o) {
  if (o.status === 'Ok') return h('span', { className: 'pill ok' }, T.pillPassed)
  if (o.status === 'Problems') return h('span', { className: 'pill err' }, plural(o.problems.length, T.problems))
  if (o.status === 'Failed') return h('span', { className: 'pill fail' }, T.pillFailed)
  return h('span', { className: 'pill off' }, T.pillUnused)
}

function how(run) {
  const php = run.php
  if (!php || !run.outcomes.some((o) => o.status !== 'Skipped' && o.image === php.image)) return h('p', { className: 'how' }, T.how)
  const from = T.phpFrom[php.from] ?? T.phpFrom.default
  const tail = php.from === 'setting' ? '. ' : php.image.startsWith('devwithlando/') ? T.lando : T.download(php.image)
  return h('p', { className: 'how' }, from(php.version), tail, T.how)
}

function checksTab(run) {
  return [
    h(
      'ul',
      { className: 'list', 'aria-label': T.tabChecks },
      sorted(run).map((o) =>
        h(
          'li',
          { className: 'row check' + (o.status === 'Skipped' ? ' skipped' : '') },
          pill(o),
          h('div', { className: 'what' }, h('strong', {}, o.label), h('span', {}, T.what[o.id] ?? '')),
          o.image && o.status !== 'Skipped' ? h('code', { className: 'chip', title: T.image }, o.image) : h('span'),
          o.status === 'Problems' || o.status === 'Failed' ? h('button', { className: 'ghost sm', onclick: () => show(o.id) }, T.show) : h('span'),
        ),
      ),
    ),
    how(run),
    autoOption(),
  ]
}

function autoOption() {
  return h(
    'div',
    { className: 'option' },
    h('div', { className: 't' }, h('label', { htmlFor: 'auto' }, T.auto), h('span', {}, T.autoHint)),
    h('button', { id: 'auto', className: 'switch', role: 'switch', 'aria-checked': String(state.auto), onclick: () => setAuto(!state.auto) }),
  )
}

function content() {
  const run = state.run
  if (state.error)
    return [
      h('div', { className: 'alert', role: 'alert' }, icon('alert', 16), h('div', {}, h('strong', {}, T.cantStart), h('p', {}, `${state.error} ${T.nothingChecked}`))),
      h('div', { className: 'actions after' }, runButton(T.tryAgain)),
    ]
  if (!hasResults(run)) {
    const runNow = h('button', { className: 'primary', disabled: !state.agent || state.running, onclick: rerun }, icon('update'), T.runNow)
    if (state.running) return empty('spin', T.checkingTitle, T.checkingText)
    if (!run) return state.auto ? empty('clock', T.never, T.neverText, runNow) : empty('clock', T.off, T.offText, h('button', { onclick: () => setAuto(true) }, T.turnOn), runNow)
    if (!run.files) return empty('file', T.noFiles, T.noFilesText(when(run.at)), runButton())
    return empty('file', T.nothing, T.nothingText(run.files, when(run.at)), runButton())
  }
  const n = count(run)
  const tabs = [
    ['problems', T.tabProblems, n, n > 0],
    ['checks', T.tabChecks, run.outcomes.length, false],
  ]
  return [
    h(
      'nav',
      { className: 'tabs', role: 'tablist', 'aria-label': T.views },
      tabs.map(([id, label, num, bad]) =>
        h(
          'button',
          { className: 'tab', role: 'tab', id: 'tab-' + id, 'aria-selected': String(state.tab === id), 'aria-controls': 'panel', onclick: () => ((state.tab = id), render()) },
          label,
          h('span', { className: 'n' + (bad ? ' err' : '') }, num),
        ),
      ),
      state.tab === 'problems' && n > 0 && search(),
    ),
    h('div', { className: 'body', id: 'panel', role: 'tabpanel', 'aria-labelledby': 'tab-' + state.tab, 'aria-busy': String(state.running) }, state.tab === 'problems' ? problemsTab(run) : checksTab(run)),
  ]
}

function render() {
  const active = document.activeElement
  const focused = active?.id
  const caret = focused === 'q' ? active.selectionStart : null
  const top = hasResults(state.run) && !state.error ? summary() : []
  document.getElementById('app').replaceChildren(...top.filter(Boolean), ...[content()].flat().filter(Boolean))
  if (focused) document.getElementById(focused)?.focus()
  if (caret !== null) document.getElementById('q')?.setSelectionRange(caret, caret)
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || (!state.filter.size && !state.query)) return
  clearFilters()
})

squadron.options((values) => {
  state.auto = values.auto !== false
  render()
})

squadron.on((msg) => {
  if (!msg || (msg.to !== me && msg.to !== '*')) return
  if (msg.agent && state.agent && msg.agent !== state.agent) return
  switch (msg.type) {
    case 'init':
      Object.assign(state, { agent: msg.agent, run: msg.run, auto: msg.auto !== false })
      state.tab = msg.run && quiet(msg.run) ? 'checks' : 'problems'
      return render()
    case 'running':
      state.running = true
      return render()
    case 'result':
      Object.assign(state, { running: false, run: msg.run, error: '' })
      state.filter = new Set([...state.filter].filter((id) => msg.run.outcomes.some((o) => o.id === id && (o.status === 'Problems' || o.status === 'Failed'))))
      state.tab = quiet(msg.run) ? 'checks' : 'problems'
      return render()
    case 'done':
      state.running = false
      return render()
    case 'inserted':
      return setNote({ text: T.inserted(plural(msg.count, T.problems)) })
    case 'stale':
      return setNote({ error: true, text: T.stale })
    case 'error':
      if (msg.request && msg.request !== 'run') return setNote({ error: true, text: msg.message })
      Object.assign(state, { running: false, error: msg.message })
      return render()
  }
})

render()
send('ready')
