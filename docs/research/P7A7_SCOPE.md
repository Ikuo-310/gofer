# P7-A7 同期・処理：対象・再分類・グループ・作業単位案

以下の調査本文・JSONは独立レビュー前の暫定記録。固定A候補は調査時に未翻訳だった。独立監査PASSとユーザー最終承認後の確定実績は末尾を参照する。JSONに全105キーの用途・分類、Aグループ、参照の原文と現行訳・SHA-256・用途比較を記録する。同原文参照は自動採用しない。

## 基準・抽出照合

v0.26.0。翻訳開始時HEAD `8b1245251284a26bb11f26285a8058a759fac9ee`、調査開始時HEAD `15ae39b2fb4231d17be7c24bc04393367af52f7a`。両ブランチとも着手時クリーンで、ローカル追跡参照と一致。実際のリモートはユーザー提供の独立確認を参照し、Codexからは名前解決に失敗した。

P6元分類の同期・処理／A／untranslatedは105キー。現行untranslated 105、英日同値105、辞書欠落0、P7-A1〜A6元候補と各重複0。内訳はjs.settings.operations 1、js.settings.sync 1、js.sync 35、settings.operations 46、settings.outlook_push 9、settings.sync 10、settings.unified 3。進捗スクリプトvalidate成功、reportはuntranslated 5,021、translated 116、reviewed 2,497、intentional_english 26、context_needed 0、計7,660。

## 実装調査で確認した事項

- `internal/mail/gmail_api.go` の通常同期は初回履歴インポートが未完了なら再開し、完了後は履歴変更を用いる。修復は対象ラベルを取得し、先に履歴カーソルを取得してから履歴インポートを実施する。保存済みメールの全再取得とは限らず、用語集の「修復と全再同期」を参照する。`internal/mail/sync.go` と `assets/js/app.js` にアカウント単位の実行、スキップ、集計、キャンセル要求と完了表示がある。
- `internal/storage/mail_operations.go` の一覧はメッセージ変更、ラベル変更、IMAP／プロバイダー下書き、送信済みコピーを含む。`internal/views/settings.templ` の状態表示はparked、blocked、ambiguous、再試行可能、pending、processing／syncing／copying、sent_copy_pendingの順に判定し、最後にWaitingを使う。Waiting to copyは送信自体が済んだ後、送信済みコピーがpendingの状態を示す。
- 同じ`Queued`でも `settings.operations.details.queued` は登録日時欄、`settings.operations.state.queued`は待機状態であり別用途。`js.sync.status.queued`は同期対象の順番待ち。詳細のAttempts、Next try、Last changeは処理回数、次回予定、更新日時に対応する。`settings.operations.action.*` は操作の来歴に埋め込まれ、ボタンそのものとは用途が異なる。
- `mailOperationActionLabel`は曖昧な処理の`CanReconcile`を見てReconcile nowを選択する。`retryMailOperationTx`は同じ処理識別子と試行情報を保持し次回実行を早める。応答が失われた下書き作成は識別子・revisionから既存の下書きを探す（`internal/mail/user_provider_drafts.go`、`internal/handler/user_mail_delivery.go`）。送信済みコピーも曖昧なAPPENDの結果を調べる（`internal/handler/outgoing.go`）。IMAPの曖昧な送信済みコピーはMessage-IDで存在を探し、見つかれば記録を完了し、なければAPPENDする。曖昧なIMAP下書きはrevisionを検索し、見つからなければ追加してUIDとUIDVALIDITYを確認して完了する（`internal/handler/outgoing.go`、`internal/handler/user_mail_delivery.go`）。プロバイダーごとの全異常経路は未検証。通常同期・単なる再送・Gmail修復と区別する。
- Undo in Goferはparked状態のローカル変更を戻す操作で、外部サーバーを取り消す操作ではない（`internal/handler/user_mail_operations.go`）。送信済みフォルダーがない場合のChoose a Sent folderはアカウントのフォルダー役割設定を開き、その後Retryでコピーを処理する（`internal/views/settings.templ`）。
- Outlookの通知とScheduled checksはアカウントの選択肢で、後者を選ぶとサブスクリプションを削除する。Test connectionはメールと有効なカレンダー／連絡先の新規購読を作り、Microsoftが通知URLに到達できるかを確認する（`internal/handler/outlook_push_settings.go`）。状態判定は失敗が一つでもあればNot working、必要な購読がすべてworkingならWorking、それ以外はStarting（`internal/views/settings.templ`）。利用不可は機能の構成条件、Not workingは購読・検査の失敗を指す。
- `settings.outlook_push.setup_2` の原文 ` with ` は`setup_1`、`GOFER_OUTLOOK_WEBHOOKS=true`、`setup_2`、`GOFER_BASE_URL`、`setup_3`、`/webhooks/outlook`、`setup_4`の順に同一段落でDOM連結される。単独短文扱いにはできない。
- Sync Frequencyは共通の定期確認間隔、Account Sync Modeは各アカウントの方式・フォルダーの配置。IMAPのReal-timeは持続接続を使い、制限や異常で定期確認へフォールバックする。`settings.sync.idle_fallback_label`は警告アイコンのARIAラベルで、実際の理由はツールチップ。Gmail API、JMAP、Outlook Graphは別のAPI表示を使う（`internal/views/settings.templ`）。
- Unified foldersは複数アカウントの対応フォルダーをまとめる表示。Unified tagsはメール同期有効なアカウントのラベル名を大文字小文字を区別せず一度ずつ集約し、表示・順序・外観を管理する（`internal/views/helpers.go`、`internal/views/settings.templ`）。ルール管理用カテゴリや実際のメールラベルの変更と混同しない。

