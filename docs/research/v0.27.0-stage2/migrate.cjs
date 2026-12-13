const assert = require('node:assert/strict')
const fs = require('node:fs')
const {execFileSync} = require('node:child_process')
const {createHash} = require('node:crypto')
const path = require('node:path')

const [trialRepo] = process.argv.slice(2)
const dir = __dirname
const root = path.resolve(dir, '../../..')
const translation = '8a790d156deeefaacf4e9be872f7d156ec77726d'
const research = '5d2be2cec8269a9f7f290fd3171459fa50d43063'
const target = 'b64a1cd6f5340ea1586b54717d48029c63555cff'
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', maxBuffer: 30e6}).trimEnd()
const read = (ref, name) => git(root, 'show', ref + ':' + name)
const fromGit = (ref, name) => JSON.parse(read(ref, name))
const catalog = 'internal/i18n/locales/'
const previous = fromGit('v0.26.0', catalog + 'en.json')
const next = fromGit(target, catalog + 'en.json')
const oldJA = fromGit(translation, catalog + 'ja.json')
const oldProgress = fromGit(research, 'docs/research/translation-progress.json')
const hash = value => createHash('sha256').update(value).digest('hex')
const sorted = values => [...values].sort()
const by = (items, categorize) => Object.groupBy(items, categorize)
const save = (name, value) => fs.writeFileSync(path.join(dir, name), JSON.stringify(value, null, 2) + '\n')
const rows = read(research, 'docs/research/v0.27.0-audit/keys.jsonl').split('\n').map(JSON.parse)
for (const [kind, keys] of Object.entries({
  added: Object.keys(next).filter(key => !Object.hasOwn(previous, key)),
  removed: Object.keys(previous).filter(key => !Object.hasOwn(next, key)),
  text_changed: Object.keys(previous).filter(key => Object.hasOwn(next, key) && previous[key] !== next[key]),
})) {
  assert.deepEqual(sorted(rows.filter(row => row.kind === kind).map(row => row.key)), sorted(keys))
}
const {groups, exceptions} = require('./usage-groups.json')
const usage = new Map(groups.flatMap(g => g.keys.map(key => [key, g])))
assert.equal(usage.size, 424)
assert.equal(groups.flatMap(g => g.keys).length, usage.size)
assert.deepEqual(sorted(usage.keys()), sorted(rows.filter(r => r.kind === 'same_text').map(r => r.key)))
assert.deepEqual(sorted(Object.keys(exceptions).filter(k => !usage.has(k))), [])
const redirects = {
  'admin.allowlist.providers': ['admin.policies.providers.both', '両プロバイダーを許す表示をポリシーへ移設。adminPolicyListText の gmail && outlook 分岐。'],
  'admin.retention.current.one': ['admin.activity.retention.current.one', '同じ保持期間ダイアログで RetentionDays を渡す。新原文はサインインとセキュリティイベントを明示。'],
  'admin.retention.current.other': ['admin.activity.retention.current.other', '同じ保持期間ダイアログで RetentionDays を渡す。新原文はサインインとセキュリティイベントを明示。'],
  'admin.retention.title': ['admin.activity.retention.title', 'Activity の同じ保持設定ダイアログの見出し。新版は対象の記録を明示。'],
}
const manuals = {
  'admin.sign_in.two_factor.heading': '個別画面の見出しから適用対象ポリシーの設定名へ置換。旧状態を移さない。',
  'admin.sign_in.two_factor.never_changed': '新キーはサービスアカウントの有効期限。旧キーは変更履歴の日時。',
  'admin.sign_in.two_factor.people.one': '旧画面は認証アプリ未登録者。新しい件数はポリシー影響やシステム指標。複数の候補へ状態を移さない。',
  'admin.sign_in.two_factor.people.other': '旧画面は認証アプリ未登録者。新しい件数はポリシー影響やシステム指標。複数の候補へ状態を移さない。',
  'admin.proxies.for_everyone': 'プロキシ適用対象とジョブ対象のラベルは別用途。',
  'admin.proxies.people_remove': 'プロキシ利用者の解除とポリシー割当解除は別操作。',
  'admin.allowlist.refused_count': '許可リスト全体の拒否数から利用者単位のヘルス情報へ再編。新版は単複別。',
  'compose.format.to_html': '切替ボタンから compose.format.menu の選択肢 compose.format.html に再編。動作ラベルと形式名は区別する。',
  'compose.format.to_plain': '切替ボタンから compose.format.menu の選択肢 compose.format.plain に再編。動作ラベルと形式名は区別する。',
}
const transitions = new Map(rows.map(r => {
  const exception = exceptions[r.key]
  const disappeared = r.kind === 'same_text' && r.currentReferences === 0 && !r.dynamicChanges.length
  const decision = {
    added: 'english_seed', text_changed: 'english_seed',
    removed: redirects[r.key] ? 'moved' : 'retire',
    same_text: exception?.decision ?? (disappeared ? 'retain_catalog_only' : 'reuse'),
  }[r.kind]
  const reason = {
    added: '新版キーを英語で補完し、既存の承認状態を流用しない。',
    text_changed: '新版原文の確認をP7-Eで実施するまで英語を暫定使用。旧訳と状態は履歴に保存。',
    removed: redirects[r.key]?.[1] ?? manuals[r.key] ?? '新版の英語辞書から削除。承認状態は旧版の履歴を参照。',
    same_text: exception?.reason ?? (disappeared ? '新版カタログには存在する。記録済み参照は消失しており、動的到達性は未確認。既存値と進捗を維持し実行割当は保留。' : usage.get(r.key)?.evidence),
  }[r.kind]
  return [r.key, {...r, decision, reason, usageGroup: usage.get(r.key)?.id,
    successor: redirects[r.key]?.[0], oldJapanese: oldJA[r.key]}]
}))
for (const [oldKey, [newKey]] of Object.entries(redirects)) {
  assert.equal(transitions.get(oldKey).kind, 'removed')
  assert.equal(transitions.get(newKey).kind, 'added')
  transitions.get(newKey).predecessor = oldKey
}

