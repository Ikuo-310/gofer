# M01 工程3 独立機能監査

master 64df13065af1ab2a52bf356ec4a87dd964677e12、調査親 7853d10513c80dd39d035a7fed134b1ee8297e5c。scope.json の M01 全12組・追加76キーを approved.json、英語原文、実装と照合。review.md は初回提案の履歴。追加改訳不要。工程4は未実施。

## 初回訳維持率

proposal.json → approved.json の日本語完全一致は72/76（94.74%）、全キー一致の組は10/12（83.33%）。user_changes の4件は G01-04（管理ページ）、G02-01～03（Goferへのサインイン時の認証先）。工程3の変更0件。既訳は対象なし。

## 全グループの判定

以下は internal/ 以下。各行は当該組の全キーに適用。画面は views/admin_mail_servers.templ、処理は handler/admin_mail_servers.go、登録は auth/mail_login_servers.go を共通参照。

|組|件数|照合結果|
|---|---:|---|
|G01|4|handler/admin_api_groups.go:76 の共用拒否と admin_groups.go:183 の割当先ドメイン付き拒否を区別。admin_sign_in.go:55 の方法名と個別設定先は admin.user.tab.mailboxes の「メールアカウント」と一致。|
|G02|3|auth/mail_login_servers.go:417以降、auth/mail_login_accounts.go の Server、views/admin_audit_activity.go:69–89。action をキーに連結。target は Label（空ならID）で両方ともドメイン。server は追加・保存後または解除直前の IMAP host:port か JMAP セッションURL。SMTPは別属性。|
|G03|11|一覧、空表示、追加、入力説明、通知、取得・更新失敗と登録消失を区別。完全一致のドメイン単位で、ワイルドカード不可。入力パスワードの送信先を明示。|
|G04|9|編集名・見出し・保存結果は対象ドメイン。許可先保存だけではセッションを破棄しない。auth/mail_login_accounts.go:502–512 と auth/mail_login.go:335–352 で従来の接続先を維持し、移転時は新しい許可先との一致を確認。待機者は auth/mail_login_setups.go:83 の現行設定を参照。|
|G05|8|検出は保存前の候補。手動入力案内、重複、グループ消失、error.＋domain/jmap と IMAP/SMTP 共通の server を handler:217–251,494–509 と正規化処理で確認。ポートは1～65535。|
|G06|9|protocol から imap/smtp を組み立て、JMAPは独立欄。暗号化なしは通信方式。username は alex または alex@入力例ドメイン、一覧では登録ドメインと Username の形式に従う。|
|G07|1|auth/mail_login_accounts.go:219,393–409、auth/mail_login_setups.go:190、handler/account_mail_sign_in.go:99–115。管理者は UsersCredentials、許可外ならさらに SecurityChange。許可先管理は SecurityChange、招待は UsersInvite。本人はポリシーと許可先の照合が必要。Has はドメイン・種類・ユーザー名に加え IMAPのホスト・ポート・暗号化またはJMAPのオリジンを確認。登録だけで認証は完了しない。|
|G08|7|auth/mail_login_new_people.go の自主登録、初回のユーザー作成・メールアカウント追加、削除・招待取消後の再登録制限、既存メールボックスの重複抑止を確認。グループなしと名称付き表示を区別。|
|G09|4|auth/mail_login_servers.go:254–255 の mail_logins と mail_login_setups はドメイン別、各表 user_id 単位。利用設定数と初回待ち数でありセッション数ではない。一覧・編集・解除の計6組は i18n.N と Number を使用し one/other 同訳。待ち0人は非表示、利用0人は一覧・解除で表示。|
|G10|5|handler:337–415。いずれかの規則で全条件を満たせば通過。refused. に理由を連結。domain/server は許可リスト判定値、private/unencrypted は host:port、type は storage/mail_allowlist.go の AccountTypeName による IMAP または JMAP。|
|G11|6|自主登録時は指定グループを含む NewPerson の実効ポリシー。サインイン方法の拒否を先に判定し、残る5理由は refused_new. に同じ接尾辞・値を適用。|
|G12|9|auth/mail_login_servers.go:371–383。ドメインの許可登録を解除。登録済み認証は継続し、新たな有効化には追加権限が必要。初回待ちは再許可までその方法で入れない。操作名・確認・通知と人数句を照合。|

## master 固有の実装上の確認候補

旧台帳とは別管理。いずれも原文と共通の挙動で、訳文だけの変更は行わない。

- G02 はグループ等だけの保存でも changed が同じ認証先への変更と読める。ChangeMailLoginServer は認証先自体の差を条件にしない。
- G10 は複数規則が別々の理由で拒否すると最初の理由だけを表示する。全条件を満たす規則がない場合も、その個別条件を許可する規則はあり得る。
- G08 は削除時にメールアドレスを読み取れない場合、再登録防止対象に含められない例外がある（auth/mail_login_new_people.go:349–358）。
- G12 は利用0人でも継続案内を表示する（templ:235）。G05 の https:// は推奨入力例で、jmapOrigin は http も受理し、平文可否を別判定する。

## 静的検証

validate.cjs 合格。9,387件で reviewed 9,064、intentional_english 45、確定9,109、untranslated 276、context_needed 2。親から承認訳と status・translation_sha256 だけを置換した期待値と全体一致。辞書・進捗各76件、対象外9,311件不変。原文SHA・プレースホルダー一致。git diff --check 合格。製品テスト、ビルド、CI、画面・実機確認、外部通信は対象外。

## 規範参照（Blob・全文取得範囲）

- 両 AGENTS.md 6c3f14621caef1de88d7c1c9fe124082034622dc L1–5
- Gofer-upstream/CONTRIBUTING.md 778478856c0c43a16fc557b755366b78d6301630 L1–191
- Gofer-research/CONTRIBUTING.md 909e957c6625f83da9541c0f3df5503f62ef764e L1–187
- docs/research/JA_WORKFLOW.md 8579c686333588c899cab2d207f7925390a205f4 L1–232（現行工程 L7–65）
- docs/research/JA_TRANSLATION_GUIDELINES.md 14e97f7947372003253b7b24bf9bddefa1455933 L1–283（機能・エラー・承認 L83–256）
- Gofer/internal/i18n/GLOSSARY-ja.md 54be2d0fefa1fe93c1cbd7a518492d924d788bcf L1–1036（接続 L420–599、認証・管理 L725–1036）

## 工程4 Dot独立監査 — PASS

2026-12-30、ユーザー承認76訳（4変更）と工程3の反映結果を独立入力・逐語照合。変更ファイル集合6件、候補辞書・進捗各76キー、対象外9,311キー、固定source・全9,387原文／訳文SHA・プレースホルダー、旧9,033確定訳、旧進捗、規範Blob一致、C50 stashを確認。validate.cjs・Git差分チェックPASS。reviewed 9,064、intentional_english 45、確定9,109／9,387、M01 76/354。旧翻訳とPR専用masterは無変更・clean。M01監査記録を保全し、研究ブランチのみを同期対象とする。製品自動テスト・ビルド・Actions・実機確認は行わない。