## 再分類・機能領域

| 領域 | A | B | C | D | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 背景メール処理 | 42 | 5 | 0 | 0 | 47 |
| 同期設定 | 10 | 1 | 0 | 0 | 11 |
| 同期・修復 | 10 | 25 | 0 | 0 | 35 |
| Outlook通知 | 8 | 0 | 1 | 0 | 9 |
| 統合フォルダー・タグ | 3 | 0 | 0 | 0 | 3 |
| 合計 | 73 | 31 | 1 | 0 | 105 |

Aは独立ラベル、操作、見出し、短い状態。Bは通知、進行・結果、文としての状態表示。CはHTMLコード要素間に置く連結断片。Dは0であり、処理にリスクがないという意味ではない。延期理由と各使用箇所は次表およびJSONに記録する。

## グループ・既存訳・バッチ

A 73キーを73グループ、異なる英語原文69種類に分けた。同一原文Accountは同期対象の代替名と処理詳細の欄名、Queuedは同期状態・処理状態・登録日時欄、Waitingは異なる処理系の状態であるため分割した。これらは翻訳時に同一表現を選ぶことを妨げない。

全領域のreviewedから同一原文を検索し、A 24キー／24グループに60参照を得た。両ハッシュ不一致は0。例えばArchiveの圧縮ファイル、Refreshの購読間隔、Queuedの送信待ちは異用途であり、各参照の用途比較をJSONに保存する。intentional_englishの同一原文参照・候補は0。正本用語集およびP6-B、P7-A6のメール操作確定訳を参照しつつ、操作ボタンと履歴表示の違いを確認する。

単一バッチ **P7-A7-1：73キー／73グループ**を提案する。同期・処理の用語と状態の区別を一度にレビューできる規模であり、独立レビューとユーザー承認を前提とする。

## 全105キーの用途と分類