const scope = new Map()
function assign(key, stage, batch, group) {
  assert(Object.hasOwn(previous, key) && !scope.has(key), key)
  scope.set(key, {stage, batch, group})
}
for (const file of git(root, 'ls-tree', '-r', '--name-only', research, 'docs/research').split(/\r?\n/)) {
  const match = file.match(/\/P7(A\d+|[BC])_SCOPE\.json$/)
  if (!match) continue
  const data = fromGit(research, file)
  const stage = match[1][0]
  const keysByGroup = new Map(data.groups.map(g => [g.id, g.keys]))
  const groupByKey = new Map(data.groups.flatMap(g => g.keys.map(k => [k, g.id])))
  const assigned = []
  for (const batch of data.batches ?? data.proposed_batches) {
    const keys = batch.keys ?? (batch.group_ids ?? batch.groups).flatMap(id => keysByGroup.get(id))
    for (const key of keys) {
      assert(groupByKey.has(key), key)
      assign(key, stage, batch.id, groupByKey.get(key))
      assigned.push(key)
    }
  }
  assert.deepEqual(sorted(assigned), sorted(data.entries.filter(e => (e.decision ?? e.stage) === stage).map(e => e.key)))
  if (stage === 'C') {
    for (const e of data.entries.filter(e => e.decision === 'D')) assign(e.key, 'D', null, null)
    for (const e of data.translated_review) assign(e.key, 'separate_review', e.review_assignment.batch, null)
  }
}
for (const m of read(research, 'docs/research/P7A12_SCOPE.md').matchAll(/^\|\s*\x60([^\x60]+)\x60.*\|\s*A\s*\|\s*(P7A12-G\d+)\s*\|/gm)) {
  assign(m[1], 'A', 'P7-A12', m[2])
}
assert.deepEqual(Object.fromEntries(Object.entries(by([...scope.values()], s => s.stage)).map(([k,v])=>[k,v.length])), {A:1769,B:1226,C:2859,D:127,separate_review:116})

