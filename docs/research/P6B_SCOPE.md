# P6-B 対象キー調査と工程分割案

## 調査基準と範囲

基準辞書はv0.26.0（`e7c193c3a5cb9b0c00a00d638c3e520c235a4491`）。翻訳worktreeは`i18n/japanese`、HEAD `1ba010db80095e6c5096a3de857017f8297c19b3`。進捗データは`research/ja-localization`、HEAD `e82bf2ee2fbad6131e48700a80dcbb3edcb4bf4c`時点を基準にした。

キー集合の正本は`docs/research/P6B_SCOPE.json`。後続工程は`categories.<分類>.keys`を対象一覧とし、分類間の重複・欠落を検証できる。

対象は**813キー**。全件未翻訳で、翻訳済み・レビュー済み・意図的な英語維持・文脈確認待ちは各0件。

| 機能分類 | キー数 | 未翻訳 | 翻訳済み | レビュー済み | 英語維持 | 文脈確認待ち |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 一覧・選択・一括操作・処理状態 | 268 | 268 | 0 | 0 | 0 | 0 |
| 検索・絞り込み | 187 | 187 | 0 | 0 | 0 | 0 |
| 閲覧・スレッド・受信添付 | 131 | 131 | 0 | 0 | 0 | 0 |
| フォルダー・ラベル | 223 | 223 | 0 | 0 | 0 | 0 |
| 複数画面で共用するサーバー応答 | 4 | 4 | 0 | 0 | 0 | 0 |
| **合計** | **813** | **813** | **0** | **0** | **0** | **0** |

## キー集合と分類方法

接頭辞全体は796キー（mail 382、js.mail 343、folder 8、folders 3、js.folders 42、js.labels 18）。うち60キーは作成・編集・アカウント間転送・予定通知など後続工程へ分離した。残る736キーに、folder/label管理画面で使うsettings.folders系10キーとsettings.account系4キー、閲覧画面のcontacts.avatar.alt/view 2キー、関連server.error 20キー・server.msg 5キー・server.text 35キーを使用文脈から追加した。

各分類の全キー名、進捗状態、主なテンプレート・コード、依存関係、翻訳注意点はP6B_SCOPE.jsonに格納した。

主な実使用箇所：

- 一覧：`internal/views/maillist.templ`、`internal/views/sidebar.templ`。JSは`assets/js/app.js`、`actions.js`、`mail-card-layout.js`。
- 閲覧・スレッド：`internal/views/mailview.templ`、`email_print.templ`、`mail_source.templ`。本文・添付取得は`internal/handler/user_mail_body.go`、`user_mail_body_error.go`、`user_mail_attachments.go`、原文表示は`message_source.go`。
- 検索：`internal/views/mail_search.templ`、`maillist.templ`、`assets/js/mail-search.js`、`internal/handler/mail_search.go`、`user_mail_views.go`。
- folder/label：`folder_picker.templ`、`folder_move.templ`、`folders_manage.templ`、`folder_roles.templ`、`assets/js/folder-picker.js`、`label.js`、`internal/handler/folder_manage.go`、`labels.go`。
- サーバー応答：`internal/handler/mail_operations.go`、`user_message_mutations.go`、`folder_empty.go`、`folder_mark_read.go`、`server_text.go`。

## 後続工程との境界

### P6-A・既存訳

`common.*`と`shortcuts.*`の既存レビュー済みキーはmanifestの`p6a_reference_only`に置き、再翻訳対象にしない。P5/P6-Aで確立した日付・数値書式も参照する。

### P6-C：作成・返信・転送・送信添付

`mail.compose`、`mail.draft.*`、`mail.quote.*`、`mail.from_warning.gmail`、`js.mail.compose/mailto/reply.*`、`compose.*`・`js.compose.*`と送信添付のserver.msgはP6-Cへ分離した。一覧・閲覧画面の返信／転送ボタンはP6-B、編集画面の本文・宛先・引用文・添付操作はP6-C。受信添付の名前・サイズ・ダウンロードはP6-B。

`mail.field.to/cc/bcc`は閲覧の宛先表示を主用途としてP6-Bで一度翻訳し、P6-Cから参照する。

### P6-D以降：設定・アカウント・カレンダー・ルール等

`mail.to_account.*`と`js.mail.transfer.*`はエクスポート／インポートに伴うアカウント間転送としてP6-D側へ送る。`mail.outgoing.calendar.*`は予定・招待の通知としてカレンダー工程へ送る。その他の管理設定、メールアカウント設定、セキュリティ全体も対象外。

