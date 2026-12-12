# P7-B 全体の対象調査・翻訳計画

**状態：固定対象・翻訳計画を正式確定。** ChatGPTによるGitHub上の独立再監査はPASS、ユーザーの最終承認とP7B-01着手承認を取得した。固定対象は1,226キー／1,122グループ、27バッチ。C延期6、D延期0、translated 11は別枠レビュー。対象集合・グループ・バッチ構成は承認済みの内容を維持する。

## 基準・候補集合

- 基準版 v0.26.0、基準コミット `e7c193c3a5cb9b0c00a00d638c3e520c235a4491`。
- 調査時の翻訳HEAD `eea8242f365489e3d3b41a5a977c495607229d29`、調査開始HEAD `c1225a2fd0ef317f7876f8f7473b4f7e89a62543`。両worktreeは開始時クリーン、リモートHEADと一致。
- P6残存分類の未翻訳B 737と、P7-A1〜A12でBに延期した483を和集合にした1,220キー。両集合の重複0、現行進捗untranslated 1,220。P7-A12はJSONがないため確定済みMarkdownの208行から抽出した。
- P6分類のtranslated B 11は別枠レビューとし、上の1,220にも初回翻訳維持率にも含めない。P6-B 813、P6-C 350およびP7-A固定A 1,769との重複は0。歴史的分類・実績を変更しない。
- 元の1,220＝B候補1,214＋C延期6＋D延期0。ユーザー承認済みの追加12（旧C 11・旧D 1）を別由来としてBに編入し、検討総数1,232＝B候補1,226＋C 6＋D 0。重要操作という理由だけでDにせず、条件が明確なものは関連文脈と扱う。

## キー台帳・分類方法

[P7B_SCOPE.json](P7B_SCOPE.json) の `entries` が元の1,220キーと追加12キーの一覧。各行に由来、英語原文、現在状態、領域・小領域、B/C判断、キー直接参照 `refs`、英語原文一致箇所 `source_refs`、プレースホルダー、複数形の対、関連する既存確定訳の参照候補、グループ・主担当バッチを収める。`source_refs` は文字列一致であり呼び出し・表示の証明ではない。既存確定訳も原文一致だけで流用しない。参照不在は未使用の証明ではない。

機能と表示役割を優先し、短い状態・説明・入力検証・操作結果・エラーはBとする。意味や表示条件を特定できず、短い原文だけでは用途を判断できないものはC。下記のCにはサーバー変換表のみで発生源を追えないものも含む。特定できなかった理由は台帳に残し、実装の削除や未使用の確定はしない。

| C延期候補 | 分類 | 理由 |
| --- | --- | --- |
| `server.text.completed_successfully` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `server.text.too_many_attempts_were_made` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `admin.mfa.change` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `admin.title` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `server.error.invalid_calendar_date` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `server.error.invalid_calendar_month` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |

## 独立監査への対応と33キー再調査

独立監査では元の1,220キーの集合・辞書・進捗・全体順序・バッチ規模に問題はなかった。P7B-01の14キーについて機能境界の誤りを修正し、`server_text.go` の変換表・パターンだけが参照されていた33キーを再調査した。結果は**B維持33、C延期0**。変換表の登録自体は使用の証明とせず、発生経路が見つからない場合も対象・条件が原文から明確ならBを維持した。既存C 6は対象・表示条件を特定できない曖昧な語句として区別する。各キーの根拠は以下とJSONの `reinvestigation` に記録する。

| キー | 判断 | 根拠 | 確認箇所 |
| --- | --- | --- | --- |
| `server.import.message_files.one` | B | serverTextの複数形パターンと取込元名。パスへの連結を確認する。 | `internal/handler/mail_import.go:242` |
| `server.import.message_files.other` | B | serverTextの複数形パターンと取込フォルダー名。パスへの連結を確認する。 | `internal/handler/mail_import.go:345` |
| `server.text.add_at_least_one_action` | B | ルールに操作がない入力検証。sentenceで文にして表示する。 | `internal/mailrules/mailrules.go:239` |
| `server.text.add_at_least_one_condition` | B | ルールに条件がない入力検証。sentenceで文にして表示する。 | `internal/mailrules/mailrules.go:228` |
| `server.text.add_who_to_forward_the_invitation_to` | B | 招待の転送先が未入力の場合。 | `internal/handler/calendar_forward.go:68` |
| `server.text.cancelled_events_cannot_be_deleted_in_gofer` | B | 発生元未特定。キャンセル済み予定をGoferで削除できない条件・対象は原文から明確でB維持。 | `internal/handler/server_text.go:332` |
| `server.text.choose_the_accounts_the_rule_is_for` | B | 適用アカウント未選択のルール入力検証。 | `internal/mailrules/mailrules.go:214` |
| `server.text.couldnt_load_folder_appearance` | B | writeFolderErrorが「Couldn't load folder appearance.」を組み立ててserverTextに渡す（internal/handler/folder_manage.go:71）。 | `internal/handler/folder_appearance.go` |
| `server.text.couldnt_load_tag_appearance` | B | writeFolderErrorが「Couldn't load tag appearance.」を組み立ててserverTextに渡す（internal/handler/folder_manage.go:71）。 | `internal/handler/tag_appearance.go` |
| `server.text.couldnt_load_view_appearance` | B | writeFolderErrorが「Couldn't load view appearance.」を組み立ててserverTextに渡す（internal/handler/folder_manage.go:71）。 | `internal/handler/folder_appearance.go` |
| `server.text.choose_the_categories_to_remove` | B | ルールのカテゴリ削除で対象が未選択の場合。sentenceで文を組み立てる。 | `internal/handler/mail_rules.go:710` |
| `server.text.couldnt_save_folder_appearance` | B | writeFolderErrorが「Couldn't save folder appearance.」を組み立ててserverTextに渡す（internal/handler/folder_manage.go:71）。 | `internal/handler/folder_appearance.go` |
| `server.text.couldnt_save_tag_appearance` | B | writeFolderErrorが「Couldn't save tag appearance.」を組み立ててserverTextに渡す（internal/handler/folder_manage.go:71）。 | `internal/handler/tag_appearance.go` |
| `server.text.couldnt_save_view_appearance` | B | writeFolderErrorが「Couldn't save view appearance.」を組み立ててserverTextに渡す（internal/handler/folder_manage.go:71）。 | `internal/handler/folder_appearance.go` |
| `server.text.every_condition_needs_something_to_compare_with` | B | 各ルール条件の比較値を検証する。 | `internal/mailrules/mailrules.go:295` |
| `server.text.give_the_folder_a_name` | B | フォルダー名を検証する拒否。 | `internal/handler/folder_manage.go:111` |
| `server.text.give_the_rule_a_name` | B | ルール名未入力の検証。 | `internal/mailrules/mailrules.go:217` |
| `server.text.invalid_forward_form_reopen_the_invitation` | B | 招待転送フォームが不正な場合。 | `internal/handler/calendar_forward.go:54` |
| `server.text.you_can_have_at_most_500_rules` | B | ルール件数上限エラーをsentenceで文章化する。 | `internal/storage/mail_rules.go:53` |
| `server.error.choose_a_writable_caldav_calendar` | B | 招待取込先の書き込み可能なCalDAVカレンダーを求める。 | `internal/handler/calendar_invitation_import.go:249` |
| `server.error.configure_smtp_before_inviting_guests` | B | ゲスト招待前にSMTP設定を求める。 | `internal/handler/calendar_meeting_caldav.go:53` |
| `server.error.contact_isnt_in_the_trash` | B | 選択連絡先がゴミ箱にない状態。 | `internal/handler/contact_trash.go:25` |
| `server.error.gmail_message_not_found` | B | Gmail側のメッセージが見つからないエラー。 | `internal/mail/provider_labels.go:544` |
| `server.error.invalid_contact_avatar` | B | 連絡先の画像データを検証する。 | `internal/handler/handler.go:1430` |
| `server.error.invalid_contact_avatar_action` | B | 連絡先画像の操作指定を検証する。 | `internal/handler/handler.go:1424` |
| `server.error.invalid_vcard_import_alt` | B | 小文字版の発生元は未特定。大文字版は取込時のファイル／形式検証で、原文の対象と失敗条件は明確。 | `internal/handler/contact_import.go:105` |
| `server.error.missing_vcard_file_alt` | B | 小文字版の発生元は未特定。大文字版は取込時のファイル／形式検証で、原文の対象と失敗条件は明確。 | `internal/handler/contact_import.go:105` |
| `server.error.no_inbox_folder_found` | B | 迷惑メール操作の戻し先となる受信トレイが見つからない。 | `internal/handler/spam.go:185` |
| `server.error.no_invitation_to_forward` | B | 転送可能な招待が存在しない。 | `internal/handler/calendar_forward.go:212` |
| `server.error.outlook_message_not_found` | B | Outlook側のメッセージが見つからないエラー。 | `internal/mail/provider_labels.go:1135` |
| `server.text.caldav_server_url_is_required` | B | CalDAV接続先URLの必須検証。 | `internal/handler/caldav_calendar.go:23` |
| `server.text.carddav_base_url_is_required` | B | CardDAVのベースURLの必須検証。 | `internal/handler/carddav_contacts.go:1747` |
| `server.text.jmap_session_url_is_required` | B | JMAPアカウントのセッションURLの必須検証。 | `internal/config/accounts.go:649` |

P7B-01の14キーは、メール作成の自動保存3をP7B-17、メールリンク登録2をP7B-18、アカウント間転送9をP7B-21へ移した。さらに既存資料と実装の重点確認で13キーを修正した。署名管理6をP7B-02→17、取込ファイル件数2を02→21、同期フォルダー検証・保存2を01→15、連絡先画像検証2を25→08、JMAP接続URL必須1を20→04へ移した。P6-Bで確立したアカウント間転送とメール一覧の境界を継承する。自動保存条件は同じ値を初期描画とJS更新で表示するため、単複ペアと条件なしの2組について既存グループをそれぞれ統合した（`internal/views/settings_labels.go:33`、`assets/js/settings-page.js:19`）。

## 機能領域別候補

| 領域 | B | C | Bのグループ数 |
| --- | ---: | ---: | ---: |
| メール・フォルダー | 37 | 0 | 37 |
| アカウント接続・差出人 | 85 | 0 | 85 |
| 連絡先・アドレス帳 | 215 | 0 | 186 |
| カレンダー・予定・招待 | 273 | 2 | 267 |
| 同期・処理結果 | 112 | 1 | 105 |
| メールルール | 44 | 0 | 37 |
| 設定・外観・通知 | 114 | 0 | 105 |
| セキュリティ・認証 | 86 | 1 | 83 |
| データ移行・入出力 | 68 | 0 | 50 |
| 管理・ユーザー | 100 | 2 | 86 |
| 管理診断・運用 | 83 | 0 | 73 |
| 共通操作・情報 | 9 | 0 | 8 |

メール・フォルダーは一覧・閲覧・操作結果とP6-Bの確定用語、アカウントは接続・差出人とP7-A4の確定訳、連絡先はP7-A1、予定はP7-A2、同期はP7-A7を参照する。ルールはP7-A6、設定はP7-A3、認証はP7-A8・A12、移行はP7-A9、管理・診断はP7-A11の訳と操作対象を継承する。中間実機検証で修正された「待機中」「同期するカレンダー」「結果」等は現行辞書を参照する。

サーバー文言を接頭辞だけで別バッチに隔離せず、呼び出し元と機能から主担当を選んだ。各entryの `batch` が主担当、`shared_with` が使用元ファイルから推定した参照先候補。英語の完全一致だけでは呼び出し元を確定できないため、後続レビューで表示条件を確かめる。主担当で一度だけ扱い、参照先は同じキーを参照する。以下は使用経路の例であり全リストはJSONの各entryにある。

| 共有文言 | 主担当案 | 他の使用先・参照先候補 | 根拠 |
| --- | --- | --- | --- |
| `server.error.failed_to_load_account` | P7B-03（アカウント接続・差出人） | メール・フォルダー | `internal/handler/account_identities.go:31`、`internal/handler/account_proxy.go:112`、`internal/handler/account_proxy.go:347`、`internal/handler/folder_roles.go:38` |
| `server.error.invalid_form` | P7B-03（アカウント接続・差出人） | 管理・ユーザー、メール・フォルダー、同期・処理結果 | `internal/handler/account_new_connection.go:84`、`internal/handler/account_order.go:18`、`internal/handler/admin_groups.go:348`、`internal/handler/dav_account.go:619` |
| `server.error.mailbox_oauth_is_not_configured` | P7B-03（アカウント接続・差出人） | カレンダー・予定・招待、連絡先・アドレス帳 | `internal/handler/user_calendar_changes.go:219`、`internal/handler/user_calendar_provider.go:47`、`internal/handler/user_calendar_sync.go:70`、`internal/handler/user_contact_pull.go:88` |
| `server.error.bad_request` | P7B-05（連絡先・アドレス帳） | データ移行・入出力 | `internal/handler/contact_move.go:39`、`internal/handler/handler.go:1270`、`internal/handler/handler.go:3302`、`internal/handler/handler.go:4336` |
| `server.error.failed_to_get_contact_admin_status` | P7B-26（管理診断・運用） | 管理・ユーザー | `internal/handler/admin.go:77`、`internal/handler/admin.go:550`、`internal/handler/owner_diagnostics.go:107` |
| `server.error.invalid_json` | P7B-18（設定・外観・通知） | 複数機能で利用。使用箇所を参照 | `internal/handler/handler.go:4401`、`internal/handler/handler.go:4538`、`internal/handler/handler.go:4576`、`internal/handler/handler.go:4624` |

## グループとバッチ案

