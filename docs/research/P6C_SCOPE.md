# P6-C 対象キー調査と工程分割

## 基準と固定集合

基準は v0.26.0（`e7c193c3a5cb9b0c00a00d638c3e520c235a4491`）。調査時の翻訳 worktree は `i18n/japanese` HEAD `9e341c8af6f6bff1b8517166d621fff8c6ad2ce1`、調査 worktree は `research/ja-localization` HEAD `99afbf66e27df5386f268832c9162c279e736f9b`。固定キー集合と作業単位の正本は `P6C_SCOPE.json` の `work_units.*.keys` とする。P6-Bと同様、作業単位間の重複を許さない。初回翻訳はこの対象範囲に対するChatGPTの独立レビューがPASSするまで開始しない。

新規作成・下書き、返信・全員に返信・転送の編集部分、差出人・宛先、本文と書式、送信添付、送信・予約・送信状況・再試行およびそれらの通知・確認を対象とする。`compose.*` 94、`js.compose.*` 152、`js.outgoing.*` 24に、P6-Bから引き継いだ17キーと、実装の応答・状態から確認した共有サーバー文言63キーを加えた。計350キー。サーバー文言は他機能にも使われ得るため、翻訳時に共有先の意味を損なわないよう確認する。

| 作業単位 | 機能 | キー数 | untranslated | translated | reviewed | intentional_english | context_needed |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| P6-C1 | 作成画面、宛先・差出人、下書き | 104 | 104 | 0 | 0 | 0 | 0 |
| P6-C2 | 本文、書式、返信・転送の引用 | 90 | 90 | 0 | 0 | 0 | 0 |
| P6-C3 | 送信添付、アップロード | 58 | 58 | 0 | 0 | 0 | 0 |
| P6-C4 | 送信、送信予約、状態・再試行 | 98 | 96 | 2 | 0 | 0 | 0 |
| **合計** | | **350** | **348** | **2** | **0** | **0** | **0** |

translatedの2キーは `js.compose.retry_in.one`／`other`。既訳を無条件に上書きせず、送信状態文・設定画面側との整合性を確認する。`server.error.attachment_not_found`／`attachment_not_available` はP6-Bで保留されていたが、`collectComposeAttachments` から下書き保存・送信へ返る経路があるためP6-C3に入れる。

## 境界と参照

閲覧画面の返信・転送ボタン、受信添付の表示・保存はP6-Bの確定対象。`mail.field.to/cc/bcc`、`mail.column.subject`、`mail.filters.from`、`js.mail.action.reply/reply_all/forward` は参照のみとし、再翻訳しない。共通操作、ショートカット等のP6-A確定訳、P5の日付・数値書式も参照する。JSONの `reference_only` は関連参照例であり固定対象には含めない。

アカウントや差出人情報の設定画面（SMTPホスト、認証、ポート、パスワード等の設定）は後続の設定工程。作成時に送信経路を選ぶ文言と、送信できない理由として表示されるSMTP文言はP6-C。カレンダーの予定・招待送信、アカウント間のメール転送、署名そのものの設定・管理、連絡先管理は後続工程とし、作成画面の署名挿入は含める。P6-B分類保留の添付2キーは上記のとおり本工程へ移す。

## 作業順序と翻訳上の注意

P6-C1から始め、共通の宛先・差出人・下書きの用語を固める。次にP6-C2で本文・引用、P6-C3で添付を扱い、P6-C4で送信・予約・再試行をまとめる。P6-C3とP6-C4はアップロード完了待ち・サイズ上限で相互に用語を参照し、C4ではC1の下書きと差出人も参照する。各単位の翻訳と独立監査を分ける。

