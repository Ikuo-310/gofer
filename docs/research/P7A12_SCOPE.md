# P7-A12 診断・共有サーバー文言：対象確定

ChatGPTによるGitHub上の対象調査の独立レビューとユーザー承認を受け、固定A 17キー／17グループ、B 187、C 4、D 0を確定した。対象・グループID・機能領域は維持し、初回翻訳はP7-A12として一括実施する。対象の確定は翻訳の最終確定を意味しない。

## 基準・抽出

v0.26.0。翻訳HEAD `dede9d7f59f78f80bf7b5558fa7cc5f1a730fe1b`、調査開始HEAD `0affdd8a8b72ec3da19d3287c41080aecebd0529`。P6の「診断・共有サーバー文言／A／untranslated」208キー。英日辞書欠落0、英日同値208、進捗untranslated 208。P7-A1〜A11元候補2,225キーとの重複0。

Aは文脈を特定できる独立した名称・操作・短い項目。Bは入力検証・エラー・処理結果・進行状態で、関連機能の文言と合わせて検討する。Cは他の文言と組み立てる断片。Dは該当なし。元の分類に関わらず実装上の表示役割で判断した。

## 実装と注意事項

- `serverText` は英語文字列を `serverTextKeys` でキーに変換し、パターンや接頭辞の引数も再帰的に翻訳する。完全キー参照がマップだけの場合でも、原文を返す実装が別ファイルにある。表の参照は静的な完全キーと原文の一致であり、間接呼び出しや外部入力を網羅したという意味ではない。原文が見つからない場合も未使用と断定しない。
- `calendarDeliveryData` はREQUEST等を invitation、CANCELを cancellationとし、pending／sending／sent／failed／ambiguous／canceledから `server.delivery.`＋種別＋状態を構成する。各ラベルには対応する説明が付き、送信済みは送信サーバー受理、uncertainは失敗確定ではない。canceledは待機していた通知の取消であり、予定自体の取消とは別。今回の10キーは送信状態と説明・対象外のfailedを一体で扱うためB。
- `passkeySecurityViewData` は基底をパスキー／このデバイス／セキュリティキー等とし、BackupStateなら `, synced`、それ以外でBackupEligibleなら `, sync capable`、いずれでもなくtransportsがあれば `, transport/…` を付ける。例は `This device, synced`、`Security key or another device, sync capable`。同期済みと同期可能は異なり、断片の語順・区切りも含めCで後続検討する。
- `server.text.it_couldnt_be_read` は予定名＋`: `＋理由＋`.` に使う英語断片。`server.translation.selected_language` は翻訳APIの対象言語が空のときの代替ラベルであり、画面側の実際の利用は静的参照を確認できていないためBとする。
- `server.error.invalid_calendar_date`、`server.error.invalid_calendar_month`、小文字のvCard別キーなどはマップ以外に完全一致する静的な原文生成箇所を確認できない。動的・外部由来の可能性を残しBとし、削除や未使用判定をしない。
- エラーは複数のHTTP／JSON／サーバー描画で共用され得る。サーバー初期描画とJS更新を持つ各画面の対応関係は後続翻訳時・実機確認時に確認する。今回ブラウザー実動作は未確認。

## 分類集計

| 分類 | キー数 | 判断 |
| --- | ---: | --- |
| A | 17 | 独立項目・操作・名称 |
| B | 187 | エラー・結果・状態と周辺の一体検討 |
| C | 4 | 連結・組立断片 |
| D | 0 | 該当なし |
| 合計 | 208 | |

## 固定Aと翻訳バッチ

各グループは1キー。同一原文だけで異なる用途をまとめない。IDはP7A12のキー順で固定する。予定・招待、接続確認、セッション・認証の機能領域は維持し、旧P7-A12-1〜3の3バッチをP7-A12の1バッチに一本化する。

| バッチ | 領域 | キー | グループ |
| --- | --- | ---: | ---: |
| P7-A12（領域内訳） | 予定・招待 | 9 | 9 |
| P7-A12（領域内訳） | 接続確認 | 2 | 2 |
| P7-A12（領域内訳） | セッション・認証 | 6 | 6 |
| P7-A12 一括 | 合計 | 17 | 17 |

## 全208キーの調査記録

調査時点では全件の日本語値が英語原文と同一、進捗は `untranslated`。参照の `server_text.go` は英語文字列からの動的変換表。表中の参照は静的に確認できた箇所で、範囲付き参照は動的キー構成箇所。B・Cの理由は各行の用途と上記分類基準を合わせて読む。

