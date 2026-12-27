# P7-D 正式編成（v0.29.0）

[固定キー・原文・使用箇所・関連Cキー](P7D_SCOPE.json) は編成時点の記録。旧分類・投影・実績・進捗は維持する。P7C_SCOPE.json の decision=D と v0.27.0-stage2/scope-projection.json の stage=D は同一の127件。以下の6件を除くoriginal 121件は現存し旧原文と一致、全件untranslated。Cの現存originalは2,813件すべてreviewed。

- retired — `admin.allowlist.description`
- moved_to_e — `admin.reset.detail`
- retired — `admin.security.description_allowlist`
- retired — `admin.security.exceptions_intro`
- moved_to_e — `admin.users.privacy`
- moved_to_e — `security.sessions.revoke_others_confirm`

英語辞書のデコード後のUnicodeコードポイント数を合計。重複・欠落とも0。01のみ単独試行。負荷・消費率を確認してから後続の合同実施を判断する。

| バッチ | 担当 | キー | 原文文字数 |
|---|---|---:|---:|
| P7D-01 | 管理者ユーザー削除・無効化・履歴保持 | 24 | 2337 |
| P7D-02 | 管理者認証・招待・パスワード再設定・初期設定 | 21 | 3037 |
| P7D-03 | 個人のサインイン・パスキー・認証アプリ・リカバリー | 19 | 2554 |
| P7D-04 | 接続先セキュリティ例外・プロキシ・JMAP・アカウント削除 | 22 | 3208 |
| P7D-05 | カレンダー・連絡先の権限・削除・復元・メール削除 | 35 | 3251 |
| 合計 | | 121 | 14387 |

refs は翻訳側の静的参照。plural は単複の基底、dynamic は組立箇所。server_text は対応表。関連Cは現存reviewedから選んだ照合候補。実機表示、全経路の到達性、実際の挿入値・権限別の挙動は編成時未確認。各工程で条件を実装と照合する。

## P7D-01 管理者ユーザー削除・無効化・履歴保持

- D01-G01 削除確認・拒否（13件）— 無効な一般ユーザー限定。接続先とローカル、履歴と認証情報、開始と完了を区別。入力値はユーザー名。
- D01-G02 無効化と結果（4件）— 単独・一括の停止範囲と保持対象、セッション件数を照合。
- D01-G03 再有効化（2件）— 既存の無効なセッションは復活しない。
- D01-G04 全セッション（1件）— ユーザー無効化と再サインイン可否を区別。
- D01-G05 所属解除（1件）— 非所属は対象外。アカウントを維持。
- D01-G06 管理者の保護（1件）— 本人と認証アプリを使える最後の管理者。
- D01-G07 履歴保存（2件）— 保存期間短縮時の完全削除と管理者操作履歴の検証範囲。I18N-130参照。

### P7D-01 工程5 最終確定

工程4のDot独立監査PASS、追加翻訳修正なし、承認済みの固定24キー／7グループをreviewedに確定。初回訳維持11／24キー（45.83%）、3／7グループ（42.86%）。変更13キーの由来はユーザー指摘に基づくDot提案4キー（admin.delete.description、admin.delete.audit、admin.audit.retention.note、admin.retention.note）とDot独立レビュー9キー。変更グループはG01・G02・G03・G07。Codex機能監査・工程4追加修正0件、別枠なし。翻訳工程1 HEAD `5727566a0516a940e66e1616e34a90031e068660`、工程3 HEAD `78e6692cb92c4a98442e071367253ad35556b803`、開始調査HEAD `3b972d18c0af04e9b8e85d44c4e995909206c8ae`。辞書Blob `29466a689ac00ebd03ecc90fec8f56ece4c2f24f` を維持。

G01は担当範囲と削除権限を持つ管理者が、無効な一般ユーザーを対象とし、ユーザー名の完全一致を確認する。開始・保留・再開と完了は別段階。確認ラベルは前半、固定半角空白、ユーザー名、固定半角空白、後半の順。Gofer側の認証アプリ登録情報、メールボックス認証情報、ローカルデータと、削除しない接続先データを区別。本人のエクスポートには再有効化、代替は停止後の検証済みサービスバックアップ。削除イベントは対象ID・ユーザー名をメタデータに保持し、subject_user_idは削除時NULLとなる。秘匿される情報の全範囲や全個人識別情報の削除は未確認。

