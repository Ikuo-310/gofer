# P7-A10 その他・共有：対象調査・再分類・作業単位案

独立監査・ユーザー承認前の暫定案。初回翻訳は行っていない。

## 基準と抽出

v0.26.0。翻訳HEAD `4db7f2f56ea801f991247b6a7af9947f2f6eb640`、調査HEAD `fe974e0dcb6976dce0b066da3275af81bacf49a1`。P6元分類の「その他・共有／A／untranslated」41キーを抽出。P7-A11は管理機能、P7-A12は診断・共有サーバー文言の元領域であり、利用先が管理画面を含んでも元領域を変更しない。現行は41キーすべてuntranslated・英日同値。全体進捗はuntranslated 4,815、translated 116、reviewed 2,703、intentional_english 26、context_needed 0、計7,660。

## 実装と判断

Aboutは一般利用者も開けるビルド情報、更新確認、OSSの画面。リリースとソースビルドを区別し、ライセンスリンクは説明と句点に連結される（`internal/views/about_tab.templ`）。

共用カレンダーは予定作成・繰り返し、メール送信予約・日付検索で使用。共用selectboxは一般設定・連絡先・メールルール・管理画面を含み、選択解除のARIA名は単一／複数双方で使う。日付・時刻ピッカーのplaceholderは呼び出し側で上書き可能。主要な呼び出し元はJSONのshared_keysを参照。

通知プレビューの件名と新着メールの差出人代替はサーバーとJSの双方で使う。再グループ化は進行・完了・停止の通知と詳細を分ける。メール処理の再試行受付は処理完了を意味せず、Undoの成否と区別する。リマインダーのStarts nowは通知本文の{when}に挿入され、時刻と連結される（`assets/js/app.js`、`internal/handler/calendar_reminders.go`）。

## 再分類

| 機能領域 | A | B | C | D | 計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| About・更新情報 | 14 | 0 | 1 | 0 | 15 |
| 共用選択部品 | 7 | 0 | 0 | 0 | 7 |
| 会話再編成 | 0 | 3 | 0 | 0 | 3 |
| モバイル同期 | 0 | 1 | 0 | 0 | 1 |
| 通知設定・表示 | 4 | 2 | 0 | 0 | 6 |
| メール処理 | 1 | 6 | 0 | 0 | 7 |
| 共通要求エラー | 0 | 1 | 0 | 0 | 1 |
| 予定リマインダー | 0 | 0 | 1 | 0 | 1 |
| 合計 | 26 | 13 | 2 | 0 | 41 |

## グループと既存訳

固定A 26キー／26グループ、異なる原文26種類。同一原文・異用途の候補は0組、複数キーグループは0。全reviewed／intentional_englishから完全一致4参照、意味的6参照をJSONに用途・使用箇所・原文／訳文・状態・両SHA-256とともに記録。原文の一致だけで別用途へ流用しない。

単一バッチ **P7-A10-1：26キー／26グループ**を提案する。既存確定訳と照合するが、調査段階では訳文を確定しない。共用キーの主要用途はJSONのshared_keys、参照候補は各entryを参照。

## 全キーの用途と分類

