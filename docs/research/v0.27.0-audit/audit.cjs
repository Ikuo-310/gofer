#!/usr/bin/env node
// Produce review evidence from committed objects without changing localization assets.
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const {createHash} = require('node:crypto')
const {writeFileSync} = require('node:fs')
const {join} = require('node:path')

const [unresolvedTarget, unresolvedTranslation, unresolvedResearch, output = '.'] = process.argv.slice(2)
assert(unresolvedTarget && unresolvedTranslation && unresolvedResearch,
  'Usage: node audit.cjs <target> <translation> <research> [output-directory]')
const git = (...args) => execFileSync('git', args, {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024}).trimEnd()
const commit = ref => git('rev-parse', '--verify', ref + '^{commit}')
const target = commit(unresolvedTarget)
const translation = commit(unresolvedTranslation)
const research = commit(unresolvedResearch)
const researchPath = 'docs/research/'
const locales = 'internal/i18n/locales/'
const read = (ref, path) => git('show', ref + ':' + path)
const readJSON = (ref, path) => JSON.parse(read(ref, path))
const progress = readJSON(research, researchPath + 'translation-progress.json')
const baseline = progress.source.commit
assert.equal(commit(progress.source.tag), baseline)
const stat = key => progress.entries[key]?.status ?? progress.default_status
const sha = value => createHash('sha256').update(value).digest('hex')
const bag = values => values.reduce((acc, value) => {
  acc[value] = (acc[value] ?? 0) + 1
  return acc
}, Object.create(null))
const sorted = coll => [...coll].sort()
const has = (catalog, key) => Object.hasOwn(catalog, key)
const placeholders = value => sorted((value ?? '').match(/\{[a-zA-Z_]+\}/g) ?? [])
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b)