`groups` はB候補のみを重複なく覆い、`batches` はグループを重複なく割り当てる。`.one`／`.other` は同一機能の対としてまとめる。初期描画側とJS側はキー名・機能・原文が対応する場合だけまとめ、それ以外は1キー1グループとする。単なる原文一致は統合条件にしない。各グループの使用箇所は構成キーの `refs`／`source_refs` を参照する。

順序は日常的なメール・接続から開始し、関連する連絡先、予定、同期、ルール、設定、認証、移行、管理、診断へ進む。共通情報は最後に置き、先行領域の共有キーはその主担当で処理する。分割は機能内の操作フローを優先し、グループ数・原文文字数・重要条件の確認量を併用した暫定案。文字数は英語原文の文字数で翻訳量の目安にすぎず、負荷「高」は認証・移行・管理・診断または長文量が大きい作業。最初の実績によって後続単位は分割・統合してよいが、承認されたキー集合とグループの対応を再検証する。

| 順序 | 領域・作業単位 | キー | グループ | 原文文字数 | 負荷 |
| --- | --- | ---: | ---: | ---: | --- |
| P7B-01 | メール・フォルダー：フォルダー・ラベル・メール表示・操作 | 27 | 27 | 692 | 中 |
| P7B-02 | メール・フォルダー：メール表示・操作 | 10 | 10 | 185 | 中 |
| P7B-03 | アカウント接続・差出人：アカウント削除・差出人・署名・接続・設定 | 55 | 55 | 1329 | 中 |
| P7B-04 | アカウント接続・差出人：接続・設定・JMAP接続設定 | 30 | 30 | 849 | 中 |
| P7B-05 | 連絡先・アドレス帳：削除・ゴミ箱・取込・出力 | 60 | 52 | 1462 | 中 |
| P7B-06 | 連絡先・アドレス帳：同期・接続 | 61 | 55 | 1273 | 中 |
| P7B-07 | 連絡先・アドレス帳：同期・接続・連絡先表示・編集 | 66 | 55 | 1362 | 中 |
| P7B-08 | 連絡先・アドレス帳：連絡先表示・編集・連絡先画像 | 28 | 24 | 627 | 中 |
| P7B-09 | カレンダー・予定・招待：カレンダー接続・入出力 | 44 | 42 | 1277 | 中 |
| P7B-10 | カレンダー・予定・招待：カレンダー表示・更新 | 54 | 53 | 1351 | 中 |
| P7B-11 | カレンダー・予定・招待：招待・回答・送信状態 | 66 | 65 | 2320 | 高 |
| P7B-12 | カレンダー・予定・招待：予定の作成・変更 | 57 | 55 | 1212 | 中 |
| P7B-13 | カレンダー・予定・招待：予定の作成・変更 | 52 | 52 | 1574 | 中 |
| P7B-14 | 同期・処理結果：操作の再試行・同期・結果 | 61 | 55 | 1437 | 中 |
| P7B-15 | 同期・処理結果：同期・結果・同期対象フォルダー設定 | 51 | 50 | 1162 | 中 |
| P7B-16 | メールルール：メールルール | 44 | 37 | 944 | 中 |
| P7B-17 | 設定・外観・通知：署名・通知・表示・一般設定・メール作成の自動保存設定・署名設定 | 68 | 60 | 1653 | 高 |
| P7B-18 | 設定・外観・通知：表示・一般設定・メールリンク設定 | 46 | 45 | 1103 | 中 |
| P7B-19 | セキュリティ・認証：サインイン・権限 | 57 | 55 | 1629 | 高 |
| P7B-20 | セキュリティ・認証：サインイン・権限・セッション・認証方法・セッション履歴 | 29 | 28 | 934 | 高 |
| P7B-21 | データ移行・入出力：プロフィール・メール移行・取込・アカウント間メール移行・メール取込 | 55 | 40 | 1286 | 高 |
| P7B-22 | データ移行・入出力：出力 | 13 | 10 | 271 | 高 |
| P7B-23 | 管理・ユーザー：グループ・ユーザー・招待 | 53 | 46 | 1307 | 高 |
| P7B-24 | 管理・ユーザー：管理設定 | 47 | 40 | 1333 | 高 |
| P7B-25 | 管理診断・運用：プロフィール画像診断 | 37 | 32 | 1020 | 高 |
| P7B-26 | 管理診断・運用：運用・同期診断・連絡先診断 | 46 | 41 | 1186 | 高 |
| P7B-27 | 共通操作・情報：共通操作・情報 | 9 | 8 | 160 | 中 |

依存はJSONの各バッチに領域単位で記録。関連領域の確定用語を参照し、未処理の共有キーは主担当の順序・参照先を確認する。実装条件の調査が膨らむ場合は分割し、警告や成功／失敗の対を切り離さない。初回バッチの作業時間、英日対訳行数、ユーザー・ChatGPTレビューの指摘量、実装調査の残件を記録し、2回目以降の規模へ反映する。

## 変更バッチの新旧比較

27バッチの順序・境界は維持。追加説明を同じ予定通知バッチに置いたためP7B-11は長文と重要な警告が増え「高」、署名等を移したP7B-17も原文量により「高」とする。P7B-11はレビュー時に状態ごとに分けて確認できるが、対応するラベルと説明は一緒に扱う。

| バッチ | キー数 | グループ数 | 原文文字数 | 負荷 |
| --- | ---: | ---: | ---: | --- |
| P7B-01 | 43 → 27 | 41 → 27 | 1050 → 692 | 中 → 中 |
| P7B-02 | 18 → 10 | 16 → 10 | 368 → 185 | 中 → 中 |
| P7B-04 | 29 → 30 | 29 → 30 | 821 → 849 | 中 → 中 |
| P7B-08 | 26 → 28 | 22 → 24 | 576 → 627 | 中 → 中 |
| P7B-11 | 55 → 66 | 54 → 65 | 1514 → 2320 | 中 → 高 |
| P7B-15 | 49 → 51 | 48 → 50 | 1114 → 1162 | 中 → 中 |
| P7B-17 | 59 → 68 | 55 → 60 | 1463 → 1653 | 中 → 高 |
| P7B-18 | 44 → 46 | 43 → 45 | 1046 → 1103 | 中 → 中 |
| P7B-20 | 29 → 29 | 28 → 28 | 933 → 934 | 高 → 高 |
| P7B-21 | 44 → 55 | 31 → 40 | 1040 → 1286 | 高 → 高 |
| P7B-25 | 39 → 37 | 34 → 32 | 1071 → 1020 | 高 → 高 |

## 旧C・Dから承認を受けて編入した12キー

ユーザーは12キーのP7-B編入を承認した。元の1,220キーとは別由来で記録し、歴史的分類は変更しない。11キーを予定通知・招待返信のP7B-11、`server.session.two_factor` をP7-A12確定済み `server.session.single_factor`「認証アプリ不使用」と対になるP7B-20へ編入する。P7-B全体は再監査と最終承認待ち。

| キー | 歴史的分類 | 担当案 | 使用箇所 |
| --- | --- | --- | --- |
| `server.msg.no_email_delivery_record_your_calendar_server` | C | P7B-11 | `internal/handler/calendar_delivery.go:29` |
| `server.msg.not_sent_check_this_account_s_sending` | C | P7B-11 | `internal/handler/calendar_delivery.go:79` |
| `server.msg.it_may_already_have_been_sent_check` | D | P7B-11 | `internal/handler/calendar_delivery.go:82` |
| `server.msg.this_queued_delivery_was_canceled` | C | P7B-11 | `internal/handler/calendar_delivery.go:85` |
| `server.msg.verifying_the_sender_and_current_meeting_before` | C | P7B-11 | `internal/handler/calendar_delivery.go:102` |
| `server.msg.sender_verification_is_temporarily_unavailable_the_guest` | C | P7B-11 | `internal/handler/calendar_delivery.go:105` |
| `server.msg.guest_reply_could_not_be_verified` | C | P7B-11 | `internal/handler/calendar_delivery.go:107` |
| `server.msg.the_email_s_sender_could_not_be` | C | P7B-11 | `internal/handler/calendar_delivery.go:108` |
| `server.msg.the_calendar_update_could_not_be_confirmed` | C | P7B-11 | `internal/handler/calendar_delivery.go:111` |
| `server.msg.the_reply_is_outdated_the_meeting_changed` | C | P7B-11 | `internal/handler/calendar_delivery.go:114` |
| `server.msg.the_response_was_confirmed_on_the_calendar` | C | P7B-11 | `internal/handler/calendar_delivery.go:117` |
| `server.session.two_factor` | C | P7B-20 | `internal/handler/security_sessions.go:137` |

同一画面の送信記録なしの説明を除き、以下の状態ラベルと説明を一体でレビューする。再送重複警告（旧D）は、送信済みの可能性、送信済みの確認、再送による重複の影響と利用者の対応を省略しない。

| 状態ラベル | 対応する説明 |
| --- | --- |
| `server.delivery.invitation.queued / server.delivery.cancellation.queued` | `server.msg.waiting_to_send_temporary_failures_retry_automatically` |
| `server.delivery.invitation.sending / server.delivery.cancellation.sending` | `server.msg.delivery_is_in_progress` |
| `server.delivery.invitation.sent / server.delivery.cancellation.sent` | `server.msg.accepted_by_the_sending_mail_server` |
| `server.delivery.invitation.failed / server.delivery.cancellation.failed` | `server.msg.not_sent_check_this_account_s_sending` |
| `server.delivery.invitation.uncertain / server.delivery.cancellation.uncertain` | `server.msg.it_may_already_have_been_sent_check` |
| `server.delivery.invitation.canceled / server.delivery.cancellation.canceled` | `server.msg.this_queued_delivery_was_canceled` |
| `server.msg.processing_guest_reply` | `server.msg.verifying_the_sender_and_current_meeting_before` |
| `server.msg.reply_verification_waiting_to_retry` | `server.msg.sender_verification_is_temporarily_unavailable_the_guest` |
| `server.msg.guest_reply_could_not_be_verified` | `server.msg.the_email_s_sender_could_not_be` |
| `server.msg.guest_reply_waiting_to_retry` | `server.msg.the_calendar_update_could_not_be_confirmed` |
| `server.msg.guest_reply_not_applied` | `server.msg.the_reply_is_outdated_the_meeting_changed` |
| `server.msg.guest_reply_processed` | `server.msg.the_response_was_confirmed_on_the_calendar` |

## translated 11キー：別枠レビュー

既存訳は現行のtranslated状態を保ったまま、関連する予定・設定バッチと並行して原文・用法・現在の訳文をレビューする。`.one`／`.other` を維持し、日・時・分・秒と件数、助数詞、値をコード側と辞書側のどちらが担うかを確認する。`settings.list_comma` は連結先と前後空白・句読点を確認する。必要な変更は通常の承認・正規進捗更新の別工程で行い、新規初回翻訳や初回維持率に算入しない。

| キー | 原文 | 現在訳 |
| --- | --- | --- |
| `calendar.duration.days.one` | {count} day | {count}日 |
| `calendar.duration.days.other` | {count} days | {count}日 |
| `calendar.duration.hours.one` | {count} hour | {count}時間 |
| `calendar.duration.hours.other` | {count} hours | {count}時間 |
| `calendar.duration.minutes.one` | {count} minute | {count}分 |
| `calendar.duration.minutes.other` | {count} minutes | {count}分 |
| `settings.compose.autosave.seconds.one` | {count} second | {count}秒 |
| `settings.compose.autosave.seconds.other` | {count} seconds | {count}秒 |
| `settings.list_comma` | {first}, {next} | {first}、{next} |
| `settings.sync.minutes.one` | {count} minute | {count}分 |
| `settings.sync.minutes.other` | {count} minutes | {count}分 |

## 実装上の注意・後続確認

1. `internal/handler/server_text.go:17` は既知の英語を完全一致・パターン・接頭辞で翻訳し、未知の外部サービス文言は元のまま返す。既知のGofer内部エラーと外部プロバイダーの自由文、翻訳可能性と実際の応答経路を混同しない。Go初期描画、HTTP/JSON、JS・htmx更新の両方を各機能のレビュー時に追跡する。
2. `internal/handler/calendar_delivery.go:28` は invitation／cancellationと状態を組み合わせ、同じ行に説明を付ける。送信サーバー受理は配送完了の保証ではない。uncertainと失敗、待機通知の取消と予定取消、返信確認と予定反映を区別する。承認を受けて編入した説明文は対応するラベルと一緒に扱う。
3. `internal/views/calendar_event.go:229` は参加者の状態別件数を ` · ` で連結する。`assets/js/app.js:14236` は同期結果を文単位で連結する。数字の整形と単位、句点と空白、日付・期間の種類を確認し、結合後の自然さを検討する。動的生成には上記のほか管理者一括操作、連絡先列、ルール状態、設定見出しがある。
4. 認証・権限、削除・取消、保存後のワーカー失敗、複数アカウント、復旧コード、外部サービス由来の障害では対象、前提、制限、可逆性、何が既に保存されたかを落とさない。P7-Aの見出し・操作名と齟齬を生む既存確定訳を発見したら修正候補として別記し、この調査では変更しない。
5. 既知の `assets/js/app.js:22091` はアップロードの理由を英語の正規表現で分岐する。翻訳済みサーバー理由が流れると分類・案内が変わる可能性があり、未知の外部理由が英語のまま残る問題とは別。送信状態APIの `LastError`／`SentCopyLastError` は翻訳経路を通らない場合がある。詳細はP6-C調査を参照する。
6. **新たな製品側の回帰候補**：`assets/js/app.js:19628` の `composeOneTimeFromError` は `goferT` の訳文を返す一方、`saveComposeDraft` は同ファイル21920行で英語の `valid address|address to send` に一致した場合だけ不正・空の差出人を特別扱いする。現行日本語訳は英語に一致しないため、手動・自動の下書き保存が想定した検証分岐を通らない可能性がある。静的なコード上の推論であり実動作・影響範囲は未確認。既存P6-C確定訳に関する製品実装の問題として別途調査・修正し、本調査では製品コードと訳文を変更しない。
7. 同期表示の `assets/js/app.js:13453` はエラー文字列の英語 `repair` を判定する。サーバーで渡される値・翻訳経路との関係を後続確認し、翻訳による表示分岐への影響を実動作と分けて検証する。
8. P7-A11からの引継ぎ：`admin.activity.pagination` はセキュリティ履歴だけを示す原文だが、管理操作履歴のページ送りにも使用される（`internal/views/admin_activity.templ:128`、`internal/views/admin_audit_activity.templ:100`）。両画面の読み上げで成立する表現と、原文の対象範囲に関する製品側のキー共用を併せて検討する。`security.totp.submit.replace` は再設定開始と新コード検証後の確定で共用されるため、認証情報が有効になる時点を周辺説明と一緒に確認する。