| キー | 原文 | 分類 | グループ | 用途・分類理由 |
| --- | --- | --- | --- | --- |
| `about.field.branch` | Branch | A | G001 | Aboutのビルド情報欄。存在する場合にソースのブランチ名を表示 |
| `about.field.built_with` | Built with | A | G002 | Aboutのビルド情報欄。Goのバージョンを表示 |
| `about.field.commit` | Commit | A | G003 | Aboutのビルド情報欄。短縮したコミットIDと完全IDへのリンク |
| `about.field.commit_date` | Commit date | A | G004 | Aboutのビルド情報欄。コミット日時をUTCの日付として表示 |
| `about.field.release` | Release | A | G005 | Aboutのリリースビルド欄。リリースタグとリンク |
| `about.github` | Gofer on GitHub | A | G006 | About画面のGoferリポジトリへの外部リンク |
| `about.libraries.licenses` | Read the full license texts | C | — | AboutのOSS説明文に続くライセンス全文リンク。前の説明と句点をテンプレートで連結。説明文直後のリンクと句点が連結されるため、前後の文全体とリンクの役割を確認する。 |
| `about.libraries.title` | Open-source software | A | G007 | Aboutの利用ライブラリー一覧のセクション見出し |
| `about.updates.check` | Check for updates | A | G008 | Aboutで更新確認を初めて実行するボタン |
| `about.updates.check_again` | Check again | A | G009 | Aboutで結果またはエラーの後、更新を再確認するボタン |
| `about.updates.notes` | Release notes | A | G010 | 取得できたリリースノートの見出し |
| `about.updates.see_all` | See all changes | A | G011 | ソースビルドの更新比較で差分の全変更を開くリンク。件数表示の直後 |
| `about.updates.title` | Updates | A | G012 | Aboutの更新確認セクションの見出し |
| `about.version.development` | Development build | A | G013 | リリースではないビルドのバージョン値 |
| `about.version.title` | Version | A | G014 | Aboutのバージョン欄ラベルと同カード見出しに共用 |
| `components.choose_month` | Choose the month | A | G015 | 共用カレンダーの月選択リストに付くARIA名 |
| `components.choose_year` | Choose the year | A | G016 | 共用カレンダーの年選択リストに付くARIA名 |
| `components.clear_selection` | Clear selection | A | G017 | 任意選択の共用selectboxで選択解除ボタンのARIA名。単一・複数選択に共用 |
| `components.hour` | Hour | A | G018 | 共用時刻ピッカーの時の選択ラベル |
| `components.minute` | Minute | A | G019 | 共用時刻ピッカーの分の選択ラベル |
| `components.select_date` | Select a date | A | G020 | 日付ピッカーの未指定時の既定プレースホルダー。呼び出し側の上書きも可能 |
| `components.select_time` | Select time | A | G021 | 時刻ピッカーの未指定時の既定プレースホルダー。呼び出し側の上書きも可能 |
| `js.conversation_regroup.done` | Conversations regrouped | B | — | 件名による会話の再グループ化が完了したSSE通知のタイトル。件数は別の複数形説明。実行中・完了・停止の通知タイトルで、進捗・件数・失敗詳細と一体で整合を確認する。 |
| `js.conversation_regroup.failed` | Regrouping stopped | B | — | 会話の再グループ化が失敗等で停止したSSE通知のタイトル。詳細を別表示。実行中・完了・停止の通知タイトルで、進捗・件数・失敗詳細と一体で整合を確認する。 |
| `js.conversation_regroup.running` | Regrouping conversations… | B | — | 会話の再グループ化の実行中SSE通知タイトル。進捗を別表示。実行中・完了・停止の通知タイトルで、進捗・件数・失敗詳細と一体で整合を確認する。 |
| `js.mobile.sync_problem` | Sync problem | B | — | モバイルのメール同期バーでエラー・警告にタイトルがない場合の代替表示。ARIA名にも挿入。同期の警告・失敗時の代替状態表示で、同期タイトルとARIA文全体に依存する。 |
| `js.notify.example_subject` | Tomorrow's meeting | A | G022 | 通知の表示例に使う架空の件名。サーバー初期描画・外観データとJSプレビューで共用 |
| `js.notify.method.browser_tab` | Browser tab | A | G023 | 通知設定で現在利用しているブラウザータブ通知方式の表示 |
| `js.notify.method.web_push` | Web Push | A | G024 | 通知設定で現在利用しているWeb Push方式の表示 |
| `js.notify.new_mail` | New mail | A | G025 | 新着メール通知の差出人名・アドレスがない場合の代替表示。サーバー通知とJS通知に共用 |
| `js.notify.test_sent_title` | Test notification sent | B | — | テスト通知の送信要求が成功した後の通知タイトル。受信を保証しない。送信要求成功の通知タイトルで、別の本文と到達結果の区別を確認する。 |
| `js.notify.unavailable_title` | Notifications unavailable | B | — | デスクトップ通知を有効化できない場合の警告タイトル。原因は別の説明。通知有効化の失敗タイトルで、原因・対処の別文と一緒に確認する。 |
| `js.operations.attention.open` | Open Mail operations | A | G026 | 背景メール処理に注意が必要な場合の通知から設定内のメール処理画面を開く操作 |
| `js.operations.queued` | Mail operation queued | B | — | 個別のメール処理再試行要求が受理された後の通知タイトル。処理の完了を意味しない。再試行の受付状態で処理完了ではなく、補足文と一体で確認する。 |
| `js.operations.retry_all.none` | Nothing needed retrying | B | — | 一括再試行の結果、再試行対象がなかった場合の通知タイトル。一括再試行の件数条件に依存する結果通知で、他の複数形通知と併せて確認する。 |
| `js.operations.retry_failed` | Could not retry mail operation | B | — | 個別・一括のメール処理再試行でAPI失敗時に使うエラー代替文。単独・一括再試行エラーの代替説明で、サーバーエラーと通知本文を合わせて確認する。 |
| `js.operations.retry_failed_title` | Could not retry operation | B | — | 個別・一括再試行要求が失敗した通知のタイトル。再試行要求失敗の通知タイトルで、別のエラー詳細と合わせて確認する。 |
| `js.operations.undo_failed_title` | Could not undo the change | B | — | メール処理を元に戻す要求が失敗した通知のタイトル。元に戻す要求失敗の通知タイトルで、詳細・操作結果と合わせて確認する。 |
| `js.operations.undone` | Change undone | B | — | 元に戻す要求の成功後に表示される通知タイトル。詳細は別文。元に戻す要求の成功通知で、別の補足文と実際の結果を合わせて確認する。 |
| `js.request_blocked` | Request blocked | B | — | リクエストガードが要求を拒否したイベントのエラー通知タイトル。詳細はイベント値。要求拒否の通知タイトルで、イベントから渡る拒否理由の説明と一体で確認する。 |
| `push.reminder.starts_now` | Starts now | C | — | 予定リマインダーの開始時刻時点の文言。通知本文の{when}に挿入され、時刻と区切りで連結。通知本文の{when}として時刻・区切りと組み立てられる断片で、他のリマインダー文と併せて確認する。 |