| キー | 英語原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `js.settings.operations.refresh_failed` | Couldn't refresh | B | 一覧更新に失敗したときのJSの状態表示。延期：一覧更新に失敗したときのJSの状態表示を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.settings.sync.none_selected` | None selected | B | IMAPのリアルタイム／定期確認の各領域が空のときJSが表示する状態。延期：IMAPのリアルタイム／定期確認の各領域が空のときJSが表示する状態を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.account` | Account | A | 同期進捗で名称とIDが取得できないアカウントの代替名 |
| `js.sync.already_title` | Mail sync already running | B | 新規同期開始要求に対して既に処理中と返された際の通知タイトル。延期：新規同期開始要求に対して既に処理中と返された際の通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.cancel_failed` | Could not cancel sync | B | 同期キャンセル要求の通信が失敗した通知タイトル。延期：同期キャンセル要求の通信が失敗した通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.cancelling` | Cancelling mail sync | B | メール同期のキャンセル要求中に表示する通知タイトル。延期：メール同期のキャンセル要求中に表示する通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.cancelling_repair` | Cancelling Gmail repair | B | Gmail修復のキャンセル要求中に表示する通知タイトル。延期：Gmail修復のキャンセル要求中に表示する通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.checking_mailboxes` | Checking connected mailboxes… | B | 通常同期を開始した直後のメールボックス確認中の通知説明。延期：通常同期を開始した直後のメールボックス確認中の通知説明を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.dialog.already` | Mail sync is already running | B | 同期開始要求が既存実行中と判定された進捗ダイアログの副題。延期：同期開始要求が既存実行中と判定された進捗ダイアログの副題を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.dialog.cancelled` | Sync cancelled | B | 同期キャンセル完了時の進捗ダイアログ副題。延期：同期キャンセル完了時の進捗ダイアログ副題を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.dialog.finished` | Sync finished | B | 同期正常終了時の進捗ダイアログ副題。延期：同期正常終了時の進捗ダイアログ副題を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.dialog.issues` | Sync finished with issues | B | 問題を伴う同期終了時の進捗ダイアログ副題。延期：問題を伴う同期終了時の進捗ダイアログ副題を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.dialog.not_started` | Sync could not start | B | 同期開始失敗で対象数がゼロの進捗ダイアログ副題。延期：同期開始失敗で対象数がゼロの進捗ダイアログ副題を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.dialog.running` | Sync is running | B | 同期実行中の進捗ダイアログ副題。延期：同期実行中の進捗ダイアログ副題を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.folder` | Folder | A | 同期進捗で名称とIDが取得できないフォルダーの代替名 |
| `js.sync.issues` | Mail sync issues | A | 同期の問題一覧の見出し |
| `js.sync.meta.no_polled` | No polled folders | B | 定期確認対象フォルダーがなくIDLE除外がある場合のアカウント進捗。延期：定期確認対象フォルダーがなくIDLE除外がある場合のアカウント進捗を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.meta.waiting` | Waiting for account | B | アカウントの同期キュー待ちを示す進捗詳細。延期：アカウントの同期キュー待ちを示す進捗詳細を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.mode.complete` | Sync complete | B | 件数のない通常同期の完了を示す進捗モードの表示。延期：件数のない通常同期の完了を示す進捗モードの表示を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.mode.repair_complete` | Repair complete | B | 件数のないGmail修復完了を示す進捗モードの表示。延期：件数のないGmail修復完了を示す進捗モードの表示を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.mode.repairing_one` | Repairing Gmail account | B | 件数のないGmailアカウント修復中の進捗表示。延期：件数のないGmailアカウント修復中の進捗表示を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.preparing_repair` | Preparing Gmail repair… | B | Gmail修復開始直後の準備中通知の説明。延期：Gmail修復開始直後の準備中通知の説明を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.regular` | Regular sync | A | 進捗ダイアログでGmail修復と区別する通常同期モード名 |
| `js.sync.repair_and_sync` | Repair and sync running | B | 通常同期とGmail修復が同時に実行されている通知タイトル。延期：通常同期とGmail修復が同時に実行されている通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.repair_cancelled` | Gmail repair cancelled | B | Gmail修復キャンセル完了の通知タイトル。延期：Gmail修復キャンセル完了の通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.repair_complete` | Gmail repair complete | B | Gmail修復正常終了の通知タイトル。延期：Gmail修復正常終了の通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.repair_partial` | Gmail repair partly finished | B | Gmail修復が部分的に終了した通知タイトル。延期：Gmail修復が部分的に終了した通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.repairing_gmail` | Repairing Gmail | B | Gmail修復の実行中通知タイトルと一覧の読み込み表示。延期：Gmail修復の実行中通知タイトルと一覧の読み込み表示を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.status.cancelled` | Cancelled | A | 対象アカウントまたはフォルダーの同期キャンセル済み状態 |
| `js.sync.status.done` | Done | A | 対象アカウントまたはフォルダーの同期完了状態 |
| `js.sync.status.queued` | Queued | A | 同期対象アカウントのキュー待ち状態 |
| `js.sync.status.running` | Already running | A | 別の処理が実行中で今回スキップされた対象の状態 |
| `js.sync.status.waiting` | Waiting | A | 同期対象の既定の待機状態 |
| `js.sync.sync_cancelled` | Mail sync cancelled | B | 通常同期のキャンセル完了通知タイトル。延期：通常同期のキャンセル完了通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.sync_partial` | Mail sync partly finished | B | 通常同期の部分完了通知タイトル。延期：通常同期の部分完了通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.synced` | Mail synced | B | 通常同期の正常終了通知タイトル。延期：通常同期の正常終了通知タイトルを示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `js.sync.view_progress` | View progress | A | 同期進捗ダイアログを開く通知内ボタン |
| `settings.operations.action.archive` | Archive | A | メール変更の操作履歴でメールをアーカイブへ移す操作名 |
| `settings.operations.action.delete` | Delete | A | メール変更の操作履歴で削除操作の名前 |
| `settings.operations.action.empty_folder` | Empty folder | A | メール変更の操作履歴でフォルダーを空にする操作名 |
| `settings.operations.action.label_add` | Add label | A | メール変更の操作履歴でラベルを付与する操作名 |
| `settings.operations.action.label_remove` | Remove label | A | メール変更の操作履歴でラベルを外す操作名 |
| `settings.operations.action.mark_folder_read` | Mark folder as read | A | メール変更の操作履歴でフォルダー内を既読にする操作名 |
| `settings.operations.action.mark_read` | Mark as read | A | メール変更の操作履歴でメールを既読にする操作名 |
| `settings.operations.action.mark_unread` | Mark as unread | A | メール変更の操作履歴でメールを未読にする操作名 |
| `settings.operations.action.move` | Move | A | メール変更の操作履歴でメールを移動する操作名 |
| `settings.operations.action.not_spam` | Not spam | A | メール変更の操作履歴で迷惑メール指定を解除する操作名 |
| `settings.operations.action.spam` | Report spam | A | メール変更の操作履歴で迷惑メールを報告する操作名 |
| `settings.operations.action.star` | Star | A | メール変更の操作履歴でスターを付ける操作名 |
| `settings.operations.action.unarchive` | Move to Inbox | A | メール変更の操作履歴で受信トレイへ戻す操作名 |
| `settings.operations.action.unstar` | Unstar | A | メール変更の操作履歴でスターを外す操作名 |
| `settings.operations.background` | Background mail work | A | 保留中のメール処理一覧の見出し |
| `settings.operations.choose_sent` | Choose a Sent folder | A | 送信済みフォルダー未設定時に役割設定を開くリンク |
| `settings.operations.details` | Details | A | 個別メール処理の詳細を開く見出し |
| `settings.operations.details.account` | Account | A | 個別メール処理のコピー可能な詳細内のアカウント欄名 |
| `settings.operations.details.attempts` | Attempts | A | 個別メール処理の試行回数欄名 |
| `settings.operations.details.change` | Change | A | 個別メール処理のコピー可能な詳細内の変更内容欄名 |
| `settings.operations.details.copy` | Copy details | A | 個別メール処理の詳細をクリップボードにコピーするボタン |
| `settings.operations.details.error` | Error | A | 個別メール処理のエラー詳細欄名 |
| `settings.operations.details.last_change` | Last change | A | 個別メール処理の最終更新日時欄名 |
| `settings.operations.details.next_try` | Next try | A | 個別メール処理の次回試行予定日時欄名 |
| `settings.operations.details.queued` | Queued | A | 個別メール処理のキュー登録日時欄名 |
| `settings.operations.details.reference` | Reference | A | 個別メール処理の識別子欄名 |
| `settings.operations.group.title.empty_folder` | Empty a folder | A | グループ化されたフォルダーを空にする操作で対象名がない場合の見出し |
| `settings.operations.group.title.mark_folder_read` | Mark a folder as read | A | グループ化されたフォルダー既読化操作で対象名がない場合の見出し |
| `settings.operations.live` | Updates as work changes | B | 背景メール処理の一覧が更新に追随することを示す状態説明。延期：背景メール処理の一覧が更新に追随することを示す状態説明を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `settings.operations.not_scheduled` | Not scheduled | B | 処理の次回予定日時がない場合の代替表示。延期：処理の次回予定日時がない場合の代替表示を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `settings.operations.reconcile_now` | Reconcile now | A | 結果不明の処理を照合する実行ボタン |
| `settings.operations.refresh` | Refresh | A | 背景メール処理の一覧を更新するボタン |
| `settings.operations.retry_now` | Retry now | A | 失敗した個別処理を再試行するボタン |
| `settings.operations.state.blocked` | Blocked | A | 背景メール処理が実行を阻まれている状態 |
| `settings.operations.state.in_progress` | In progress | A | 背景メール処理を実行中の状態 |
| `settings.operations.state.queued` | Queued | A | 背景メール処理の実行待ち状態 |
| `settings.operations.state.reconcile` | Needs reconciliation | B | 背景メール処理の結果が不明で照合を要する状態。延期：背景メール処理の結果が不明で照合を要する状態を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `settings.operations.state.waiting` | Waiting | A | 背景メール処理の既定の待機状態 |
| `settings.operations.state.waiting_copy` | Waiting to copy | B | 送信済みメールのコピーがまだ実行待ちである状態。延期：送信済みメールのコピーがまだ実行待ちである状態を示す処理中・結果・状態の表示であり、独立した名称ではない。 |
| `settings.operations.title` | Mail operations | A | メール操作設定カードの見出し |
| `settings.operations.type.draft` | Draft sync | A | IMAPまたはプロバイダーへの下書き反映の処理種別 |
| `settings.operations.type.label` | Label change | A | ラベル付与や解除に対応するキューの処理種別 |
| `settings.operations.type.message` | Message change | A | メールの状態・移動などを反映するキューの処理種別 |
| `settings.operations.type.other` | Mail operation | A | 上記の種別に一致しないメール処理の代替種別 |
| `settings.operations.type.sent_copy` | Sent copy | A | 送信後に送信済みフォルダーへ保存するコピーの処理種別 |
| `settings.operations.undo` | Undo in Gofer | A | 保留中の変更をGofer内で戻す確認操作 |
| `settings.outlook_push.not_working` | Not working | A | Outlookの必要なWebhook購読の少なくとも一つが失敗した状態 |
| `settings.outlook_push.scheduled` | Scheduled checks | A | Outlookアカウントのプッシュ通知を使わない定期確認の選択肢 |
| `settings.outlook_push.setup_2` |  with  | C | Webhook有効化案内で環境変数のコード要素間を結ぶ断片。延期：環境変数を囲む別DOM要素と結合する文の断片であり前後を合わせて翻訳する。 |
| `settings.outlook_push.starting` | Starting | A | Outlookの必要なWebhook購読の準備中状態 |
| `settings.outlook_push.test` | Test connection | A | Outlook Webhookの購読と通知URL到達を調べる操作 |
| `settings.outlook_push.webhooks` | Webhook notifications | A | OutlookアカウントのWebhook通知を使う選択肢 |
| `settings.outlook_push.why` | Why webhook notifications aren't working | A | Webhookが機能しない理由を開く情報ボタンのARIAラベル |
| `settings.outlook_push.why_unavailable` | Why webhook notifications are unavailable | A | Webhookが利用できない構成の理由を開く情報ボタンのARIAラベル |
| `settings.outlook_push.working` | Working | A | Outlookの必要なWebhook購読がすべて正常な状態 |
| `settings.sync.api_title_gmail` | Gmail API sync | A | Gmail API方式のアカウント設定カード見出し |
| `settings.sync.api_title_jmap` | JMAP sync | A | JMAP方式のアカウント設定カード見出し |
| `settings.sync.api_title_outlook` | Outlook Graph sync | A | Outlook Graph方式のアカウント設定カード見出し |
| `settings.sync.frequency_title` | Sync Frequency | A | 共通の定期確認間隔を設定するカード見出し |
| `settings.sync.idle_fallback_label` | Show IDLE fallback reason | A | IDLEが定期確認へフォールバックした理由アイコンのARIAラベル |
| `settings.sync.mode_title` | Account Sync Mode | A | アカウントごとの同期方式と対象を設定するカード見出し |
| `settings.sync.realtime` | Real-time | A | IMAPのIDLE対象フォルダーを表示するリアルタイム領域の見出し |
| `settings.sync.realtime_note` | Real-time note | A | IMAPリアルタイム接続の注意を開くボタンに表示されるラベル |
| `settings.sync.realtime_note_label` | Show real-time sync note | A | IMAPリアルタイム接続の注意を開くボタンのARIAラベル |
| `settings.sync.tab_sync` | Sync settings | A | 同期設定のタブ名 |
| `settings.unified.enable_title` | Enable unified folders | A | 統合フォルダーの表示を切り替えるスイッチ項目名 |
| `settings.unified.title` | Unified folders | A | 統合フォルダー設定タブとカード、ナビゲーションの名称 |
| `settings.unified.tags_title` | Unified tags | A | 複数アカウントのタグをまとめた設定カードの見出し |