G02は未失効セッションの更新行数と原文activeの差（I18N-157）。G02〜G04は無効化時の認証バージョン更新とMCPのトークン・OAuth許可への影響、管理者の全セッション無効化と本人側のMCP失効の別経路を区別（I18N-158）。再有効化のプロバイダー処理は再開要求・呼び出しと実際の成功を区別する。G05は所属解除に伴う実効ポリシーの変化・拒否条件を含む（I18N-159）。G06は自分の無効化拒否と、有効なSuper administratorと認証アプリ登録を要する保護条件を区別する（I18N-160）。

G07は管理者操作履歴とセキュリティの履歴の保存期間を区別。短縮後はワーカーが新しい閾値を用いて削除を進め、設定変更と削除完了は別。管理者操作履歴のチェックポイントは残存チェーン検証に使う。I18N-130のとおり途中の削除・改変と最新側の記録削除では検証可能範囲が異なる。全到達条件、実機、最新上流、上流Issue／PR重複、秘匿の全範囲は未確認。

承認13訳と辞書Blob不変、進捗24キー・対象外とメタデータ維持、全9,020キーのプレースホルダー、登録原文・訳文SHA-256各7,449件、正規validate・report・進捗自動テスト、台帳160件の索引・本文一致と差分を確認。確定後reviewed 7,387、intentional_english 28、translated 34、untranslated 1,568、context_needed 3。レビュー確定7,415／9,020、P7-D 24／121（残り97）。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。

### P7D-01 工程6 Dot最終独立監査

**確認範囲内PASS、追加修正不要。** 基準v0.29.0、翻訳実リモートHEAD `78e6692cb92c4a98442e071367253ad35556b803`、調査実リモートHEAD `372fdcc727f8cf72723ad8ff0636a75c3a8e4b38`。承認13訳の逐語一致、工程3後の辞書Blob `29466a689ac00ebd03ecc90fec8f56ece4c2f24f` 不変、D01固定24キー／7グループreviewed確定、進捗変更集合24キー・対象外・メタデータ維持、P7D_SCOPE.json Blob不変を確認。英日9,020キーの集合・空訳・プレースホルダー出現数に不一致なし。登録原文・訳文SHA-256各7,449件（計14,898件）を独立再計算し全件一致、原文カタログハッシュ一致。初回訳維持11／24キー（45.83%）、3／7グループ（42.86%）、ユーザー指摘に基づくDot提案4キー、Dot独立レビュー9キー、追加修正・別枠なし。実差分上の変更グループG01・G02・G03・G07を照合。調査コミットは進捗・研究文書2件・台帳のみ。既存研究本文維持、I18N-157〜160追加、既存台帳本文維持、160件の索引名・本文見出し完全一致・昇順を確認。削除対象、未失効セッション更新件数と有効件数の差、認証バージョンとMCPアクセス、グループ所属・実効ポリシー、Super administratorの保護条件を静的照合し台帳記録を妥当と判断。G01の秘匿範囲全体、G07のワーカー処理と残存チェーン検証範囲の未確認事項を維持。正規validate・report・進捗自動テスト・clean・stash維持はCodex報告。ブラウザー・実機、全到達条件、最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CI未確認。全体レビュー確定7,415／9,020キー（82.21%）、P7-D確定24／121キー（残り97）、P7-C確定2,813／2,813維持。辞書・進捗・用語集・製品コード・台帳は追加変更しない。

## P7D-02 管理者認証・招待・パスワード再設定・初期設定

- D02-G01 招待・再設定（7件）— 招待と再設定、管理者と一般ユーザー、送信とコピー、トークン発行の有無。
- D02-G02 認証要件（10件）— 個別と全体、パスキー単独と追加要素、既存セッション。
- D02-G03 初期設定（4件）— 既存パスワードとコードの件数・置換範囲。

