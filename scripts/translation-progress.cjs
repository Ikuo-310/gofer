#!/usr/bin/env node
'use strict'

const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const {execFileSync} = require('node:child_process')

const dataPath = path.resolve(__dirname, '..', 'docs', 'research', 'translation-progress.json')
const defaultRepo = path.resolve(__dirname, '..', '..', 'Gofer')
const statuses = new Set(['untranslated', 'translated', 'reviewed', 'intentional_english', 'context_needed'])

function parseArgs(argv) {
  const positional = []
  const options = {}
  for (let i = 0; i < argv.length; i++) {
    const value = argv[i]
    if (!value.startsWith('--')) { positional.push(value); continue }
    const name = value.slice(2)
    if (!['repo', 'data', 'status', 'keys-file', 'reason', 'catalog'].includes(name)) throw new Error(`unknown option: ${value}`)
    if (i + 1 >= argv.length || argv[i + 1].startsWith('--')) throw new Error(`option ${value} needs a value`)
    options[name] = argv[++i]
  }
  return {positional, options}
}

function parseJSON(text, file, { allowLegacyEnglishDuplicate = false } = {}) {
  const parsed = JSON.parse(text)
  let index = 0
  const skipSpace = () => { while (/\s/.test(text[index] || '') && index < text.length) index++ }
  const readString = () => {
    const start = index++
    while (index < text.length) {
      if (text[index] === '\\') { index += 2; continue }
      if (text[index++] === '"') return JSON.parse(text.slice(start, index))
    }
    throw new Error(`${file}: unterminated JSON string`)
  }
  function value(parent) {
    skipSpace()
    if (text[index] === '"') return readString()
    if (text[index] === '{') {
      index++
      const object = Object.create(null)
      const counts = new Map()
      skipSpace()
      if (text[index] === '}') { index++; return object }
      while (index < text.length) {
        skipSpace()
        if (text[index] !== '"') throw new Error(`${file}: expected an object key`)
        const key = readString()
        skipSpace()
        if (text[index++] !== ':') throw new Error(`${file}: expected a colon after ${key}`)
        const child = value(`${parent}.${key}`)
        const count = counts.get(key) || 0
        const allowed = allowLegacyEnglishDuplicate && parent === '$' && key === 'contacts.avatar.title' && count === 1 && object[key] === child
        if (count && !allowed) throw new Error(`${file}: duplicate key ${key}`)
        counts.set(key, count + 1)
        object[key] = child
        skipSpace()
        const delimiter = text[index++]
        if (delimiter === '}') return object
        if (delimiter !== ',') throw new Error(`${file}: expected a comma or closing brace`)
      }
      throw new Error(`${file}: unterminated JSON object`)
    }
    if (text[index] === '[') {
      index++
      const array = []
      skipSpace()
      if (text[index] === ']') { index++; return array }
      while (index < text.length) {
        array.push(value(`${parent}[]`))
        skipSpace()
        const delimiter = text[index++]
        if (delimiter === ']') return array
        if (delimiter !== ',') throw new Error(`${file}: expected a comma or closing bracket`)
      }
      throw new Error(`${file}: unterminated JSON array`)
    }
    const rest = text.slice(index)
    const literal = /^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(rest)
    if (!literal) throw new Error(`${file}: invalid JSON value`)
    index += literal[0].length
    return JSON.parse(literal[0])
  }
  value('$')
  skipSpace()
  if (index !== text.length) throw new Error(`${file}: trailing JSON data`)
  return parsed
}

function loadJSON(file, options = {}) {
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
  return parseJSON(text, file, options)
}

function catalogFromText(text, label, options = {}) {
  const parsed = parseJSON(text.replace(/^\uFEFF/, ''), label, options)
  if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') throw new Error(`${label}: expected a flat JSON object`)
  for (const [key, value] of Object.entries(parsed)) {
    if (typeof value !== 'string') throw new Error(`${label}: ${key} must have a string value`)
    if (!value.trim()) throw new Error(`${label}: ${key} is empty`)
  }
  return parsed
}

function loadCatalog(file, options = {}) {
  return catalogFromText(fs.readFileSync(file, 'utf8'), file, options)
}

function placeholders(value) {
  return [...value.matchAll(/\{[a-zA-Z_]+\}/g)].map(match => match[0]).sort().join('\0')
}

function readState(file) {
  const state = loadJSON(file)
  if (!state || Array.isArray(state) || typeof state !== 'object') throw new Error(`${file}: progress data must be a JSON object`)
  return state
}

function getStatus(state, key) {
  return state.entries?.[key]?.status ?? state.default_status
}

function digest(value) {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex')
}

function catalogDigest(catalog) {
  const normalized = Object.keys(catalog).sort().map(key => JSON.stringify([key, catalog[key]])).join('\n')
  return digest(normalized)
}