- `{count}`、`{name}`、`{reason}`、`{address}`、`{domains}`、`{size}`、`{limit}`、`{date}`、`{from}`、`{when}`、`{zone}`などの名前を保持する。`.one`／`.other` は両キーを維持する。
- 返信の `js.compose.quote.wrote_on`／`wrote` は日付と差出人を埋め込む。転送ヘッダーは各ラベルと値を固定の空白・改行で連結し、見出しに罫線を付ける。日本語での組み立てを実表示時に確認する。
- `js.compose.upload.attach_failed`／`insert_failed` は `{name}` と理由を組み合わせる。理由自体が文末句読点を持つ場合がある。`js.compose.retry_reason` と `js.compose.retry_in.*` は空白で連結される。差出人ドメインの一覧も `, ` で連結される。語順や区切りを辞書だけで自由に変えられない箇所は統合確認に引き継ぐ。
- Gmailの送信元変更、送信済みコピーの失敗、送信済みか不明な状態と再送による重複の可能性は区別する。送信予約はローカル時刻・タイムゾーン・下書き保存を伴う。プロバイダーごとの制限を一般化しない。

## 辞書だけでは解決できない実装課題

### 添付アップロード

静的確認では、`handleComposeAttachmentUpload` の不正アップロード・添付欠落・サイズ超過・保存失敗はそれぞれ4つの `server.msg` キーを通る。`uploadComposeAttachmentFile` はサーバーの `payload.error` を受け取り、`composeUploadErrorMessage` は英語正規表現で `too large`、`cancel`、`previewed inline`、`network|failed` を判定する。日本語訳された理由はこれらの英語条件に一致せず、最後に受信した理由がそのまま通知の `{reason}` に入る。辞書翻訳で既知の理由や通知文は翻訳できるが、英語判定に依存する分岐を言語非依存にするには製品実装の変更が必要。翻訳によりエラーの分類・案内が変わる可能性と、未知のサーバー理由が英語で残る可能性は別々に扱う。実行時の発生条件や画面表示は未確認。

### 送信状態API

`outgoingSendSummaryResponseFrom` は保存された `LastError` と `SentCopyLastError` を `serverText` に通さず返し、`assets/js/app.js` はその値を状態のtitleや送信通知に使う。これらの経路では対応する辞書キーだけを翻訳しても英語残留は解消しない。固定集合に含めた関連サーバーキーは `serverText` を通る他の応答との整合性を目的とし、当該状態APIの修正済みを意味しない。外部プロバイダー由来の自由文の翻訳可能性や実際の表示は未確認。

## 独立レビュー指摘への対応

調査HEAD `654c6e344b7f8366acd063da32e9f0c6a5c9e213` の固定347キーについて、指定された共有サーバー文言8キーの使用経路を追加確認した。JMAPの送信権限不足（`server.error.the_jmap_server_doesnt_let_this_login_send`）、SMTP平文接続でのOAuth禁止（`server.text.smtp_oauth_authentication_is_not_allowed_over_a`）、プロバイダーのSend As拒否（`server.text.the_provider_doesn_t_let_this_account_send`）は実送信失敗に関連するためP6-C4に追加し、350キーとした。3キーともuntranslated。前述の状態APIや送信結果イベントではエラーが未翻訳のまま渡される経路があるため、追加のみで英語残留が解消するわけではない。

残る5キーは対象外とする。`server.text.could_not_discard_the_draft_cleanup_will_retry` はTeams予定の下書き破棄、`server.error.this_identity_cant_send_through_its_own_server` と `server.pattern.send_as_denied` は差出人情報の設定・保存、`server.prefix.decrypt_smtp_password` はアカウント接続テストでの復号失敗、`server.text.sending_wont_work_the_jmap_server_doesnt_let` はJMAP接続テストの警告に属する。

## 検証と引き継ぎ

英日辞書は各7,660有効キーで集合が一致。固定キーの辞書存在、重複なし、作業単位への全件所属、単位別合計、進捗状態とP6-B集合の非重複を確認した。P6-A完了398キーは全件reviewedまたはintentional_englishで、今回の固定集合はuntranslatedまたはtranslatedのみのため重複しない。既知の英語辞書重複 `contacts.avatar.title` は修正しない。前工程で `translation-progress.cjs validate`、`report` とテストは成功しており、両HEADに変化がないため再実行しない。

添付の英語判定と送信状態APIの実際の表示、各作業単位の文字列の組み立て、プロバイダーごとの差、3スタイル・ライト／ダーク・スマートフォン表示はP6-C完了後の統合検証へ引き継ぐ。今回は辞書、進捗、製品、テスト、CIの変更、初回翻訳、ビルド、ブラウザー・実機検証を行わない。