| キー | 英語原文・現行日本語値 | 分類 | グループ | 機能・用途と延期理由 | 静的参照 |
| --- | --- | --- | --- | --- | --- |
| `server.calendar.teams_meeting` | Microsoft Teams meeting | A | P7A12-G001 | Teams会議の表示名。カレンダーのオンライン会議種別に応じて返す。 | internal/handler/calendar.go:334、internal/views/calendar.go:75 |
| `server.delivery.cancellation.canceled` | Guest cancellation canceled | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.cancellation.queued` | Guest cancellation queued | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.cancellation.sending` | Sending guest cancellation… | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.cancellation.sent` | Guest cancellation sent | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.cancellation.uncertain` | Guest cancellation delivery uncertain | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.invitation.canceled` | Invitation/update canceled | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.invitation.queued` | Invitation/update queued | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.invitation.sending` | Sending invitation/update… | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.invitation.sent` | Invitation/update sent | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.delivery.invitation.uncertain` | Invitation/update delivery uncertain | B | — | 参加者への通知の配送状態を表す行ラベル。状態別の説明文と対にして後続で扱う。 | internal/handler/calendar_delivery.go:62-87 |
| `server.error.account_id_required` | account id required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_sources.go:17、internal/handler/handler.go:3215、internal/handler/handler.go:3295、internal/handler/handler.go:3412、internal/handler/handler.go:3464、internal/handler/handler.go:3621、internal/handler/handler.go:3662、internal/handler/handler.go:3677、internal/handler/google_calendar.go:435、internal/handler/server_text.go:1242、internal/handler/handler.go:3374 |
| `server.error.account_is_required` | account is required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:626、internal/storage/outgoing.go:309、internal/storage/outgoing.go:406、internal/storage/message_mutations.go:597、internal/storage/message_mutations.go:761、internal/storage/draft_sync.go:227、internal/handler/contact_books.go:78、internal/handler/carddav_contacts.go:425、internal/handler/carddav_contacts.go:447 |
| `server.error.account_unavailable` | account unavailable | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3628、internal/handler/server_text.go:1247、internal/handler/mail_import.go:499 |
| `server.error.admin_access_required` | admin access required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/admin.go:415、internal/handler/admin_audit_activity.go:78、internal/handler/admin_administrators.go:41、internal/handler/admin_administrators.go:48、internal/handler/admin_audit_export.go:44、internal/handler/admin_audit_export.go:70、internal/handler/admin_audit_export.go:123、internal/handler/admin_audit_export.go:133、internal/handler/admin_groups.go:80、internal/handler/admin_groups.go:158、internal/handler/admin_groups.go:202、internal/handler/admin_user_page.go:111、internal/handler/admin_user_page.go:121、internal/handler/admin_user_page.go:282、internal/handler/admin_users_export.go:38、internal/handler/admin_users_export.go:55、internal/handler/admin_users.go:794、internal/handler/admin_users.go:811、internal/handler/admin_sign_in.go:42、internal/handler/admin_sign_in.go:47、internal/handler/admin_sign_in.go:119、internal/handler/admin_service.go:33、internal/handler/admin_service.go:113、internal/handler/admin_security_events.go:162、internal/handler/admin_security_events.go:201、internal/handler/admin_security_events.go:224、internal/handler/handler.go:419、internal/handler/handler.go:5566、internal/handler/server_text.go:1248 |
| `server.error.administrator_access_required` | administrator access required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/avatar.go:1720、internal/handler/server_text.go:1249 |
| `server.error.authenticated_user_required` | authenticated user required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:7838、internal/handler/server_text.go:1253 |
| `server.error.authentication_required` | authentication required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3854、internal/handler/server_text.go:1254、internal/auth/middleware.go:199 |
| `server.error.avatar_access_expired` | avatar access expired | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/avatar.go:1564、internal/handler/avatar.go:1681、internal/handler/server_text.go:1256 |
| `server.error.avatar_recheck_unavailable` | avatar recheck unavailable | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/avatar.go:1712、internal/handler/server_text.go:1257 |
| `server.error.bad_request` | bad request | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_move.go:39、internal/handler/handler.go:1270、internal/handler/handler.go:3302、internal/handler/handler.go:4336、internal/handler/mail_transfer_routes.go:277、internal/handler/mail_import_routes.go:205、internal/handler/mail_export_routes.go:151、internal/handler/server_text.go:1258、internal/handler/user_contact_edit.go:163 |
| `server.error.calendar_is_busy` | calendar is busy | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:517、internal/handler/calendar_notification.go:169、internal/handler/calendar_reply.go:163、internal/handler/user_calendar_reply_delivery.go:66 |
| `server.error.calendar_provider_is_not_supported` | calendar provider is not supported | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:529、internal/handler/user_calendar_sync.go:104 |
| `server.error.calendar_reply_sending_identity_changed` | calendar reply sending identity changed | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:463、internal/handler/calendar_reply.go:171 |
| `server.error.calendar_required` | calendar required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_source_sync.go:24、internal/handler/server_text.go:1259 |
| `server.error.check_account_deletion_status` | check account deletion status | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3667、internal/handler/server_text.go:1260 |
| `server.error.choose_a_valid_edit_scope` | choose a valid edit scope | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:480、internal/handler/calendar_update.go:262 |
| `server.error.choose_a_valid_folder_color_2` | choose a valid folder color | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:381、internal/storage/folder_appearance.go:12 |
| `server.error.choose_a_valid_hex_color` | choose a valid hex color | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/user_account_routes.go:253、internal/handler/server_text.go:1261、internal/handler/handler.go:3389 |
| `server.error.choose_a_valid_reminder` | choose a valid reminder | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:509、internal/handler/calendar_create.go:168 |
| `server.error.choose_a_valid_repeat_frequency` | choose a valid repeat frequency | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:488、internal/handler/calendar_recurrence.go:49 |
| `server.error.choose_a_writable_caldav_calendar` | choose a writable CalDAV calendar | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:438、internal/handler/calendar_invitation_import.go:249 |
| `server.error.choose_one_meeting_provider` | choose one meeting provider | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:504、internal/handler/calendar_create.go:200 |
| `server.error.configure_smtp_before_inviting_guests` | configure SMTP before inviting guests | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:473、internal/handler/calendar_meeting_caldav.go:53 |
| `server.error.contact_could_not_be_loaded` | Contact could not be loaded | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_sync_setup.go:96、internal/handler/server_text.go:760 |
| `server.error.contact_isnt_in_the_trash` | contact isn't in the Trash | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:416、internal/handler/contact_trash.go:25 |
| `server.error.contact_not_found` | contact not found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:596、internal/handler/carddav_contacts.go:1199、internal/handler/carddav_contacts.go:1205 |
| `server.error.contacts_unavailable` | contacts unavailable | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_selection.go:80、internal/handler/contact_move.go:51、internal/handler/contact_unresolved.go:32、internal/handler/contact_unresolved.go:60、internal/handler/contact_trash_copies.go:246、internal/handler/contact_trash.go:96、internal/handler/contact_trash.go:151、internal/handler/server_text.go:1264 |
| `server.error.could_not_check_calendar_configuration` | could not check calendar configuration | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3343、internal/handler/server_text.go:1265 |
| `server.error.could_not_enable_gofer_sync` | Could not enable Gofer Sync | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_sync_setup.go:173、internal/handler/server_text.go:773 |
| `server.error.could_not_export_profile` | could not export profile | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/profile_transfer_routes.go:40、internal/handler/profile_transfer_routes.go:45、internal/handler/server_text.go:1266 |
| `server.error.could_not_list_accounts` | could not list accounts | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/mail_transfer_routes.go:181、internal/handler/mail_transfer_routes.go:265、internal/handler/mail_import_routes.go:142、internal/handler/server_text.go:1267 |
| `server.error.could_not_list_exports` | could not list exports | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/mail_export_routes.go:91、internal/handler/mail_export_routes.go:102、internal/handler/server_text.go:1268 |
| `server.error.could_not_list_imports` | could not list imports | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/mail_import_routes.go:81、internal/handler/server_text.go:1269 |
| `server.error.could_not_list_transfers` | could not list transfers | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/mail_transfer_routes.go:192、internal/handler/server_text.go:1270 |
| `server.error.could_not_load_calendar_accounts` | could not load calendar accounts | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_create.go:52、internal/handler/server_text.go:1271 |
| `server.error.could_not_load_calendar_event` | could not load calendar event | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_event_actions.go:76、internal/handler/calendar_event.go:33、internal/handler/server_text.go:1272 |
| `server.error.could_not_load_configured_calendars` | could not load configured calendars | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_create.go:47、internal/handler/server_text.go:1273 |
| `server.error.could_not_load_contact` | Could not load contact | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/google_contacts.go:647、internal/handler/server_text.go:780 |
| `server.error.could_not_load_enabled_contact` | Could not load enabled contact | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_sync_setup.go:178、internal/handler/server_text.go:782 |
| `server.error.could_not_load_event_delivery` | could not load event delivery | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_delivery.go:133、internal/handler/calendar_delivery.go:142、internal/handler/server_text.go:1274 |
| `server.error.could_not_load_invitation_delivery` | could not load invitation delivery | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_delivery.go:169、internal/handler/server_text.go:1275 |
| `server.error.could_not_open_new_event` | could not open new event | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_create.go:74、internal/handler/server_text.go:1276、internal/handler/user_calendar_event.go:212 |
| `server.error.could_not_prepare_conflict_review` | Could not prepare conflict review | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_sync_setup.go:131、internal/handler/server_text.go:792 |
| `server.error.could_not_read_export` | could not read export | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/mail_export_routes.go:210、internal/handler/server_text.go:1277 |
| `server.error.could_not_render_calendar_event` | could not render calendar event | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_event.go:40、internal/handler/server_text.go:1278、internal/handler/user_calendar_event.go:141 |
| `server.error.could_not_render_conflict_review` | Could not render conflict review | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_sync_setup.go:146、internal/handler/server_text.go:797、internal/handler/user_contact_preview.go:140 |
| `server.error.could_not_render_event_delivery` | could not render event delivery | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_delivery.go:150、internal/handler/server_text.go:1279、internal/handler/user_calendar_notification_retry.go:92 |
| `server.error.could_not_save_calendar_visibility` | could not save calendar visibility | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_visibility.go:43、internal/handler/server_text.go:1280 |
| `server.error.could_not_update_calendar_sync` | could not update calendar sync | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3352、internal/handler/server_text.go:1282 |
| `server.error.could_not_update_contact_sync` | could not update contact sync | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3327、internal/handler/server_text.go:1283 |
| `server.error.could_not_update_email_sync` | could not update email sync | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3316、internal/handler/server_text.go:1284 |
| `server.error.couldn_t_save_the_change` | couldn't save the change | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/local_folders.go:71、internal/handler/server_text.go:1285 |
| `server.error.destination_folder_not_found` | destination folder not found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:7486、internal/handler/handler.go:7498、internal/handler/server_text.go:1289、internal/handler/handler.go:7148、internal/handler/handler.go:7152、internal/handler/handler.go:7157 |
| `server.error.enter_a_valid_email_address` | enter a valid email address | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:562、internal/mail/autodiscover/autodiscover.go:238、internal/storage/contacts.go:78 |
| `server.error.enter_a_valid_email_domain` | enter a valid email domain | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:561、internal/mail/autodiscover/autodiscover.go:243 |
| `server.error.enter_a_valid_end_date` | enter a valid end date | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:492、internal/handler/calendar_create.go:287 |
| `server.error.enter_a_valid_server_address` | enter a valid server address | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:563、internal/mail/autodiscover/jmap.go:66 |
| `server.error.enter_a_valid_start_date` | enter a valid start date | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:493、internal/handler/calendar_create.go:283 |
| `server.error.enter_the_smtp_server` | enter the SMTP server | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:583、internal/handler/account_identities.go:357、internal/handler/account_identities.go:388 |
| `server.error.enter_valid_guest_email_addresses` | enter valid guest email addresses | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:498、internal/handler/calendar_create.go:249 |
| `server.error.event_id_required` | event id required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_event_actions.go:67、internal/handler/calendar_event_actions.go:85、internal/handler/calendar_event.go:24、internal/handler/server_text.go:1292、internal/handler/user_calendar_event.go:119 |
| `server.error.folder_id_required` | folder_id required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:7480、internal/handler/server_text.go:1345、internal/handler/handler.go:7132 |
| `server.error.folder_no_longer_exists` | folder no longer exists | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:391、internal/handler/user_mail_views.go:17 |
| `server.error.gmail_message_not_found` | gmail message not found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:388、internal/mail/provider_labels.go:544、internal/handler/spam.go:300 |
| `server.error.google_oauth_not_configured` | google oauth not configured | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:7814、internal/handler/handler.go:7875、internal/handler/server_text.go:1346、internal/mailauth/tokens.go:380、internal/handler/gmail_mail.go:205、internal/handler/gmail_mail.go:287、internal/handler/labels.go:343、internal/handler/labels.go:420、internal/handler/outgoing.go:575、internal/handler/spam.go:252 |
| `server.error.invalid_account` | invalid account | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1349、internal/handler/user_sync_controls.go:35 |
| `server.error.invalid_all_day_setting` | invalid all-day setting | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:494、internal/handler/calendar_create.go:277 |
| `server.error.invalid_calendar_date` | invalid calendar date | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | 完全キー・原文の静的参照なし（動的経路を別記） |
| `server.error.invalid_calendar_discovery_request` | invalid calendar discovery request | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1352、internal/handler/user_calendar_discovery.go:378 |
| `server.error.invalid_calendar_month` | invalid calendar month | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | 完全キー・原文の静的参照なし（動的経路を別記） |
| `server.error.invalid_calendar_refresh_request` | invalid calendar refresh request | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar.go:74、internal/handler/server_text.go:1353、internal/handler/user_calendar_sync.go:309 |
| `server.error.invalid_calendar_reply` | invalid calendar reply | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:465、internal/storage/calendar_reply.go:99、internal/handler/calendar_reply.go:159 |
| `server.error.invalid_calendar_source_selection` | invalid calendar source selection | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_sources.go:24、internal/handler/calendar_sources.go:35、internal/handler/user_calendar_controls.go:20、internal/handler/user_calendar_controls.go:33、internal/handler/server_text.go:1354 |
| `server.error.invalid_calendar_view` | invalid calendar view | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar.go:89、internal/handler/server_text.go:1355、internal/handler/user_calendar_sync.go:324 |
| `server.error.invalid_calendar_visibility` | invalid calendar visibility | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/calendar_visibility.go:23、internal/handler/server_text.go:1356 |
| `server.error.invalid_choice` | invalid choice | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/outlook_push_settings.go:77、internal/handler/server_text.go:1357 |
| `server.error.invalid_colors` | invalid colors | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:4543、internal/handler/server_text.go:1358 |
| `server.error.invalid_conflict_choices` | Invalid conflict choices | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_sync_setup.go:164、internal/handler/server_text.go:876、internal/handler/user_contact_setup.go:17 |
| `server.error.invalid_contact_avatar` | invalid contact avatar | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:401、internal/handler/handler.go:1430、internal/handler/handler.go:1434、internal/handler/handler.go:1438、internal/handler/handler.go:1452 |
| `server.error.invalid_contact_avatar_action` | invalid contact avatar action | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:402、internal/handler/handler.go:1424 |
| `server.error.invalid_contact_selection` | invalid contact selection | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:417、internal/handler/contact_sync_setup.go:435 |
| `server.error.invalid_discovery_request` | invalid discovery request | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:625、internal/handler/carddav_contacts.go:432、internal/handler/user_contact_service_setup.go:178 |
| `server.error.invalid_enabled_value` | invalid enabled value | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1359、internal/handler/user_sync_controls.go:106 |
| `server.error.invalid_end_time` | invalid end time | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:514、internal/handler/calendar_create.go:126 |
| `server.error.invalid_event_form` | invalid event form | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:513、internal/handler/calendar_create.go:135 |
| `server.error.invalid_folder_selection` | invalid folder selection | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1360、internal/handler/user_sync_controls.go:43 |
| `server.error.invalid_form` | invalid form | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/account_new_connection.go:84、internal/handler/account_order.go:18、internal/handler/admin_groups.go:348、internal/handler/dav_account.go:619、internal/handler/local_folders.go:63、internal/handler/local_folders.go:82、internal/handler/outlook_push_settings.go:68、internal/handler/user_account_routes.go:133、internal/handler/user_account_routes.go:189、internal/handler/user_account_routes.go:248、internal/handler/server_text.go:1361、internal/handler/user_sync_controls.go:23、internal/handler/user_sync_controls.go:97 |
| `server.error.invalid_google_meet_draft` | invalid Google Meet draft | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:503、internal/handler/calendar_create.go:206 |
| `server.error.invalid_google_meet_meeting_setting` | invalid Google Meet meeting setting | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:505、internal/handler/calendar_create.go:196 |
| `server.error.invalid_interval` | invalid interval | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:4343、internal/handler/server_text.go:1364 |
| `server.error.invalid_json` | invalid json | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:4401、internal/handler/handler.go:4538、internal/handler/handler.go:4576、internal/handler/handler.go:4624、internal/handler/server_text.go:1365 |
| `server.error.invalid_page` | Invalid page | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:885、internal/handler/security_sessions.go:155 |
| `server.error.invalid_provider_avatar` | invalid provider avatar | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/avatar.go:1263、internal/handler/avatar.go:1271、internal/handler/server_text.go:1369 |
| `server.error.invalid_response` | invalid response | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:453、internal/handler/calendar_response_provider.go:182 |
| `server.error.invalid_selected_date` | invalid selected date | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:516、internal/handler/calendar_create.go:85 |
| `server.error.invalid_series_confirmation` | invalid series confirmation | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:506、internal/handler/calendar_create.go:191 |
| `server.error.invalid_setup_choices` | Invalid setup choices | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_sync_setup.go:100、internal/handler/server_text.go:888、internal/handler/user_contact_preview.go:92 |
| `server.error.invalid_start_time` | invalid start time | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:515、internal/handler/calendar_create.go:122 |
| `server.error.invalid_subscription` | invalid subscription | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:4583、internal/handler/server_text.go:1371 |
| `server.error.invalid_sync_settings` | invalid sync settings | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1372、internal/handler/user_sync_controls.go:72、internal/storage/sync_settings.go:12 |
| `server.error.invalid_teams_details_setting` | invalid Teams details setting | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:501、internal/handler/calendar_create.go:222 |
| `server.error.invalid_teams_draft` | invalid Teams draft | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:510、internal/handler/calendar_create.go:155 |
| `server.error.invalid_teams_meeting_setting` | invalid Teams meeting setting | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:511、internal/handler/calendar_create.go:148 |
| `server.error.invalid_theme` | invalid theme | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:4515、internal/handler/handler.go:4520、internal/handler/server_text.go:1373 |
| `server.error.invalid_vcard_import` | Invalid vCard import | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_import.go:110、internal/handler/server_text.go:890 |
| `server.error.invalid_vcard_import_alt` | invalid vCard import | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1374 |
| `server.error.invalid_warmup_request` | invalid warmup request | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/avatar.go:1333、internal/handler/server_text.go:1375 |
| `server.error.label_name_is_required` | label name is required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:382、internal/storage/repository.go:2549 |
| `server.error.mail_export_is_not_available` | mail export is not available | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/mail_export_routes.go:29 |
| `server.error.mail_import_is_not_available` | mail import is not available | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/mail_import_routes.go:28 |
| `server.error.mail_sync_is_not_running` | mail sync is not running | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:586、internal/handler/account_identities.go:292 |
| `server.error.mail_transfer_is_not_available` | mail transfer is not available | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/mail_transfer_routes.go:37 |
| `server.error.mailbox_oauth_is_not_configured` | mailbox OAuth is not configured | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:536、internal/handler/user_calendar_changes.go:219、internal/handler/user_calendar_sync.go:70、internal/handler/user_calendar_provider.go:47、internal/handler/user_contact_pull.go:88 |
| `server.error.mailbox_oauth_is_unavailable` | mailbox OAuth is unavailable | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:535、internal/handler/user_contact_delete.go:142、internal/handler/user_contact_findings.go:132、internal/handler/user_contact_preview.go:52 |
| `server.error.managed_authentication_is_required` | managed authentication is required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/admin_audit_export.go:106、internal/handler/admin_security_events.go:181 |
| `server.error.management_account_required` | management account required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:434、internal/handler/server_text.go:1381 |
| `server.error.meeting_link_is_not_ready` | meeting link is not ready | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:469、internal/handler/user_calendar_meeting_draft.go:56 |
| `server.error.message_body_is_empty` | message body is empty | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:370、internal/handler/translation.go:404、internal/handler/user_translation.go:95 |
| `server.error.message_body_unavailable` | message body unavailable | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/translation.go:79、internal/handler/server_text.go:1382 |
| `server.error.message_not_found` | message not found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/translation.go:57、internal/handler/server_text.go:1383、internal/mail/provider_labels.go:847、internal/handler/handler.go:6618、internal/handler/translation.go:387 |
| `server.error.microsoft_oauth_not_configured` | microsoft oauth not configured | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:7819、internal/handler/handler.go:7965、internal/handler/server_text.go:1384、internal/mailauth/tokens.go:385、internal/handler/labels.go:474、internal/handler/labels.go:529、internal/handler/outlook_mail_send.go:30、internal/handler/outlook_mail_send.go:89、internal/handler/spam.go:373 |
| `server.error.missing_id` | missing id | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:4979、internal/handler/server_text.go:1386 |
| `server.error.missing_message` | missing message | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:6012、internal/handler/server_text.go:1387 |
| `server.error.missing_vcard_file` | Missing vCard file | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_import.go:118、internal/handler/server_text.go:928 |
| `server.error.missing_vcard_file_alt` | missing vCard file | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1388 |
| `server.error.no_carddav_address_books_found` | no CardDAV address books found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:427、internal/handler/carddav_contacts.go:1259 |
| `server.error.no_inbox_folder_found` | no inbox folder found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:390、internal/handler/spam.go:185 |
| `server.error.no_invitation_to_forward` | no invitation to forward | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:470、internal/handler/calendar_forward.go:212 |
| `server.error.no_messages_selected` | no messages selected | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:395、internal/handler/handler.go:6814 |
| `server.error.no_spam_folder_found` | no spam folder found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:389、internal/handler/spam.go:204 |
| `server.error.outlook_message_not_found` | outlook message not found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:387、internal/mail/provider_labels.go:1135、internal/handler/spam.go:428 |
| `server.error.provider_avatar_is_too_large` | provider avatar is too large | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/avatar.go:1308、internal/handler/server_text.go:1393 |
| `server.error.provider_avatar_unavailable` | provider avatar unavailable | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/avatar.go:1286、internal/handler/server_text.go:1394 |
| `server.error.server_host_is_required` | server host is required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:553、internal/netguard/netguard.go:151、internal/storage/mail_security.go:51 |
| `server.error.settings_unavailable` | settings unavailable | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:4391、internal/handler/server_text.go:1403 |
| `server.error.signature_body_is_required` | signature body is required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:383、internal/storage/repository.go:8458 |
| `server.error.signature_id_required` | signature id required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3541、internal/handler/server_text.go:1404 |
| `server.error.signature_name_is_required` | signature name is required | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:384、internal/storage/repository.go:8455 |
| `server.error.stored_contact_was_not_found` | stored contact was not found | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:419、internal/handler/contact_sync_setup.go:427 |
| `server.error.streaming_not_supported` | streaming not supported | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:5234、internal/handler/server_text.go:1407、internal/handler/user_sync_events.go:20 |
| `server.error.thread_is_already_archived` | thread is already archived | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:7365、internal/handler/server_text.go:1415 |
| `server.error.too_many_accounts` | too many accounts | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1416、internal/handler/user_sync_controls.go:50 |
| `server.error.too_many_caldav_redirects` | too many CalDAV redirects | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:547、internal/handler/caldav_calendar.go:513、internal/handler/caldav_events.go:46 |
| `server.error.translation_provider_is_not_configured` | translation provider is not configured | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/translation.go:70、internal/handler/server_text.go:1417、internal/handler/user_translation.go:105 |
| `server.error.translation_request_is_too_large` | translation request is too large | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1418、internal/handler/user_translation.go:45 |
| `server.error.unable_to_load_session_history` | Unable to load session history | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1205、internal/handler/security_sessions.go:172 |
| `server.error.unable_to_render_session_history` | Unable to render session history | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:1217、internal/handler/security_sessions.go:188 |
| `server.error.unknown_folder_role` | unknown folder role | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/folder_roles.go:189、internal/handler/server_text.go:1419 |
| `server.error.unknown_service` | unknown service | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3356、internal/handler/server_text.go:1420、internal/handler/user_sync_controls.go:102 |
| `server.error.unsupported_oauth_provider` | unsupported oauth provider | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:7823、internal/handler/server_text.go:1421 |
| `server.error.unsupported_provider_avatar` | unsupported provider avatar | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/avatar.go:1246、internal/handler/server_text.go:1422 |
| `server.error.user_settings_unavailable` | user settings unavailable | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/handler.go:3900、internal/handler/handler.go:4132、internal/handler/owner_mail_security.go:105、internal/handler/owner_diagnostics.go:138、internal/handler/server_text.go:1425 |
| `server.error.vcard_file_is_too_large` | vCard file is too large | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/contact_import.go:124、internal/handler/server_text.go:1427 |
| `server.error.webmail_account_is_not_available` | webmail account is not available | B | — | 要求の失敗・入力検証・処理結果を通知するエラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:578、internal/handler/admin.go:576 |
| `server.msg.add_to_calendar` | Add to calendar | A | P7A12-G002 | メール内の招待から予定を追加する操作名。 | internal/handler/calendar_invitation_import.go:409 |
| `server.msg.cancelled_event` | Cancelled event | A | P7A12-G003 | メール内予定カードでCANCELまたは取消済み予定の種別を示す。 | internal/handler/calendar_mail_event.go:49、internal/handler/calendar_mail_event.go:53、internal/handler/server_text.go:718 |
| `server.msg.connection_successful` | Connection successful | B | — | 処理結果・進行状態または接続確認結果。対応する操作・エラー・説明と合わせて扱う。 | internal/handler/account_new_connection.go:327、internal/handler/handler.go:3728、internal/handler/handler.go:3753、internal/handler/server_text.go:759、internal/mail/user_account_connection.go:93、internal/mail/user_account_connection.go:94 |
| `server.msg.event` | Event | A | P7A12-G004 | メール内予定カードで既定の種別名を示す。 | internal/handler/calendar_mail_event.go:39 |
| `server.msg.gmail_api_mail_access` | Gmail API mail access | A | P7A12-G005 | Gmail APIメール接続確認の対象名。成功時は別の成功メッセージに置換する。 | internal/handler/gmail_connection.go:14、internal/handler/server_text.go:841、internal/mail/user_account_connection.go:98 |
| `server.msg.gmail_api_mail_access_successful` | Gmail API mail access successful | B | — | 処理結果・進行状態または接続確認結果。対応する操作・エラー・説明と合わせて扱う。 | internal/handler/gmail_connection.go:35、internal/handler/server_text.go:842、internal/mail/user_account_connection.go:98 |
| `server.msg.google_auth_is_not_configured` | Google auth is not configured | B | — | 処理結果・進行状態または接続確認結果。対応する操作・エラー・説明と合わせて扱う。 | internal/handler/gmail_connection.go:17、internal/handler/server_text.go:860 |
| `server.msg.guest_reply_not_applied` | Guest reply not applied | B | — | 処理結果・進行状態または接続確認結果。対応する操作・エラー・説明と合わせて扱う。 | internal/handler/calendar_delivery.go:113、internal/handler/server_text.go:872 |
| `server.msg.guest_reply_processed` | Guest reply processed | B | — | 処理結果・進行状態または接続確認結果。対応する操作・エラー・説明と合わせて扱う。 | internal/handler/calendar_delivery.go:116、internal/handler/server_text.go:873 |
| `server.msg.guest_reply_waiting_to_retry` | Guest reply waiting to retry | B | — | 処理結果・進行状態または接続確認結果。対応する操作・エラー・説明と合わせて扱う。 | internal/handler/calendar_delivery.go:110、internal/handler/server_text.go:874 |
| `server.msg.invitation` | Invitation | A | P7A12-G006 | メール内予定カードでREQUESTの種別名を示す。 | internal/handler/calendar_mail_event.go:45、internal/handler/server_text.go:891 |
| `server.msg.invitation_response` | Invitation response | A | P7A12-G007 | メール内予定カードでREPLYの種別名を示す。 | internal/handler/calendar_mail_event.go:47、internal/handler/server_text.go:892 |
| `server.msg.microsoft_graph_mail` | Microsoft Graph mail | A | P7A12-G008 | Microsoft Graphメール接続確認の対象名。成功時は別の成功メッセージに置換する。 | internal/handler/outlook_connection.go:15、internal/handler/server_text.go:915、internal/mail/user_account_connection.go:101 |
| `server.msg.microsoft_graph_mail_access_successful` | Microsoft Graph mail access successful | B | — | 処理結果・進行状態または接続確認結果。対応する操作・エラー・説明と合わせて扱う。 | internal/handler/outlook_connection.go:38、internal/handler/server_text.go:916、internal/mail/user_account_connection.go:101 |
| `server.msg.remove_from_calendar` | Remove from calendar | A | P7A12-G009 | メール内の招待から予定を削除する操作名。 | internal/handler/calendar_invitation_import.go:415 |
| `server.msg.reply_verification_waiting_to_retry` | Reply verification waiting to retry | B | — | 処理結果・進行状態または接続確認結果。対応する操作・エラー・説明と合わせて扱う。 | internal/handler/calendar_delivery.go:104、internal/handler/server_text.go:979 |
| `server.msg.untitled_event` | Untitled event | A | P7A12-G010 | メール内予定カードで件名が空の場合の代替名。 | internal/handler/calendar_mail_event.go:41、internal/handler/server_text.go:1224 |
| `server.msg.update_in_calendar` | Update in calendar | A | P7A12-G011 | メール内の招待から既存予定を更新する操作名。 | internal/handler/calendar_invitation_import.go:413 |
| `server.passkey.sync_capable` | sync capable | C | — | パスキーの種別にコンマ区切りで連結する状態断片。 | internal/handler/passkey_security.go:159 |
| `server.passkey.synced` | synced | C | — | パスキーの種別にコンマ区切りで連結する状態断片。 | internal/handler/passkey_security.go:157、assets/js/app.js:13317、assets/js/app.js:13327、assets/js/app.js:13441、assets/js/app.js:13584、assets/js/app.js:13594、assets/js/app.js:13751、assets/js/app.js:13810、assets/js/app.js:13871、internal/models/admin.go:123、internal/views/contacts.templ:837、internal/views/contacts.templ:1239、internal/views/contacts.templ:1753、internal/views/contacts.templ:1754、internal/mail/user_imap_manual.go:150、internal/mail/sync.go:1255、internal/mail/sync.go:2178、internal/storage/contacts.go:538、internal/storage/contacts.go:589、internal/handler/contact_books.go:25、internal/handler/handler.go:1225 |
| `server.session.authenticator_app` | Authenticator app | A | P7A12-G012 | セッション履歴のサインイン方法名。 | internal/handler/security_sessions.go:111 |
| `server.session.existing_signin` | Existing sign-in | A | P7A12-G013 | 既存サインインから作られたセッションの方法名。 | internal/handler/security_sessions.go:124 |
| `server.session.go_http_client` | Go HTTP client | C | — | User-AgentがGo HTTP clientのとき単独表示またはブラウザー名としてプラットフォーム名と合成。 | internal/views/client_label.go:43 |
| `server.session.legacy_assurance` | Legacy assurance | A | P7A12-G014 | セッションの旧形式の認証状態名。 | internal/handler/security_sessions.go:139 |
| `server.session.passkey_verified` | Passkey with PIN or biometrics | A | P7A12-G015 | PINまたは生体認証を伴うパスキーの認証状態名。 | internal/handler/security_sessions.go:135 |
| `server.session.single_factor` | Without authenticator app | A | P7A12-G016 | 認証アプリを使っていないセッションの認証状態名。パスキーの有無を断定しない。 | internal/handler/security_sessions.go:133 |
| `server.session.unknown_client` | Unknown browser or device | A | P7A12-G017 | 判別できないブラウザーまたは端末の代替表示。 | internal/views/client_label.go:23 |
| `server.text.account_id_is_required` | Account ID is required | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:628、internal/handler/handler.go:3241 |
| `server.text.caldav_server_url_is_required` | CalDAV server URL is required | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:552、internal/handler/caldav_calendar.go:23 |
| `server.text.calendar_oauth_is_not_configured` | Calendar OAuth is not configured | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:523、internal/handler/calendar_update.go:343 |
| `server.text.carddav_base_url_is_required` | CardDAV base URL is required | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:425、internal/handler/carddav_contacts.go:1747 |
| `server.text.carddav_url_is_required` | CardDAV URL is required | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:423、internal/handler/carddav_contacts.go:1869 |
| `server.text.email_address_is_required` | Email address is required | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:627、internal/handler/account_new_connection.go:237、internal/handler/handler.go:3260 |
| `server.text.gmail_contact_preflight_is_unavailable` | Gmail contact preflight is unavailable | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:410、internal/handler/google_contacts.go:577 |
| `server.text.google_oauth_is_not_configured` | Google OAuth is not configured | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:413、internal/handler/google_contacts.go:233、internal/handler/user_contact_pull.go:92 |
| `server.text.invalid_form_data` | Invalid form data | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:631、internal/handler/handler.go:3145、internal/handler/handler.go:3250 |
| `server.text.it_couldnt_be_read` | it couldn't be read | C | — | 予定取込の失敗理由として予定名・コロン・句点と組み立てられる。 | internal/handler/server_text.go:591、internal/handler/calendar_ics_transfer.go:76 |
| `server.text.jmap_session_url_is_required` | JMAP session URL is required | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:557、internal/config/accounts.go:649 |
| `server.text.meet_link_is_not_ready` | Meet link is not ready | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:468、internal/storage/calendar_meet_draft.go:71、internal/handler/calendar_google_meet_draft.go:271 |
| `server.text.microsoft_oauth_is_not_configured` | Microsoft OAuth is not configured | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:412、internal/handler/google_contacts.go:242、internal/handler/user_contact_pull.go:96 |
| `server.text.outlook_contact_preflight_is_unavailable` | Outlook contact preflight is unavailable | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:409、internal/handler/google_contacts.go:597 |
| `server.text.teams_link_is_not_ready` | Teams link is not ready | B | — | 英語文から動的に引く入力検証・構成・処理エラー。呼び出し画面と操作結果を合わせて扱う。 | internal/handler/server_text.go:467、internal/handler/calendar_teams_draft.go:262 |
| `server.translation.selected_language` | selected language | B | — | 翻訳APIの対象言語が空の場合に返す代替ラベル。JSONの利用先と周辺メッセージを後続で確認する。 | internal/handler/translation.go:466 |

## 既存確定訳・用語集との関係

正本 `internal/i18n/GLOSSARY-ja.md` の予定、カレンダー、アカウント、認証アプリ、パスキー、セッション、SMTP処理の結果不明を参照する。製品名・API名はそのまま扱い、カレンダー予定とメール、Goferユーザーと接続済みアカウント、認証要素と認証アプリ使用有無を区別する。原文一致は自動流用の根拠にしない。

以下はAキーと同じ英語原文を持ち、現行進捗がreviewedまたはintentional_englishの参照候補。用途が違う可能性があり、翻訳を確定するものではない。

| 対象 | 既存キー | 既存訳 | 状態 |
| --- | --- | --- | --- |
| `server.msg.event` | `admin.col.event` | イベント | reviewed |
| `server.msg.event` | `calendar.event.title` | 予定 | reviewed |
| `server.msg.event` | `js.calendar.event.fallback` | 予定 | reviewed |
| `server.msg.invitation` | `admin.col.invitation` | 招待 | reviewed |
| `server.msg.untitled_event` | `calendar.untitled_event` | 無題の予定 | reviewed |
| `server.session.authenticator_app` | `admin.user.authenticator_app` | 認証アプリ | reviewed |

既存確定訳について、原文一致だけを理由とする修正候補は採用しない。今回の調査で具体的な既存確定訳の誤りは確認していない。ただし同原文参照の全用途について独立監査・実機確認を終えたことは意味しない。

## P7-A全体の集合照合

P6元候補2,433 = P7-A1〜A11 2225 + P7-A12 208。A1〜A11は固定A確定 1752、延期 473（B 296、C 168、D 9）。P7-A12はA 17、B 187、C 4、D 0。元候補の重複・欠落は0。
固定A総数 1769 = 既存確定 1752 + 今回未確定 17。確定率 1752/1769 = 99.04% 。延期総数 664（B 483、C 172、D 9）、元候補の調査完了率 2,433/2,433 = 100%。分類はChatGPTの独立レビューとユーザー承認により確定済み。暫定母数1,960を固定値として用いていない。

## 検証・次工程

Node.jsでP6元候補集合、A1〜A11各調査記録、英日辞書、進捗状態を照合し、208キーの一意性・分類と17グループ・3機能領域の件数、既存固定Aの確定状態を検証した。正規進捗スクリプトのvalidate／reportは成功。対象調査時には翻訳や辞書・進捗を更新していない。

次工程は承認済み17キーの一括初回翻訳とユーザー・ChatGPTによるレビュー。後続の実機確認ではサーバー初期描画・JS更新・エラーの表示経路と長文の表示を確認する。P7-A全固定対象完了後の中間統合検証方針は既存記録を維持する。

## P7-A12 最終確定・P7-A完了

ChatGPTのGitHub独立差分監査PASSとユーザー最終承認を受け、17キー／17グループをreviewedに確定。intentional_english・context_needed各0。初回翻訳 `d831bb4ffaf38652d9ea7bb13c0ed4570ef52a73`、最終翻訳 `4fe895a993cbd3ceceb6313bbba5d8b374cc5055`。正規進捗スクリプトに登録し、原文・最終訳文のSHA-256全34件、対象外進捗・ハッシュ・理由・メタデータの不変、validate／reportを確認。実機確認は未実施。

初回から変更1キー／1グループ、維持16キー／16グループ、維持率94.12%。変更由来はユーザー直接提案1、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立レビュー0、機能的整合性監査による追加修正0。Codex独立翻訳再レビューは現行標準手順に従い未実施。

| グループ・キー | 初回訳 | 最終訳 | 変更理由・由来 |
| --- | --- | --- | --- |
| P7A12-G016 `server.session.single_factor` | 認証アプリを使用せず | 認証アプリ不使用 | 認証状態ラベルを簡潔にし、英語UIの使用有無を維持。ユーザー直接提案。 |

P7-A1〜A12の集合照合結果は元候補2,433、固定A確定1,769、延期B 483・C 172・D 9（計664）、未調査0、固定A未確定0、重複・漏れ0。元候補調査完了率・固定A確定率はいずれも100%。歴史的確定時点基準の累積は初回維持1,459、変更310、維持率82.48%。過去の歴史的実績と限定修正後の現行辞書基準は区別する。固定A完了は元候補全件、一般利用者向けUI全体、完全日本語化の完了を意味しない。

全体進捗はuntranslated 4,212、translated 116、reviewed 3,304、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,332（43.50%）、翻訳着手3,448（45.01%）。次工程は中間統合検証であり、具体的計画は別工程で策定する。[全体記録の引継ぎ](JA_LOCALIZATION.md#中間統合検証への引継ぎ)にP7-A1〜A12の実機確認事項を保持する。

P7-A12ではメール内予定カードの種類と追加・更新・削除、Gmail API・Microsoft Graph接続確認の成功・失敗、セッション履歴のサインイン方法と認証状態、長い認証状態ラベルの文字切れ・折り返し・スマートフォン幅、サーバー初期描画とJS更新後の表示整合性を実機確認へ引き継ぐ。`server.session.two_factor` は後続翻訳時に対となる表現を検討する。CI統合、Dockerビルド、GHCR公開、Portainer更新、後続翻訳は未着手。