function git(repo, ...args) {
  return execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 16 * 1024 * 1024}).trim()
}

function sourceCatalog(repo, source) {
  if (!/^v\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(source?.tag ?? '')) throw new Error('source.tag must be a release tag such as v0.26.0')
  if (!/^[0-9a-f]{40}$/.test(source?.commit ?? '')) throw new Error('source.commit must be a full 40-character SHA')
  let tagCommit
  try {
    tagCommit = git(repo, 'rev-parse', '--verify', `${source.tag}^{commit}`)
  } catch {
    throw new Error(`release tag ${source.tag} is not available in ${repo}`)
  }
  if (tagCommit !== source.commit) throw new Error(`source commit ${source.commit} is not the commit tagged ${source.tag} (tag points to ${tagCommit})`)
  let text
  try {
    text = git(repo, 'show', `${source.commit}:internal/i18n/locales/en.json`)
  } catch {
    throw new Error(`cannot read the English catalog from source commit ${source.commit}`)
  }
  return catalogFromText(text, `${source.tag}:internal/i18n/locales/en.json`, {allowLegacyEnglishDuplicate: true})
}

function validate(state, english, japanese, baseline) {
  const errors = []
  if (Object.keys(state).some(field => !['schema_version', 'source', 'default_status', 'entries'].includes(field))) errors.push('progress data has unknown root fields')
  if (!state.source || Object.keys(state.source).some(field => !['tag', 'commit', 'catalog_sha256'].includes(field))) errors.push('source must contain only tag, commit, and catalog_sha256')
  if (state.schema_version !== 2) errors.push(`schema_version is ${state.schema_version}; run the explicit migrate command`)
  if (!statuses.has(state.default_status)) errors.push(`invalid default_status: ${state.default_status}`)
  if (state.default_status !== 'untranslated') errors.push('default_status must remain untranslated')
  const baselineDigest = catalogDigest(baseline)
  if (catalogDigest(english) !== baselineDigest) errors.push(`en.json does not match the source catalog at ${state.source.tag} (${state.source.commit}); verify and update source metadata`)
  if (state.source?.catalog_sha256 !== baselineDigest) errors.push(`source.catalog_sha256 does not match ${state.source.tag} English catalog`)
  const enKeys = Object.keys(english)
  const jaKeys = Object.keys(japanese)
  const enSet = new Set(enKeys)
  for (const key of enKeys) {
    if (!Object.hasOwn(japanese, key)) errors.push(`ja.json missing key: ${key}`)
    if (typeof japanese[key] !== 'string' || japanese[key].trim() === '') errors.push(`ja.json empty or non-string value: ${key}`)
    if (Object.hasOwn(japanese, key) && placeholders(english[key]) !== placeholders(japanese[key])) errors.push(`placeholder mismatch: ${key}`)
  }
  for (const key of jaKeys) if (!enSet.has(key)) errors.push(`ja.json extra key: ${key}`)
  const entries = state.entries && !Array.isArray(state.entries) && typeof state.entries === 'object' ? state.entries : {}
  for (const [key, entry] of Object.entries(entries)) {
    if (!enSet.has(key)) { errors.push(`progress entry is not an English key: ${key}`); continue }
    if (!Object.hasOwn(japanese, key)) continue
    if (!statuses.has(entry?.status)) errors.push(`invalid status for ${key}: ${entry?.status}`)
    if (entry?.status === 'untranslated') errors.push(`untranslated is the default and must not be recorded as an exception: ${key}`)
    if (entry?.status === 'intentional_english' && !entry.reason?.trim()) errors.push(`intentional_english requires a reason: ${key}`)
    if (entry && Object.keys(entry).some(field => !['status', 'reason', 'source_sha256', 'translation_sha256'].includes(field))) errors.push(`unknown progress fields for ${key}`)
    if (['translated', 'reviewed', 'intentional_english'].includes(entry?.status)) {
      if (!/^[0-9a-f]{64}$/.test(entry.source_sha256 ?? '') || !/^[0-9a-f]{64}$/.test(entry.translation_sha256 ?? '')) {
        errors.push(`completed state for ${key} needs source_sha256 and translation_sha256; explicitly refresh its state`)
        continue
      }
      if (entry.source_sha256 !== digest(english[key])) errors.push(`source text changed for ${key}; recheck meaning and usage context before restoring a completed state`)
      if (entry.translation_sha256 !== digest(japanese[key])) errors.push(`Japanese text changed after ${entry.status} state for ${key}; explicitly mark it translated or review it again`)
      if (entry.status === 'intentional_english' && japanese[key] !== english[key]) errors.push(`intentional English value differs from the source for ${key}`)
    } else if (entry && (entry.source_sha256 || entry.translation_sha256)) {
      errors.push(`non-completed state for ${key} must not retain completion hashes`)
    }
  }
  if (!state.entries || Array.isArray(state.entries) || typeof state.entries !== 'object') errors.push('entries must be an object')
  if (japanese['language.native_name'] !== '日本語') errors.push('ja.json language.native_name must be 日本語')
  if (japanese['language.name.ja'] !== '日本語') errors.push('ja.json language.name.ja must be 日本語')
  return {keys: enKeys, errors}
}