文章は英語の語順を移すのでなく、操作、主体、条件、結果、データ影響を原文と実装から抽出して自然な日本語UIとして再構成する。用語集とガイドライン、P7-A確定訳、中間実機検証の修正を優先し、原文の警告・権限・認証・制約を削らない。P7-Aの未確認事項、Outlook・未使用プロトコル・管理者機能等の実機確認は引き続き残る。今回ブラウザー・実機確認は実施しない。

## 対象調査時点の検証と次工程（履歴）

Node.jsで元の候補集合をP6・P7-Aから再構築し、737／483の非重複と1,220の完全性、承認済み追加12との独立性、B・C・Dの排他性、領域・グループ・バッチの重複・漏れ、各集計値を検証した。英日辞書7,660キーの一致、候補全件のuntranslated・英日同値、全P7-A固定1,769の確定状態とP6-B／P6-C固定集合との非重複、プレースホルダー・複数形の対、translated 11を別枠に維持し、追加12を承認済み対象として重複なく編入した。正規進捗スクリプトのvalidate／reportは成功し、全体はuntranslated 4,212、translated 116、reviewed 3,304、intentional_english 28、context_needed 0。JSONは構文解析し、キー数・文字数・グループ数を照合した。元の候補B 1,214と追加12の計1,226キーが全件reviewedまたはintentional_englishになった場合、現行確定3,332から4,558／7,660（59.50%）となる見込み。translated 11のレビュー確定や他工程の進捗は含まない。

当時は独立再監査とユーザー最終承認を待っていた。その後の確定・初回翻訳結果は本書冒頭および後記のP7B-01最終確定を参照する。


## P7B-01 最終確定

ChatGPTによるGitHub上の独立監査PASSとユーザー最終承認を受け、P7B-01の固定27キー／27グループをすべてreviewedに確定した。intentional_english・context_neededは各0。初回訳からの変更10、維持17、維持率17／27＝62.96%。変更の由来はユーザー直接提案2、ユーザー指摘に基づくChatGPT提案3、ChatGPT独立レビュー5。G0916は再協議による変更を重複加算せず、由来はユーザー指摘に基づくChatGPT提案のままとする。既存確定訳の限定修正appearance.outlined 1キーは別枠で、維持率に含めない。Codexは機能監査を実施し、独立した日本語表現の再レビューは実施していない。初回試行の結果、ChatGPTは後続バッチの規模変更は不要と判断した。

全体進捗はuntranslated 4,185、translated 116、reviewed 3,331、intentional_english 28、context_needed 0。レビュー確定は3,359／7,660（43.85%）。P7-Bは27／1,226キー確定、残り1,199キー。固定対象・グループ・バッチ構成は変更しない。

### G0916の個別判断・製品側の後続確認

対象はserver.msg.give_each_folder_one_role_at_most、原文は「Give each folder one role at most.」。初回訳「各フォルダーに割り当てられる役割は1つまでです。」、最初の承認訳「同じフォルダーを複数の用途に割り当てることはできません。」、再協議後の最終訳「フォルダーへの割り当てが不正です。」。

internal/storage/folder_role_choice.go の SetFolderRoleChoices は重複割り当て、不正な役割、INBOXへの割り当て、存在しない・消失したフォルダーや選択対象外のフォルダー、アカウントやプロバイダーの条件不一致に共通の ErrFolderRoleChoice を返し、internal/handler/folder_roles.go はこれをG0916で表示する。原文は重複割り当てのみを説明するが、実装上の複数の原因に対応するため、ユーザー承認のもと原因を限定しない訳を採用した。原文の重複割り当て禁止の具体的な説明は失われる。これは通常の翻訳方針と区別した個別判断であり、上流提出時に採用理由を説明する。上流でエラー原因が区分された場合は訳文を再検討し、製品側のエラー区分の改善を後続調査とする。いずれもコード上の確認であり、ブラウザー・実機での再現確認は未実施。

appearance.outlined は「輪郭線」から「縁取り」に限定修正し、reviewedと原文ハッシュを維持して訳文ハッシュを更新した。appearance.filled は「塗りつぶし」のまま。internal/views/folder_appearance.templ:58 の直接参照により、フォルダーおよびビューの外観設定の選択肢に同じ確定訳が適用される。未翻訳の server.error.choose_an_outlined_or_filled_icon_style_2 は後続翻訳時に同じ用語を適用する。


## P7B-02 最終確定

ユーザー・ChatGPTの最終レビューおよびGitHub上の独立差分監査はPASS、ユーザー最終承認を取得した。固定10キー／10グループをreviewedに確定し、intentional_english・context_neededは各0。翻訳開始前HEAD 58ed79ca8c876bc59d488519d93af4a871c578c9、初回翻訳 ced1008a182d26403b1d154938b2f88ca902e6be、承認済み最終訳HEAD 0e121cae1229b7ff9b7c895e4066a1904e6d57a3。

ユーザー直接提案2キー／2グループ、ChatGPT独立修正提案0、ユーザー指摘に基づくChatGPT提案0、機能的整合性監査による追加修正0。初回訳から変更2、維持8／10（80.00%）。Codexは機能的整合性監査を行い、固定対象全体の独立翻訳再レビューは実施していない。

G0854は本文翻訳に使うテキストが得られない場合に発生し、画像のみのHTML等では本文データがあっても発生し得るという機能監査指摘は妥当。ただし原文 message body is empty の意味を保持するため、承認済み訳「メールの本文がありません」を維持する。実際の発生は未確認。G0855「メールの本文を取得できません」および後続の message_html_has_no_translatable_text と区別する。

P7-B累積は固定1,226キー／1,122グループ中、確定37キー／37グループ、残り1,189キー、完了2／27バッチ。初回訳維持は25／37キー（67.57%）。全体7,660キーはuntranslated 4,175、translated 116、reviewed 3,341、intentional_english 28、context_needed 0。レビュー確定は3,369／7,660（43.98%）。別枠の既存確定訳修正は維持率に含めず、過去の分類・実績は変更しない。

本文翻訳の文書表示が内部エラー文字列を翻訳せず表示し得る経路をI18N-013として問題管理台帳に登録した。Codexによる静的確認とChatGPTによるGitHub上の独立コード確認を実施し、実機表示・実際の発生条件・全影響範囲は未確認。I18N-003の送信状態APIとは別経路。

外部画像表示許可の assets/js/app.js の allowRemoteContent は失敗応答をJSONとして読み、エラーを空のcatchで処理する。サーバーからの失敗理由が通知されない可能性をCodexが静的に確認した。ChatGPTによる独立コード確認および実機検証は未実施。国際化固有の根拠は未確認のため一般的なエラー処理の後続調査事項とし、国際化実装問題台帳には登録しない。


## P7B-03 最終確定

ユーザー・ChatGPTの最終レビューとGitHub上の独立差分監査はPASS、ユーザー最終承認を取得した。固定55キー／55グループをreviewedに確定し、intentional_english・context_neededは各0。翻訳開始前HEAD 88dbdfd675072d5d6ccf111bb8dbffa0d90c5f49、初回翻訳 42789558ff110dede15f5672fca813eca4b2d442、承認済み最終訳HEAD d2c050375d7e5e6f9838a59539806d588b37ddeb。

ユーザー直接提案3キー／3グループ、ユーザー指摘に基づくChatGPT提案2、ChatGPT独立修正提案5、機能的整合性監査による追加修正0。初回訳から変更10、維持45／55（81.82%）。Codexは機能的整合性監査を実施し、固定対象全体の独立翻訳再レビューは実施していない。ChatGPTは現行バッチ規模・翻訳工程の変更は不要と判断した。

P7-B累積は固定1,226キー／1,122グループ中、確定92キー／92グループ、残り1,134キー、完了3／27バッチ、確定率7.50%。初回訳からの変更22キー、維持70／92キー（76.09%）。全体7,660キーはuntranslated 4,120、translated 116、reviewed 3,396、intentional_english 28、context_needed 0。レビュー確定は3,424／7,660（44.70%）。過去の分類・実績、別枠修正、維持率の集計基準は変更しない。

### 後続確認事項

G0007 account_proxy.saved「保存しました。アカウントを再接続しています。」は初回訳を維持する。internal/handler/account_proxy.go:184–188 には保存結果の描画後に再接続処理を呼び、開始時のエラーをログに記録する経路がある。画面表示が実際の再接続開始を保証しない可能性がある。Codexの静的調査とChatGPTによるGitHub上の独立コード確認は実施済み、実機再現は未確認。原文にも存在する一般的な製品表示上の問題候補であり、国際化固有とは確認されていないため国際化実装問題管理台帳には登録しない。

G0236 identities.password_saved「保存済み。変更する場合は入力してください。」は internal/views/account_identities.templ:525–527 の保存済みSMTPパスワード入力欄のプレースホルダー。自然な操作案内を優先して承認された。デスクトップ・狭幅画面での表示幅と文字切れは後続実機検証事項であり、現時点で表示不具合は確認されていない。

## P7B-04 最終確定

ユーザー・ChatGPTの最終レビューとGitHub上の独立差分監査はPASS、ユーザー最終承認を取得した。開始前翻訳HEAD 537bc320cfd1d31c5932ac35192548f943ad4a24、初回翻訳 84310ca78ee5944ffca5c7ce1d6c2827398088a0、承認済み最終訳HEAD 7dcc1974a9c0d2d6d85536543c69ef91e8756796。固定30キー／30グループをreviewedに確定し、intentional_english・context_neededは各0。

ユーザー直接提案2キー／2グループ、ユーザー指摘に基づくChatGPT提案2、ChatGPT独立修正提案2、機能的整合性監査による追加修正0。初回訳から変更6、維持24／30（80.00%）。Codexは機能的整合性監査を行い、固定対象全体の独立翻訳再レビューは実施していない。P7B-02〜04の3バッチ連続で維持率80%以上となり、ChatGPTは現行翻訳工程・バッチ規模を維持すると判断した。

Providerは技術名称・プロバイダー別診断の「プロバイダー」を維持し、接続済み外部サービスの利用者向け説明では文脈に応じて「接続したサービス」を使用する。既存確定訳には一律に遡及適用しない。接続テスト成功文言は「成功しました」に統一し、Gmail APIのプロフィール取得、Microsoft Graphのメールフォルダー取得、IMAP／SMTPの接続・認証確認と、実際のメール送受信・配送完了を区別する。カレンダーはGofer側で選択したものの予定を表示し、連絡先は接続サービスからGoferに同期する。

P7-B累積は固定1,226キー／1,122グループ中、確定122キー／122グループ、残り1,104キー、完了4／27バッチ、確定率9.95%。初回訳からの変更28キー、維持94／122キー（77.05%）。全体7,660キーはuntranslated 4,090、translated 116、reviewed 3,426、intentional_english 28、context_needed 0。レビュー確定は3,454／7,660（45.09%）。過去の分類・実績、別枠修正、維持率の集計基準は変更しない。

アカウント接続テストで成功文言が翻訳処理を経由しない経路をI18N-015として登録。Codex静的調査とChatGPTによるGitHub上の独立コード確認を実施した。実機表示・全影響範囲は未確認で、エラー・警告・JMAP接続結果も後続調査とする。既存台帳I18N-001〜014とは別経路。製品コード変更、上流Issue・PR提出は未実施。

## P7B-05 最終確定

ユーザー・ChatGPTによる最終レビューおよびGitHub上の独立差分監査はPASS、ユーザー最終承認を取得。開始前翻訳HEAD 0e06ee42d63de460d709ee68710780ad7c8fc563、初回翻訳 458ea86858aefa64a6996f72c0eec522969e8fb8、承認済み最終訳HEAD 0e19e1b1a9bad4b4ef85ae9ae309a0d280368392。固定60キー／52グループをreviewedに確定し、intentional_english・context_neededは各0。

ユーザー直接提案1キー／1グループ、ユーザー指摘に基づくChatGPT提案10キー／9グループ、ChatGPT独立修正提案2キー／2グループ、機能監査による追加修正0。初回訳から変更13キー／12グループ、維持47キー／40グループ、維持率78.33%／76.92%。Codexは機能的整合性監査を実施し、固定対象全体の独立翻訳再レビューは未実施。変更13キー中7キーは既存用語の見直しに伴うものであり、維持率が80%未満となったことを初回翻訳品質の低下と断定せず、ChatGPTは現行工程・バッチ規模を維持すると判断した。