function feature(key) {
  const k = key.replace(/^js\./, '').replace(/^server\.(error|msg|pattern|text|data)\./, '')
  const parts = k.split('.')
  if (/shared.mailbox|shared_own|shared_folder/.test(k)) return 'mail.shared'
  if (/^mcp\b|^settings\.mcp\b/.test(k)) return 'mcp'
  if (parts[0] === 'admin') return parts.slice(0, 2).join('.')
  if (parts[0] === 'settings') return parts.slice(0, 2).join('.')
  return parts.length > 1 ? parts[0] : 'server'
}
const e = [...transitions.values()].filter(r => ['english_seed','context_needed'].includes(r.decision))
// Reproduce the assignments published in the original migration evidence.
const initialBatches = []
for (const [area, records] of Object.entries(by(e, r => feature(r.key))).sort(([a],[b]) => a.localeCompare(b, 'en'))) {
  // Keep identical strings in the same feature adjacent for review. The ledger
  // also preserves cross-feature matches, where reuse requires separate context.
  const components = []
  for (const row of records) {
    const stem = row.key.replace(/\.(one|other)$/, '')
    const related = components.filter(c => c.some(r => r.current === row.current || r.key.replace(/\.(one|other)$/, '') === stem))
    components.push([row, ...related.flat()])
    for (const group of related) components.splice(components.indexOf(group), 1)
  }
  let batch
  for (const component of components) {
    if (!batch || batch.groups.flatMap(g => g.keys).length + component.length > 40) {
      batch = {id: 'P7-E-' + String(initialBatches.length+1).padStart(2,'0'), feature: area, groups: []}
      initialBatches.push(batch)
    }
    batch.groups.push({id: batch.id + '-G' + String(batch.groups.length+1).padStart(2,'0'), keys: sorted(component.map(r=>r.key)),
      sources: sorted(new Set(component.map(r=>r.current)))})
  }
}
// Use the specific workflow first when a reviewed group spans related labels.
// The original groups stay intact, including reusable text and plural forms.
const batchTopics = [
  ['メールの旗・色と検索', /(?:flag_color|^rules\.)/],
  ['共有メールボックスの設定・名前・認可', /^settings\.shared_mailboxes\./],
  ['共有メールボックスの操作・フォルダー・送信者', /(?:shared_mailbox|shared_(?:own|folder|archive|drafts|junk|sent|trash|other|no_trash)|with_shared|message_shared|^identities\.shared)/],
  ['メール一覧・会話・フォルダー操作', /^(?:js\.mail\.|mail\.|folders\.|js\.folders\.)/],
  ['作成画面・Markdown・署名', /^(?:js\.)?(?:compose\.|settings\.(?:compose|signature|signatures)\.)/],
  ['同期・Outlook・Gmail・通知', /^(?:sync\.|(?:js\.)?notify\.|settings\.(?:sync|gmail_realtime|outlook_push|notifications)\.|server\.(?:error\.sync_interval|msg\.real_time))/],
  ['MCP同意・アクセス範囲', /^(?:mcp\.consent\.|settings\.mcp\.(?:scope|mailbox))/],
  ['MCP接続・トークンとアプリ管理', /^settings\.mcp\./],
  ['管理APIの入力・確認・応答', /^admin\.api\./],
  ['管理ロールと権限', /^admin\.(?:roles?|permission)\./],
  ['管理サービスアカウントの一覧・作成', /^admin\.service_accounts\./],
  ['管理サービスアカウントのトークン発行・失効', /^admin\.service_account\.(?:created|copy|lifetime|never_expires|new_token|no_tokens|revoke|token)/],
  ['管理サービスアカウントの権限・停止・削除', /^admin\.service_account\./],
  ['構成情報の表示・サーバーと保存先', /^admin\.configuration\.(?!setting\.(?:GOFER_(?:OAUTH|GOOGLE_LOGIN|MICROSOFT_LOGIN|OIDC|GMAIL|OUTLOOK|VAPID|IDLE|SYNC|AVATAR)|GOOGLE_OAUTH|MICROSOFT_OAUTH))/],
  ['構成情報の認証プロバイダー・同期・通知', /^admin\.configuration\.setting\./],
  ['管理ネットワークと接続の診断', /^admin\.network\./],
  ['システム健全性の同期・送信とワーカー', /^admin\.system_health\.(?:accounts|busiest|cooldown|gmail|holding|idle|no_servers|operations|outgoing|raise|refused|server_|sync|waiting|workers)/],
  ['システム健全性の集計・保存量', /^(?:admin\.system_health\.|server\.error\.failed_to_load_system_health)/],
  ['認証の診断・接続方法', /^admin\.sign_in\./],
  ['ポリシーの影響確認と対象表示', /^admin\.(?:policy_impact|target_policies)\./],
  ['ポリシーの割当・照会・適用順', /^admin\.policies\.(?:applies|assign|delete_assigned|delete_unassigned|groups_count|lookup|move_|no_candidates|order_|priority|unassign|who_both)/],
  ['ポリシーのプロキシ割当と利用者による追加', /^(?:admin\.(?:proxies\.|policies\.(?:own_proxies|proxies)|policy\.setting\.(?:default_proxy|own_proxies|proxies))|own_proxies\.)/],
  ['ポリシーの許可サーバー・ドメイン・例外', /^(?:admin\.(?:policies\.(?:exceptions|list(?:\.|$)|providers)|policy\.setting\.(?:discovery|mail_allowed|private_servers|unencrypted))|auth\.allowlist\.)/],
  ['ポリシーのサインイン方法・MFAと変更確認', /^admin\.(?:sign_in_methods\.|two_factor\.|mfa\.|policies\.mfa|policy\.setting\.(?:mfa|sign_in_methods))/],
  ['ポリシーのセッション期間・パスワード長', /^admin\.(?:policies\.(?:days|length|password_length)|policy\.setting\.(?:password|session_))/],
  ['ポリシーのメール接続・アカウント数・同期間隔', /^(?:admin\.(?:account_types\.|policies\.(?:max_accounts|min_sync_interval)|policy\.setting\.(?:mail_account_types|mail_max_accounts|min_sync_interval))|server\.(?:account_type|pattern\.account)|js\.accounts\.connect_error\.account_|settings\.accounts\.)/],
  ['ポリシーの翻訳・購読・通知・データ持ち出し', /^(?:admin\.(?:translation_providers\.|policy\.setting\.(?:calendar_subscriptions|mail_export|mail_import|profile_transfer|translation_providers|web_push))|server\.(?:error\.(?:calendar_subscriptions|translation_not_allowed|web_push_not_allowed)|data\.)|settings\.translation\.|calendar\.|transfer\.)/],
  ['ポリシーの表示・地域設定・サインイン表示', /^(?:admin\.(?:policies\.group_conversations|policy\.setting\.(?:date_format|group_conversations|language|server_name|sign_in_message|support_link|theme|time_format|week_start))|branding\.|language\.|settings\.preference_locked$)/],
  ['ポリシーの一覧・編集・既定値', /^(?:admin\.(?:policies\.|policy\.setting\.)|server\.error\.failed_to_load_policies)/],
  ['管理のユーザー・グループ・招待', /^(?:admin\.(?:group\.|groups\.|invite\.|user\.|users\.)|auth\.admin\.users\.|server\.error\.failed_to_load_administrator_users)/],
  ['監査イベントと活動履歴の保持', /^admin\.(?:audit\.|activity\.|retention\.)/],
  ['セキュリティ概要・本人確認・セッション', /^(?:admin\.security_overview\.|security\.|auth\.verify\.|server\.error\.failed_to_load_security_overview)/],
  ['サインイン・パスワード・トークン引換', /^(?:admin\.reset\.|auth\.|signin\.)/],
  ['診断とメール処理・連絡先・ラベル', /^admin\.(?:contacts|diagnostics|labels|ops)\./],
  ['管理ジョブと一括操作の進行・停止', /^(?:admin\.jobs\.|jobs\.)/],
  ['管理画面のナビゲーション・概要', /^admin\.(?:nav|overview|col|error|value)\./],
]
const batches = batchTopics.map(([feature], index) => ({
  id: 'P7-E-R' + String(index + 1).padStart(2, '0'), feature, groups: [],
}))
for (const initial of initialBatches) {
  for (const group of initial.groups) {
    const index = batchTopics.findIndex(([, pattern]) => group.keys.some(key => pattern.test(key)))
    assert(index >= 0, group.keys.join(', '))
    batches[index].groups.push({...group, sourceFeature: initial.feature})
  }
}
assert(batches.every(batch => batch.groups.length > 0))
const assignments = new Map(initialBatches.flatMap(b=>b.groups.flatMap(g=>g.keys.map(k=>[k,{batch:b.id,group:g.id}]))))
const revisedAssignments = new Map(batches.flatMap(b => b.groups.flatMap(g => g.keys.map(key => [key, b.id]))))
assert.deepEqual(sorted(revisedAssignments.keys()), sorted(assignments.keys()))
const initialGroups = new Map(initialBatches.flatMap(b => b.groups.map(group => [group.id, group])))
assert.equal(batches.flatMap(b => b.groups).length, initialGroups.size)
for (const {id, keys, sources} of batches.flatMap(b => b.groups)) {
  assert.deepEqual({id, keys, sources}, initialGroups.get(id))
  initialGroups.delete(id)
}
assert.equal(initialGroups.size, 0)
const pluralPairs = e.filter(row => row.key.endsWith('.one') && revisedAssignments.has(row.key.replace(/\.one$/, '.other')))
for (const {key} of pluralPairs) assert.equal(revisedAssignments.get(key), revisedAssignments.get(key.replace(/\.one$/, '.other')), key)
assert.deepEqual(sorted(assignments.keys()), sorted(e.map(r=>r.key)))
assert.equal(batches.flatMap(b=>b.groups.flatMap(g=>g.keys)).length, e.length)
assert(e.every(r => Object.hasOwn(next,r.key)))