## 既存reviewed完全一致参照

参照の対象や役割はJSONの `context_comparison` を確認する。原文・訳文・両ハッシュ・照合結果はJSONに記録。

- P7A7-G001 Account：`js.mail.card_field.account`「アカウント」、`js.mail.filters.account_id`「アカウント」、`mail.filters.account`「アカウント」、`settings.signatures.account`「アカウント」
- P7A7-G002 Folder：`rules.field.folder`「フォルダー」
- P7A7-G006 Done：`common.done`「完了」
- P7A7-G007 Queued：`js.outgoing.status.queued`「送信待ち」
- P7A7-G011 Archive：`shortcuts.archive`「アーカイブ」、`js.mail.card_field.archiveAction`「アーカイブ」、`js.mail.action.archive`「アーカイブ」、`mail.card_action.archive`「アーカイブ」、`folder.archive`「アーカイブ」、`js.compose.kind.archive`「圧縮ファイル」、`rules.action.archive`「アーカイブ」
- P7A7-G012 Delete：`shortcuts.delete`「削除」、`js.mail.card_field.deleteAction`「削除」、`js.mail.action.delete`「削除」、`mail.card_action.delete`「削除」、`calendar.delete`「予定の削除」、`js.settings.address_book.delete_short`「削除」、`settings.account.delete`「削除」、`rules.bulk.delete`「削除」
- P7A7-G014 Add label：`js.mail.labels.add`「ラベルを付ける」、`rules.action.label`「ラベルを付ける」
- P7A7-G017 Mark as read：`js.mail.action.mark_read`「既読にする」、`mail.actions.mark_read`「既読にする」、`rules.action.mark_read`「既読にする」
- P7A7-G018 Mark as unread：`js.mail.action.mark_unread`「未読にする」、`mail.actions.mark_unread`「未読にする」
- P7A7-G019 Move：`js.mail.move.confirm`「移動」、`mail.move.confirm`「移動」、`js.calendar.move.action`「予定を移動」、`mail.to_account.move`「移動」
- P7A7-G020 Not spam：`js.mail.action.not_spam`「迷惑メールではないと指定」、`mail.actions.not_spam`「迷惑メールではないと指定」
- P7A7-G021 Report spam：`js.mail.action.report_spam`「迷惑メールとして報告」、`mail.actions.report_spam`「迷惑メールとして報告」
- P7A7-G022 Star：`shortcuts.star`「スターを付ける」、`js.mail.card_field.starred`「スター」、`js.mail.action.star`「スターを付ける」、`rules.action.star`「スターを付ける」
- P7A7-G023 Move to Inbox：`js.mail.action.move_to_inbox`「受信トレイに移動」、`mail.actions.move_to_inbox`「受信トレイに移動」
- P7A7-G024 Unstar：`js.mail.action.unstar`「スターを外す」、`mail.actions.unstar`「スターを外す」
- P7A7-G026 Choose a Sent folder：`js.mail.missing_folder.choose_sent`「送信済み用のフォルダーを選択」
- P7A7-G027 Details：`mail.source.details`「詳細」、`settings.appearance.weights.details`「詳細」、`js.mail.transfer.details`「詳細」
- P7A7-G028 Account：`js.mail.card_field.account`「アカウント」、`js.mail.filters.account_id`「アカウント」、`mail.filters.account`「アカウント」、`settings.signatures.account`「アカウント」
- P7A7-G030 Change：`rules.bulk.change`「一括操作」
- P7A7-G035 Queued：`js.outgoing.status.queued`「送信待ち」
- P7A7-G040 Refresh：`calendar.subscription.refresh`「更新間隔」、`calendar.mail.refresh`「更新」
- P7A7-G044 Queued：`js.outgoing.status.queued`「送信待ち」
- P7A7-G046 Mail operations：`settings.section.operations.title`「メールの処理」
- P7A7-G072 Unified folders：`mail.unified_folders`「統合フォルダー」

