# M02 工程3 独立機能監査

master 64df13065af1ab2a52bf356ec4a87dd964677e12、調査親 e69f23cb1bcc30b5ab71c8cf47ad1a56ba96ad8c。scope.json の M02 と migration.json の基準、初回 proposal.json・review.md、承認 approved.json（15e171debe0b9cc3769b35d8b2fef68ec845c7ce）を照合。追加改訳不要。工程4待ち。

## 初回訳維持率

追加72キー中67件（93.06%）、全訳一致は9組中5組（55.56%）。ユーザー承認変更は G01-03、G02-06、G03-02、G03-04、G08-01 の5件・4組。G02-05 は維持。工程3変更なし。既訳は対象外。

## 全72キーの判定根拠

各行は組内の全キー。パスは internal/ 基準。招待画面は views/admin_users.templ、既存アカウントは views/admin_mail_sign_in.templ と handler/admin_mail_sign_in.go を照合。

|組|件数|確認した機能と表示条件|
|---|---:|---|
|G01|5|views/admin_audit_activity.go:69–89 で action を連結。target は対象ユーザーのラベル、なければID。auth/mail_login_setups.go:209–233、admin_user_invitation.go:168、mail_login_new_people.go:224–228、mail_login_accounts.go:189,380,442–443 で招待変更・新規招待・自主登録・解除・有効化を区別。address は対象メールアドレス、server は IMAP ホストとポートまたは JMAP セッションURL。|
|G02|9|auth/admin_user_deletion.go:124 の自主登録制限、handler/admin_mail_sign_in.go:334 の管理者本人確認、handler/auth_text.go:52–60 の入力・許可リスト・方法・許可先なし・アドレス競合を区別。auth/mail_login_setups.go:70–138 はアドレスのドメインから許可先を検索。handler/local_login.go:108,378–379 はメールパスワード受理後の追加確認。識別子は login.templ と password_reset_request.templ で共用。|
|G03|6|admin_users.templ:495,994,1110–1153。domains は認証先が許可されたドメイン一覧。date は MailSetupAt の現地日時。24時間はリンクの既定期限（auth/enrollment_token.go:28）。メール招待取消は auth/admin_user_invitation.go:578–581で自主登録を抑止し初回待ちを削除。再招待可能。|
|G04|7|handler/admin_users.go:574–588、admin_users.templ:447,1120–1124,1142,1559–1567。コピーは4行、BaseURL＋/login とアドレスだけを補間。秘密値や期限付きトークンは含まない。認証名は全体または @ より前。初回はアカウントを追加または再利用し、許可先を再確認して認証手段を保存、待ちを解除（auth/mail_login_setups.go:284–318,397–411）。|
|G05|10|admin_users.templ:369,1029–1104,1448,1532。新規招待と登録待ちの方式変更、現行メール招待・有効リンク・未完了の案内を区別。メール方式に切り替えると旧トークン失効（auth/mail_login_setups.go:199–209）。リンク再発行時はメール待ちを解除（auth/admin_user_invitation.go:711–714）。|
|G06|7|admin_mail_sign_in.templ:104–146,188–198,226–227。使用開始・再有効化は有効なユーザーで削除予定なし、UsersCredentials が必要。許可外では SecurityChange も必要。別のアカウントを選ぶと旧アドレスの認証を置換し、他方式は保持（auth/mail_login_accounts.go:314–330,393–409）。|
|G07|8|handler/admin_mail_sign_in.go:55–72,186–191,251–255,319–341 と views/admin_user_page.templ:615–619。認証設定なし、利用中、接続情報変更、アカウント削除を区別。バッジはそのメールアカウントの状態。ポリシー拒否時の確認リンクと変更失敗を区別。|
|G08|13|handler/admin_mail_sign_in.go:48–53,222–285。auth/mail_login_servers.go:99–108 の Has はドメイン・種類・認証名と IMAP 接続条件または JMAP オリジンを照合。domain は許可対象、server は不一致時の正規の許可先。権限、ポリシー、重複、適格性、保存済みパスワード拒否、応答不能、確認中の変更を区別（auth/mail_login_accounts.go:279–310）。平文と2段階認証の警告は別条件。|
|G09|7|handler/admin_mail_sign_in.go:186–210。解除はログイン設定のみ。auth/mail_login_accounts.go:377–380,454–472,532–546 でメール認証の有効セッションを失効し、他の利用可能な方法がない場合に再設定を案内。本人の再有効化にはポリシーと許可先一致が必要。ポリシー選択肢は handler/admin_policy_sign_in_methods.go:34 から security_sessions.go の server.session.mail_account を参照。|

## master 固有の問題候補

以下は英語原文にも共通する説明範囲の問題。旧台帳・製品・承認訳は変更しない。

- G08-13 は2段階認証がある場合もパスワードだけで全情報にアクセス可能と読める。テンプレート231–234行で全体警告は常に表示し、G08-10 は NoTwoFactor のときだけ追加する。追加確認を省略できるという実装上の結論ではない。
- G08-09 の使用中表示は、別ユーザーの初回待ちだけでも出る（auth/mail_login_accounts.go:94–96）。G02-07 は両状態を明示。
- G06-05 の置換説明には旧メール認証セッション失効の記載がない。置換・解除時は方式を識別できない未完了の第2段階チャレンジも終了する。他方式の確立済みセッションは対象外。
- G02-01 は削除時にアカウントのアドレスが読み取れない例外がある（auth/mail_login_new_people.go:349–358、M01記録と同じ制約）。

## 静的検証

validate.cjs 合格。9,387件の両SHA・引数、固定354件、旧9,033件を確認。親の辞書と進捗に承認訳・reviewed・訳文SHAだけを適用した期待値と全体一致。各72件変更、対象外9,315件、全原文SHA、メタデータ不変。git diff --check 合格。reviewed 9,136、intentional_english 45、確定9,181、untranslated 204、context_needed 2。差分確定148/354。製品テスト、ビルド、CI、実機、外部通信は未実施。

## 規範参照（Blob・全文取得範囲）

- 両 AGENTS.md 6c3f14621caef1de88d7c1c9fe124082034622dc L1–5
- Gofer-upstream/CONTRIBUTING.md 778478856c0c43a16fc557b755366b78d6301630 L1–191
- Gofer-research/CONTRIBUTING.md 909e957c6625f83da9541c0f3df5503f62ef764e L1–187
- docs/research/JA_WORKFLOW.md 8579c686333588c899cab2d207f7925390a205f4 L1–232（現行工程 L7–65）
- docs/research/JA_TRANSLATION_GUIDELINES.md 14e97f7947372003253b7b24bf9bddefa1455933 L1–283（機能・エラー・承認 L83–256）
- Gofer/internal/i18n/GLOSSARY-ja.md 54be2d0fefa1fe93c1cbd7a518492d924d788bcf L1–1036（接続 L420–599、認証・管理 L725–1036）

## 工程4 Dot独立監査 — PASS

2026-12-30、ユーザー承認72訳（5変更）を会話の確定値から独立入力し、承認JSONと候補辞書を逐語照合。変更ファイル集合6件、辞書・進捗各72キー、対象外9,315キー、固定source・全9,387原文／訳文SHA・プレースホルダー、旧9,033確定訳、旧進捗、C50 stashを確認。validate.cjs・Git差分チェックPASS。認証先のドメイン別許可、招待取消、初回登録について実装根拠を照合。reviewed 9,136、intentional_english 45、確定9,181／9,387、差分148/354。全7 worktree clean、旧翻訳とPR専用masterは無変更。研究ブランチのみ同期する。製品自動テスト・ビルド・Actions・実機確認は行わない。