### P7D-02 工程5 最終確定

工程4独立監査とユーザー承認を受け、固定21キー／3グループをreviewedに確定。初回訳維持7／21キー（33.33%）、0／3グループ（0%）。変更由来はDot独立レビュー14キー、ユーザー指摘0、Codex機能監査・工程4の新規変更キー0。工程4追加承認2キーは既変更キーの再修正であり重複計上しない。別枠なし。工程1翻訳HEAD `09ba4e1df9a3e5e8592f7fcb4c321140ae3893dc`、工程3翻訳HEAD `0fa32c39c8ae2d123ca409c3e83f745e539c25c9`、開始調査HEAD `c1d6c3638b9bd3bcbb4e56d69a72fc53d9c6d8c7`。

G01は招待と再設定、一般ユーザーと管理者、発行と使用を区別する。発行時は従来の認証情報とセッションを保持し、使用時の認証バージョン更新・セッション無効化と、管理者用の認証アプリ・未使用リカバリーコード・パスキーの失効を区別。無効なアカウントは無効のまま。強制パスワード変更は再設定トークンを作らず認証バージョンを更新する（I18N-158関連経路）。コピー文面の4行と引数を維持し、方法取得失敗・方法なし・パスワードのみの空配列共用をI18N-161に記録。I18N-107は発行時の共用エラーで別経路。管理者トークン使用と管理画面アクセス成立の条件差をI18N-163に記録。

G02は全体認証方針と個別2要素要件、パスキー単独、認証アプリ追加要求、既存セッションの扱いを区別する。個別設定と実効ポリシーの差をI18N-162に、有効化時の認証アプリ未設定エラーの対象範囲をI18N-164に記録。個別要件解除後の認証コード要求はI18N-109の関連経路。I18N-108は認証アプリ無効化時の実行エラーで別経路。

G03は初期設定の所有者パスワードと未使用リカバリーコードの置換予定を単複両キーで維持。現行の対象検証と完了処理は新規管理者の作成のみを許すため通常経路の既存認証情報の置換件数は0件。I18N-076への関連補足とする。

承認14訳と追加2訳、辞書変更集合2キー・対象外、進捗21キー・対象外とメタデータ、全9,020キーのプレースホルダー、登録原文・訳文SHA-256各7,470件、正規validate・report・進捗自動テスト、台帳164件の索引・本文一致と差分を確認。確定後reviewed 7,408、intentional_english 28、translated 34、untranslated 1,547、context_needed 3。レビュー確定7,436／9,020、P7-D 45／121。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。

### P7D-02 工程6 Dot最終独立監査 — PASS

翻訳HEAD `67be28f49617254f49200d17c86d137baa9a736c`、工程5調査HEAD `2ef14be8dd770d870b195ec7f35e1f1054f36aa5` を実リモートで確認。工程1からの変更14キー（追加承認2キーは重複計上なし）、初回訳維持7／21キー（33.33%）、0／3グループ（0%）。最終承認14訳逐語一致、工程5辞書差分2キーのみ、対象外・単複・4行コピー文面維持。固定21キーのみreviewed化、対象外進捗・メタデータ・固定範囲・正本用語集維持。英日9,020キー集合・プレースホルダー出現数、登録原文／訳文SHA-256各7,470件（計14,940件）を独立照合し不一致0。I18N-161〜164の新規記録、I18N-076・109・158の指定補足、台帳164件の索引・本文見出し一致と昇順、研究文書の既存本文維持を確認。レビュー確定7,436／9,020（82.44%）、P7-D 45／121。正規validate・report・進捗自動テスト・差分チェック、ローカルclean・C50保全stashはCodex報告でPASS。実機・全到達条件・最新上流・上流Issue／PR重複、Goテスト・製品JS統合テスト・ビルド・CIは未確認／未実施。D02確定。D03以降には未着手。

## P7D-03 個人のサインイン・パスキー・認証アプリ・リカバリー

