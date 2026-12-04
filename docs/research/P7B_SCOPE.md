# P7-B 全体の対象調査・翻訳計画案

**状態：独立監査・ユーザー承認待ち。** Bは提案集合であり固定対象ではない。追加候補・translatedレビューは新規翻訳対象に含めない。初回翻訳は承認後に開始し、初回バッチのレビュー実績で後続のサイズを再調整する。

## 基準・候補集合

- 基準版 v0.26.0、基準コミット `e7c193c3a5cb9b0c00a00d638c3e520c235a4491`。
- 調査時の翻訳HEAD `eea8242f365489e3d3b41a5a977c495607229d29`、調査開始HEAD `c1225a2fd0ef317f7876f8f7473b4f7e89a62543`。両worktreeは開始時クリーン、リモートHEADと一致。
- P6残存分類の未翻訳B 737と、P7-A1〜A12でBに延期した483を和集合にした1,220キー。両集合の重複0、現行進捗untranslated 1,220。P7-A12はJSONがないため確定済みMarkdownの208行から抽出した。
- P6分類のtranslated B 11は別枠レビューとし、上の1,220にも初回翻訳維持率にも含めない。P6-B 813、P6-C 350およびP7-A固定A 1,769との重複は0。歴史的分類・実績を変更しない。
- 1,220＝B候補 1214＋C延期候補 6＋D延期候補 0。重要操作という理由だけでDにせず、条件が短文と呼び出し元から把握できるものはBで周辺文脈と扱う。追加候補12はこの式の外。

## キー台帳・分類方法

[P7B_SCOPE.json](P7B_SCOPE.json) の `entries` が1,220キーの一覧。各行に由来、英語原文、現在状態、領域・小領域、B/C判断、キー直接参照 `refs`、英語原文一致箇所 `source_refs`、プレースホルダー、複数形の対、関連する既存確定訳の参照候補、グループ・主担当バッチを収める。`source_refs` は文字列一致であり呼び出し・表示の証明ではない。既存確定訳も原文一致だけで流用しない。参照不在は未使用の証明ではない。

機能と表示役割を優先し、短い状態・説明・入力検証・操作結果・エラーはBとする。意味や表示条件を特定できず、短い原文だけでは用途を判断できないものはC。下記のCにはサーバー変換表のみで発生源を追えないものも含む。特定できなかった理由は台帳に残し、実装の削除や未使用の確定はしない。

| C延期候補 | 分類 | 理由 |
| --- | --- | --- |
| `server.text.completed_successfully` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `server.text.too_many_attempts_were_made` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `admin.mfa.change` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `admin.title` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `server.error.invalid_calendar_date` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |
| `server.error.invalid_calendar_month` | C | 静的な使用箇所・表示条件を特定できず、短い原文だけでは対象や用途の確定が難しい。動的生成と呼び出し元を後続で確認する。 |

## 機能領域別候補

