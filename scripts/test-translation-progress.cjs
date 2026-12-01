'use strict'

const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const crypto = require('node:crypto')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gofer-ja-progress-'))
const repo = path.join(root, 'repo')
const localeDir = path.join(repo, 'internal', 'i18n', 'locales')
const script = path.resolve(__dirname, 'translation-progress.cjs')
const data = path.join(root, 'translation-progress.json')
const enPath = path.join(localeDir, 'en.json')
const jaPath = path.join(localeDir, 'ja.json')

function git(...args) {
  return execFileSync('git', ['-c', 'user.name=Progress Test', '-c', 'user.email=progress@example.invalid', '-C', repo, ...args], {encoding: 'utf8'}).trim()
}

function saveJSON(file, value, indent = 2, eol = '\n') {
  fs.writeFileSync(file, JSON.stringify(value, null, indent).replace(/\n/g, eol) + eol, 'utf8')
}

function run(args, expectedFailure = false) {
  try {
    const output = execFileSync(process.execPath, [script, ...args, '--repo', repo, '--data', data], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']})
    if (expectedFailure) assert.fail(`expected command failure: ${args.join(' ')}`)
    return output
  } catch (error) {
    if (!expectedFailure) throw error
    return String(error.stderr || error.stdout || error.message)
  }
}

function snapshot() {
  return fs.readFileSync(data, 'utf8')
}

function commitSource(tag) {
  git('add', '.')
  git('commit', '--quiet', '-m', `source ${tag}`)
  git('tag', tag)
  return git('rev-parse', 'HEAD')
}

try {
  fs.mkdirSync(localeDir, {recursive: true})
  const english = {
    'language.native_name': 'English',
    'language.name.ja': 'Japanese',
    hello: 'Hello, {name}',
    same: 'Same',
    'contacts.avatar.title': 'Profile picture',
  }
  const englishWithLegacyDuplicate = '{\n  "language.native_name": "English",\n  "language.name.ja": "Japanese",\n  "hello": "Hello, {name}",\n  "same": "Same",\n  "contacts.avatar.title": "Profile picture",\n  "contacts.avatar.title": "Profile picture"\n}\n'
  fs.writeFileSync(enPath, englishWithLegacyDuplicate, 'utf8')
  saveJSON(jaPath, {...english, 'language.native_name': '日本語', 'language.name.ja': '日本語'})
  git('init', '--quiet')
  const sourceCommit = commitSource('v1.0.0')
  saveJSON(data, {
    schema_version: 1,
    source: {tag: 'v1.0.0', commit: sourceCommit},
    default_status: 'untranslated',
    entries: {
      'language.native_name': {status: 'translated'},
      'language.name.ja': {status: 'translated'},
    },
  })

  run(['migrate'])
  let state = JSON.parse(snapshot())
  assert.equal(state.schema_version, 2)
  assert.equal(state.entries['language.native_name'].source_sha256.length, 64)
  assert.equal(state.entries['language.native_name'].translation_sha256, crypto.createHash('sha256').update('日本語').digest('hex'))
  run(['set', 'language.native_name', 'reviewed'])
  run(['set', 'language.name.ja', 'reviewed'])
  run(['set', 'hello', 'reviewed'])
  run(['set', 'same', 'intentional_english', '--reason', 'The service name is fixed by the protocol.'])
  run(['validate'])

  const stable = snapshot()
  const currentEnglish = JSON.parse(fs.readFileSync(enPath, 'utf8'))
  saveJSON(enPath, Object.fromEntries(Object.entries(currentEnglish).reverse()), 0, '\r\n')
  saveJSON(jaPath, Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(jaPath, 'utf8'))).reverse()), 4, '\r\n')
  saveJSON(data, JSON.parse(stable), 0, '\r\n')
  run(['validate'])
  const formatted = snapshot()
  const report = run(['report'])
  assert.match(report, /Source: v1\.0\.0/)
  assert.equal(snapshot(), formatted, 'report must not rewrite progress data')

  const beforeMissingReason = snapshot()
  assert.match(run(['set', 'same', 'intentional_english'], true), /requires a reason/)
  assert.equal(snapshot(), beforeMissingReason)

  const changedTranslation = JSON.parse(fs.readFileSync(jaPath, 'utf8'))
  changedTranslation.hello = 'こんにちは、{name}'
  saveJSON(jaPath, changedTranslation, 0, '\r\n')
  let stale = run(['validate'], true)
  assert.match(stale, /Japanese text changed after reviewed state for hello/)
  const staleState = snapshot()
  assert.match(run(['report'], true), /Japanese text changed after reviewed state for hello/)
  assert.equal(snapshot(), staleState, 'report must not repair stale translation hashes')
  run(['set', 'hello', 'translated'])
  run(['validate'])

  const nextEnglish = JSON.parse(fs.readFileSync(enPath, 'utf8'))
  nextEnglish.hello = 'Hi, {name}'
  saveJSON(enPath, nextEnglish)
  const secondCommit = commitSource('v1.1.0')
  run(['set-source', 'v1.1.0', secondCommit])
  stale = run(['validate'], true)
  assert.match(stale, /source text changed for hello/)
  const beforeBadBatch = snapshot()
  const badBatch = path.join(root, 'bad-keys.txt')
  fs.writeFileSync(badBatch, 'hello\nmissing.key\n', 'utf8')
  assert.match(run(['set-many', 'reviewed', '--keys-file', badBatch], true), /unknown key: missing.key/)
  assert.equal(snapshot(), beforeBadBatch, 'a failed batch must not write a partial state')
  run(['set', 'hello', 'context_needed', '--reason', 'The source wording changed.'])
  run(['validate'])
  run(['set', 'hello', 'translated'])
  run(['validate'])

  const keysFile = path.join(root, 'keys.txt')
  fs.writeFileSync(keysFile, 'hello\nsame\n', 'utf8')
  run(['set-many', 'translated', '--keys-file', keysFile])
  run(['validate'])

  const thirdEnglish = JSON.parse(fs.readFileSync(enPath, 'utf8'))
  const thirdJapanese = JSON.parse(fs.readFileSync(jaPath, 'utf8'))
  thirdEnglish['new.key'] = 'New value'
  thirdJapanese['new.key'] = 'New value'
  saveJSON(enPath, thirdEnglish)
  saveJSON(jaPath, thirdJapanese)
  const thirdCommit = commitSource('v1.2.0')
  run(['set-source', 'v1.2.0', thirdCommit])
  run(['validate'])
  assert.match(run(['list', 'untranslated']), /new\.key\tNew value/)

  const fourthEnglish = JSON.parse(fs.readFileSync(enPath, 'utf8'))
  const fourthJapanese = JSON.parse(fs.readFileSync(jaPath, 'utf8'))
  delete fourthEnglish['new.key']
  delete fourthJapanese['new.key']
  saveJSON(enPath, fourthEnglish)
  saveJSON(jaPath, fourthJapanese)
  const fourthCommit = commitSource('v1.3.0')
  run(['set-source', 'v1.3.0', fourthCommit])
  run(['validate'])

  const beforeWrongSource = snapshot()
  assert.match(run(['set-source', 'v1.0.0', fourthCommit], true), /not the commit tagged/)
  assert.equal(snapshot(), beforeWrongSource)

  const validJapanese = JSON.parse(fs.readFileSync(jaPath, 'utf8'))
  const validJapaneseText = JSON.stringify(validJapanese, null, 2)
  const helloLine = validJapaneseText.split('\n').find(line => /^\s*"hello":/.test(line))
  const duplicateLine = helloLine.replace(/,$/, '')
  fs.writeFileSync(jaPath, validJapaneseText.replace(helloLine, `${duplicateLine},\n${duplicateLine},`), 'utf8')
  assert.match(run(['validate'], true), /duplicate key hello/)
  const cleanEnglishBytes = fs.readFileSync(enPath)
  const badEnglish = cleanEnglishBytes.toString('utf8').replace('"hello": "Hi, {name}"', '"hello": "Hi, {name}", "hello": "Hi, {name}"')
  fs.writeFileSync(enPath, badEnglish, 'utf8')
  assert.match(run(['validate'], true), /duplicate key hello/)
  const cleanEnglish = JSON.parse(fs.readFileSync(enPath, 'utf8'))
  const englishWithConflictingLegacyDuplicate = JSON.stringify(cleanEnglish, null, 2).replace(
    /\s+"contacts\.avatar\.title": "Profile picture",/,
    match => `${match}\n  "contacts.avatar.title": "Different",`,
  )
  fs.writeFileSync(enPath, englishWithConflictingLegacyDuplicate, 'utf8')
  assert.match(run(['validate'], true), /duplicate key contacts\.avatar\.title/)
  fs.writeFileSync(enPath, cleanEnglishBytes)

  const noHello = {...validJapanese}
  delete noHello.hello
  saveJSON(jaPath, noHello)
  assert.match(run(['validate'], true), /ja.json missing key: hello/)
  saveJSON(jaPath, {...validJapanese, 'extra.key': 'Extra'})
  assert.match(run(['validate'], true), /ja.json extra key: extra\.key/)

  const placeholderMismatch = {...validJapanese, hello: 'こんにちは'}
  saveJSON(jaPath, placeholderMismatch)
  assert.match(run(['validate'], true), /placeholder mismatch: hello/)
  saveJSON(jaPath, {...validJapanese, hello: ''})
  assert.match(run(['validate'], true), /hello is empty/)
  saveJSON(jaPath, {...validJapanese, hello: 42})
  assert.match(run(['validate'], true), /hello must have a string value/)
  saveJSON(jaPath, validJapanese)

  const goodState = snapshot()
  const duplicateState = goodState.replace('"schema_version": 2', '"schema_version": 2, "schema_version": 2')
  fs.writeFileSync(data, duplicateState, 'utf8')
  assert.match(run(['validate'], true), /duplicate key schema_version/)
  fs.writeFileSync(data, goodState, 'utf8')
  run(['validate'])
  console.log('translation progress: migration, source binding, hashes, stale review detection, duplicate parsing, status updates, atomic batches, and format-only edits passed')
} finally {
  fs.rmSync(root, {recursive: true, force: true})
}