- D03-G01 アプリとセッション（3件）— 連携解除の範囲と履歴の保存。
- D03-G02 パスキーと認証アプリ（10件）— 追加認証の切替と登録・解除条件。
- D03-G03 パスワード（2件）— 変更と本人確認の区別。
- D03-G04 リカバリー（4件）— 一度限りの表示と旧コード失効の時点。

### P7D-03 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定19キー／4グループをreviewedに確定。追加改訳なし。初回訳維持3／19キー（15.79%）、0／4グループ。変更由来はユーザー指摘に基づくDot提案13キー、Dot独立レビュー3キー。Codex機能監査・工程4の追加修正0、別枠なし。工程1翻訳HEAD `99133ac99012416e411cbbfe4f5f9cddb7e840e7`、工程3翻訳HEAD `b392d1f96959a266fad5e5a5ef26c93d7474fa56`、開始調査HEAD `2a2d7e1b77f7aac847c85a7c8493d6b34e9c6a44`。

G01は外部サインインIDとメールボックス接続・アクセス許可を区別。Google・Microsoft・汎用OIDCのID解除は認証バージョン更新と全旧セッション失効後、現在のブラウザーに新セッションを発行し、メールボックス認証情報を操作しない。英語確認文のセッション失効未記載をI18N-165に記録。I18N-151は残存主要認証手段の条件で別。履歴の失効後30日、アイドル期限・絶対期限と削除処理の実行時期をI18N-166に記録。I18N-121は端末数とセッション数、I18N-155は対象参照不一致の共用エラーで別。

G02はパスキー登録と追加認証設定の変更を区別。ON時、パスキー単独の現在セッションが新要件を満たさなければ再サインインが必要。確認ダイアログは変更前の未来の影響を表示。個別要件、管理者・全体方針、認証アプリの登録有無を区別しI18N-109・162に関連経路を補足。パスワード認証でアプリが必須かつ未設定なら登録に進む。認証アプリはコード確認完了で有効化し、無効化には残存手段と実効方針の条件があり、未使用リカバリーコードと他のセッションも失効する。I18N-108は無効化時の共用エラー。認証バージョン更新経路はI18N-158に補足。

G03はパスワード変更前の本人確認と変更後の新セッション発行を区別。G04はリカバリーコードの一度限りの表示、保存確認待ちの再生成、保存確認後の置換完了時の旧未使用コード失効と、本人の未使用コード一括無効化を区別。

承認16訳と初回維持3訳、辞書Blob不変、進捗19キーと対象外・メタデータ、全9,020キーのプレースホルダー、登録原文・訳文SHA-256各7,489件、正規validate・report・進捗自動テスト、台帳166件の索引・本文・差分を確認。確定後reviewed 7,427、intentional_english 28、translated 34、untranslated 1,528、context_needed 3。レビュー確定7,455／9,020、P7-D 64／121。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。

### P7D-03 工程6 Dot最終独立監査 — PASS

翻訳HEAD `b392d1f96959a266fad5e5a5ef26c93d7474fa56`、工程5調査HEAD `42f97e0c62204d0602116ff08030dfec67bba77a` を実リモートで確認。工程1からの変更16キー（ユーザー指摘13、Dot独立3）、初回訳維持3／19キー（15.79%）、0／4グループ。承認16訳逐語一致、工程5辞書無変更、対象外・E移管キー維持。固定19キーのみreviewed化、対象外進捗・メタデータ・固定範囲・正本用語集維持。英日9,020キー集合・プレースホルダー出現数、登録原文／訳文SHA-256各7,489件（計14,978件）を独立照合し不一致0。I18N-165・166の新規記録、I18N-109・158・162の指定補足、台帳166件の索引・本文見出し一致と昇順、研究文書の既存本文維持を確認。レビュー確定7,455／9,020（82.65%）、P7-D 64／121。正規validate・report・進捗自動テスト・差分チェック、ローカルclean・C50保全stashはCodex報告でPASS。実機・全到達条件・最新上流・上流Issue／PR重複、Goテスト・製品JS統合テスト・ビルド・CIは未確認／未実施。D03確定。D04以降には未着手。