## 関連文言と後続確認

- 同期完了は処理の正常終了を示し、全メール本文の再取得を保証しない。通常同期、Gmail修復、全再同期、アカウント・フォルダー単位の進捗やキャンセル要求中／完了を画面で区別する。
- `settings.operations.action.*` は詳細・管理診断の操作名であり、単独ボタンと同じ訳を自動採用しない。操作名は `settings.operations.origin.*` の中点区切りに挿入される。対象フォルダー名や件数を伴うグループ見出しは別キーであり、複数形との整合を確認する。
- `mailOperationTargetLabel` は処理内部のoperation値をアンダースコアから空白へ置換して表示しており、ローカライズされない英語が出る可能性がある（`internal/views/settings.templ`）。実際の値と全プロバイダー経路の影響範囲は未確認。
- 同期設定の定期確認見出しはサーバー描画の `settings.sync.polling` とJS更新の `js.settings.sync.polling_title` を使用する。既存確定訳と整合を確認する。同期問題は単数・複数形とARIAラベルを別キーで組み立てる。
- Outlookの設定断片はコード要素の順序を維持した上で前後の文と一緒に扱う。IDLE理由のARIAラベルと実際のツールチップ、リアルタイム説明、Webhook利用不可と失敗の表示を実画面で確認する。
- 統合タグは同名をまとめる表示であり、アカウント固有のラベル自体を統合変更するとは限らない。既存 `mail.unified_folders` の確定訳「統合フォルダー」と整合させる。