## 対象外と後続確認

対象外の関連説明、複数形、エラー、状態、通知本文はJSONのrelated_keysを参照。ブラウザー・実機確認は未実施。後続でAboutのリリース／開発ビルドと更新結果、リンク連結、共用選択部品の一般・管理画面とアクセシブル名、サーバー初期描画・JS更新の通知プレビュー、同期警告、要求拒否、メール処理の受付・完了・失敗・Undo、会話再編成の状態と件数、予定通知の日時連結・複数形、画面幅・読み上げを確認する。ActivityやProfileは今回の対象原文にはなく、関連する場合にのみ最新方針を用いる。

## P7-A10-1 最終翻訳・進捗確定

翻訳開始前 `4db7f2f56ea801f991247b6a7af9947f2f6eb640`、対象調査 `75dd847240dd23de9739659ef74c8c481eda4b00`、初回翻訳 `ce60459ead69f51b85eeedc2600bcad124711b0a`、最終翻訳 `9a7ef4cb2017cca04160f9522ce1ec9ec3cc50a6`。ChatGPTの対象調査独立監査・最終翻訳独立監査はともにPASS、追加修正要求0、ユーザー最終承認済み。

固定26キー／26グループのうちreviewed 25、intentional_english 1を正規進捗スクリプトで登録。G024 `js.notify.method.web_push` は既存の `settings.notifications.mode.web_push` と同一の通知方式であり、技術名称と既存確定訳との整合性のためWeb Pushを維持する。全26キーの原文・最終訳文SHA-256を登録・照合し、G024の両ハッシュは一致。翻訳開始前からの累積辞書差分25キー、初回からの変更3キー、対象外差分0、B延期13・C延期2キーは不変。固定スコープJSONは調査時点の記録として維持する。

初回維持23／26キー・グループ（88.46%）、変更3。日本語訳のみの参考維持率は22／25（88.00%）であり、正式実績には固定対象全体を用いる。ユーザー直接提案1キー／1グループ、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立レビュー2キー／2グループ、Codex独立翻訳再レビュー0。

| ID | 英語原文 | 初回訳 | 最終確定訳 | 由来・理由 |
| --- | --- | --- | --- | --- |
| G002 | Built with | ビルドに使用したGo | Goのバージョン | ユーザー直接提案：実際の表示値に即した項目名 |
| G009 | Check again | もう一度確認 | 再確認 | ChatGPT独立レビュー：操作ボタンの簡潔化 |
| G011 | See all changes | すべての変更を見る | すべての変更を表示 | ChatGPT独立レビュー：変更差分へのリンク表現を整理 |

## P7-A10 後続確認事項

- About画面でリリース・開発ビルド、コミット日、Goのバージョン、ブランチ、リリース情報を確認する。
- 更新確認の初回・再確認・更新あり／なし・エラー、リリースノートとソース差分リンク、OSSライセンス説明・リンク・句読点の連結を確認する。
- 共用選択部品の単一／複数選択解除、月・年・日付・時刻選択のアクセシブル名と読み上げ、12時間／24時間表示と時刻ラベル、一般画面と管理画面の整合性を確認する。
- 通知プレビューと実際の通知、サーバー初期描画とJS更新、差出人情報がない場合の代替表示、送信要求成功と実際の受信を区別する。
- 会話再編成の進行・完了・停止・件数・エラー詳細、モバイル同期警告とARIA文、メール処理の受付・実行待ち・完了・再試行・失敗・Undo、リクエスト拒否タイトルと理由を確認する。
- 予定リマインダー本文・時刻・複数形・連結文言、B延期13キー・C延期2キーと関連文言、狭幅表示・折り返し・読み上げを確認する。ブラウザー・実機確認は未実施。
