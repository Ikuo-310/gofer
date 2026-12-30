# M06 工程3 独立機能監査

master edeb556be44e4b24f0c914043ceceed0dea0561c、調査親 683e4f3d4704963eb0f5992063bf36d4c710d92c。migration.json、scope.json、validate.cjs、初回 proposal.json・review.md と approved.json（cd9232af63ba877c4e5b111f846bfbd38ffac685）を照合。全30件で追加改訳不要。工程4待ち。

## 維持率と保全

ユーザー承認変更は G01-05/08/09、G03-01/10。初回維持25/30（83.33%）、G02のみ1/3組（33.33%）。新規20/24、原文変更5/6で初回案を維持。工程3変更なし。原文変更は G01-01～05 と G02-01。旧master 64df1306 の英語、旧候補辞書、旧進捗の両SHAと状態を migration・scope の記録と照合。旧版9,387件と研究記録は変更していない。

## 全件の照合結果

パスは原則 internal/ 基準。

- G01-01～05。handler/outlook_connection.go:11–39 の接続テストは認証未設定・サービス名・メールフォルダー取得成功を表示。views/settings.templ:4275,5215 の認可案内と送信方法を区別。storage/outlook_shared.go:260–270 と handler/outgoing.go:435–455 で共有メールボックスの SMTP 利用を拒否する。本人のメールボックスは SMTP 選択可。
- G01-06～09。mailauth/outlook_shared.go:12–62、user_oauth_setup.go:135、handler/handler.go:9265。職場・学校のテナントで Mail.ReadWrite.Shared と Mail.Send.Shared の両方が必要。個人用テナントやテナント不明は拒否。送信には別途対象の Send As 権限が必要（handler/retry.go:80）。views/shared_mailbox_choices.templ:135–153 と handler/shared_mailbox_choices.go:348–366 で明示的な false は共有利用を外し、未指定なら従前の選択を維持。本人用だけで再認証する操作は個人用アカウントへの変更ではない。既存の共有利用者の再認可失敗案内（assets/js/app.js:8991）とボタン名が一致。
- G02-01～07。mail/sync.go:2655、mail/jmap_sync.go:44–70 は同期時に検出。Microsoft 365 は handler/shared_mailbox_choices.go:280–341 で入力アドレスごとに Graph の受信トレイを確認し、再度許可を確認して登録。無効なアドレス・403/404、タイムアウト・408/504、429、一般失敗の案内を照合。
- G02-08～10。storage/repository.go:5600–5637、storage/shared_mailboxes.go:61–63、views/sidebar_shared.templ:77–105。同期エラーが残る間は鮮度を警告。解除ボタンの {mailbox} は mailbox.Name。handler/shared_mailbox_choices.go:369–381 と storage/outlook_shared.go:227–258 で Gofer の登録を removed、差出人を inactive にする。Microsoft 側のメールやフォルダーの削除処理はない。
- G03-01～04。assets/js/app.js:25282–25295 の一時的な差出人アドレス不備は自動保存を中止。handler/compose_identity.go:71–86 は差出人情報なし・共有許可不足・利用停止・その他の照会失敗を区別。
- G03-05～09。handler/user_compose.go:180–219,325–337、handler/handler.go:7318–7345。下書きの所在・版・差出人変更を照合し、不整合なら拒否。置換先の一時利用不可、照会失敗、新規保存失敗時の旧下書き保持を確認。送信時は保存した差出人、エンベロープ、MIME From の不一致を拒否（handler/outgoing.go:435–455、storage/outlook_shared.go:260–270、handler/server_text.go:333）。
- G03-10～11。handler/handler.go:8363–8366,8704–8707 で一括・単体移動とも FolderSharedMailbox と GraphMailbox を比較。handler/folder_manage.go:808–813,858–860 もフォルダーと親の SharedMailbox を比較。同一アカウントでも本人用と共有、異なる共有間の移動は不可。共有フォルダー変更時は許可を再確認し、拒否文を handler/server_text.go:1138 で翻訳。

## edeb556b 固有の製品側候補

共有メールボックス追加の確認中に許可が失われると、handler/shared_mailbox_choices.go:331–332 は送信用の compose.outlook.consent を再利用する。追加操作中にも「送信するには」と表示される。英語原文と呼出先に共通する問題で、送信用の承認訳は維持。旧台帳には転記しない。

## 静的検証

validate.cjs 合格。全9,411件の原文・訳文SHAと引数、旧版9,387件の両SHA、対象外9,381件の訳・進捗完全一致を確認。反映前の新規フォルダー内の候補に対して辞書・進捗各30件だけ変更。承認訳30件逐語一致。reviewed 9,364、intentional_english 47、確定9,411、その他各0。製品テスト・ビルド・CI・実機・外部通信は未実施。

## 規範参照（Blob・全文取得範囲）

- 両 AGENTS.md 6c3f14621caef1de88d7c1c9fe124082034622dc L1–5
- Gofer-upstream/CONTRIBUTING.md 778478856c0c43a16fc557b755366b78d6301630 L1–191
- Gofer-research/CONTRIBUTING.md 909e957c6625f83da9541c0f3df5503f62ef764e L1–187
- docs/research/JA_WORKFLOW.md 8579c686333588c899cab2d207f7925390a205f4 L1–232（現行工程 L7–65）
- docs/research/JA_TRANSLATION_GUIDELINES.md 14e97f7947372003253b7b24bf9bddefa1455933 L1–283（機能・エラー・承認 L83–256）
- Gofer/internal/i18n/GLOSSARY-ja.md 54be2d0fefa1fe93c1cbd7a518492d924d788bcf L1–1036（メール L69–167、接続 L420–599、認証 L725–818）

## 工程4 Dot独立監査 — PASS

2026-12-30、会話の承認30訳（5変更）を再構成し、固定scope・承認JSON・候補辞書に逐語照合。新規24・原文変更6、旧9,381キーの訳・進捗維持、旧9,387キー完成版の保全、全9,411原文／訳文SHA・プレースホルダー、対象9ファイル・C50 stash・全7 worktree cleanを確認。共有メールボックス間移動制約と送信エラー共用を実装再照合。validate.cjs・Git差分チェックPASS。reviewed 9,364、intentional_english 47、確定9,411／9,411。PR専用master edeb556bは無変更。研究ブランチのみ同期し、PR提出準備は別途実施。