## P7D-04 接続先セキュリティ例外・プロキシ・JMAP・アカウント削除

- D04-G01 接続例外と経路（14件）— HTTP検出、平文、プライベート接続先の承認と取消、プロキシの範囲。
- D04-G02 JMAP（4件）— サービスごとの権限と送信経路。
- D04-G03 接続アカウント（4件）— メールとDAVの連結値、ローカルと外部の削除範囲。

### P7D-04 担当変更試行と独立機能監査

今回のみ従来の6工程の担当分担を変更し、Dotが初回翻訳・実装調査、ユーザーがレビュー・承認、Codexが独立機能監査と確定を担当した。Codexの初回翻訳は行っていない。Dot初回訳維持20／22キー（90.91%）、2／3グループ（66.67%）。ユーザー指摘は private_ack の読点1キー、Codex独立機能監査による追加承認は admin.proxies.detail の1キー。従来のCodex初回訳の維持率とは別試行。

- D04-G01（14件） `admin.proxies.detail`、`admin.security.http_ack`、`admin.security.http_confirm`、`admin.security.http_detail`、`admin.security.plaintext_ack`、`admin.security.plaintext_confirm`、`admin.security.plaintext_detail`、`admin.security.private_ack`、`admin.security.private_confirm`、`admin.security.private_detail`、`admin.security.revoke_confirm`、`admin.security.warning`、`admin.security.warning_title`、`security.mail.description`。
- D04-G02（4件） `identities.jmap_send_through`、`server.error.the_jmap_server_doesnt_offer_calendars_for_this`、`server.error.the_jmap_server_doesnt_offer_contacts_for_this`、`server.text.sending_wont_work_the_jmap_server_doesnt_let`。
- D04-G03（4件） `settings.account.delete_after`、`settings.account.delete_before`、`settings.account.delete_dav_after`、`settings.account.delete_dav_before`。

G01はHTTP検出、平文、プライベート接続先の一致条件、名前解決、ユーザー別実効プロキシ、例外取消後の再接続を静的確認。プロフィール画像は既定ポリシー、購読カレンダー・外部画像は対象ユーザーの実効値を参照し追加承認訳に反映。G02はJMAPの連絡先・カレンダー・送信能力、トークン案内、別SMTP送信後のコピー保存と失敗条件、ドメイン単位の許可と更新を確認。G03はsettings.templでメールアドレスとDAVアカウント名の挿入、ローカル削除と接続先データ、受付と完了を区別した。

HTTP検出のMX由来ドメインはI18N-167、実効プロキシはI18N-133に補足。I18N-134・135は削除警告と対象アカウントの照合、I18N-015は接続テスト結果、043はプロキシ削除時の再接続、070・071は削除処理、078は差出人追加可否の既存論点。JMAP送信済みコピー失敗とアカウント削除は別経路として扱う。

固定22キーをreviewedに確定。reviewed 7,449、intentional_english 28、translated 34、untranslated 1,506、context_needed 3。レビュー確定7,477／9,020、P7-D 86／121。登録原文・訳文SHA-256各7,511件。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Goテスト・製品JS統合テスト・ビルド・CI・実機確認は未実施。Dot最終独立監査待ち。

### P7D-04 Dot最終独立監査 — PASS

翻訳HEAD `3c8f84430e8790a7a0392b26e3a854db3197f814`、確定調査HEAD `3f1fe883eb76a61a76fa8ccdf97b9589b065acfe` を実リモートで確認。担当変更試行としてDot初回翻訳、ユーザーレビュー、Codex独立機能監査・確定、Dot最終監査を実施。初回訳維持20／22キー（90.91%）、2／3グループ（66.67%）、ユーザー指摘1、Codex独立監査1。最終承認22訳逐語一致、辞書変更集合22キーのみ、連結前後・対象外維持。固定22キーのみreviewed化、対象外進捗・メタデータ・固定範囲・正本用語集維持。英日9,020キー集合・プレースホルダー出現数、登録原文／訳文SHA-256各7,511件（計15,022件）を独立照合し不一致0。I18N-167とI18N-133指定補足、台帳167件の索引・本文見出し一致と昇順、研究文書の既存本文維持を確認。レビュー確定7,477／9,020（82.89%）、P7-D 86／121。正規validate・report・進捗自動テスト・差分チェック、ローカルclean・C50保全stashはCodex報告でPASS。実機・全到達条件・最新上流・上流Issue／PR重複、Goテスト・製品JS統合テスト・ビルド・CIは未確認／未実施。D04確定、D05未着手。