const english = Object.keys(next)
const ja = {}
const entries = {}
for (const key of english) {
  const row = transitions.get(key)
  const seed = row?.decision === 'english_seed' || (row?.decision === 'context_needed' && exceptions[key]?.english)
  ja[key] = seed ? next[key] : oldJA[key]
  if (!seed) assert.equal(previous[key], next[key], key)
  if (row?.decision === 'context_needed') entries[key] = {status:'context_needed',reason:row.reason}
  else if (!seed && oldProgress.entries[key]) entries[key] = oldProgress.entries[key]
}
for (const [key, entry] of Object.entries(entries)) {
  if (entry.status === 'context_needed') continue
  assert.equal(entry.source_sha256, hash(next[key]), key)
  assert.equal(entry.translation_sha256, hash(ja[key]), key)
}
const projection = [...scope].map(([key, historic]) => {
  const r = transitions.get(key)
  const disposition = !Object.hasOwn(next,key) ? 'retired' : assignments.has(key) ? 'moved_to_e' :
    r?.decision === 'retain_catalog_only' ? 'reachability_pending' : 'original'
  return {key,...historic, disposition, nextAssignment: assignments.get(key)}
})
const active = [...projection.filter(r => r.disposition === 'original').map(r=>r.key), ...assignments.keys()]
assert.equal(active.length,new Set(active).size)
assert(active.every(key=>Object.hasOwn(next,key)))
assert.equal(projection.length,projection.filter(r=>['retired','moved_to_e','reachability_pending','original'].includes(r.disposition)).length)
assert.equal(english.length,new Set(Object.keys(ja)).size)