function catalogs(repo) {
  return {
    en: loadCatalog(path.join(repo, 'internal', 'i18n', 'locales', 'en.json'), { allowLegacyEnglishDuplicate: true }),
    ja: loadCatalog(path.join(repo, 'internal', 'i18n', 'locales', 'ja.json')),
  }
}

function report(keys, state, errors) {
  const totals = Object.fromEntries([...statuses].map(status => [status, 0]))
  const areas = new Map()
  for (const key of keys) {
    const status = getStatus(state, key)
    totals[status] = (totals[status] ?? 0) + 1
    const area = key.split('.')[0]
    if (!areas.has(area)) areas.set(area, Object.fromEntries([...statuses].map(item => [item, 0])))
    areas.get(area)[status]++
  }
  console.log(`Source: ${state.source.tag} (${state.source.commit})`)
  console.log(`Total keys: ${keys.length}`)
  console.log('Status totals:')
  for (const [status, count] of Object.entries(totals)) console.log(`  ${status}: ${count}`)
  console.log('By key prefix:')
  for (const [area, counts] of [...areas].sort(([a], [b]) => a.localeCompare(b))) {
    console.log(`  ${area}: ${Object.entries(counts).map(([status, count]) => `${status}=${count}`).join(' ')}`)
  }
  if (errors.length) {
    console.log('Integrity issues:')
    for (const error of errors) console.log(`  ${error}`)
    process.exitCode = 1
  }
}

function writeState(file, state) {
  const temporary = path.join(path.dirname(file), `.${path.basename(file)}.${process.pid}.${crypto.randomBytes(6).toString('hex')}.tmp`)
  let fd
  try {
    fd = fs.openSync(temporary, 'wx')
    fs.writeFileSync(fd, `${JSON.stringify(state, null, 2)}\n`, 'utf8')
    fs.fsyncSync(fd)
    fs.closeSync(fd)
    fd = undefined
    fs.renameSync(temporary, file)
  } catch (error) {
    if (fd !== undefined) fs.closeSync(fd)
    try { fs.rmSync(temporary, {force: true}) } catch {}
    throw error
  }
}

function migration(repo, file, state) {
  if (state.schema_version !== 1) throw new Error(`only schema_version 1 can be migrated (found ${state.schema_version})`)
  const {en, ja} = catalogs(repo)
  const baseline = sourceCatalog(repo, state.source)
  if (catalogDigest(en) !== catalogDigest(baseline)) throw new Error('current en.json does not match the recorded source commit; migration was not written')
  if (Object.keys(en).length !== Object.keys(ja).length || Object.keys(en).some(key => !Object.hasOwn(ja, key))) {
    throw new Error('ja.json keys do not match en.json; migration was not written')
  }
  const entries = {}
  for (const [key, oldEntry] of Object.entries(state.entries || {})) {
    const status = oldEntry?.status
    if (!statuses.has(status)) throw new Error(`invalid legacy status for ${key}; migration was not written`)
    if (!Object.hasOwn(en, key)) throw new Error(`legacy progress entry is not an English key: ${key}; migration was not written`)
    if (status === 'untranslated') continue
    if (status === 'intentional_english' && !oldEntry.reason?.trim()) throw new Error(`intentional_english requires a reason: ${key}; migration was not written`)
    if (['translated', 'reviewed', 'intentional_english'].includes(status)) {
      entries[key] = {status, source_sha256: digest(en[key]), translation_sha256: digest(ja[key]), ...(status === 'intentional_english' ? {reason: oldEntry.reason} : {})}
    } else {
      entries[key] = {status, ...(oldEntry.reason ? {reason: oldEntry.reason} : {})}
    }
  }
  return {schema_version: 2, source: {...state.source, catalog_sha256: catalogDigest(baseline)}, default_status: 'untranslated', entries}
}