## 検証・未確認事項

開始時の進捗validate／report、元候補・辞書・既存対象の照合は前回調査で実施した。今回の集合・ハッシュ・構文・差分の検証は実行結果を完了報告に記載する。ブラウザー、実機、Goテスト、JS統合テスト、Dockerビルドは未実施。全プロバイダーの異常経路、外部サーバーでの処理結果、画面の幅・読み上げ・サーバー描画後のJS更新は静的調査だけでは確定できない。

## P7-A7-1 最終翻訳・進捗確定

翻訳開始前 8b1245251284a26bb11f26285a8058a759fac9ee、対象調査 df78ef35212613988d1870eb609d655c6761fd6a、初回翻訳 f028578cf91a599b10e1d58d39f6b96f21052610、最終翻訳 68b3d0f99dd913026500f71acd92ffb661aa4f42。ChatGPTによる対象調査の独立監査・最終翻訳レビュー・GitHub実差分監査はPASS、ユーザー最終承認済み。調査途中に名前解決エラーが発生したが、調査完了時に実リモートを確認しPush成功した。

元A候補105キーから固定A 73キー／73グループ／英語原文69種類を確定し、73キーすべてreviewed、intentional_english 0。延期はB 31・C 1・D 0。初回辞書差分73、最終累積差分73、対象外差分0。初回からの変更8キー／8グループ、維持65キー／65グループ（89.04%）。対象調査時点のP7A7_SCOPE.jsonは変更せず、確定状態は本記録と進捗JSONで管理する。