Observed contactsは「自動検出した連絡先」、Suppressed contactsは「自動登録を禁止した連絡先」、Clear suppressed contactは「自動登録の禁止を解除」。削除した連絡先の自動登録を防ぐ機能で、検出自体の停止や禁止解除時の即時復元ではない。機能名称・見出し・操作名に「自動登録の禁止」を用い、説明では「削除した連絡先が再び自動登録されることを防ぐ」とする。「自動再登録」は採用しない。過去の研究文書の当時の訳・実績は変更しない。既存確定訳 admin.contacts.metric.suppressed は「自動検出を抑制した連絡先」から「自動登録を禁止した連絡先」へ別枠修正し、reviewedと原文ハッシュを維持して訳文ハッシュのみ更新。初回翻訳維持率の集計に含めない。

P7-B累積は固定1,226キー／1,122グループ中、確定182キー／174グループ、残り1,044キー／948グループ、完了5／27バッチ、キー確定率14.85%。初回訳から変更41キー／40グループ、維持141キー／134グループ、維持率77.47%／77.01%。全体7,660キーはuntranslated 4,030、translated 116、reviewed 3,486、intentional_english 28、context_needed 0。レビュー確定は3,514／7,660（45.87%）。過去の分類・実績、別枠修正、維持率の集計基準は変更しない。

一括ゴミ箱移動の個別失敗理由が翻訳を経由しない経路をI18N-016として登録した。Codex静的調査・ChatGPT独立コード確認済み、実機表示・全影響範囲は未確認。既存I18N-001〜015とは別経路。製品コード変更と上流Issue・PR提出は未実施。

### 後続調査事項

インポート結果は assets/js/app.js:19140–19145 で result.reason を通知へ直接追加するが、internal/handler/contact_import.go:289 は progress.Reason に serverText を適用する。CodexとChatGPTが静的確認済み。辞書に一致しない外部由来等の自由文は残り得るが、今回の調査では未翻訳の内部定型文を特定できず、新規問題登録は不要と判断した。

vCard解析失敗時の invalid vCard: … は serverText を経由するが、確認した変換表に該当接頭辞は見つからなかった。解析ライブラリ由来の詳細と定型部分を区別して後続調査する。Codex静的調査済み、ChatGPTは変換表を確認したが生成元を含む全経路の独立確認は未完了。実機表示・全影響範囲は未確認で、新規登録は保留。

G0981 server.text.deleting_it_took_too_long_try_again「削除に時間がかかりすぎました。もう一度お試しください。」はCodexの機能監査で context.Canceled にも使われる分岐を確認し、時間超過以外のキャンセルでも表示される可能性がある。ChatGPTは該当分岐の特定には至っていない。原文にも存在する一般的な製品表示上の問題候補で国際化固有とは未確認。実機再現は未確認で承認済み訳を維持する。

G0842 server.error.invalid_vcard_import_alt は serverTextKeys への登録を確認したが、直接生成元は未確認。G0841の別表記として承認済み訳を維持する。

## P7B-06 最終確定

ユーザー・ChatGPTのレビュー、GitHub上の独立差分監査PASSとユーザー最終承認を受け、固定61キー／55グループをすべてreviewedに確定。intentional_english・context_needed・保留は各0。翻訳開始前HEAD `2dc933599021259f0405f846422b137d0b81efa9`、初回翻訳HEAD `9a6f24fe21f25bc8e1c14f120e5ad066ae45743c`、最終翻訳HEAD `1d822f7e5ffe3978243e768c13be1fe9b595818a`。初回対訳表55行、最終辞書差分61キー、対象外辞書変更0。

初回翻訳から変更12キー／12グループ、維持49キー／43グループ、維持率80.33%／78.18%。変更由来はユーザー指摘に基づくChatGPT提案5キー／5グループ、ChatGPT独立レビュー提案7キー／7グループ、機能的整合性監査による追加修正0。G0211・G0396・G0400はChatGPT独立レビュー提案後、ユーザーの語感上の指摘を受けて実装と過去の確定訳を再確認し、最終案に至った。由来は独立レビュー提案のまま重複計上しない。Codexは機能的整合性監査を実施し、固定対象全体の独立翻訳再レビューは実施していない。現行翻訳工程・バッチ規模を維持する。

連絡先そのものの検索候補と、選択した連絡先の各項目の候補を区別する。複数候補の存在は必ずしも競合解決が必要な状態ではない。同期先の確定用語は維持し、「同期先」と「連絡先」の語感上の重複が生じる検索文脈では「同期する場所」を使う。G0407の削除確認は削除対象の明示を優先する。通常の連絡先同期とGofer Sync、停止・一時停止・無効化・コピー削除、有効化と実行完了を区別する。詳細と適用条件は翻訳ブランチの正本用語集を参照。

P7-B累積は固定1,226キー／1,122グループ中、確定243キー／229グループ、残り983キー／893グループ、完了6／27バッチ、キー確定率19.82%。初回翻訳から累積変更53キー／52グループ、維持190キー／177グループ、維持率78.19%／77.29%。全体7,660キーはuntranslated 3,969、translated 116、reviewed 3,547、intentional_english 28、context_needed 0。レビュー確定3,575／7,660（46.67%）。正規進捗スクリプトで61キーに原文・最終訳文SHA-256を登録し、全登録済みハッシュ・対象外進捗とメタデータの不変を確認した。

### 後続調査・実機確認

G0810・G0833はそれぞれ候補選択・設定選択に関する文言だが、`internal/handler/contact_sync_setup.go` ではフォーム解析失敗時にも使う。英語原文にも存在する意味上の問題で、国際化固有とは判断せず、一般的な原文・エラー区分の後続調査とする。I18N-017は登録せず、問題管理台帳はI18N-016までを維持する。

後続実機確認は、同期停止時の選択肢と削除範囲、同期先のコピーの削除成功・失敗、一時停止からの復帰、同期する場所での連絡先検索と項目候補の選択、同期状態・更新日時・各種通知、長い確認文の表示幅と折り返し。関連する対象外の説明文は後続翻訳で扱う。ブラウザー・実機確認は今回未実施。

## P7B-07 最終確定

ユーザー・ChatGPTのレビュー、GitHub上の独立差分監査PASSとユーザー最終承認を受け、固定66キー／55グループをすべてreviewedに確定。intentional_english・context_needed・保留は各0。翻訳開始前HEAD `36fe2057b4c27df5d5ecfcd8c20472ddc0a2bf6f`、初回翻訳HEAD `7d47e5bf99b398b892775ecc263c0870b3e5a0ef`、最終翻訳HEAD `773d299cc3113ac9cdf0e1a2993f394c6b22eb86`。初回対訳表55行、最終辞書差分66キー、対象外辞書変更0。

初回翻訳から変更8キー／7グループ、維持58キー／48グループ、維持率87.88%／87.27%。変更由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案1キー／1グループ、ChatGPT独立レビュー提案7キー／6グループ、機能的整合性監査による追加修正0。Codexは機能的整合性監査を実施し、固定対象全体の独立翻訳再レビューは未実施。現行の翻訳工程・バッチ規模を維持する。

P7B-07は新しいContacts／Contact方針を適用した最初のバッチであり、アドレス帳の機能・サービス名称と個々の連絡先の登録データを適切に区別した。旧方針による既存確定訳は最終段階の横断監査で見直し、今回は修正しない。詳細な用語と適用条件は翻訳ブランチの正本用語集を参照。