folder/label管理ページの`settings.folders.*`と関連する`settings.account.*`は画面機能を優先してP6-Bに含めた。`mail.folder_menu.rules`と`mail.folder_menu.appearance`はメニュー上の入口ラベルのみP6-B。移動先のルール・外観設定は後続工程。

### 分類保留

`server.error.attachment_not_available`と`server.error.attachment_not_found`はserver_text.goに対応があるが、受信添付ハンドラーから原文が返る経路を特定できないため割り当て保留とした。manifestのclassification_holdに記録し、813キーに含めない。

`server.msg.this_account_needs_to_be_reconnected_before`は`internal/handler/user_mail_body_error.go`の`writeEmailBodyError`で恒久OAuthエラー時に設定され、`internal/handler/user_mail_body.go`の`handleUserEmailBody`が本文取得失敗時にこの処理を呼ぶ。閲覧ペインで本文ダウンロード前にメールアカウントの再接続を案内する文言のためP6-B3に分類した。これはP6-AのGoferサインイン認証ではなく、メールアカウント接続の通知である。

## 仕様上の翻訳注意

- 検索演算子（from:, after:, has:attachment等）は説明だけを翻訳し、クエリ文字列を保持する。現在のフォルダー、選択フォルダー、子孫、全アカウント、ローカルフォルダーの範囲を区別する。
- 一覧と閲覧の操作は現在選択されているメッセージ／スレッドに作用する。既読、スター、迷惑メール、ゴミ箱、完全削除の状態・結果を混同せず、複数形形式も維持する。
- IMAP等のフォルダー、Gmailラベル、Localフォルダー、Trash内、ネスト対応、アカウント間移動の違いがある。全プロバイダーで同じ動作と決めつけない。
- 本文の遅延取得・再取得・サイズ上限・外部画像・翻訳表示・原文表示を区別し、エラー原因や再試行可否を推測で補足しない。
- 受信添付はMailViewAttachments/MailViewThreadItemAttachmentsが表示し、送信添付とは操作・画面が異なる。server_text.goのサーバー由来文言は利用者向け表示か診断文言か使用箇所を確認する。

## 翻訳工程案

各工程は翻訳と独立監査を分ける。翻訳完了後にキー集合・辞書・プレースホルダーを検証してCommit/Pushし、ChatGPTのGitHub独立レビュー後に進捗をreviewedへ更新する。実画面の人間確認は翻訳レビューと分けて管理する。

| 工程案 | 対象 | キー数 |
| --- | --- | ---: |
| P6-B1 | 一覧・選択・一括操作・処理状態と共有応答2キー | 270 |
| P6-B2a | 検索フィルター | 111 |
| P6-B2b | 検索コマンド・検索範囲 | 76 |
| P6-B3 | 閲覧・スレッド・受信添付・閲覧側共有応答2キーと再接続通知 | 133 |
| P6-B4 | フォルダー・ラベル | 223 |
| **合計** | | **813** |

工程分割は機能のまとまりを優先した。共有サーバー応答4キーのうち2キーを一覧（P6-B1）、2キーを閲覧（P6-B3）に割り当て、本文再接続通知1キーを閲覧工程へ追加した。検索は条件UI（111）と構文・検索範囲（76）に分ける。B1は一覧表示（96）、選択・一括操作（135）、同期・処理状態・共有サーバー応答（39）に分割する。B4はフォルダー・ラベル管理（139）とメールへの割り当て・移動・容量表示（84）に分割する。各子工程の固定キー集合はmanifestの`work_units`に格納した。P6-B1の子工程は96・135・39キー、P6-B4の子工程は139・84キーで、各親工程の対象集合と完全一致する。翻訳と独立監査は別タスク・別コミットとし、各段階でCommit/Push後にChatGPTのGitHub独立レビューを受ける。フォルダー対Gmailラベル、不可逆操作、検索構文、セキュリティ警告は人間レビュー候補。

## 検証と作業境界

- 全対象キーの英語辞書存在、分類・親工程・子工程の重複なし、全体の進捗状態合計一致を確認した。未翻訳キーは参照専用に含めず、機能の主使用箇所に基づいて工程へ分類する。
- 対象キーは現行translation-progress.jsonと照合した。P6-A共通訳は参照用リストに置いた。
- 文書生成後にgit diff --checkを実施する。
- 今回は辞書・製品コード・翻訳進捗JSONを変更せず、翻訳、Goテスト、CI、Dockerビルド、実機検証も行わない。