| 由来 | キー | グループ |
| --- | ---: | ---: |
| ユーザー直接提案 | 2 | 2 |
| ユーザー指摘に基づくChatGPT提案 | 1 | 1 |
| ChatGPT独立レビュー | 5 | 5 |
| Codex独立翻訳再レビュー | 0 | 0 |
| 合計 | 8 | 8 |

| ID | 英語原文 | 初回訳 | 最終確定訳 | 由来・理由 |
| --- | --- | --- | --- | --- |
| G016 | Mark folder as read | フォルダーを既読にする | フォルダー内をすべて既読にする | ChatGPT独立レビュー：メールの一括既読化を明示 |
| G025 | Background mail work | バックグラウンドのメール処理 | バックグラウンドメール処理 | ChatGPT独立レビュー：簡潔な見出し |
| G034 | Next try | 次回の試行日時 | 次回再試行日時 | ChatGPT独立レビュー：日時欄と再試行の用語を明示 |
| G038 | Mark a folder as read | フォルダーを既読にする | フォルダー内をすべて既読にする | ChatGPT独立レビュー：一括既読化の対象を明示 |
| G039 | Reconcile now | 処理結果を照合 | 処理結果を確認 | ChatGPT独立レビュー：利用者向けの表現 |
| G053 | Not working | 機能していない | 動作異常 | ユーザー指摘に基づくChatGPT提案：初回購読失敗も含む |
| G058 | Why webhook notifications aren't working | Webhook通知が機能していない理由 | Webhook通知が動作していない理由 | ユーザー直接提案：システム動作の表現 |
| G060 | Working | 正常に機能中 | 正常に動作中 | ユーザー直接提案：システム動作の表現 |