旧Contacts機能・サービス名の既存訳には、`server.error.configure_contact_sync_before_enabling_contacts`「連絡先機能を有効にする前に同期を設定してください。」、`settings.account.service.contacts_unset`「連絡先は設定されていません。」、`settings.account.service.contacts_unused`「連絡先には使用していません。」がある。整理前正本L384・610–611から履歴として補足。未設定と同期に使用していない状態は区別し、機能・サービス名の現行方針と既存辞書の見直し時期は[翻訳ガイドライン](JA_TRANSLATION_GUIDELINES.md#contactscontact方針の適用)に従う。

P7-B累積は固定1,226キー／1,122グループ中、確定309キー／284グループ、残り917キー／838グループ、完了7／27バッチ、キー確定率25.20%。初回翻訳から累積変更61キー／59グループ、維持248キー／225グループ、維持率80.26%／79.23%。全体7,660キーはuntranslated 3,903、translated 116、reviewed 3,613、intentional_english 28、context_needed 0。レビュー確定3,641／7,660（47.53%）。正規進捗スクリプトで66キーに原文・最終訳文SHA-256を登録し、全登録済みハッシュ、対象外進捗・メタデータの不変を確認した。

### 後続調査・実機確認

G0992・G0993の英語原文はフォーム解析失敗時にも使われる。一般的な原文・エラー区分の後続調査とし、国際化固有の問題とは判断せず、I18N-017は登録しない。問題管理台帳はI18N-016までを維持する。

G0198「同期または自動検出したデータを表示中」は、手動値がなくsynced:またはobservedの値がある場合に生成される候補について、CodexとChatGPTが生成元・取得元・表示側の除外条件を静的確認した。自動検出由来のプロフィールについて表示側に除外処理がある。実画面への表示経路と表示条件の全容は未確認で、承認済み訳を維持し後続確認とする。

後続実機確認は、G0198の表示経路・条件、JMAP・CardDAVのアドレス帳検出と接続テスト、メインの保存場所指定後の同期停止・保存処理、プロフィール画像の選択・削除・エラー表示、連絡先の検索・宛先除外・複製、作成日時・更新日時と並べ替え、長い文言の表示幅・折り返し。関連する対象外の説明文は後続翻訳で扱う。ブラウザー・実機確認は今回未実施。

## P7B-08 最終確定

ユーザー・ChatGPTのレビュー、GitHub上の独立差分監査PASSとユーザー最終承認を受け、固定28キー／24グループをすべてreviewedに確定。intentional_english・context_needed・保留は各0。翻訳開始前HEAD `b3c405eba674f10d17eb3778cd5a19ba997646d3`、初回翻訳HEAD `daf04064a156716d27956f276334f3dc9c217f78`、最終翻訳HEAD `21a66a62b4204ce3f484e79045d65e302c054fe7`。初回対訳表24行、最終辞書差分28キー、対象外辞書変更0。

初回翻訳から変更6キー／5グループ、維持22キー／19グループ、維持率78.57%／79.17%。変更由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案2キー／2グループ、ChatGPT独立レビュー提案4キー／3グループ、機能的整合性監査による追加修正0。G0382はChatGPT独立レビュー提案後、ユーザーの表現改善提案により「指定した場所への書き込みを処理中です。」に確定した。由来は独立レビュー提案のまま重複計上しない。Codexは機能的整合性監査を実施し、固定対象全体の独立翻訳再レビューは未実施。母数28キーでは1キーが約3.57ポイントとなるため、維持率80%未満のみで品質低下と判断せず、現行工程・バッチ規模を維持する。

P7-B累積は固定1,226キー／1,122グループ中、確定337キー／308グループ、残り889キー／814グループ、完了8／27バッチ、キー確定率27.49%。初回翻訳から累積変更67キー／64グループ、維持270キー／244グループ、維持率80.12%／79.22%。全体7,660キーはuntranslated 3,875、translated 116、reviewed 3,641、intentional_english 28、context_needed 0。レビュー確定3,669／7,660（47.90%）。正規進捗スクリプトで28キーに原文・最終訳文SHA-256を登録し、全登録済みハッシュ、対象外進捗・メタデータの不変を確認した。

### 独立監査と後続実機確認

G0382は `internal/handler/contact_move.go` の操作IDに基づくwritingを `assets/js/app.js:19021` で表示する。外部サービスへの複製は書き込み操作のキュー登録時点でもwritingが真となり、実際の開始・完了を保証しない。移動では書き込み完了を待ち、成功後writingをfalseにする。Codexの調査結果をChatGPTがGitHub上で独立確認済みで、承認済み訳と実装に不一致はない。通知表示時点とバックグラウンド処理の進行状況は実機確認する。

G0791は `internal/handler/handler.go:1705` の `handleUnifyContact` が `h.db.SaveContact` の失敗時に `server.error.failed_to_unify_contact` を直接使用することをChatGPT独立監査で特定し、Codexも確認した。直接使用箇所の未確認事項は解消。実機での発生・表示は未確認。新規の国際化実装固有の問題は確認されず、I18N-017は登録せず、問題管理台帳はI18N-016までを維持する。

後続実機確認は、連絡先の移動・複製と外部サービスへの書き込み結果、G0382の通知表示タイミング、Gmail／Outlookの同期先追加時の事前確認と複数一致時の保存中断、同期先で削除された連絡先の保持・再選択、連絡先の保存・統合失敗表示、プロフィール画像データ・操作指定の検証エラー、長い文言の表示幅・折り返し。Contacts／Contactの旧方針による既存確定訳は最終段階の横断監査で扱い、今回は修正しない。ブラウザー・実機確認は今回未実施。

## P7B-09 最終確定

ユーザー・ChatGPTのレビュー、GitHub上の独立差分監査・重点確認項目のコード監査PASSとユーザー最終承認を受け、固定44キー／42グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前翻訳HEAD `851e32eeecda457d9ef7b8e16bb38b0f1684f37e`、初回翻訳 `e4358bf7712f4b69d854d35145f14be26a4aaf7a`、承認済み最終訳HEAD `280a7a07b1a4b86ada73d3254cc1dc5ab0df882c`。初回対訳表42行、開始前からの辞書差分44キー、対象外0。

ユーザー直接提案1キー／1グループ、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立レビュー提案6キー／5グループ、機能的整合性監査による追加修正0。初回翻訳から変更7キー／6グループ、維持37キー／36グループ、維持率84.09%／85.71%。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語翻訳再レビューは未実施。ChatGPTは現行の翻訳工程・バッチ規模を維持すると判断した。

P7-B累積は固定1,226キー／1,122グループ中、確定381キー／350グループ、残り845キー／772グループ、完了9／27バッチ、キー確定率31.08%。初回翻訳から累積変更74キー／70グループ、維持307キー／280グループ、維持率80.58%／80.00%。全体7,660キーはuntranslated 3,831、translated 116、reviewed 3,685、intentional_english 28、context_needed 0。レビュー確定3,713／7,660（48.47%）。正規進捗スクリプトで44キーに原文・最終訳文SHA-256を登録した。

### 国際化問題と後続実機確認

同期対象のカレンダー選択保存後に固定英語が表示される2経路を、同一原因・同一文言のI18N-017として登録。Codex静的調査とChatGPTのGitHub上の独立コード確認は実施済み。実機再現・全影響範囲・最新上流・上流Issue／PRとの重複は未確認。製品コード修正・上流提出は未実施。

G0294の「カレンダーにサインインしています…」は既存カレンダーへのインポートのリクエスト送信から最初の進捗通知まで表示され、ファイル受信・解析も含み得る。G1038はカレンダー数0で別の作成案内を出さない条件などで表示され、検出実施後に0件でも「まだ検出されていません」と表示され得る。いずれも一般的な製品文言・表示条件の後続確認事項であり、国際化固有の問題として登録せず現行訳を維持。

後続実機確認は、カレンダーの接続・再接続、権限や設定変更時の再検出、検出と一覧更新、同期対象の選択・保存と実際の同期、既存先・新規先へのインポートの各段階とUIDによる既存予定判定、エクスポート、購読URL・設定保存・フィード取得と更新・解除、カレンダーの削除・共有一覧からの除外・同期停止、それぞれのエラーや成功表示、G0294・G1038の条件、長い文言の表示幅・折り返し。ブラウザー・実機確認は今回未実施。

## P7B-10 最終確定

ユーザー・ChatGPTのレビュー、GitHub上の独立差分監査・重点確認項目のコード監査PASSとユーザー最終承認を受け、固定54キー／53グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前翻訳HEAD `36d898fabf79ad4d7be68b8ff94e1a1be67c8565`、初回翻訳 `a0fb2984736479e680328ea61355a7c773784c97`、承認済み最終訳HEAD `814fbfc62813bdd58c4221e50fa05b5222b297dc`。初回対訳表53行、開始前からの辞書差分54キー、対象外0。

ユーザー直接提案0、ユーザー指摘に基づくChatGPT提案3キー／3グループ、ChatGPT独立レビュー提案3キー／3グループ、機能的整合性監査による追加修正0。G0307は独立レビュー提案後にユーザーと表現調整し、由来を重複計上しない。初回翻訳から変更6キー／6グループ、維持48キー／47グループ、維持率88.89%／88.68%。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語翻訳再レビューは未実施。ChatGPTは現行の翻訳工程・バッチ規模を維持すると判断した。

P7-B累積は固定1,226キー／1,122グループ中、確定435キー／403グループ、残り791キー／719グループ、完了10／27バッチ、キー確定率35.48%。初回翻訳から累積変更80キー／76グループ、維持355キー／327グループ、維持率81.61%／81.14%。全体7,660キーはuntranslated 3,777、translated 116、reviewed 3,739、intentional_english 28、context_needed 0。レビュー確定3,767／7,660（49.18%）。正規進捗スクリプトで54キーに原文・最終訳文SHA-256を登録した。

### 国際化問題と後続確認

予定への返信操作失敗時に固定英語を表示する同一原因・同一文言の2経路をI18N-018に登録。Codex静的調査とChatGPTによるGitHub上の独立コード確認は実施済み。実機再現、全影響範囲、最新上流、上流Issue／PRとの重複は未確認。製品コード修正・上流提出は未実施。

`internal/handler/calendar_sync.go:64` の `return failure.name + ": " + serverText(ctx, failure.err.Error())` はカレンダー名と失敗理由の語順・区切りを言語別に変更できない。I18N-014と同種の制約だが別の表示経路。日本語の「カレンダー名: 失敗理由」に具体的な支障は確認されておらず、他言語への影響も未確認。CodexとChatGPTは正式登録を見送り後続確認とすることで一致し、具体的な表示上の支障を確認した場合に登録を再検討する。今回はI18N-019を登録しない。

G0163・G0181は実際の設定・選択件数を直接判定せず `calendarConfiguredAccounts` の結果に基づいて表示される。原文と実際の状態が常に一致するかは一般的な製品文言の後続実機確認事項とし、訳を維持し国際化固有の問題として登録しない。

後続実機確認は、同期状態の初期描画とJS更新、カレンダーの表示・非表示と同期対象の選択・解除、色変更の外部サービスへの反映、月次・年次の月末補正、時間軸の縮小・拡大、予定の移動・移動の取り消し・参加者通知、会議リンク生成、予定への返信とエラー、G0163・G0181の表示条件、長い文言の表示幅・折り返し。ブラウザー・実機確認は今回未実施。

## P7B-11 最終確定

ユーザー・ChatGPTのレビュー、GitHub上の独立差分監査・別枠限定修正監査・重点コード監査PASSとユーザー最終承認を受け、固定66キー／65グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前翻訳HEAD `0086b78c6644ba9a9504d8ec46eb47bd41f61653`、初回翻訳 `bd86d8bde5f532ccfa2ed4a0a2a4341c1173c782`、承認済み最終訳HEAD `e1175a3102de37f7252524f4378d7b31b8330c97`。初回対訳表65行、開始前から固定66キー＋別枠11キー＝77キー、初回翻訳から計30キー、承認範囲外0。

変更由来はユーザー直接提案4キー／4グループ、ユーザー指摘に基づくChatGPT提案7キー／7グループ、ChatGPT独立レビュー提案8キー／8グループ、機能的整合性監査による追加修正0。初回翻訳から変更19キー／19グループ、維持47キー／46グループ、正式維持率71.21%／70.77%。変更19キー中11キーは新たな方向別用語方針に伴う。方針変更を除いた維持相当率58／66（87.88%）は参考値で、正式維持率は変更しない。別枠11キーは固定対象実績に含めず、P7B-10の3キーを含む過去の初回翻訳実績も遡及変更しない。ChatGPTは現行工程・バッチ規模を維持と判断。Codexは機能的整合性監査を実施し固定対象全体の独立した日本語翻訳再レビューは未実施。

方向別方針は本人からの参加意思・送信・状態を「返答」、相手からの参加意思・参加者の状態・受信処理を「回答」、通常メールのReplyを「返信」とする。`server.msg.invitation_response` はMETHOD:REPLYのメール種別名として送受信方向を判定しない共用例外で「招待への回答」。通常・スレッド表示や送信済みメールにも適用され得るが、送信済み実表示は未確認。別枠修正キー：`calendar.response.reply`、`calendar.mail.edit_response`、`calendar.reply.cancel`、`calendar.reply.title`、`calendar.response.check`、`calendar.response.respond`、`calendar.response.scope`、`server.error.calendar_reply_sending_identity_changed`、`server.error.invalid_calendar_reply`、`server.error.invalid_reply_action`、`server.msg.invitation_response`。これらのreviewed状態・原文ハッシュを維持し訳文ハッシュのみ更新。正本用語集と翻訳ガイドラインに限定修正・方針改善・品質評価の運用を反映した。

P7-B累積は固定1,226キー／1,122グループ中、確定501キー／468グループ、残り725キー／654グループ、完了11／27バッチ、キー確定率40.86%。初回翻訳から累積変更99キー／95グループ、維持402キー／373グループ、維持率80.24%／79.70%。全体7,660キーはuntranslated 3,711、translated 116、reviewed 3,805、intentional_english 28、context_needed 0。レビュー確定3,833／7,660（50.04%）で50%を突破した。正規スクリプトで固定66キーの原文・訳文ハッシュを新規登録し、別枠11キーの訳文ハッシュを更新した。

### 国際化問題と後続実機確認

招待通知の送信再試行時に3種類の固定英語が翻訳を経由しない問題をI18N-019、METHOD:REPLYの参加者名と固定英語の連結がメール詳細カードに未翻訳で表示される問題をI18N-020として登録。I18N-020はChatGPT独立コード監査で発見しCodexが表示経路を追加調査した。Codex静的調査・ChatGPT独立コード確認は実施済み。実機再現・表示、全影響範囲、最新上流、上流Issue／PRとの重複は未確認。製品コード修正・上流提出は未実施。

後続実機確認：本人の返答待ち・要返答・未返答、本人の返答と参加者からの回答、送信待ち・保存確認・外部サービスへの提出、SMTP送信と結果不明・再送の重複警告、参加者回答の検証・反映・再試行と受信メール保持、招待・変更・取消通知の送信状態、別処理との競合、メール詳細・スレッド・送信済みメールの共用カード、I18N-019・020の再現、長い日本語の表示幅・折り返し。ブラウザー・実機確認は今回未実施。


## P7B-12 最終確定

ユーザー・ChatGPTによる最終翻訳レビュー、GitHub上の独立差分・重点コード監査PASSとユーザー最終承認を受け、固定57キー／55グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前翻訳HEAD `a19fbe6c6fd7c8993cb7bb626178d97c6d28ec7f`、初回翻訳 `7e9215f773307e5cdd37a1c73ff55d4ee2b10ddd`、レビュー反映 `bec3992268c9288bbf0df520018b9457648d8792`、承認済み最終訳 `fa4d1670fc7646d19a29f7a2ff54097397111395`。

初回訳から変更9キー／9グループ、維持48キー／46グループ、正式維持率84.21%／83.64%。由来はユーザー直接提案1、ユーザー指摘に基づくChatGPT提案3、ChatGPT独立レビュー提案5。G0669は独立提案の5件に含み、機能的整合性監査によって最終訳を追加修正した1キー／1グループを重複計上しない。変更9キー中3キーはSeries方針変更に伴う。方針変更を除く維持相当率51／57キー（89.47%）、49／55グループ（89.09%）は参考値であり正式維持率を変更しない。Codexは機能的整合性監査を実施、固定対象全体の独立した日本語翻訳品質の再レビューは未実施。ChatGPTは現行工程・バッチ規模を維持と判断した。

Seriesは「繰り返しの予定」、短いラベル・機能名は「繰り返し予定」とし、個々の予定と全体を区別する。固定3キーと既存確定訳11キーの別枠修正により現行辞書から「予定シリーズ」はなくなった。別枠11キーはreviewed・原文ハッシュを維持し訳文ハッシュのみ更新し、今回・過去の翻訳実績に含めない。Meeting availabilityはGoogle Meet／Microsoft Teamsの利用可否確認経路では「オンライン会議の利用可否」とし、空き時間確認と区別する。正本は翻訳ブランチの用語集。I18N-021・022は一般的な製品表示上の問題、I18N-023は英語原文の曖昧性として登録した。

P7-B累積は固定1,226キー／1,122グループ中、確定558キー／523グループ、残り668キー／599グループ、完了12／27バッチ、キー確定率45.51%。累積変更108キー／104グループ、維持450キー／419グループ、維持率80.65%／80.11%。全体7,660キーはuntranslated 3,654、translated 116、reviewed 3,862、intentional_english 28、context_needed 0。レビュー確定3,890／7,660（50.78%）。固定57キーに原文・訳文SHA-256を各57件新規登録し、全登録済みハッシュは8,012件。

### 後続実機確認

個々の予定と繰り返し予定全体の編集・削除範囲、参加者の回答状態・人数集計、予定の作成・保存・移動・削除と通知段階、移動・削除結果未確認時の通知見出しと本文、Google Meet／Microsoft Teamsの利用可否確認、Teams情報を除く予定のコピー作成と元の予定の削除、日本語文言の表示幅・折り返し、I18N-021〜023を後続で確認する。実機確認・ブラウザー確認は今回未実施。


## P7B-13 最終確定

ユーザー・ChatGPTによる最終翻訳レビュー、GitHub上の独立差分・重点コード監査PASSとユーザー最終承認を受け、固定52キー／52グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前翻訳HEAD `6390d85ed6d98b9542b3c9fc3ce06eb76d6f6ac3`、初回翻訳 `54a520cb20601ecc5ef84cf8f961e496bec53eff`、レビュー反映 `5e4393b218459a3143f6e76e083ab94fd27dce6e`、承認済み最終訳 `d7f7cefa8971f69645683515589fc3b4a2130029`。別枠修正0。

初回訳から変更7キー／7グループ、維持45キー／45グループ、正式維持率86.54%／86.54%。由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案3（G0676・G0832・G0947）、ChatGPT独立提案4（G0736・G0826・G0837・G0909）。G0736は独立提案4件に含め、機能的整合性監査による最終訳の追加修正1キー／1グループを重複計上しない。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは現行工程・バッチ規模を維持と判断した。

Repeat frequencyは繰り返し周期、repeat intervalは繰り返し間隔。日付リセット確認、OAuth認証基盤、キャッシュ、Teams参加情報除去、参加者名・メールアドレス検証の確定訳と適用条件は翻訳ブランチの正本用語集を参照する。I18N-023の関連2キーの調査完了と確定訳を記録し、I18N-024〜026を登録。G0949は原文・キーの登録を確認したが生成元・表示経路は未特定で、具体的不具合は未確認のため番号を付けず後続調査とする。日本語対応PRのマージ後に国際化改善の上流提出を検討する方針を維持する。

P7-B累積は固定1,226キー／1,122グループ中、確定610キー／575グループ、残り616キー／547グループ、完了13／27バッチ、キー確定率49.76%。累積変更115キー／111グループ、維持495キー／464グループ、維持率81.15%／80.70%。全体7,660キーはuntranslated 3,602、translated 116、reviewed 3,914、intentional_english 28、context_needed 0。レビュー確定3,942／7,660（51.46%）。固定52キーに原文・訳文SHA-256を各52件新規登録し、全登録済みハッシュは8,116件。

### 後続確認

繰り返し周期・間隔の入力検証、個別変更日付のリセット確認、参加者のメールアドレス・表示名の入力エラー、表示名の255バイト制限と接続先仕様、CalDAV会議の代理・委任・グループ所属属性による表示条件、繰り返し予定編集の到達可能性、オンライン会議の利用可否・準備要求・リンク準備状態、カレンダー処理競合・権限確認不能時の表示、Teams参加情報を除去する設定、カレンダーOAuth認証基盤未設定時の表示、G0949のエラー生成元・表示経路、日本語文言の表示幅・折り返し、I18N-023〜026を後続確認する。実機・ブラウザー確認は今回未実施。


## P7B-14 最終確定

ユーザー・ChatGPTによる最終翻訳レビュー、機能的整合性監査、集計単位の追加調査、GitHub上の独立差分監査PASSと最終承認を受け、固定61キー／55グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前 `9eec72bc18754e14c0481262dcbb13b9584ecb3d`、初回翻訳 `8c877976417b7d15d752893f1341e36fd3d2cae2`、レビュー反映 `20cf840b72a79d445515e76800f2e7902f982b7b`、承認済み最終訳 `1bf1032eac600dea941e2b88810b5decacce21ce`。

初回訳から変更24キー／23グループ、維持37キー／32グループ、正式維持率60.66%／58.18%。由来はユーザー直接提案5（G0450・G0520・G0527・G0528・G0531）、ユーザー指摘に基づくChatGPT提案6（G0421・G0423・G0424・G0523・G0524・G0525）、ChatGPT独立提案12キー／11グループ（G0445・G0447・G0449・G0537・G0538・G0539・G0757・G1063・G1064・G1065・G1069）、Codex機能監査による追加修正1（G0522）。G1069は2キー。G0537〜G0539は集計単位をCodex・ChatGPTがサーバー側で確認後に追加承認を得た。

Regroup方針変更の固定3キー／3グループを含む正式値は維持し、方針変更を除く維持相当率40／61キー（65.57%）、35／55グループ（63.64%）は参考値。既存確定訳2キーは別枠でreviewedと原文ハッシュを維持し訳文ハッシュのみ更新、今回・過去の翻訳実績には含めない。維持率低下の主因は既存確定用語の適用不足、不自然な状態表示、受付・実行段階の区別、集計単位の明確化。用語集未整備ではなく適用不足として、ChatGPTはバッチ規模を維持し初回工程の正本照合を強化すると判断。Codexは機能的整合性監査を実施し、独立した日本語翻訳品質再レビューは未実施。

再構築、メールの処理、再試行受付・実行、中止段階・結果未確認、同期結果のアカウント単位、操作一覧項目数、共用日時「日時未設定」は翻訳ブランチの正本用語集を参照。I18N-027〜029を登録し、G1065は個別問題番号なし。日本語対応PRのマージ後に国際化改善の上流提出を検討する方針を維持する。

整理前正本L638の留保。通常経路のアカウント単位の集計は、旧内部関数 `syncAccountsWithOperation` に重複するアカウントIDを直接渡す場合へ一般化しない。この旧経路では重複排除が保証されないという調査時の留保であり、通常経路の障害を示す記録ではない。

P7-B累積は固定1,226キー／1,122グループ中、確定671キー／630グループ、残り555キー／492グループ、完了14／27バッチ、キー確定率54.73%。累積変更139キー／134グループ、維持532キー／496グループ、維持率79.28%／78.73%。全体7,660キーはuntranslated 3,541、translated 116、reviewed 3,975、intentional_english 28、context_needed 0。レビュー確定4,003／7,660（52.26%）。固定61キーの原文・訳文SHA-256を各61件新規登録し、別枠2キーの訳文ハッシュを更新。全登録済みハッシュは原文4,119件・訳文4,119件、合計8,238件。

### 後続確認

スレッド再構築のラベル・進捗・完了通知、再試行受付から実行開始までの状態遷移と未翻訳見出し、Gofer内のUndoと接続先状態、同期中止要求の通信例外・HTTPエラーと中止中・完了表示、通常同期・Gmail修復の結果集計とアカウント単位の中止・失敗・未完了、複数アカウントの正常終了・部分失敗・中止、設定保存後のWorker反映失敗、操作一覧の項目数・要確認数・再試行可能数・自動更新、共用日時ゼロ値、日本語の表示幅・折り返し、I18N-027〜029を後続確認する。実機・ブラウザー確認、Go・JS統合テスト、ビルド・デプロイは今回未実施。


## P7B-15 最終確定

ユーザー・ChatGPTの最終翻訳レビュー、GitHub上の独立差分・重点コード監査PASSとユーザー最終承認を受け、固定51キー／50グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前翻訳HEAD `a36383b0fd74ec74a700661c611a8b0554962e37`、初回翻訳 `896bae9bc81c7a0514d1fcb1f18867ff2ff4aedb`、レビュー反映 `209d67ff1d92bd7b882e1f2811c397bd8f569a1b`、別枠2キー・用語集更新後 `2efbf06820f4d9045784d6f2a3265760553e16f6`。

初回訳から変更7キー／7グループ、維持44キー／43グループ、維持率86.27%／86.00%。由来はユーザー直接提案1（G1010）、ユーザー指摘に基づくChatGPT提案3（G0544・G0547・G0875）、ChatGPT独立レビュー提案3（G0552・G0560・G1006）、機能的整合性監査による固定対象の追加修正0。G1006のユーザーによる表現調整は独立提案に含め重複計上しない。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語品質再レビューは未実施。ChatGPTは初回翻訳品質の改善を確認し現行工程・バッチ規模を維持と判断した。

別枠の既存確定訳2キーはユーザー承認により修正。`js.sync.status.cancelled` はP7B-14の同期中止方針に合わせ「キャンセル済み」から「中止済み」へ、`js.sync.status.running` は同期無効・修復中の双方を含むskippedを理由で限定しないよう「別の処理が実行中」から「スキップ済み」へ変更。両キーはreviewed・原文ハッシュを維持し正規スクリプトで訳文ハッシュのみ更新。今回・過去の初回翻訳実績に含めない。

IMAP IDLE、強制同期、定期確認対象、終了・正常完了・部分失敗・中止段階、アカウント単位のスキップ、設定保存と監視再開の区別は翻訳ブランチの正本用語集に記録。スキップ理由と状態・結果表示の不一致をI18N-030に登録しI18N-008と相互参照。実装は変更せず、関連未翻訳キーにも理由を限定しない方針を適用する。翻訳ガイドラインの既存の文章構成・助詞・簡潔さの方針は維持し重複追記しない。

P7-B累積は固定1,226キー／1,122グループ中、確定722キー／680グループ、残り504キー／442グループ、完了15／27バッチ、キー確定率58.89%。累積変更146キー／141グループ、維持576キー／539グループ、維持率79.78%／79.26%。全体7,660キーはuntranslated 3,490、translated 116、reviewed 4,026、intentional_english 28、context_needed 0。レビュー確定4,054／7,660（52.92%）。固定51キーの原文・訳文SHA-256を各51件新規登録、別枠2キーの訳文ハッシュを更新。登録済みハッシュは原文4,170件・訳文4,170件、合計8,340件。

### 後続実機確認

IDLE監視対象と強制同期・定期確認、同期の正常終了・部分失敗・中止要求受付・中止中・中止済み、同期無効・修復中によるスキップと関連通知、設定保存後のIDLE監視再開失敗、長い日本語表示の幅・折り返し、I18N-008・029・030を後続確認する。全影響範囲、上流Issueとの重複は未確認。実機・ブラウザー確認は今回未実施。


## P7B-16 最終確定

ユーザー・ChatGPTの最終翻訳レビュー、GitHub上の独立差分・重点コード監査PASSとユーザー最終承認を受け、固定44キー／37グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前翻訳HEAD `2efbf06820f4d9045784d6f2a3265760553e16f6`、初回翻訳 `b6e046b00802edf1a590ade688ccd83c41d0c3ab`、レビュー反映・承認済み最終訳 `04151c07055f21b49bf23a79e68e62bf5ab60691`、正本用語集更新 `084673cbdc1a72d1240663ecca58b6ffbe48ff15`。別枠修正0、最終確定時の辞書追加変更なし。

初回訳から変更9キー／8グループ、維持35キー／29グループ、維持率79.55%／78.38%。由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案1キー／1グループ（G0596）、ChatGPT独立レビュー提案8キー／7グループ（G0575・G0577・G0585・G0592・G0595・G0597・G1022）、機能的整合性監査による追加修正0。G0592は2キー。G0585のユーザーによる表現調整は独立提案に含め重複計上しない。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは現行の翻訳工程・バッチ規模を維持と判断した。

対象アカウント・条件・ルールと個々のメールの助数詞、一括操作・インポート・スキップ、検索結果、既読化と通知、手動実行前の対象数・実際の処理数・変更完了数、停止と後続ルールの適用停止、カテゴリの関連付け解除は翻訳ブランチの正本用語集を参照。既存ガイドラインで対応可能なため追加改訂は行わない。

P7-B累積は固定1,226キー／1,122グループ中、確定766キー／717グループ、残り460キー／405グループ、完了16／27バッチ、キー確定率62.48%。累積変更155キー／149グループ、維持611キー／568グループ、維持率79.77%／79.22%。全体7,660キーはuntranslated 3,446、translated 116、reviewed 4,070、intentional_english 28、context_needed 0。レビュー確定4,098／7,660（53.50%）。固定44キーの原文・訳文SHA-256を各44件新規登録し、登録済みハッシュは原文4,214件・訳文4,214件、合計8,428件。

### 後続実機確認

G0596は`internal/views/mail_rules.templ`のmailRuleRunViewで数値をspanに描画し、辞書文字列`rules.run.so_far`を別に連結する。数値と助数詞の間隔、訳文全体の表示幅、折り返し位置、狭幅画面での視認性、集計途中の変更対象数が正しく更新されること、実際の変更完了数との区別を確認する。現時点で表示不具合は確認されておらず、国際化問題番号は付与しない。実機・ブラウザー確認は今回未実施。

### 一般的な製品改善候補

`internal/handler/mail_rules_file.go`のmailRulesImportNoticeはインポート数が0件なら早期returnし、スキップ数があっても通知に表示しない。Codex・ChatGPT双方で静的に確認済み。国際化固有の問題ではないためI18N-031には登録せず、結果通知でスキップ件数を示す改善を検討する。実機再現・全影響範囲・上流Issueとの重複は未確認。問題管理台帳・製品実装は変更していない。


## P7B-17 最終確定

ユーザー最終承認とChatGPT独立差分・重点機能監査PASSを受け、固定68キー／60グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。開始前翻訳HEAD `084673cbdc1a72d1240663ecca58b6ffbe48ff15`、初回翻訳 `04b8ea215b26bdd8b4c8bd53d1ebad4c964df6b6`、レビュー反映・最終訳 `b7262f0b482306ae2d366197722011466fded923`、正本用語集更新 `c2ecd86f5be7719dd941bd94e718cb91a01f2383`。最終確定時の辞書追加変更なし。

初回訳から変更13キー／12グループ、維持55キー／48グループ、維持率80.88%／80.00%。由来はユーザー直接提案2キー／2グループ（G0470・G0471）、ユーザー指摘に基づくChatGPT提案1キー／1グループ（G0506）、ChatGPT独立レビュー10キー／9グループ（G0257・G0258・G0259・G0441・G0472・G0483・G0493・G0808・G1079）、Codex機能的整合性監査による追加修正0。G1079は2キー。G0483・G0808のユーザーによる表現調整は独立レビューに含め重複計上しない。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは現行工程・バッチ規模を維持と判断。

外観設定、署名の割り当て・保存と件数、CardDAV・JMAPアドレス帳の検出、Web Push・購読情報・テスト通知、パスキー登録の段階、設定検証とMicrosoft認証後の処理は翻訳ブランチの正本用語集を参照。既存方針で対応できるため翻訳ガイドラインは変更しない。

P7-B累積は固定1,226キー／1,122グループ中、確定834キー／777グループ、残り392キー／345グループ、完了17／27バッチ、キー確定率68.03%。累積変更168キー／161グループ、維持666キー／616グループ、維持率79.86%／79.28%。全体7,660キーはuntranslated 3,378、translated 116、reviewed 4,138、intentional_english 28、context_needed 0。レビュー確定4,166／7,660（54.39%）。原文・訳文SHA-256各68件を新規登録し、全登録済みは原文4,282件・訳文4,282件、計8,564件。

JMAP利用時のCardDAV固有表示をI18N-031、テスト通知前の設定保存失敗と送信失敗の見出し共用をI18N-032に登録。両件は国際化固有ではない一般的な製品表示上の問題。実機再現・全影響範囲・最新上流・上流Issue／PRの重複は未確認。G0483のアカウントID未取得時の通常到達も未確認で問題番号なし。製品コード・英語辞書修正と上流提出は未実施。

### チャット移行方針

ユーザー承認により、ChatGPT・Codex双方とも原則2バッチごとに新チャットへ移行する。大規模バッチや実装調査が多い場合は1バッチでの移行も可とし、小規模バッチでも無理に3バッチ目へ進まない。最終確定・Commit／Push・ChatGPT独立監査PASSを移行条件とする。この方針は翻訳工程や固定バッチ規模を変更しない。

### 後続確認

アドレス帳検出のJMAP通信例外・タイムアウト、テスト通知前の設定保存失敗、G0483のアカウントID未取得時の通常到達、日本語表示幅・折り返しを後続確認する。実機・ブラウザー確認は今回未実施。


## P7B-18 最終確定

ユーザー最終承認とChatGPT独立差分・重点機能監査PASSを受け、固定46キー／45グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。開始前翻訳HEAD `c2ecd86f5be7719dd941bd94e718cb91a01f2383`、初回翻訳 `380b2b15a48cddc5709deb0d7b46d6176a82bc85`、レビュー反映・最終訳 `5f8fb31c5f19464cfbe7c81ba20661db61d93faf`、正本用語集更新 `1e2d5cefc35cd1bb68c416028d8c1d1c3f727a87`。最終確定時の辞書追加変更なし。

初回訳から変更12キー／11グループ、維持34キー／34グループ、維持率73.91%／75.56%。由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案3キー／3グループ（G1034・G1080・G1084）、ChatGPT独立レビュー9キー／8グループ（G0517・G0818・G0825・G0891・G1036・G1056・G1085・G0491）、Codex機能的整合性監査による追加修正0。G0517は2キー。G1036のユーザーによる表現調整は独立レビューに含め重複計上しない。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは現行工程・バッチ規模を維持と判断。

共用の保存状態、両モードの色変更項目数、外観設定エラー、JSON解析、翻訳要求サイズ、表示スタイル・ベースモード、見出し文字の太さ、メール翻訳サービスとボタン、メールリンクの登録段階は翻訳ブランチの正本用語集を参照。既存方針で対応できるため翻訳ガイドラインは変更しない。

P7-B累積は固定1,226キー／1,122グループ中、確定880キー／822グループ、残り346キー／300グループ、完了18／27バッチ、キー確定率71.78%。累積変更180キー／172グループ、維持700キー／650グループ、維持率79.55%／79.08%。全体7,660キーはuntranslated 3,332、translated 116、reviewed 4,184、intentional_english 28、context_needed 0。レビュー確定4,212／7,660（54.99%）。原文・訳文SHA-256各46件を新規登録し、全登録済みは各4,328件、計8,656件。

### 外観設定の共用エラー：後続確認

Codex静的調査・ChatGPT独立コード確認済み。`readFolderAppearance` は通常フォルダー、仮想ビュー、タグ・統合タグの外観保存で共用される。予期しないフォーム項目、不正な色・アイコン指定に対し、ビュー・タグでもフォルダー固有のエラー文言をサーバー応答として返し得る。通常UIから該当する不正入力分岐への到達は未確認。`assets/js/actions.js:726` 付近の外観保存処理はHTTPエラー本文を読まず404以外を汎用保存失敗文言へ置き換えるため、サーバー応答と通常UIの利用者向け表示を区別する。別クライアントからの利用、実機再現、全影響範囲、最新上流・上流Issue／PRとの重複は未確認。

G0818「外観設定が無効です。」と既存確定済みの色・アイコン関連2キーの現行訳を維持し、別枠修正は行わない。I18N-033を登録せず、問題管理台帳・製品コード・英語辞書は変更しない。上流提出も未実施。

### 終了と次工程

P7B-18をもって本日の翻訳作業を終了する。既定のチャット移行方針に従い、最終確定・Commit／Push・ChatGPT独立監査PASSの後、次工程は新チャットで開始する。P7B-19への着手は行わない。実機・ブラウザー確認は今回未実施。


## P7B-19 最終確定

ユーザー最終承認およびChatGPT独立差分・重点機能・SHA-256監査PASSを受け、固定57キー／55グループをreviewedに確定。intentional_english・context_needed・保留は各0。開始前翻訳HEAD `1e2d5cefc35cd1bb68c416028d8c1d1c3f727a87`、開始前調査HEAD `96088d7f4edce7e1bff12d062e7778464cde0494`、初回翻訳 `d0a493dd6e410e251a2ba9e1a14e5cad748059ba`、レビュー反映・最終辞書 `3d0284900b93605e8a3dfc1969786738766c624b`、正本用語集更新 `57ab03273c622cfa4f10d476ebf9548aef65ac0f`。最終確定時に辞書追加変更なし。研究側の確定コミットは本記録を含むコミットを参照する。

初回訳から変更8キー／8グループ、維持49キー／47グループ、維持率85.96%／85.45%。由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案1キー／1グループ（G0619）、ChatGPT独立レビュー7キー／7グループ（G0120・G0125・G0133・G0138・G0142・G0143・G0611）、Codex機能的整合性監査による追加修正0。G0619は「確認」というユーザーの指摘を採用し重複計上しない。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは初回翻訳品質を良好と評価し、現行工程・固定バッチ規模を維持と判断した。

別枠の `security.event.title.setup_verified` は「セットアップトークンを検証」から「セットアップトークンを確認」に変更。reviewed状態と原文ハッシュを維持し、正規スクリプトで訳文ハッシュのみ `3c7639b57c544d06705fdc12e923f43f2b9a0ff7b19bff9783147ab29c5fa9ff` に更新。今回および過去の初回翻訳維持率には含めない。セキュリティ例外・取り消し、招待の無効化、許可リスト、トークン確認、管理者アクセス、セキュリティ履歴の区別を翻訳ブランチの正本用語集に記録。翻訳ガイドラインは既存方針を維持。

P7-B累積は固定1,226キー／1,122グループ中、確定937キー／877グループ、残り289キー／245グループ、完了19／27バッチ、キー確定率76.43%。累積変更188キー／180グループ、維持749キー／697グループ、維持率79.94%／79.48%。全体7,660キーはuntranslated 3,275、translated 116、reviewed 4,241、intentional_english 28、context_needed 0。レビュー確定4,269／7,660（55.73%）。原文・訳文SHA-256各57件を新規登録、別枠1件の訳文ハッシュを更新し、全登録済みは各4,385件、計8,770件。

I18N-033はセキュリティの履歴取得・描画失敗時のエラー表示に関する一般的な製品表示上の問題として登録。Codex静的調査・ChatGPT独立コード確認済みだが実機挙動、別通知経路、全影響範囲、最新上流・Issue／PR重複は未確認。製品コード・英語辞書は変更せず、上流提出は日本語対応PRのマージ後に検討する。

### 後続確認

セキュリティ例外の追加・取り消しと関連接続状態、管理者権限喪失・アクセス確認失敗、招待の無効化、許可リストの追加・削除、セットアップトークン確認の成功・失敗イベント、外部サインインIDの関連付け・解除、セキュリティの履歴取得・ページ移動失敗時の表示、I18N-033、日本語文言の表示幅・折り返しを確認する。実機・ブラウザー確認、Go・JS統合テスト、ビルド・デプロイは今回未実施。P7B-20には着手せずChatGPT最終独立監査を待つ。


## P7B-20 最終確定

ユーザー最終承認およびChatGPT独立差分・重点機能・SHA-256監査PASSを受け、固定29キー／28グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。開始前翻訳HEAD `57ab03273c622cfa4f10d476ebf9548aef65ac0f`、開始前調査HEAD `9ad5155fa864ff367c2ea630f2a7593401a9f39a`、初回翻訳 `cbe7a436660c95f50455f0992c270acb9ad0b2c0`、レビュー反映・最終辞書 `d47c4ed422db6fd780ed963a0b758b3770b6e05b`、正本用語集更新 `bc5055d092f3019990c9bd54d9b48d5c832c218f`。最終確定時に辞書追加変更なし。研究側の確定コミットは本記録を含むコミットを参照する。

初回訳から変更5キー／5グループ、維持24キー／23グループ、維持率82.76%／82.14%。由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案3キー／3グループ（G0127・G0134・G0626）、ChatGPT独立レビュー2キー／2グループ（G0144・G0924）、Codex機能的整合性監査による追加修正0。別枠修正0。Codexは機能的整合性監査を実施し、固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは初回翻訳品質を良好と評価し現行工程・固定バッチ規模を維持と判断した。

パスキー認証後の追加認証設定、認証アプリ使用／不使用、通常のサインアウトとセッション無効化、対象0件と無効化通知、パスキー・リカバリーコードの件数、セッション履歴の空状態、新規登録・再設定、外部サインインIDの解除を正本用語集に記録。入力・要求検証エラーは実際の検証対象と修正可能な操作に基づく既存翻訳ガイドラインを補足し、Invalid requestを一律に扱わない。

P7-B累積は固定1,226キー／1,122グループ中、確定966キー／905グループ、残り260キー／217グループ、完了20／27バッチ、キー確定率78.79%。累積変更193キー／185グループ、維持773キー／720グループ、維持率80.02%／79.56%。全体7,660キーはuntranslated 3,246、translated 116、reviewed 4,270、intentional_english 28、context_needed 0。レビュー確定4,298／7,660（56.11%）。原文・訳文SHA-256各29件を新規登録し、全登録済みは各4,414件、計8,828件。

I18N-033はセキュリティの履歴とセッション履歴双方の取得・描画失敗時の表示へ影響範囲を拡張。共通するHTTP 500・htmx差し替え構造はCodex静的調査・ChatGPT独立コード確認済み。読み込み中・既存内容が残る可能性は実機未確認。I18N-034は登録せず、製品コード・英語辞書・上流提出は変更・実施しない。

G0604の英語原文 `Performed through local recovery tools.` は復旧以外のローカル招待発行・セッション無効化にも使われ、原文が用途を限定しすぎる可能性をCodex・ChatGPT双方が静的確認した。日本語訳「ローカルの管理ツールで実行されました。」を維持し、個別問題番号は付けない。実機表示・全利用経路・最新上流は未確認。

### 後続確認

全体・個別認証要件の設定値検証とエラー表示、パスキー認証後の追加認証の有効化・無効化、パスキー登録・サインイン・追加本人確認の各段階、認証アプリの登録・再設定、認証アプリ使用／不使用のセッション履歴表示、リカバリーコードの残数・無効化、通常のサインアウトとセッション無効化、無効化対象0件と実際の無効化の通知、外部サインインIDの関連付け解除、Microsoftデバイスコード認証の操作案内、セキュリティの履歴・セッション履歴のエラー表示（I18N-033）、G0604英語原文とローカル管理操作の適用範囲、日本語文言の表示幅・折り返しを確認する。実機・ブラウザー確認、Go・JS統合テスト、ビルド・デプロイは今回未実施。P7B-19・20の2バッチ終了に伴い最終独立監査PASS後に既定のチャット移行方針を適用し、P7B-21には着手しない。


## P7B-21 最終確定

ユーザー最終承認およびChatGPT独立監査PASSを受け、固定55キー／40グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。開始前翻訳HEAD `bc5055d092f3019990c9bd54d9b48d5c832c218f`、開始前調査HEAD `7aa0a262c74fc3dbc1a91c0c2b26edbddcb14ab2`、初回翻訳 `92eb809321cf93aa62d40dff92507a77889104f0`、レビュー反映 `04ec0d770396d6bd8180808e49e8e752eb1df0d6`、追加修正・承認済み最終辞書 `e8951d63ad776c0a900bb1564cda8ff434d7095a`。最終確定時に辞書の追加変更はない。用語集・研究側の確定コミットはそれぞれ本記録の変更を含むコミットを参照する。

初回翻訳から変更10キー／7グループ、維持45キー／33グループ、維持率81.82%／82.50%。由来はユーザー直接提案1キー／1グループ（G0698）、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立レビュー7キー／5グループ（G0955・G1110・G0427・G0430・G0903）、Codex機能的整合性監査2キー／1グループ（G1093）。Codexによる固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは初回翻訳品質を良好と評価し現行工程・固定バッチ規模を維持と判断した。

P7-B累積は固定1,226キー／1,122グループ中、確定1,021キー／945グループ、残り205キー／177グループ、完了21／27バッチ、キー確定率83.28%。累積変更203キー／192グループ、維持818キー／753グループ、維持率80.12%／79.68%。全体7,660キーはuntranslated 3,191、translated 116、reviewed 4,325、intentional_english 28、context_needed 0。レビュー確定4,353／7,660（56.83%）。原文・訳文SHA-256各55件を新規登録し、全登録済みは各4,469件、計8,938件。

正本用語集にはプロフィール用語と件数、コピー・移動・インポート、重複と中止・未完了、G0903・G1093の用途を記録。G1093は実際のインポート元数を優先し、後続のtransfer.import.summaryとの連結を考慮する。G0571は移動が初期選択であるため現行訳維持・問題登録不要。

I18N-034は一般的な製品実装・状態表示上の問題としてI18N-029と相互参照し、I18N-035は国際化に直接関係する翻訳適用漏れとして独立登録した。いずれも静的調査・独立コード確認済みで実機等は未確認。翻訳ガイドラインには日本語化に必要な静的確認・通常操作確認を維持しつつ、一般的な障害再現・復旧検証を将来の個別Issue対応に分離する方針を追加。製品コード・英語辞書・既存の未確認事項は変更していない。

### 後続確認

プロフィールのインポート前件数・実行結果・署名名と残数の連結、コピー・移動・インポートの件数と重複表示、G1093と後続概要文の連結、通常操作による中止・再開の日本語表示、G0903・I18N-035の表示経路、狭幅画面の視認性・折り返しを実機確認する。一般的な通信障害再現試験は日本語化工程の必須検証から分離する。Goテスト、JS統合テスト、ビルド・デプロイ、実機確認は今回未実施。P7B-22には着手せずChatGPT最終独立監査を待つ。


## P7B-22 最終確定

ユーザー最終承認とChatGPT独立差分監査PASSを受け、固定13キー／10グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。開始前翻訳HEAD `1e3a9cdae65f27d2c503a7ec91756143cff31247`、開始前調査HEAD `bd4a0fc7c727b8a2ff6186472558a77904f083f6`、初回翻訳・承認済み最終訳 `ba3016a3e52e827cc311edd83da8714b5908fb8c`。最終確定時に辞書の追加変更なし。用語集・研究側は本記録を含む各コミットを参照する。

初回翻訳は13キー／10グループ全件維持し、維持率はいずれも100.00%。ユーザー直接提案、ユーザー指摘に基づくChatGPT提案、ChatGPT独立レビュー、Codex機能的整合性監査による変更は各0。Codexは機能的整合性監査を実施し、独立した日本語翻訳品質再レビューは未実施。ユーザー個別承認により監査から最終確定まで一括実施したが、今後の工程を一律に変更しない。

P7-B累積は1,226キー／1,122グループ中、確定1,034キー／955グループ、残り192キー／167グループ、22／27バッチ完了、キー確定率84.34%。累積変更203キー／192グループ、維持831キー／763グループ、維持率80.37%／79.90%。全体はuntranslated 3,178、translated 116、reviewed 4,338、intentional_english 28、context_needed 0、レビュー確定4,366／7,660（57.00%）。原文・訳文SHA-256を各13件新規登録し、全登録済み各4,482件、計8,964件。

正本用語集にはエクスポート一覧・情報のエラー、利用不可・対象選択、成功・失敗・未保存除外数、共用メール件数と開始・中止・読み込み状態を記録。I18N-036はエクスポート開始画面のアカウント一覧取得失敗にジョブ一覧用のエラーキーを共用する一般的な製品表示問題として登録し、G0696の承認済み訳を維持。Codex静的調査・ChatGPT独立コード確認済み、実機再現・全影響範囲・最新上流・Issue／PR重複は未確認。通信障害再現は日本語化の完了条件に含めず、製品コード・英語辞書の変更や上流提出は行わない。

### 後続確認

各ダイアログの読み込み、エクスポート成功・失敗・本文未保存による除外の件数、通常操作による中止・再開、共用メール件数と進捗・概要文の連結、狭幅画面の視認性・折り返しを実機確認する。Goテスト、JS統合テスト、Dockerビルド、デプロイ、実機確認は今回未実施。P7B-23には着手せずChatGPT最終独立監査を待つ。


## P7B-23 最終確定

ユーザー最終承認とChatGPT独立差分監査・問題候補3件の独立実装確認PASSを受け、固定53キー／46グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。翻訳開始HEAD `4b8e1b8c7c3466adc4df6270e7bc712fd1b58cfc`、調査開始HEAD `642c9c9c3fc8a682ee533723778fb3dcd620af00`、初回翻訳 `3f1d3aa959edb1b81c6d21e83fe74c8259a4a479`、承認済み最終辞書 `d712d76301954a5045ba48dd1614a176ae9173ce`。最終確定時に日本語辞書の追加変更なし。

初回訳から変更13キー／13グループ、維持40キー／33グループ、維持率75.47%／71.74%。由来はユーザー直接提案4キー／4グループ、ユーザー指摘に基づくChatGPT提案1／1、ChatGPT独立レビュー8／8、Codex機能的整合性監査による追加修正0。Codexは固定対象全体の機能的整合性監査を実施し、独立した日本語翻訳品質再レビューは未実施。G0060の先頭・末尾の制約は英語原文にもなく、承認済み訳を維持し製品側の問題I18N-039に分離した。

P7-B累積は確定1,087／1,226キー・1,001／1,122グループ、残り139キー／121グループ、完了23／27バッチ、キー確定率88.66%。累積変更216キー／205グループ、維持871キー／796グループ、維持率80.13%／79.52%。全体はuntranslated 3,125、translated 116、reviewed 4,391、intentional_english 28、context_needed 0、レビュー確定4,419／7,660（57.69%）。原文・訳文SHA-256を各53件新規登録し、全登録済み各4,535件、計9,070件。

I18N-037（グループ説明検証の表示）、I18N-038（管理画面の取得エラー共用）、I18N-039（ユーザー名案内の位置条件漏れ）を一般的な製品実装・表示問題として登録。Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。異常系の意図的再現は日本語化工程の完了条件に含めない。製品コード・英語辞書の変更や上流提出は行わない。

### 後続確認

グループ削除・メンバー除外・ユーザー削除の対象と影響、招待トークン再発行とユーザー名入力、一括操作の対象・変更不要・結果と件数、認証要件・パスキー・セッション無効化、狭幅表示と折り返しを通常操作で実機確認する。Goテスト、JS統合テスト、Dockerビルド、Portainerデプロイ、実機確認は今回未実施。P7B-24には着手せずChatGPT最終独立監査を待つ。


## P7B-24 最終確定

ユーザー最終承認とChatGPT独立差分監査・問題管理候補の独立実装確認ALL PASSを受け、固定47キー／40グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。翻訳開始HEAD `91b1795ca8a5413438ffa03d75cd1dcffc606780`、調査開始HEAD `8723c594d0d9988e42ef92727606e5314702c773`、初回翻訳 `35e925b2cb29b99ef90f3ae3c7a7de3e6b77ee0e`、承認済み最終辞書 `51fbd3f66a79e3aff657a002d9ba444b2b33e0fb`。最終確定時に日本語辞書の追加変更なし。

初回訳から変更9キー／8グループ、維持38キー／32グループ、維持率80.85%／80.00%。由来はユーザー直接提案2キー／2グループ、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立レビュー7キー／6グループ、Codex機能的整合性監査による追加修正0。Codexは固定対象全体の機能的整合性監査を実施し、独立した日本語翻訳品質再レビューは未実施。G0763の保存設定取得エラーの共用は製品側の問題I18N-044に分離し、承認済み訳を維持した。

P7-B累積は確定1,134／1,226キー・1,041／1,122グループ、残り92キー／81グループ、完了24／27バッチ、キー確定率92.50%。累積変更225キー／213グループ、維持909キー／828グループ、維持率80.16%／79.54%。全体はuntranslated 3,078、translated 116、reviewed 4,438、intentional_english 28、context_needed 0、レビュー確定4,466／7,660（58.30%）。原文・訳文SHA-256を各47件新規登録し、全登録済み各4,582件、計9,164件。

I18N-010は日本語訳「履歴のページ移動」により両画面の意味範囲に対応したが、英語原文側の共用問題を継続管理する。I18N-040（認証アプリ未登録者の集計範囲）、I18N-041（許可リスト適用除外者）、I18N-042（セキュリティ例外取得エラーの共用）、I18N-043（プロキシ削除後の再接続通知）、I18N-044（履歴保存設定取得エラーの共用）を一般的な製品実装・表示問題として登録。Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。異常系の意図的再現は日本語化工程の完了条件に含めない。製品コード・英語辞書の変更や上流提出は行わない。

### 後続確認

両履歴画面のページ移動と支援技術による読み上げ、履歴・件数・空状態、認証方針の確認表示、許可リストとメール接続の例外、プロキシ削除後の通常操作と再接続、狭幅表示・折り返しを確認する。Goテスト、JS統合テスト、Dockerビルド、Portainerデプロイ、実機確認は今回未実施。ChatGPT最終独立監査を待ち、P7B-25以降には着手しない。


## P7B-25 最終確定

ユーザー最終承認とChatGPT独立差分監査・重点機能確認・I18N-045独立実装確認ALL PASSを受け、固定37キー／32グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。翻訳開始HEAD `cf7d463e44eb0c588e363fd7a288dba4f257d9cf`、調査開始HEAD `b2fc0a33e94a639e2021f0da13e664cb3781af06`、初回翻訳 `eb87222c7e7825a3b1b991020857886d000c888a`、承認済み最終辞書 `3e325d07b8cd9f5e7bc98ae9eb6302472e9f9627`。最終確定時に日本語辞書の追加変更なし。

初回訳から変更7キー／7グループ、維持30キー／25グループ、維持率81.08%／78.13%。由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案1キー／1グループ（G0021）、ChatGPT独立レビュー6キー／6グループ（G0752・G0753・G0780・G0654・G0828・G0898）、Codex機能的整合性監査による追加修正0。Codexによる固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは初回翻訳品質を良好と評価し、現行翻訳・レビュー工程の維持を判断した。

P7-B累積は確定1,171／1,226キー・1,073／1,122グループ、残り55キー／49グループ、完了25／27バッチ、キー確定率95.51%。累積変更232キー／220グループ、維持939キー／853グループ、維持率80.19%／79.50%。全体はuntranslated 3,041、translated 116、reviewed 4,475、intentional_english 28、context_needed 0、レビュー確定4,503／7,660（58.79%）。原文・訳文SHA-256を各37件新規登録し、全登録済み各4,619件、計9,238件。

正本用語集にプロフィール画像診断の取得元・取得先、一覧、件数、状態、アクセス確認、画像取得処理と事前取得・再チェックを記録。I18N-045はアクセス再検証失敗と期限切れ表示の不一致を一般的な製品実装・エラー応答の問題として登録し、G0654の承認訳を維持。Codex静的調査・ChatGPT独立実装確認済み、実機再現・全影響範囲・最新上流・既存上流Issue／PR重複は未確認。製品コード・英語辞書は変更せず上流提出や一般的な異常系の意図的再現は行わない。

### 後続確認・次工程

送信者一覧・イベント一覧の読み込み、追加読み込み、絞り込み件数・空状態、取得元別の集計、通常操作による再チェックと狭幅表示・折り返しを実機確認する。ブラウザー・実機確認、ビルド・デプロイは今回未実施。

ユーザーとChatGPTの合意により、P7B-26（46キー／41グループ）とP7B-27（9キー／8グループ）の計55キー／49グループは、翻訳、対訳レビュー、機能的整合性監査、最終承認・確定、Commit／Push、ChatGPT独立監査を一括実施する予定。固定バッチID・対象集合・グループ構成を維持し、確定実績と初回翻訳維持率はバッチ別に集計する。P7B-25のChatGPT最終独立監査を待ち、ユーザーの開始指示まで両バッチに着手しない。


## P7B-26・27 最終確定とP7-B完了

ユーザー最終承認およびChatGPT独立差分監査・重点機能確認・I18N-046独立実装確認ALL PASSを受け、固定55キー／49グループをreviewedに確定。intentional_english・context_needed・保留・別枠修正は各0。翻訳開始HEAD `1c9fcc31961c31d310ce486ecc6cede935f589ad`、調査開始HEAD `9705de3de2feb4de310f436e9fc82a47c10ee6b3`、初回翻訳 `338f0bb7b47aff196451a989b1327e9d12315dff`、承認済み最終辞書 `0276fb18ba537d93ade94f64048f44664b37ad2b`。最終確定時に辞書の追加変更なし。固定バッチID・対象集合・グループ構成は維持。

| 実績 | P7B-26 | P7B-27 | 合計 |
|---|---:|---:|---:|
| 確定キー／グループ | 46／41 | 9／8 | 55／49 |
| 初回訳から変更キー／グループ | 9／8 | 1／1 | 10／9 |
| 初回訳維持キー／グループ | 37／33 | 8／7 | 45／40 |
| キー／グループ維持率 | 80.43%／80.49% | 88.89%／87.50% | 81.82%／81.63% |

変更由来はP7B-26がユーザー直接1キー／1グループ（G0027）、ユーザー指摘に基づくChatGPT提案4／4（G0028・G0075・G0755・G0756）、ChatGPT独立レビュー4／3（G0047・G0030・G0041）、Codex機能監査0。P7B-27はユーザー直接1／1（G0005）、その他0。Codexによる固定対象全体の独立した日本語翻訳品質再レビューは未実施。ChatGPTは初回翻訳品質を良好と評価し現行翻訳・レビュー工程の維持を判断。

P7-B全体は固定1,226キー／1,122グループすべて確定、残り0、27／27バッチ完了、確定率100%。累積変更242キー／229グループ、維持984キー／893グループ、初回翻訳維持率80.26%／79.59%。全体はuntranslated 2,986、translated 116、reviewed 4,530、intentional_english 28、context_needed 0、レビュー確定4,558／7,660（59.50%）。原文・訳文SHA-256各55件を新規登録し、全登録済み各4,674件、計9,348件。

I18N-046は連絡先診断の動的更新時におけるイベント表示の翻訳適用漏れとして登録。Codex静的調査・ChatGPT独立実装確認済み。実機再現、全影響範囲、最新上流、既存上流Issue／PRとの重複は未確認。製品コード・英語辞書は変更せず上流提出や一般的な異常系の意図的再現は行わない。

句読点方針は新規翻訳に適用し、既存確定訳の横断統一は全翻訳完了後、候補を機械的に抽出し用途・表示文脈別に分類してレビューする。辞書末尾の句点は無条件に一括削除しない。今回の承認済み辞書は変更しない。

### 後続実機確認・中間ビルド

連絡先診断の初期表示・動的更新でのイベント名と詳細（I18N-046）、再取得・同期の対象と状態、メール操作診断の件数・保持期間整理、更新確認、共用選択欄、句読点の視覚的な違和感、狭幅表示・折り返しを通常操作で確認する。実機再現は未実施。

ChatGPTの最終独立監査後、P7-A完了時の標準手順を継承し、製品基準版v0.26.0、`ci/ja-build` の `.github/workflows/gofer-ja.yml` を `workflow_dispatch` で起動する。P7-B完了時の最終承認済み翻訳ブランチコミットを `source_commit` で直接チェックアウトし、CIブランチへマージしない。公開先 `ghcr.io/ikuo-310/gofer-ja:ja-dev`、Portainer更新後にユーザーが実機検証する予定。今回はビルド・デプロイを開始しない。実機検証完了まで後続翻訳工程に着手しない。