function catalog(ref, file) {
  const source = read(ref, locales + file)
  const entries = Object.entries(JSON.parse(source))
  // Catalogs at these pins use one top-level string pair per line. Fail if the
  // format changes so duplicate detection cannot silently omit new records.
  const lines = source.split(/\r?\n/).slice(1, -1)
  const keys = lines.map(line => {
    const match = line.match(/^\s*("(?:[^"\\]|\\.)*"):\s*("(?:[^"\\]|\\.)*"),?\s*$/)
    assert(match, file + ': unexpected catalog layout: ' + line)
    return JSON.parse(match[1])
  })
  for (const [, value] of entries) assert(typeof value === 'string' && value.trim())
  assert.deepEqual(sorted(new Set(keys)), sorted(entries.map(([key]) => key)))
  const duplicates = Object.fromEntries(Object.entries(bag(keys)).filter(([, count]) => count > 1))
  for (const key of Object.keys(duplicates)) {
    const values = lines.filter((line, index) => keys[index] === key)
      .map(line => JSON.parse(line.trim().replace(/,$/, '').replace(/^"(?:[^"\\]|\\.)*":\s*/, '')))
    assert(values.every(value => value === values[0]), file + ': conflicting duplicate ' + key)
  }
  return {values: Object.fromEntries(entries), duplicates}
}

const oldCatalog = catalog(baseline, 'en.json')
const newCatalog = catalog(target, 'en.json')
const old = oldCatalog.values
const next = newCatalog.values
const ja = catalog(translation, 'ja.json')
assert.deepEqual(ja.duplicates, {})
assert.deepEqual(old, catalog(translation, 'en.json').values)
assert.deepEqual(sorted(Object.keys(old)), sorted(Object.keys(ja.values)))
const digest = values => sha(sorted(Object.keys(values)).map(key => JSON.stringify([key, values[key]])).join('\n'))
assert.equal(digest(old), progress.source.catalog_sha256)
for (const [key, entry] of Object.entries(progress.entries)) {
  assert.equal(sha(old[key]), entry.source_sha256, key)
  assert.equal(sha(ja.values[key]), entry.translation_sha256, key)
}

const memberships = new Map()
const scopeFiles = []
function addScope(key, membership) {
  assert(has(old, key), key)
  const list = memberships.get(key) ?? []
  list.push(membership)
  memberships.set(key, list)
}

for (const name of git('ls-tree', '-r', '--name-only', research, researchPath).split(/\r?\n/)
  .filter(name => /\/P7(A\d+|[BC])_SCOPE\.json$/.test(name))) {
  scopeFiles.push(name)
  const scope = readJSON(research, name)
  const stage = name.includes('/P7A') ? 'A' : name.includes('/P7B') ? 'B' : 'C'
  const groups = new Map(scope.groups.map(group => [group.id, group.keys]))
  const groupOf = new Map(scope.groups.flatMap(group => group.keys.map(key => [key, group.id])))
  const assigned = new Set()
  for (const batch of scope.batches ?? scope.proposed_batches) {
    const keys = batch.keys ?? (batch.group_ids ?? batch.groups).flatMap(id => groups.get(id))
    for (const key of keys) {
      assert(groupOf.has(key) && !assigned.has(key), key)
      assigned.add(key)
      addScope(key, {stage, batch: batch.id, group: groupOf.get(key)})
    }
  }
  const expected = scope.entries.filter(entry => (entry.decision ?? entry.stage) === stage).map(entry => entry.key)
  assert.deepEqual(sorted(assigned), sorted(expected), name)
  if (stage === 'C') {
    for (const entry of scope.entries.filter(entry => entry.decision === 'D')) {
      addScope(entry.key, {stage: 'D', batch: null, group: null})
    }
    for (const entry of scope.translated_review) {
      addScope(entry.key, {stage: 'separate_review', batch: entry.review_assignment.batch, group: null})
    }
  }
}

const a12 = researchPath + 'P7A12_SCOPE.md'
scopeFiles.push(a12)
let a12Count = 0
for (const match of read(research, a12).matchAll(/^\|\s*\x60([^\x60]+)\x60.*\|\s*A\s*\|\s*(P7A12-G\d+)\s*\|/gm)) {
  addScope(match[1], {stage: 'A', batch: 'P7-A12', group: match[2]})
  a12Count++
}
assert.equal(a12Count, 17)

const paths = ['*.go', '*.templ', '*.js', ':!*_templ.go', ':!*_test.go', ':!*.min.js', ':!vendor/**']
const keyLike = /(["'\x60])([a-zA-Z][a-zA-Z0-9_-]*(?:\.[a-zA-Z0-9_-]+)+\.?)\1/g
function references(ref, values) {
  const result = new Map()
  const dynamic = []
  // Git grep gives committed path and line number. String matches can be
  // arguments, map keys, data attributes or unrelated literals.
  for (const record of git('grep', '-I', '-n', '-E', '[[:alnum:]_]+[.][[:alnum:]_]+', ref, '--', ...paths).split(/\r?\n/)) {
    const [, path, line, source] = record.match(/^[^:]+:([^:]+):(\d+):(.*)$/) ?? []
    assert(path, record)
    const code = source.trim().replace(/\s+/g, ' ')
    const keys = new Set()
    for (const match of source.matchAll(keyLike)) {
      const key = match[2]
      if (has(values, key)) keys.add(key)
      if (/\b(?:goferTn|N|TranslateCount)\s*\(/.test(source)) {
        for (const suffix of ['.one', '.other']) if (has(values, key + suffix)) keys.add(key + suffix)
      }
      const suffix = source.slice(match.index + match[0].length)
      if ((key.endsWith('.') && /^\s*(?:\+|,)/.test(suffix)) ||
          (key.endsWith('_') && /^\s*\+/.test(suffix))) {
        dynamic.push({prefix: key, path, line: Number(line), code})
      }
    }
    for (const key of keys) {
      const rows = result.get(key) ?? []
      rows.push({path, line: Number(line), code})
      result.set(key, rows)
    }
  }
  return {result, dynamic}
}

const before = references(baseline, old)
const after = references(target, next)
const bySite = rows => sorted(rows.map(row => row.path + '\0' + row.code))
const byPath = rows => bag(rows.map(row => row.path))
const remaining = (left, right, signature) => {
  const counts = bag(right.map(signature))
  return left.filter(row => !counts[signature(row)] || (counts[signature(row)]--, false))
}
const site = row => row.path + '\0' + row.code
const dynamicSite = row => row.prefix + '\0' + site(row)
const dynamicAdded = remaining(after.dynamic, before.dynamic, dynamicSite)
const dynamicRemoved = remaining(before.dynamic, after.dynamic, dynamicSite)
const added = sorted(Object.keys(next).filter(key => !has(old, key)))
const removed = sorted(Object.keys(old).filter(key => !has(next, key)))
const oldBySource = new Map()
for (const key of sorted(Object.keys(old))) {
  const list = oldBySource.get(old[key]) ?? []
  list.push(key)
  oldBySource.set(old[key], list)
}
const diff = []
for (const key of sorted(new Set([...Object.keys(old), ...Object.keys(next)]))) {
  const previous = old[key] ?? null
  const current = next[key] ?? null
  const kind = previous === null ? 'added' : current === null ? 'removed' : previous !== current ? 'text_changed' : 'same_text'
  const left = before.result.get(key) ?? []
  const right = after.result.get(key) ?? []
  const refsChanged = !equal(bySite(left), bySite(right))
  const dynamicChanges = sorted(new Set([...dynamicAdded, ...dynamicRemoved]
    .map(row => row.prefix).filter(prefix => key.startsWith(prefix))))
  if (kind === 'same_text' && !refsChanged && !dynamicChanges.length) continue
  const matches = kind === 'added' || kind === 'text_changed' ? (oldBySource.get(current) ?? []).filter(other => other !== key) : []
  diff.push({
    key, kind, previous, current, status: previous === null ? null : stat(key),
    scope: memberships.get(key) ?? [],
    placeholdersBefore: placeholders(previous), placeholdersAfter: placeholders(current),
    storedHashes: progress.entries[key] ?? null,
    existingExactMatches: matches.map(other => ({key: other, status: stat(other), scope: memberships.get(other) ?? []})),
    exactReplacementCandidates: kind === 'removed' ? added.filter(other => next[other] === previous) : [],
    previousReferences: left.length, currentReferences: right.length,
    referenceClass: !refsChanged ? 'same' : equal(byPath(left), byPath(right)) ? 'changed_code_same_path_counts' : 'changed_path_counts',
    removedReferences: remaining(left, right, site),
    addedReferences: remaining(right, left, site),
    dynamicChanges,
  })
}

const changedPaths = git('diff', '--name-only', baseline, target).split(/\r?\n/)
const issueFile = researchPath + 'I18N_IMPLEMENTATION_ISSUES.md'
const issues = read(research, issueFile).split(/^## /m).flatMap(section => {
  const match = section.match(/^(I18N-\d{3}) ([^\r\n]+)\r?\n([\s\S]*)$/)
  return match ? [match] : []
})
  .map(([, id, title, body]) => {
    const recordedPaths = sorted(new Set([...body.matchAll(/(?:internal\/|assets\/|components\/|scripts\/)[a-zA-Z0-9_./-]+\.(?:go|templ|js|cjs|css)\b/g)].map(match => match[0])))
    return {id, title, recordedPaths, directlyChangedPaths: recordedPaths.filter(path => changedPaths.includes(path))}
  })

const scopes = {}
for (const stage of ['A', 'B', 'C', 'D', 'separate_review']) {
  const assigned = [...memberships].flatMap(([key, list]) => list.filter(item => item.stage === stage).map(item => ({key, ...item})))
  const keys = new Set(assigned.map(item => item.key))
  const impacts = diff.filter(row => keys.has(row.key))
  scopes[stage] = {
    keys: keys.size,
    groups: new Set(assigned.filter(item => item.group).map(item => item.batch + '/' + item.group)).size,
    batches: new Set(assigned.map(item => item.batch).filter(Boolean)).size,
    statuses: bag([...keys].map(stat)),
    impact: bag(impacts.map(row => row.kind)),
    impactByStatus: Object.fromEntries(['removed', 'text_changed', 'same_text'].map(kind => [
      kind, bag(impacts.filter(row => row.kind === kind).map(row => row.status)),
    ])),
    impactedBatches: Object.fromEntries(['removed', 'text_changed', 'same_text'].map(kind => [
      kind, sorted(new Set(impacts.filter(row => row.kind === kind).flatMap(row => row.scope
        .filter(item => item.stage === stage).map(item => item.batch).filter(Boolean)))),
    ])),
  }
}

const sourceFiles = [
  [baseline, locales + 'en.json'], [target, locales + 'en.json'],
  [translation, locales + 'ja.json'], [translation, 'internal/i18n/GLOSSARY-ja.md'],
  ...[...scopeFiles, issueFile, 'scripts/translation-progress.cjs',
    ...['JA_WORKFLOW.md', 'JA_TRANSLATION_GUIDELINES.md', 'JA_LOCALIZATION.md', 'translation-progress.json']
      .map(file => researchPath + file)].map(file => [research, file]),
]
const catalogCoverage = ref => git('ls-tree', '-r', '--name-only', ref, locales)
  .split(/\r?\n/).map(path => {
    const entries = Object.keys(readJSON(ref, path))
    return {path, keys: entries.length}
  })
const summary = {
  baseline, target, translation, research,
  inputBlobs: sourceFiles.map(([ref, path]) => ({commit: ref, path, blob: git('rev-parse', ref + ':' + path)})),
  english: {
    before: Object.keys(old).length, after: Object.keys(next).length,
    duplicatesBefore: oldCatalog.duplicates, duplicatesAfter: newCatalog.duplicates,
    digestBefore: digest(old), digestAfter: digest(next),
    sameText: Object.keys(old).length - removed.length - diff.filter(row => row.kind === 'text_changed').length,
  },
  catalogCoverage: {before: catalogCoverage(baseline), after: catalogCoverage(target)},
  statuses: bag(Object.keys(old).map(stat)),
  verifiedHashes: Object.keys(progress.entries).length * 2,
  totalByKind: bag(diff.map(row => row.kind)),
  byStatus: Object.fromEntries(['added', 'removed', 'text_changed', 'same_text'].map(kind => [
    kind, bag(diff.filter(row => row.kind === kind).map(row => row.status ?? 'new')),
  ])),
  changedPlaceholders: diff.filter(row => row.kind === 'text_changed' && !equal(row.placeholdersBefore, row.placeholdersAfter)).map(row => row.key),
  addedOrRemovedPlural: diff.filter(row => ['added', 'removed'].includes(row.kind) && /\.(one|other)$/.test(row.key)).map(row => row.key),
  newByPrefix: bag(added.map(key => key.split('.').slice(0, key.startsWith('js.') || key.startsWith('server.') ? 2 : 1).join('.'))),
  addedWithExactOldSource: diff.filter(row => row.kind === 'added' && row.existingExactMatches.length).length,
  addedWithExactOldScopeMember: diff.filter(row => row.kind === 'added' && row.existingExactMatches.some(other => other.scope.length)).length,
  exactRemovedReplacementCandidates: diff.filter(row => row.exactReplacementCandidates.length).length,
  sameTextByReferenceClass: bag(diff.filter(row => row.kind === 'same_text').map(row => row.referenceClass)),
  scopeOverlaps: [...memberships].filter(([, list]) => list.length > 1).map(([key, memberships]) => ({key, memberships})),
  scopes, dynamicAdded, dynamicRemoved, issues,
}
writeFileSync(join(output, 'summary.json'), JSON.stringify(summary, null, 2) + '\n')
writeFileSync(join(output, 'keys.jsonl'), diff.map(row => JSON.stringify(row)).join('\n') + '\n')
