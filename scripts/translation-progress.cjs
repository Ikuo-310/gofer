#!/usr/bin/env node
'use strict'

const fs = require('node:fs')
const path = require('node:path')

const dataPath = path.resolve(__dirname, '..', 'docs', 'research', 'translation-progress.json')
const defaultRepo = path.resolve(__dirname, '..', '..', 'Gofer')
const statuses = new Set(['untranslated', 'translated', 'reviewed', 'intentional_english', 'context_needed'])

function option(name, fallback) {
  const index = process.argv.indexOf(name)
  return index < 0 ? fallback : process.argv[index + 1]
}

function loadCatalog(file, { allowIdenticalDuplicates = false } = {}) {
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
  const parsed = JSON.parse(text)
  const seen = new Set()
  const values = new Map()
  for (const match of text.matchAll(/^\s*"((?:[^"\\]|\\.)+)"\s*:\s*("(?:[^"\\]|\\.)*"),?\s*$/gm)) {
    const key = JSON.parse(`"${match[1]}"`)
    const value = JSON.parse(match[2])
    if (seen.has(key)) {
      if (!allowIdenticalDuplicates || values.get(key) !== value) throw new Error(`${file}: duplicate key ${key}`)
    }
    seen.add(key)
    values.set(key, value)
  }
  if (seen.size !== Object.keys(parsed).length) throw new Error(`${file}: unable to enumerate all catalog keys`)
  return parsed
}

function placeholders(value) {
  return [...value.matchAll(/\{[a-zA-Z_]+\}/g)].map(match => match[0]).sort().join('\0')
}

function readState() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf8'))
}

function getStatus(state, key) {
  return state.entries[key]?.status ?? state.default_status
}

function validate(state, english, japanese) {
  const errors = []
  if (!statuses.has(state.default_status)) errors.push(`invalid default_status: ${state.default_status}`)
  if (!/^[0-9a-f]{40}$/.test(state.source?.commit ?? '')) errors.push('source.commit must be a full 40-character SHA')
  const enKeys = Object.keys(english)
  const jaKeys = Object.keys(japanese)
  const enSet = new Set(enKeys)
  for (const key of enKeys) {
    if (!Object.hasOwn(japanese, key)) errors.push(`ja.json missing key: ${key}`)
    if (typeof japanese[key] !== 'string' || japanese[key].trim() === '') errors.push(`ja.json empty or non-string value: ${key}`)
    if (Object.hasOwn(japanese, key) && placeholders(english[key]) !== placeholders(japanese[key])) errors.push(`placeholder mismatch: ${key}`)
  }
  for (const key of jaKeys) if (!enSet.has(key)) errors.push(`ja.json extra key: ${key}`)
  for (const [key, entry] of Object.entries(state.entries)) {
    if (!enSet.has(key)) errors.push(`progress entry is not an English key: ${key}`)
    if (!statuses.has(entry?.status)) errors.push(`invalid status for ${key}: ${entry?.status}`)
    if (entry?.status === 'intentional_english' && !entry.reason?.trim()) errors.push(`intentional_english requires a reason: ${key}`)
    if (entry && Object.keys(entry).some(field => !['status', 'reason'].includes(field))) errors.push(`unknown progress fields for ${key}`)
  }
  if (japanese['language.native_name'] !== '日本語') errors.push('ja.json language.native_name must be 日本語')
  if (japanese['language.name.ja'] !== '日本語') errors.push('ja.json language.name.ja must be 日本語')
  if (errors.length) throw new Error(errors.join('\n'))
  return enKeys
}

function catalogs(repo) {
  return {
    en: loadCatalog(path.join(repo, 'internal', 'i18n', 'locales', 'en.json'), { allowIdenticalDuplicates: true }),
    ja: loadCatalog(path.join(repo, 'internal', 'i18n', 'locales', 'ja.json')),
  }
}

function report(keys, state) {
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
}

function main() {
  const [command, ...args] = process.argv.slice(2).filter((arg, index, all) => arg !== '--repo' && (index === 0 || all[index - 1] !== '--repo'))
  const repo = path.resolve(option('--repo', defaultRepo))
  const state = readState()
  const { en, ja } = catalogs(repo)
  const keys = validate(state, en, ja)

  if (command === 'validate') {
    console.log(`Valid: ${keys.length} English and Japanese keys; no duplicate keys, empty values, placeholder mismatches, or progress inconsistencies.`)
    return
  }
  if (command === 'report') return report(keys, state)
  if (command === 'list') {
    const status = option('--status', '')
    if (!statuses.has(status)) throw new Error(`use --status with one of: ${[...statuses].join(', ')}`)
    for (const key of keys) if (getStatus(state, key) === status) console.log(`${key}\t${en[key]}`)
    return
  }
  if (command === 'set') {
    const [key, status, ...reasonParts] = args
    if (!keys.includes(key)) throw new Error(`unknown key: ${key}`)
    if (!statuses.has(status)) throw new Error(`unknown status: ${status}`)
    const reason = reasonParts.join(' ').trim()
    if (status === 'intentional_english' && !reason) throw new Error('intentional_english requires a reason argument')
    if (status === state.default_status) delete state.entries[key]
    else state.entries[key] = status === 'intentional_english' ? { status, reason } : { status }
    fs.writeFileSync(dataPath, `${JSON.stringify(state, null, 2)}\n`, 'utf8')
    console.log(`${key}: ${status}`)
    return
  }
  throw new Error('usage: node scripts/translation-progress.cjs <validate|report|list|set> [options]')
}

try {
  main()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