function setEntries(repo, state, en, ja, file, keys, status, reason) {
  if (!statuses.has(status)) throw new Error(`unknown status: ${status}`)
  if (!keys.length) throw new Error('no keys were supplied')
  if (new Set(keys).size !== keys.length) throw new Error('duplicate keys in update; no changes were written')
  for (const key of keys) {
    if (!Object.hasOwn(en, key)) throw new Error(`unknown key: ${key}; no changes were written`)
    if (!Object.hasOwn(ja, key)) throw new Error(`ja.json is missing ${key}; no changes were written`)
  }
  if (status === 'intentional_english' && !reason?.trim()) throw new Error('intentional_english requires a reason; no changes were written')
  const entries = structuredClone(state.entries)
  for (const key of keys) {
    if (status === state.default_status) {
      delete entries[key]
    } else if (['translated', 'reviewed', 'intentional_english'].includes(status)) {
      if (status === 'intentional_english' && ja[key] !== en[key]) throw new Error(`ja.json value for ${key} is not English; no changes were written`)
      entries[key] = {
        status,
        source_sha256: digest(en[key]),
        translation_sha256: digest(ja[key]),
        ...(status === 'intentional_english' ? {reason: reason.trim()} : {}),
      }
    } else {
      entries[key] = {status, ...(reason?.trim() ? {reason: reason.trim()} : {})}
    }
  }
  writeState(file, {...state, entries})
  for (const key of keys) console.log(`${key}: ${status}`)
}

function main() {
  const {positional, options} = parseArgs(process.argv.slice(2))
  const [command, ...args] = positional
  const repo = path.resolve(options.repo || defaultRepo)
  const file = path.resolve(options.data || dataPath)
  if (options.catalog !== undefined && (options.catalog !== 'release' || !['validate', 'report', 'list'].includes(command))) {
    throw new Error('--catalog release is only supported by validate, report, and list')
  }

  if (command === 'migrate') {
    const old = readState(file)
    const next = migration(repo, file, old)
    writeState(file, next)
    console.log('Migrated translation progress schema 1 to 2 with source and translation hashes.')
    return
  }

  const state = readState(file)
  if (command === 'set-source') {
    const [tag, commit] = args
    const baseline = sourceCatalog(repo, {tag, commit})
    const {en} = catalogs(repo)
    if (catalogDigest(en) !== catalogDigest(baseline)) throw new Error(`current en.json does not match ${tag} (${commit}); source metadata was not changed`)
    writeState(file, {...state, source: {tag, commit, catalog_sha256: catalogDigest(baseline)}})
    console.log(`Source updated to ${tag} (${commit}); existing per-key hashes remain unchanged for stale-context detection.`)
    return
  }

  const baseline = sourceCatalog(repo, state.source)
  // Published catalogs are immutable; read both from the recorded release without changing the checkout.
  const {en, ja} = options.catalog === 'release'
    ? {en: baseline, ja: catalogFromText(git(repo, 'show', state.source.commit + ':internal/i18n/locales/ja.json'), state.source.tag + ':internal/i18n/locales/ja.json')}
    : catalogs(repo)
  const keys = Object.keys(en)
  const {keys: validatedKeys, errors} = validate(state, en, ja, baseline)
  if (validatedKeys.length !== keys.length) throw new Error('internal catalog validation error')

  if (command === 'validate') {
    if (errors.length) throw new Error(errors.join('\n'))
    console.log(`Valid: ${keys.length} keys; source tag and commit match; no duplicates, empty values, key or placeholder differences, or stale progress hashes.`)
    return
  }
  if (command === 'report') return report(keys, state, errors)
  if (command === 'list') {
    const status = args[0]
    if (!statuses.has(status)) throw new Error(`use list with one of: ${[...statuses].join(', ')}`)
    for (const key of keys) if (getStatus(state, key) === status) console.log(`${key}\t${en[key]}`)
    for (const error of errors) console.error(`Integrity issue: ${error}`)
    if (errors.length) process.exitCode = 1
    return
  }
  if (command === 'set' || command === 'set-many') {
    const first = args[0]
    const status = command === 'set' ? args[1] : first
    const rest = command === 'set' ? args.slice(2) : args.slice(1)
    let selectedKeys
    if (command === 'set') selectedKeys = first ? [first] : []
    else {
      const keysFile = options['keys-file']
      if (!keysFile) throw new Error('set-many requires --keys-file; no changes were written')
      const lines = fs.readFileSync(path.resolve(keysFile), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)
      selectedKeys = lines.map(line => line.trim()).filter(line => line && !line.startsWith('#'))
    }
    const reason = options.reason || rest.join(' ')
    const blockingErrors = errors.filter(error => !error.startsWith('source text changed for ') && !error.startsWith('Japanese text changed after '))
    if (blockingErrors.length) throw new Error(`catalog or source validation must pass before updating statuses:\n${blockingErrors.join('\n')}; no changes were written`)
    setEntries(repo, state, en, ja, file, selectedKeys, status, reason)
    return
  }
  throw new Error('usage: node scripts/translation-progress.cjs <validate|report|list|migrate|set-source|set|set-many> [options]')
}

try {
  main()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
