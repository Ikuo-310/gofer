'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../../../..');
const oldRoot=path.join(root,'Gofer'), work=path.join(root,'Gofer-upstream');
const here=__dirname;
const fail=m=>{throw Error(m)}, ok=(x,m)=>{if(!x)fail(m)};
const read=p=>fs.readFileSync(p,'utf8'), json=p=>JSON.parse(read(p));
const sha=s=>crypto.createHash('sha256').update(s,'utf8').digest('hex');
const dig=o=>sha(Object.keys(o).sort().map(k=>JSON.stringify([k,o[k]])).join('\n'));
const git=(r,...args)=>cp.execFileSync('git',['-C',r,...args],{encoding:'utf8',maxBuffer:20*1024*1024}).trim();
function flat(s,label){const o=JSON.parse(s), k=[...s.matchAll(/^\s{2}("(?:\\.|[^"\\])*")\s*:/gm)].map(m=>JSON.parse(m[1]));ok(k.length===Object.keys(o).length&&new Set(k).size===k.length,label+' duplicate/unexpected structure');ok(k.every(x=>typeof o[x]==='string'&&o[x].length>0),label+' empty/nonstring');return o;}
const ph=s=>[...s.matchAll(/\{[a-zA-Z_]+\}/g)].map(x=>x[0]).sort().join('\0');
const migration=json(path.join(here,'migration.json')), scope=json(path.join(here,'scope.json')), progress=json(path.join(here,'translation-progress.json'));
const master=migration.source.commit, oldCommit=migration.prior.translation_commit, enPath='internal/i18n/locales/en.json', jaPath='internal/i18n/locales/ja.json';
const en=flat(git(work,'show',master+':'+enPath),'master English'), current=flat(read(path.join(work,enPath)),'worktree English'), old=flat(git(oldRoot,'show',oldCommit+':'+enPath),'old English'), oldJa=flat(git(oldRoot,'show',oldCommit+':'+jaPath),'old Japanese'), ja=flat(read(path.join(here,'ja.candidate.json')),'candidate Japanese');
const oldProg=JSON.parse(git(oldRoot,'show',migration.prior.research_commit+':docs/research/translation-progress.json'));
ok(git(work,'rev-parse','HEAD')===master,'worktree not on pinned base');
ok(dig(en)===dig(current)&&dig(en)===migration.source.english_catalog_sha256,'source mismatch');
ok(git(work,'rev-parse',master+':'+enPath)===migration.source.english_blob,'source blob mismatch');
ok(JSON.stringify(progress.source)===JSON.stringify(migration.source)&&JSON.stringify(scope.source)===JSON.stringify(migration.source),'source metadata mismatch');
const keys=Object.keys(en), oldKeys=Object.keys(old), pendingKeys=keys.filter(k=>!Object.hasOwn(old,k)||old[k]!==en[k]), pendingSet=new Set(pendingKeys);
const scoped=scope.batches.flatMap(b=>b.groups.flatMap(g=>g.keys));
ok(keys.length===9387&&pendingKeys.length===354&&oldKeys.filter(k=>!Object.hasOwn(en,k)).length===4,'unexpected migration counts');
ok(scoped.length===354&&new Set(scoped.map(x=>x.key)).size===354&&scoped.every(x=>pendingSet.has(x.key)&&x.english===en[x.key]),'scope mismatch');
ok(Object.keys(ja).join('\0')===keys.join('\0'),'candidate key/order mismatch');
ok(Object.keys(progress.entries).join('\0')===keys.join('\0'),'progress key/order mismatch');
const counts={reviewed:0,intentional_english:0,untranslated:0,context_needed:0,translated:0};
for(const k of keys){
 const p=progress.entries[k];ok(Object.hasOwn(counts,p.status),'invalid status '+k);counts[p.status]++;
 ok(p.source_sha256===sha(en[k])&&p.translation_sha256===sha(ja[k])&&ph(en[k])===ph(ja[k]),'hash/placeholder mismatch '+k);
 if(!pendingSet.has(k))ok(ja[k]===oldJa[k]&&JSON.stringify(p)===JSON.stringify(oldProg.entries[k]),'retained translation/status/hash mismatch '+k);
 if(p.status==='untranslated'||p.status==='context_needed')ok(ja[k]===en[k],'unreviewed provisional text mismatch '+k);
 if(p.status==='intentional_english')ok(ja[k]===en[k]&&p.reason,'intentional english reason/value mismatch '+k);
}
for(const k of oldKeys){const p=oldProg.entries[k];ok(p.source_sha256===sha(old[k])&&p.translation_sha256===sha(oldJa[k])&&ph(old[k])===ph(oldJa[k]),'old retained hash mismatch '+k);}
console.log('PASS: pinned master, old 9039 and candidate 9387 keys, 354 fixed scope, all source/translation SHA-256, placeholders; unchanged 9033 exact');
console.log(JSON.stringify(counts,null,2));