if (trialRepo) {
  const repo = fs.realpathSync(trialRepo)
  assert.equal(git(repo,'branch','--show-current'),'codex/v027-integration')
  const base = git(repo,'rev-list','--first-parent','HEAD').split(/\r?\n/)
  assert.equal(base[base.indexOf(target) - 1], 'b92074b2bfad722d84b203b0082b32fe55c80713')
  fs.writeFileSync(path.join(repo,catalog+'ja.json'),JSON.stringify(ja,null,2)+'\n')
  save('trial-progress.json',{schema_version:2,source:{tag:'v0.27.0',commit:target,
    catalog_sha256:hash(sorted(english).map(k=>JSON.stringify([k,next[k]])).join('\n'))},default_status:'untranslated',entries})
}
const counts = (items, fn) => Object.fromEntries(Object.entries(by(items,fn)).map(([k,v])=>[k,v.length]))
const batchSizes = batches.map(b => b.groups.reduce((size, g) => size + g.keys.length, 0))
for(const r of transitions.values()) r.nextAssignment=assignments.get(r.key)
fs.writeFileSync(path.join(dir,'migration.jsonl'), [...transitions.values()].map(r=>JSON.stringify(r)).join('\n')+'\n')
save('p7e-batches.json',{status:'proposal',revision:2,batches})
save('scope-projection.json',{base:research,projection})
save('verification.json',{translation,research,target,decisions:counts([...transitions.values()],r=>r.decision),
  sameSourceDecisions:counts([...transitions.values()].filter(r=>r.kind==='same_text'),r=>r.decision),
  scope:counts(projection,r=>r.stage),projection:counts(projection,r=>r.disposition),
  assignedKeys:active.length, actionableInAssignedKeys:active.filter(key => !['reviewed','intentional_english'].includes(entries[key]?.status)).length,
  p7eKeys:e.length, batches:batches.length, p7eGroups:batches.flatMap(b=>b.groups).length,
  pluralPairsInSameBatch:pluralPairs.length,
  smallestBatch:Math.min(...batchSizes), largestBatch:Math.max(...batchSizes),
  batchesAtMostTenKeys:batchSizes.filter(size=>size<=10).length,
  singletonBatches:batchSizes.filter(size=>size===1).length,
  dictionaryKeys:english.length,
  status:counts(english,k=>entries[k]?.status??'untranslated'),
  verifiedHashes:Object.values(entries).filter(e=>e.status!=='context_needed').length*2,
  dictionarySha256:hash(JSON.stringify(ja,null,2)+'\n')})