## P7D-05 カレンダー・連絡先の権限・削除・復元・メール削除

- D05-G01 カレンダー権限（15件）— 共有・所有、変更対象、全権限確認の断片。
- D05-G02 予定削除（9件）— 初期表示とJS更新、単発・個別・全体。
- D05-G03 アドレス帳と復元（6件）— 同期停止、ゴミ箱、復元先と未解決の状態。
- D05-G04 連絡先の消去（4件）— 全件と自動検出分の対象差。
- D05-G05 メール操作（1件）— 削除とローカルの取り消し、接続先の状態。

### P7D-05 担当変更試行と独立機能監査

今回のみ従来の6工程の担当分担を変更し、Dotが初回翻訳・実装調査、ユーザーがレビュー・承認、Codexが独立機能監査と確定を担当した。Codexの初回翻訳は行っていない。Dot初回訳維持26／35キー（74.29%）、3／5グループ（60%）。ユーザー指摘に基づく変更8キー、Codex独立監査による追加承認1キー。従来のCodex初回訳とは別集計。

- D05-G01（15件） `calendar.color.allow_access`、`js.calendar.access.allow`、`js.calendar.access.color`、`js.calendar.access.owned`、`js.calendar.access.personal`、`js.calendar.access.title.color`、`js.calendar.access.title.delete`、`js.calendar.access.title.remove`、`js.calendar.access.title.rename`、`js.calendar.access.title.rename_mine`、`settings.calendar_sync.allow_full`、`settings.calendar_sync.created_only`、`settings.calendar_sync.full_access_after`、`settings.calendar_sync.full_access_before`、`settings.calendar_sync.full_access_title`。
- D05-G02（9件） `calendar.delete.event_note`、`calendar.delete.occurrence_note`、`calendar.delete.series_note`、`calendar.delete.title_event`、`calendar.delete.title_occurrence`、`js.calendar.delete.confirm_event`、`js.calendar.delete.confirm_event_detail`、`js.calendar.delete.confirm_occurrence`、`js.calendar.delete.confirm_occurrence_detail`。
- D05-G03（6件） `contacts.book_stop.remove_detail`、`contacts.place.restore_description`、`contacts.view.trash_notice`、`js.contacts.trash.confirm_restore`、`js.contacts.trash.confirm_restore_single`、`js.contacts.unresolved.arrived_detail`。
- D05-G04（4件） `settings.contacts.clear_all_confirm`、`settings.contacts.delete_discovered_description`、`settings.contacts.delete_discovered_dialog`、`settings.contacts.delete_discovered_warning`。
- D05-G05（1件） `settings.operations.undo.delete`。

G01はGoogleカレンダーの権限、所有と共有、色、再認証とリンク連結を確認。メイン・ファミリーカレンダー削除制限を追加承認訳に反映。G02は単発・個別回・全体の削除と接続先を確認。G03は同期停止、ゴミ箱、復元先、書き戻し登録と成功を区別。G04は自動検出と手動保存、再登録禁止条件を確認。G05はGofer内の保留削除の取り消しと再表示条件を確認。I18N-168〜170を新規記録しI18N-139を補足。

固定35キーをreviewedに確定。reviewed 7,484、intentional_english 28、translated 34、untranslated 1,471、context_needed 3。レビュー確定7,512／9,020、P7-D固定121／121。登録原文・訳文SHA-256各7,546件。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Goテスト・製品JS統合テスト・ビルド・CI・実機確認は未実施。Dot最終独立監査待ち。Dパート完了宣言は監査後。
