# M03 工程3 独立機能監査

master 64df13065af1ab2a52bf356ec4a87dd964677e12、調査親 b6b3ac2c57422b08ff331241f17f71b9f6b0da31。scope.json の5組53件と proposal.json、review.md、approved.json（763354297b91e3c94ce4272396d83486e2d6d538）を参照。追加改訳不要。工程4待ち。

## 維持率と原文変更

初回訳と承認訳の一致は50/53（94.34%）、組単位はG02・G04の2/5（40%）。ユーザー承認変更はG01-11、G03-04、G05-12。追加分49/52、原文変更分1/1の初回訳を維持。工程3変更なし。

G04-05 security.verify.description は migration.json と scope.json の旧原文・旧訳・旧進捗を旧翻訳 bc793558 と旧調査 a85db73f の辞書・進捗および両SHA-256と照合。旧訳「安全のためセキュリティ設定に進むには本人確認が必要です。」は保全。旧原文の未読込の説明から、本人確認前に非表示となる項目と端末を他人が使用する場合の保護に変わったため、新原文に対応した承認訳を採用。context_needed から reviewed へ移行。

## 全件の実装照合

以下のパスは原則 internal/ 基準。

- G01（11件）。assets/js/settings.js:334 の解除通知、views/settings.templ:2314–2316,2353–2358,5296–5301 の削除・変更警告、views/account_mail_sign_in.templ:95–130 の解除確認を照合。handler/mail_login.go:312–349,404–445 と auth/mail_login_accounts.go:532–546,581–624 は利用可能な代替手段を判定し、唯一の有効な手段の解除・削除・認証不能になる変更を拒否。本人の解除は mail_logins のみ削除しメールを保持。再有効化のメニューはM02の「サインインに使用する」と一致。
- G02（14件）。同JSの有効化通知、handler/account_mail_sign_in.go:47–56,88–146,164–166、auth/mail_login_accounts.go:204–229,283–330,454–472,500–513 を照合。本人確認の戻り先は /settings/accounts。方法の許可、ドメイン別認証先との一致、アドレス競合、保存パスワード拒否を区別。送信先と移転先は別で、移転先は IMAP のホストとポートまたは JMAP URL。置換時の address は旧アドレス。置換・解除は現在のセッションを残し、メール認証で開始した他の有効セッションを無効化。別方式の確立済みセッションは保持。
- G03（9件）。handler/security_events.go:196–202,246–256 と auth/contracts.go:183–198、auth/ai_access_events.go を照合。変更・削除、既存アカウント未有効、許可リスト、自主登録制限、許可先なし、認証先応答不能の6理由と、AIトークン変更・メール認証有効化／無効化の3見出しを区別。
- G04（5件）。handler/handler.go:4479–4483、views/password_security.templ:242–254,433–436。先に外部画像設定を出す場合のみ「その他の設定」。一般ユーザーの利用可能なメール認証アドレスを補足表示。handler/security_sessions.go:124 の方式名は管理画面でも共用。
- G05（14件）。views/settings_mcp.templ:126–135,192,287、settings_mcp.go:146–148、handler/mcp_settings.go:243,342–381、storage/mcp_tokens.go:59,402–464。名前は操作・見出し、日付は期限ありの場合に補間。削除済み等のメールボックス説明は選択欄用。有効な本人の個人トークンの名前・権限・対象だけを更新し、値と期限は保持。変更終了と一般エラーを区別。取消・期限切れ・サインアウト済みのみ一覧から削除可能。トークン行の削除は発行時の独立したセキュリティイベントを削除しない。

## master 固有の注意点

英語原文にも共通するため、訳文だけの修正は行わない。旧台帳は変更しない。

- G01-07/08 の変更制限には許可先に一致する移転の例外がある。G02-02 が移転先を補足する。管理者による再有効化以外に本人が設定できる条件もある。
- G01-09/G02-08 の「他のデバイス」は厳密には現在以外のセッション。同一端末の別セッションも対象になり得る。開始方式を区別できない未完了の第2段階チャレンジも終了する。
- G02-10 は初回待ちとの競合も使用中と表示。G02-13 は2段階認証ありでも表示され、パスワードだけで十分と読める。G02-11 は RequiresMFA が偽の場合のみ表示（views/account_mail_sign_in.templ:142–144）。

## 静的検証

validate.cjs と git diff --check 合格。全9,387件の両SHA・引数と固定354件を確認。親へ承認訳・訳文SHA・reviewed のみ適用した期待値と全体一致。辞書・進捗各53件、対象外9,334件・全原文SHA・メタデータ不変。reviewed 9,189、intentional_english 45、確定9,234、untranslated 152、context_needed 1、差分201/354。製品テスト・ビルド・CI・実機・外部通信は未実施。

## 規範参照（Blob・全文取得範囲）

- 両 AGENTS.md 6c3f14621caef1de88d7c1c9fe124082034622dc L1–5
- Gofer-upstream/CONTRIBUTING.md 778478856c0c43a16fc557b755366b78d6301630 L1–191
- Gofer-research/CONTRIBUTING.md 909e957c6625f83da9541c0f3df5503f62ef764e L1–187
- docs/research/JA_WORKFLOW.md 8579c686333588c899cab2d207f7925390a205f4 L1–232（現行工程 L7–65）
- docs/research/JA_TRANSLATION_GUIDELINES.md 14e97f7947372003253b7b24bf9bddefa1455933 L1–283（機能・エラー・承認 L83–256）
- Gofer/internal/i18n/GLOSSARY-ja.md 54be2d0fefa1fe93c1cbd7a518492d924d788bcf L1–1036（接続 L420–599、認証・管理 L725–1036）

## 工程4 Dot独立監査 — PASS

2026-12-30、ユーザー承認53訳（3変更）を会話の確定値から独立入力し、承認JSONと候補辞書を逐語照合。変更ファイル集合6件、辞書・進捗各53キー、対象外9,334キー、固定source・全9,387原文／訳文SHA・プレースホルダー、旧9,033確定訳、旧進捗、C50 stashを確認。validate.cjs・Git差分チェックPASS。原文変更 security.verify.description の保留解除・新原文SHA維持、メール認証・本人確認・AIトークンの機能根拠を照合。reviewed 9,189、intentional_english 45、確定9,234／9,387、差分201/354。全7 worktree clean、旧翻訳とPR専用masterは無変更。研究ブランチのみ同期する。製品自動テスト・ビルド・Actions・実機確認は行わない。