正規進捗スクリプトで登録し、原文・最終訳文のSHA-256、対象集合と対象外進捗、既存メタデータ、辞書・スコープJSON不変を照合した。validate・reportと進捗スクリプト関連テスト、対象範囲とgit diff --checkは成功。全体進捗はuntranslated 4,948、translated 116、reviewed 2,570、intentional_english 26、context_needed 0、計7,660。レビュー確定2,596（33.89%）、翻訳着手2,712（35.40%）。

## P7-A累積進捗

| 工程 | 元候補 | 固定A確定 | 延期 |
| --- | ---: | ---: | ---: |
| P7-A1 | 366 | 231 | 135 |
| P7-A2 | 316 | 203 | 113 |
| P7-A3 | 321 | 277 | 44 |
| P7-A4 | 155 | 129 | 26 |
| P7-A5 | 60 | 46 | 14 |
| P7-A6 | 102 | 74 | 28 |
| P7-A7 | 105 | 73 | 32 |
| 合計 | 1,425 | 1,033 | 392 |

元候補2,433のうち固定A確定1,033、延期392、未調査1,008。暫定A対象総数2,041、暫定確定率1,033／2,041（50.61%）。初回翻訳品質の累積は対象1,033キー、維持856、変更177、維持率82.87%。P7-A8はセキュリティ・認証の元A候補88キーで未着手。

## P7-A7 後続確認事項

- Needs reconciliationは「処理結果の確認が必要」をレビュー前候補とし、Reconcile now「処理結果を確認」と整合させる。確認後に必要な保存等も実行することを周辺説明で明確にする。
- 同期の開始・完了・中断・部分完了・キャンセル要求中と完了、および通常同期とGmail修復・全再同期を区別する。
- Queuedの同期順番待ち、背景処理実行待ち、登録日時、送信待ちを区別する。
- Outlook Webhookの準備中・正常・異常・利用不可を区別し、settings.outlook_push.why_service等の関連文言と「動作」を整合させる。設定案内の連結文言は前後のHTML構造とともに翻訳する。
- サーバー描画とJS更新の同期設定関連キー、統合タグとアカウント固有ラベル、操作来歴の連結文言やフォルダー名・件数を含む見出しを照合する。
- mailOperationTargetLabelの内部operation値がローカライズされず表示される可能性を調査する。
- 画面幅、長い日本語ラベル、読み上げ、JS更新後の表示、全プロバイダーの異常経路と外部サーバー上の実処理結果を確認する。

Goテスト、JS製品統合テスト、Dockerビルド、ブラウザー・実機確認は未実施。進捗スクリプトのvalidate・reportと関連テスト、変更範囲・差分チェックの結果は確定作業の完了報告に記録する。