| 領域 | B | C | Bのグループ数 |
| --- | ---: | ---: | ---: |
| メール・フォルダー | 61 | 0 | 57 |
| アカウント接続・差出人 | 84 | 0 | 84 |
| 連絡先・アドレス帳 | 213 | 0 | 184 |
| カレンダー・予定・招待 | 262 | 2 | 256 |
| 同期・処理結果 | 110 | 1 | 103 |
| メールルール | 44 | 0 | 37 |
| 設定・外観・通知 | 103 | 0 | 98 |
| セキュリティ・認証 | 86 | 1 | 83 |
| データ移行・入出力 | 57 | 0 | 41 |
| 管理・ユーザー | 100 | 2 | 86 |
| 管理診断・運用 | 85 | 0 | 75 |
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
| P7B-01 | メール・フォルダー：フォルダー・ラベル・メール表示・操作 | 43 | 41 | 1050 | 中 |
| P7B-02 | メール・フォルダー：メール表示・操作 | 18 | 16 | 368 | 中 |
| P7B-03 | アカウント接続・差出人：アカウント削除・差出人・署名・接続・設定 | 55 | 55 | 1329 | 中 |
| P7B-04 | アカウント接続・差出人：接続・設定 | 29 | 29 | 821 | 中 |
| P7B-05 | 連絡先・アドレス帳：削除・ゴミ箱・取込・出力 | 60 | 52 | 1462 | 中 |
| P7B-06 | 連絡先・アドレス帳：同期・接続 | 61 | 55 | 1273 | 中 |
| P7B-07 | 連絡先・アドレス帳：同期・接続・連絡先表示・編集 | 66 | 55 | 1362 | 中 |
| P7B-08 | 連絡先・アドレス帳：連絡先表示・編集 | 26 | 22 | 576 | 中 |
| P7B-09 | カレンダー・予定・招待：カレンダー接続・入出力 | 44 | 42 | 1277 | 中 |
| P7B-10 | カレンダー・予定・招待：カレンダー表示・更新 | 54 | 53 | 1351 | 中 |
| P7B-11 | カレンダー・予定・招待：招待・回答・送信状態 | 55 | 54 | 1514 | 中 |
| P7B-12 | カレンダー・予定・招待：予定の作成・変更 | 57 | 55 | 1212 | 中 |
| P7B-13 | カレンダー・予定・招待：予定の作成・変更 | 52 | 52 | 1574 | 中 |
| P7B-14 | 同期・処理結果：操作の再試行・同期・結果 | 61 | 55 | 1437 | 中 |
| P7B-15 | 同期・処理結果：同期・結果 | 49 | 48 | 1114 | 中 |
| P7B-16 | メールルール：メールルール | 44 | 37 | 944 | 中 |
| P7B-17 | 設定・外観・通知：署名・通知・表示・一般設定 | 59 | 55 | 1463 | 中 |
| P7B-18 | 設定・外観・通知：表示・一般設定 | 44 | 43 | 1046 | 中 |
| P7B-19 | セキュリティ・認証：サインイン・権限 | 57 | 55 | 1629 | 高 |
| P7B-20 | セキュリティ・認証：サインイン・権限・セッション・認証方法 | 29 | 28 | 933 | 高 |
| P7B-21 | データ移行・入出力：プロフィール・メール移行・取込 | 44 | 31 | 1040 | 高 |
| P7B-22 | データ移行・入出力：出力 | 13 | 10 | 271 | 高 |
| P7B-23 | 管理・ユーザー：グループ・ユーザー・招待 | 53 | 46 | 1307 | 高 |
| P7B-24 | 管理・ユーザー：管理設定 | 47 | 40 | 1333 | 高 |
| P7B-25 | 管理診断・運用：プロフィール画像診断 | 39 | 34 | 1071 | 高 |
| P7B-26 | 管理診断・運用：運用・同期診断・連絡先診断 | 46 | 41 | 1186 | 高 |
| P7B-27 | 共通操作・情報：共通操作・情報 | 9 | 8 | 160 | 中 |

依存はJSONの各バッチに領域単位で記録。関連領域の確定用語を参照し、未処理の共有キーは主担当の順序・参照先を確認する。実装条件の調査が膨らむ場合は分割し、警告や成功／失敗の対を切り離さない。初回バッチの作業時間、英日対訳行数、ユーザー・ChatGPTレビューの指摘量、実装調査の残件を記録し、2回目以降の規模へ反映する。

## C・Dからの追加候補（未編入）

予定通知のラベルと説明は同じ表示行で状態に応じて選択される。セッション履歴の認証アプリ使用状態はP7-A12の `server.session.single_factor` と対になる。次の12キーはP6でC/Dに置かれた現在未翻訳の候補であり、P7-Bへの追加には独立監査とユーザー承認が必要。Dの再送重複警告は意味と影響を省略しない。候補数・バッチ数には入れていない。

| 追加候補 | 旧分類 | 根拠 |
| --- | --- | --- |
| `server.msg.no_email_delivery_record_your_calendar_server` | C | 同じ予定通知画面の送信記録がない場合の説明。追加には別途承認が必要。 |
| `server.msg.not_sent_check_this_account_s_sending` | C | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.msg.it_may_already_have_been_sent_check` | D | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.msg.this_queued_delivery_was_canceled` | C | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.msg.verifying_the_sender_and_current_meeting_before` | C | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.msg.sender_verification_is_temporarily_unavailable_the_guest` | C | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.msg.guest_reply_could_not_be_verified` | C | 同じ予定通知画面の参加者返信検証結果ラベル。追加には別途承認が必要。 |
| `server.msg.the_email_s_sender_could_not_be` | C | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.msg.the_calendar_update_could_not_be_confirmed` | C | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.msg.the_reply_is_outdated_the_meeting_changed` | C | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.msg.the_response_was_confirmed_on_the_calendar` | C | 候補中の予定通知・招待返信状態と同じ表示行にある説明。追加には別途承認が必要。 |
| `server.session.two_factor` | C | P7-A12確定済み single_factor と対になる状態表示。 |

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
2. `internal/handler/calendar_delivery.go:28` は invitation／cancellationと状態を組み合わせ、同じ行に説明を付ける。送信サーバー受理は配送完了の保証ではない。uncertainと失敗、待機通知の取消と予定取消、返信確認と予定反映を区別する。追加候補が未承認の間は説明文を勝手に対象へ編入しない。
3. `internal/views/calendar_event.go:229` は参加者の状態別件数を ` · ` で連結する。`assets/js/app.js:14236` は同期結果を文単位で連結する。数字の整形と単位、句点と空白、日付・期間の種類を確認し、結合後の自然さを検討する。動的生成には上記のほか管理者一括操作、連絡先列、ルール状態、設定見出しがある。
4. 認証・権限、削除・取消、保存後のワーカー失敗、複数アカウント、復旧コード、外部サービス由来の障害では対象、前提、制限、可逆性、何が既に保存されたかを落とさない。P7-Aの見出し・操作名と齟齬を生む既存確定訳を発見したら修正候補として別記し、この調査では変更しない。
5. 既知の `assets/js/app.js:22091` はアップロードの理由を英語の正規表現で分岐する。翻訳済みサーバー理由が流れると分類・案内が変わる可能性があり、未知の外部理由が英語のまま残る問題とは別。送信状態APIの `LastError`／`SentCopyLastError` は翻訳経路を通らない場合がある。詳細はP6-C調査を参照する。
6. **新たな製品側の回帰候補**：`assets/js/app.js:19628` の `composeOneTimeFromError` は `goferT` の訳文を返す一方、`saveComposeDraft` は同ファイル21920行で英語の `valid address|address to send` に一致した場合だけ不正・空の差出人を特別扱いする。現行日本語訳は英語に一致しないため、手動・自動の下書き保存が想定した検証分岐を通らない可能性がある。静的なコード上の推論であり実動作・影響範囲は未確認。既存P6-C確定訳に関する製品実装の問題として別途調査・修正し、本調査では製品コードと訳文を変更しない。
7. 同期表示の `assets/js/app.js:13453` はエラー文字列の英語 `repair` を判定する。サーバーで渡される値・翻訳経路との関係を後続確認し、翻訳による表示分岐への影響を実動作と分けて検証する。
8. P7-A11からの引継ぎ：`admin.activity.pagination` はセキュリティ履歴だけを示す原文だが、管理操作履歴のページ送りにも使用される（`internal/views/admin_activity.templ:128`、`internal/views/admin_audit_activity.templ:100`）。両画面の読み上げで成立する表現と、原文の対象範囲に関する製品側のキー共用を併せて検討する。`security.totp.submit.replace` は再設定開始と新コード検証後の確定で共用されるため、認証情報が有効になる時点を周辺説明と一緒に確認する。

文章は英語の語順を移すのでなく、操作、主体、条件、結果、データ影響を原文と実装から抽出して自然な日本語UIとして再構成する。用語集とガイドライン、P7-A確定訳、中間実機検証の修正を優先し、原文の警告・権限・認証・制約を削らない。P7-Aの未確認事項、Outlook・未使用プロトコル・管理者機能等の実機確認は引き続き残る。今回ブラウザー・実機確認は実施しない。

## 検証と次工程

Node.jsで候補集合をP6・P7-Aから再構築し、737／483の非重複と1,220の完全性、B・C・Dの排他性、領域・グループ・バッチの重複・漏れ、各集計値を検証した。英日辞書7,660キーの一致、候補全件のuntranslated・英日同値、全P7-A固定1,769の確定状態とP6-B／P6-C固定集合との非重複、プレースホルダー・複数形の対、translated 11と追加12の分離を確認した。正規進捗スクリプトのvalidate／reportは成功し、全体はuntranslated 4,212、translated 116、reviewed 3,304、intentional_english 28、context_needed 0。JSONは構文解析し、キー数・文字数・グループ数を照合した。

ChatGPTによるGitHub上の独立監査とユーザー承認の両方が完了するまで、この分類・グループ・順序・追加候補は案として扱う。承認後も初回翻訳を別工程として開始する。
