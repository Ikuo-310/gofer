# P7-C 全体対象調査・分類・翻訳計画

**状態：ChatGPT独立再監査ALL PASS、ユーザー承認により対象・グループ・バッチを正式固定。** P7C-01〜06は翻訳を確定済み。最終独立監査の確認状況は末尾の各記録を参照。過去の分類・確定実績とP7-B実機検証後の別枠修正は変更しない。

## 基準と候補集合

製品基準 v0.26.0（基準コミット `e7c193c3a5cb9b0c00a00d638c3e520c235a4491`）。開始時の翻訳HEAD・実リモートHEAD `c47f90db33a92339a6b83f85b731ff7862d07e7b`、調査開始HEAD・実リモートHEAD `055384daddbc0ff56efab311a6335c000d740c39`。両worktreeは開始時クリーン。

[P6残存分類](P6_REMAINING_CLASSIFICATION.md)、P7-A1〜A12、[P7-B](P7B_SCOPE.md)、正本用語集、英日辞書、[ガイドライン](JA_TRANSLATION_GUIDELINES.md)、[進捗](translation-progress.json)、[問題台帳](I18N_IMPLEMENTATION_ISSUES.md)を基準に照合。過去の難易度分類は暫定であり、現行のC/D案とは異なる。

| 現行未翻訳の由来（相互排他的） | キー |
| --- | ---: |
| P6分類Cの現存分 | 2,436 |
| P7-A1〜A12のC延期 | 172 |
| P7-BのC延期 | 6 |
| P6分類Dの現存分 | 363 |
| P7-AのD延期 | 9 |
| **合計** | **2,986** |

P7-AのC延期はA1 54、A2 25、A3 31、A4 5、A5 3、A6 20、A7 1、A10 2、A11 27、A12 4。P7-A8・A9はC延期なし。A12は確定済みMarkdownの表を参照。P7-B延期6は旧B 2・旧A 4であり、上記の旧C・P7-A C延期と重複しない。現行の旧分類別内訳はC 2,436・D 363・A 185・B 2。候補ごとの由来、現行状態と原文は[JSON台帳](P7C_SCOPE.json)に記録した。

固定対象は **P7-C 2,859キー／2,663グループ／78バッチ、P7-D候補127キー**。旧D 363のうち259、P7-A D延期9のうち6をCに提案し、旧C 18をDに提案する。C/Dは対象・条件・副作用の複雑さと意味の特定可能性で検討する。今回、管理者ユーザー削除、予定削除、Googleカレンダー権限付与の21キーを、同一操作の影響説明と一緒にDでレビューする案に変更した。各行の `classification_reason`・`context`・`unresolved` と `audit_boundary` を参照する。

## 台帳・調査方法

JSONの `entries` は未翻訳全2,986キーを収録し、原文、旧分類、P7-A延期・P7-B延期、C/D案、キー完全一致の `refs`、英語リテラル完全一致の `source_refs`、複数形・間接生成の `dynamic_refs`、接頭辞候補 `dynamic_candidates`、直接参照の行、プレースホルダー、既存確定訳の原文一致候補、関連キー、グループ、主担当バッチ、未確認事項を持つ。既存訳候補は機能の一致を意味しない。ソース検索は基準worktreeのGo・templ・JSを対象に、生成templ・minify・テストを除いた静的調査。原文一致は呼び出しを証明せず、接頭辞候補は個々の値への到達を証明しない。静的参照なしは未使用の証明ではない。

`serverText` は英語の完全一致表、正規表現、接頭辞、認証文言の順に処理し、未知の文言を維持する。`internal/handler/server_text.go` の変換表登録と、実際に英語を生成する箇所は分けて扱う。`i18n.Stored`、操作種別や記録Actionによるキー生成、`i18n.N`・`goferTn`、他の関数経由の複数形も別に記録した。検索範囲で参照・動的候補・英語一致を記録できなかったのは 8 キー：`admin.mfa.change`、`admin.mode_local`、`admin.title`、`admin.value.individual_policy_passkey`、`js.settings.rules.new_subfolder`、`rules.new_subfolder`、`server.error.invalid_calendar_date`、`server.error.invalid_calendar_month`。全条件を特定できていないものは各行に残し、翻訳時に具体的な引数の型・書式や表示条件を確認する。

Cに残る文章断片は同じグループにする。例：メールリンク設定、DAV接続、アカウント修復、テーマのプレビュー、Outlook webhook設定。管理者削除確認の断片はDに揃え、D側でも連結関係を記録する。アカウント削除とGoogleのフルアクセス説明は前後の断片をDで揃えた。ルール履歴は名前・差出人・結果を中点で連結し、操作メモはセミコロンで連結する。C側に属する複数形のone／other、確認済みの初期描画／JS更新ペアを統合し、同一原文だけでは統合しない。Dの断片・警告とC側操作は `related_keys`／`related_d` に記録した。

## 同期文言の重点確認

- `calendar.sync.refresh_account`：P7C-19。サイドバー個別同期ボタンのARIA名。`{account}` は表示名、なければメールアドレスまたは汎用名。アカウントIDを送る。確定済み `calendar.sync.by_account` の対象範囲を参照する。
- `contacts.sync.account`・`contacts.sync.by_account`：P7C-01。前者は表示名またはメールアドレスを持つ個別同期ボタンのARIA名、後者はアカウント選択メニューの見出し。アカウントIDを送る。
- `js.sync.force_label`：P7C-33。メール同期ボタンのARIA名をJSで手動／定期同期の状態に応じ切り替える。IDLE対象と確定済み手動同期表現を照合する。
- `settings.contact_sync.same_credentials` はP7C-01を主担当とし、連絡先・カレンダー・別接続設定の使用箇所と関連バッチをJSONに記録。

句読点はUI役割、画面項目名は「」、具体的入力例は『』、手動同期は操作対象、Contactsはアドレス帳機能と個々の連絡先を区別する。既存確定訳の横断統一は全翻訳後の品質管理へ延期。I18N-046・047は未解決のまま維持。

## 固定グループとバッチ

[P7B_SCOPE](P7B_SCOPE.md)の機能・操作フロー優先を踏襲し、`groups` がC候補を一度ずつ、`batches` がグループを一度ずつ担当する。共用キーは主担当で処理し、他の参照先は関連・依存として記録する。`source_characters` はUnicode文字数、負荷は文量、長文、参照、重要な条件の確認量の目安。広い機能や複数バッチにまたがる操作は関連バッチに記録し、実作業前に具体的な境界を照合する。短いバッチは機能境界・残余を優先した。表の順序欄を実施順とし、既存案との対応を保つためバッチIDは数値順に並べ直していない。

P7C-01は連絡先・アドレス帳の同期31キー／28グループ。手動のアカウント同期と個々の連絡先のGofer Syncを区別しつつ、説明、アカウント名、件数、同期先削除の確認、共用の認証情報設定、初期表示とJS更新を扱う。既存のP7-A1・P7-B確定訳と実機後の同期方針を参照した。確定結果は末尾の記録を参照。

| 順序 | バッチID | 機能領域 | 作業単位 | キー | グループ | 原文文字数 | 負荷 |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | P7C-01 | 連絡先・アドレス帳 | 連絡先とアドレス帳の同期（試験） | 31 | 28 | 1752 | 中 |
| 2 | P7C-64 | 診断・共有サーバー文言 | DAV共用文言・発生元未特定 | 22 | 22 | 972 | 低〜中 |
| 3 | P7C-02 | 連絡先・アドレス帳 | 連絡先・アドレス帳の削除と復元 | 50 | 41 | 2559 | 高 |
| 4 | P7C-73 | 連絡先・アドレス帳 | サーバー文言：連絡先・アドレス帳の削除と復元 | 3 | 3 | 195 | 低〜中 |
| 5 | P7C-03 | 連絡先・アドレス帳 | 連絡先・アドレス帳の削除と復元・連絡先・アドレス帳の同期と接続 | 48 | 46 | 1725 | 中 |
| 6 | P7C-04 | 連絡先・アドレス帳 | 連絡先・アドレス帳の同期と接続・連絡先の一覧・検索・選択 | 50 | 47 | 3145 | 高 |
| 7 | P7C-74 | 連絡先・アドレス帳 | サーバー文言：連絡先・アドレス帳の同期と接続・連絡先の一覧・検索・選択 | 26 | 24 | 1805 | 中 |
| 8 | P7C-05 | 連絡先・アドレス帳 | 連絡先の一覧・検索・選択・連絡先の取込・出力 | 48 | 37 | 2145 | 中 |
| 9 | P7C-06 | 連絡先・アドレス帳 | 連絡先の重複・競合解決・連絡先の表示・編集・保存 | 50 | 48 | 1909 | 中 |
| 10 | P7C-75 | 連絡先・アドレス帳 | サーバー文言：連絡先の重複・競合解決・連絡先の表示・編集・保存 | 8 | 8 | 417 | 低〜中 |
| 11 | P7C-07 | 連絡先・アドレス帳 | 連絡先の表示・編集・保存 | 48 | 47 | 2051 | 中 |
| 12 | P7C-08 | 連絡先・アドレス帳 | 連絡先の表示・編集・保存 | 44 | 42 | 1932 | 中 |
| 13 | P7C-09 | メール関連 | アカウント間のメール移行・メールフォルダーの設定と操作 | 50 | 48 | 2364 | 中 |
| 14 | P7C-76 | メール関連 | サーバー文言：アカウント間のメール移行・メールフォルダーの設定と操作 | 16 | 16 | 940 | 低〜中 |
| 15 | P7C-10 | メール関連 | メールリンクの設定・メール作成と表示の設定・メール署名と差出人・メール表示・操作 | 35 | 34 | 2162 | 中 |
| 16 | P7C-11 | メール関連 | 招待メール | 10 | 10 | 276 | 低〜中 |
| 17 | P7C-12 | アカウント接続・差出人 | アカウントの削除・アカウントの設定・検証 | 48 | 47 | 2580 | 高 |
| 18 | P7C-13 | アカウント接続・差出人 | アカウントの追加と接続 | 44 | 44 | 2620 | 高 |
| 19 | P7C-14 | アカウント接続・差出人 | アカウントの追加と接続 | 51 | 44 | 3531 | 高 |
| 20 | P7C-77 | アカウント接続・差出人 | サーバー文言：アカウントの追加と接続 | 5 | 5 | 213 | 低〜中 |
| 21 | P7C-15 | アカウント接続・差出人 | 差出人と送信設定 | 43 | 41 | 2654 | 高 |
| 22 | P7C-16 | アカウント接続・差出人 | 接続プロキシ・接続情報と再接続 | 47 | 46 | 3317 | 高 |
| 23 | P7C-17 | カレンダー・予定 | カレンダー・予定の表示 | 48 | 46 | 1916 | 中 |
| 24 | P7C-18 | カレンダー・予定 | カレンダー・予定の表示 | 37 | 37 | 1896 | 中 |
| 25 | P7C-19 | カレンダー・予定 | カレンダーの接続と同期 | 43 | 42 | 2065 | 中 |
| 26 | P7C-20 | カレンダー・予定 | カレンダーの接続と同期 | 50 | 47 | 3429 | 高 |
| 27 | P7C-78 | カレンダー・予定 | サーバー文言：カレンダーの接続と同期 | 34 | 30 | 1833 | 中 |
| 28 | P7C-21 | カレンダー・予定 | 繰り返し予定 | 48 | 39 | 1620 | 中 |
| 29 | P7C-22 | カレンダー・予定 | 繰り返し予定 | 45 | 45 | 2657 | 高 |
| 30 | P7C-23 | カレンダー・予定 | 繰り返し予定・招待・参加・オンライン会議 | 41 | 41 | 2624 | 高 |
| 31 | P7C-24 | カレンダー・予定 | 招待・参加・オンライン会議 | 48 | 48 | 2450 | 高 |
| 32 | P7C-25 | カレンダー・予定 | 招待・参加・オンライン会議 | 51 | 51 | 3183 | 高 |
| 33 | P7C-79 | カレンダー・予定 | サーバー文言：招待・参加・オンライン会議 | 3 | 3 | 148 | 低〜中 |
| 34 | P7C-26 | カレンダー・予定 | 招待・参加・オンライン会議・予定・カレンダーの削除 | 36 | 36 | 2341 | 中 |
| 35 | P7C-27 | カレンダー・予定 | 予定・カレンダーの削除 | 50 | 50 | 3243 | 高 |
| 36 | P7C-80 | カレンダー・予定 | サーバー文言：予定・カレンダーの削除 | 9 | 9 | 686 | 低〜中 |
| 37 | P7C-28 | カレンダー・予定 | 予定・カレンダーの削除・予定の作成・変更 | 48 | 48 | 2407 | 高 |
| 38 | P7C-29 | カレンダー・予定 | 予定の作成・変更 | 42 | 42 | 2788 | 高 |
| 39 | P7C-30 | カレンダー・予定 | 予定の取込・出力 | 33 | 30 | 1728 | 中 |
| 40 | P7C-31 | 同期・処理 | メールの処理と履歴 | 48 | 35 | 1972 | 中 |
| 41 | P7C-32 | 同期・処理 | メールの処理と履歴 | 31 | 21 | 1840 | 高 |
| 42 | P7C-33 | 同期・処理 | 同期の実行・進捗・結果 | 50 | 50 | 2722 | 高 |
| 43 | P7C-81 | 同期・処理 | サーバー文言：同期の実行・進捗・結果 | 3 | 2 | 121 | 低〜中 |
| 44 | P7C-34 | 同期・処理 | 同期方式とフォールバック | 42 | 37 | 2573 | 高 |
| 45 | P7C-35 | メールルール | ルールのカテゴリ・ルールの実行履歴 | 48 | 42 | 1291 | 中 |
| 46 | P7C-36 | メールルール | ルールの実行履歴・ルールの取込・出力 | 40 | 36 | 2023 | 中 |
| 47 | P7C-37 | メールルール | ルールの手動実行・ルールの条件・操作・編集 | 48 | 41 | 1632 | 中 |
| 48 | P7C-38 | メールルール | ルールの条件・操作・編集 | 42 | 42 | 1557 | 中 |
| 49 | P7C-39 | 設定・外観・地域 | アカウント設定・テーマと外観 | 48 | 47 | 2405 | 高 |
| 50 | P7C-40 | 設定・外観・地域 | テーマと外観 | 48 | 46 | 1679 | 中 |
| 51 | P7C-41 | 設定・外観・地域 | テーマと外観・メールルール設定 | 30 | 25 | 1252 | 低〜中 |
| 52 | P7C-42 | 設定・外観・地域 | メール署名・一般設定 | 46 | 46 | 2344 | 中 |
| 53 | P7C-43 | 設定・外観・地域 | 一覧・表示・地域・日時 | 37 | 37 | 2611 | 高 |
| 54 | P7C-44 | 設定・外観・地域 | 地域・日時・通知設定 | 11 | 11 | 651 | 低〜中 |
| 55 | P7C-45 | セキュリティ・認証 | サインインと認証 | 50 | 49 | 3058 | 高 |
| 56 | P7C-82 | セキュリティ・認証 | サーバー文言：サインインと認証 | 25 | 25 | 1868 | 中 |
| 57 | P7C-46 | セキュリティ・認証 | サインインと認証・セッション・本人確認・パスキー | 50 | 50 | 2751 | 高 |
| 58 | P7C-83 | セキュリティ・認証 | サーバー文言：サインインと認証・セッション・本人確認・パスキー | 8 | 8 | 178 | 低〜中 |
| 59 | P7C-47 | セキュリティ・認証 | パスキー・管理操作と本人確認 | 43 | 40 | 2466 | 高 |
| 60 | P7C-48 | セキュリティ・認証 | 管理操作と本人確認・接続先の許可 | 32 | 31 | 1806 | 中 |
| 61 | P7C-49 | セキュリティ・認証 | 認証アプリ・リカバリー | 29 | 29 | 1799 | 中 |
| 62 | P7C-50 | データ移行 | アカウント間のメール移行・プロフィールの取込・出力 | 50 | 46 | 2588 | 高 |
| 63 | P7C-84 | データ移行 | サーバー文言：アカウント間のメール移行・プロフィールの取込・出力 | 6 | 6 | 359 | 低〜中 |
| 64 | P7C-51 | データ移行 | プロフィールの取込・出力・メールの取込 | 36 | 32 | 2128 | 中 |
| 65 | P7C-52 | データ移行 | メールの出力 | 18 | 16 | 948 | 低〜中 |
| 66 | P7C-53 | 管理機能 | ユーザーと認証情報の管理 | 33 | 31 | 1716 | 中 |
| 67 | P7C-54 | 管理機能 | ユーザーの一括操作 | 48 | 32 | 1597 | 中 |
| 68 | P7C-55 | 管理機能 | ユーザーの一括操作・ユーザーの招待 | 30 | 22 | 1615 | 中 |
| 69 | P7C-56 | 管理機能 | 管理グループ | 38 | 34 | 1521 | 中 |
| 70 | P7C-57 | 管理機能 | 管理コンソール・ユーザー | 47 | 44 | 2605 | 高 |
| 71 | P7C-58 | 管理機能 | 管理コンソール・ユーザー | 48 | 44 | 2297 | 中 |
| 72 | P7C-59 | 管理機能 | 管理コンソール・ユーザー・管理診断・運用 | 46 | 38 | 2607 | 高 |
| 73 | P7C-60 | 管理機能 | 管理診断・運用・管理履歴と保持期間 | 48 | 44 | 2153 | 中 |
| 74 | P7C-61 | 管理機能 | 管理履歴と保持期間 | 48 | 47 | 1882 | 中 |
| 75 | P7C-62 | 管理機能 | 管理履歴と保持期間 | 33 | 30 | 1200 | 低〜中 |
| 76 | P7C-63 | 管理機能 | 接続先とセキュリティ例外 | 21 | 21 | 1240 | 低〜中 |
| 77 | P7C-72 | その他・共有 | メールの処理・共通表示・About・通知 | 50 | 47 | 2180 | 中 |
| 78 | P7C-85 | その他・共有 | サーバー文言：メールの処理・共通表示・About・通知 | 7 | 7 | 364 | 低〜中 |

## 独立監査への対応と最終承認

ChatGPT独立再監査はALL PASS、ユーザーは対象調査案を承認した（いずれもユーザー報告）。承認基準の調査HEADは `2261f8baf9f7aa53018052b059c4e70332199969`。以下は修正時の記録であり、調査開始HEADは `793d8dfb6aa41ba5eaacdd3e4f52dbd3c68a09a8`。監査でPASSとなった未翻訳集合・進捗・P6履歴・translated 116キーを維持し、P7C-64〜71の332キーを再調査した。164キーに `server_text.go` 以外の直接キー参照または英語原文一致があることを照合。310キーを機能領域へ移し、22キーを共通・未特定として残した。変換表登録は共用の根拠としない。原文一致・変換パターンから機能候補を絞ったものについては、個々の実際の生成元が未確認であることを台帳に明記する。

| 指標 | 修正前 | 修正後 |
| --- | ---: | ---: |
| Cキー | 2880 | 2859 |
| Dキー | 106 | 127 |
| Cグループ | 2683 | 2663 |
| バッチ | 72 | 78 |

以下はC側の主担当バッチによる機能領域別キー数。Dへ移した21キーを含まない。

| 機能領域 | 修正前 | 修正後 | 差 |
| --- | ---: | ---: | ---: |
| 連絡先・アドレス帳 | 352 | 406 | +54 |
| メール関連 | 86 | 111 | +25 |
| アカウント接続・差出人 | 183 | 238 | +55 |
| カレンダー・予定 | 590 | 666 | +76 |
| 同期・処理 | 166 | 174 | +8 |
| メールルール | 164 | 178 | +14 |
| 設定・外観・地域 | 218 | 220 | +2 |
| セキュリティ・認証 | 195 | 237 | +42 |
| データ移行 | 102 | 110 | +8 |
| 管理機能 | 443 | 440 | -3 |
| 診断・共有サーバー文言 | 332 | 22 | -310 |
| その他・共有 | 49 | 57 | +8 |

### C/D境界の変更

管理者ユーザー削除は対象・削除範囲・バックアップ・確認入力を同じダイアログで示す（`internal/views/admin_users.templ:911-970`）。このため見出し・確認入力・削除可能条件を既存Dの説明と一体でレビューする。予定の単発／シリーズ削除とGoogleカレンダーの追加権限も同様にタイトル・操作と影響説明を揃える。連絡先の同期停止・復元とメール操作の取消はC/Dを分け、`related_keys`・`related_d` に対象と条件の照合を記録する。変更したキーはすべてC→D、下表の21キー。

| キー | 根拠 |
| --- | --- |
| `admin.delete.title` | 同じ管理者ユーザー削除フローの対象・永久削除・確認入力・削除可能条件を、既存Dの影響説明と一体でレビューする。 |
| `admin.delete.removes` | 同じ管理者ユーザー削除フローの対象・永久削除・確認入力・削除可能条件を、既存Dの影響説明と一体でレビューする。 |
| `admin.delete.confirm_before` | 同じ管理者ユーザー削除フローの対象・永久削除・確認入力・削除可能条件を、既存Dの影響説明と一体でレビューする。 |
| `admin.delete.confirm_after` | 同じ管理者ユーザー削除フローの対象・永久削除・確認入力・削除可能条件を、既存Dの影響説明と一体でレビューする。 |
| `auth.admin.users.delete_confirm` | 同じ管理者ユーザー削除フローの対象・永久削除・確認入力・削除可能条件を、既存Dの影響説明と一体でレビューする。 |
| `auth.admin.users.delete_only_disabled` | 同じ管理者ユーザー削除フローの対象・永久削除・確認入力・削除可能条件を、既存Dの影響説明と一体でレビューする。 |
| `calendar.delete.title_event` | 予定の単発／繰り返しの削除確認のタイトルと説明は、プロバイダーへの影響と対象範囲を示すD警告と同一操作として一体確認する。 |
| `calendar.delete.title_occurrence` | 予定の単発／繰り返しの削除確認のタイトルと説明は、プロバイダーへの影響と対象範囲を示すD警告と同一操作として一体確認する。 |
| `js.calendar.delete.confirm_event` | 予定の単発／繰り返しの削除確認のタイトルと説明は、プロバイダーへの影響と対象範囲を示すD警告と同一操作として一体確認する。 |
| `js.calendar.delete.confirm_event_detail` | 予定の単発／繰り返しの削除確認のタイトルと説明は、プロバイダーへの影響と対象範囲を示すD警告と同一操作として一体確認する。 |
| `js.calendar.delete.confirm_occurrence` | 予定の単発／繰り返しの削除確認のタイトルと説明は、プロバイダーへの影響と対象範囲を示すD警告と同一操作として一体確認する。 |
| `js.calendar.delete.confirm_occurrence_detail` | 予定の単発／繰り返しの削除確認のタイトルと説明は、プロバイダーへの影響と対象範囲を示すD警告と同一操作として一体確認する。 |
| `js.calendar.access.allow` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |
| `js.calendar.access.title.delete` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |
| `js.calendar.access.title.remove` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |
| `js.calendar.access.title.rename` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |
| `js.calendar.access.title.rename_mine` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |
| `js.calendar.access.title.color` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |
| `settings.calendar_sync.full_access_title` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |
| `settings.calendar_sync.allow_full` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |
| `calendar.color.allow_access` | Googleカレンダーのフルアクセス付与の見出し・確認・操作は、所有物／共有物や他カレンダーへの影響を説明するD文言と一体確認する。 |

### サーバー文言の移動一覧

下表は再調査対象332キーの全行。旧・新バッチが同じ行は共通枠に残したもの。直接参照、原文一致、動的経路、生成元未特定の区別と個別根拠はJSONの `entries[].audit_reclassification` および `audit_revision.moves` に記載する。共用先候補、主担当、関連バッチ・依存関係もJSONを参照する。

| キー | 旧 | 新 | 主担当領域 | 根拠の種別 |
| --- | --- | --- | --- | --- |
| `httpguard.cross_origin` | P7C-64 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `httpguard.untrusted_host` | P7C-64 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.calendar.more_errors.one` | P7C-64 | P7C-20 | カレンダー・予定 | 動的経路 |
| `server.calendar.more_errors.other` | P7C-64 | P7C-20 | カレンダー・予定 | 動的経路 |
| `server.calendar.refresh_failed_count.one` | P7C-64 | P7C-20 | カレンダー・予定 | 動的経路 |
| `server.calendar.refresh_failed_count.other` | P7C-64 | P7C-20 | カレンダー・予定 | 動的経路 |
| `server.calendar.synced.one` | P7C-64 | P7C-20 | カレンダー・予定 | 動的経路 |
| `server.calendar.synced.other` | P7C-64 | P7C-20 | カレンダー・予定 | 動的経路 |
| `server.check.add_plaintext` | P7C-64 | P7C-16 | アカウント接続・差出人 | 動的経路 |
| `server.check.add_private` | P7C-64 | P7C-16 | アカウント接続・差出人 | 動的経路 |
| `server.check.ask_plaintext` | P7C-64 | P7C-16 | アカウント接続・差出人 | 動的経路 |
| `server.check.ask_private` | P7C-64 | P7C-16 | アカウント接続・差出人 | 動的経路 |
| `server.check.plaintext_approved` | P7C-64 | P7C-16 | アカウント接続・差出人 | 直接キー参照 |
| `server.check.plaintext_blocked` | P7C-64 | P7C-16 | アカウント接続・差出人 | 直接キー参照 |
| `server.check.private_blocked` | P7C-64 | P7C-16 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.account_cleanup_busy_retry_deletion` | P7C-64 | P7C-12 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.account_created_but_setup_details_could_not` | P7C-64 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.account_settings_changed_retry_the_connection_test` | P7C-64 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.add_email_to_this_account_before_turning` | P7C-64 | P7C-33 | 同期・処理 | 直接キー参照 |
| `server.error.all_required_fields_must_be_filled_in` | P7C-64 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.authorize_this_mailbox_again_to_change_its` | P7C-64 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.contact_move_remove_failed` | P7C-64 | P7C-02 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.contact_move_write_failed` | P7C-64 | P7C-02 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.turn_off_gofer_sync_to_move_contact` | P7C-65 | P7C-73 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.choose_some_contacts_but_not_too_many` | P7C-64 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.choose_tls_starttls_or_no_encryption_for_the` | P7C-64 | P7C-14 | アカウント接続・差出人 | 英語原文一致・呼出し経路未確定 |
| `server.error.contact_avatar_content_does_not_match_its_image` | P7C-64 | P7C-06 | 連絡先・アドレス帳 | 英語原文一致・呼出し経路未確定 |
| `server.error.contact_avatar_must_be_a_jpeg_png_or` | P7C-64 | P7C-06 | 連絡先・アドレス帳 | 英語原文一致・呼出し経路未確定 |
| `server.error.contact_or_sync_locations_changed_reload_the` | P7C-64 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.resolve_contact_first` | P7C-65 | P7C-75 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.could_not_attach_the_selected_contact` | P7C-64 | P7C-75 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.could_not_change_whether_this_calendar_syncs` | P7C-64 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.error.could_not_check_this_calendar` | P7C-64 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.error.could_not_compare_the_selected_contact` | P7C-64 | P7C-75 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.could_not_load_contact_sync_setup` | P7C-64 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.could_not_load_this_occurrence` | P7C-64 | P7C-27 | カレンダー・予定 | 直接キー参照 |
| `server.error.could_not_render_contact_sync_findings` | P7C-64 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.could_not_render_contact_sync_setup` | P7C-64 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.could_not_start_account_authorization` | P7C-64 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.dav_services_not_saved_calendar` | P7C-64 | P7C-20 | カレンダー・予定 | 参照元を再調査 |
| `server.error.dav_services_not_saved_contacts` | P7C-64 | P7C-04 | 連絡先・アドレス帳 | 参照元を再調査 |
| `server.error.discover_at_least_one_calendar_before_enabling` | P7C-64 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.error.email_added_synchronization_could_not_be_started` | P7C-64 | P7C-14 | アカウント接続・差出人 | 参照元を再調査 |
| `server.error.failed_to_render_mfa_enrollment` | P7C-64 | P7C-45 | セキュリティ・認証 | 直接キー参照 |
| `server.error.gofer_sync_is_disabled_for_this_contact` | P7C-65 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.interval_must_be_between_1_and_1440` | P7C-65 | P7C-33 | 同期・処理 | 直接キー参照 |
| `server.error.invalid_calendar_date` | P7C-65 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.error.invalid_calendar_month` | P7C-65 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.error.mail_changes_for_this_account_are_not` | P7C-65 | P7C-09 | メール関連 | 直接キー参照 |
| `server.error.message_content_changed_during_external_work` | P7C-65 | P7C-09 | メール関連 | 英語原文一致・呼出し経路未確定 |
| `server.error.message_html_has_no_translatable_text` | P7C-65 | P7C-42 | 設定・外観・地域 | 英語原文一致・呼出し経路未確定 |
| `server.error.no_enabled_sync_locations_are_available` | P7C-65 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.one_of_the_accounts_these_emails_are` | P7C-65 | P7C-50 | データ移行 | 直接キー参照 |
| `server.error.provider_avatar_is_not_a_supported_image` | P7C-65 | P7C-75 | 連絡先・アドレス帳 | 生成元・使用元を追加確認 |
| `server.error.restore_this_contact_from_the_trash_to` | P7C-65 | P7C-73 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.settings_saved_calendar_worker_refresh_failed_retry` | P7C-65 | P7C-33 | 同期・処理 | 直接キー参照 |
| `server.error.settings_saved_contact_worker_refresh_failed_retry` | P7C-65 | P7C-33 | 同期・処理 | 直接キー参照 |
| `server.error.sync_location_could_not_be_found` | P7C-65 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.sync_locations_could_not_be_loaded` | P7C-65 | P7C-74 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.that_folder_can_t_take_mail_from` | P7C-65 | P7C-50 | データ移行 | 直接キー参照 |
| `server.error.that_isnt_an_address_book_on_this_server` | P7C-65 | P7C-74 | 連絡先・アドレス帳 | 参照元を再調査 |
| `server.error.the_emails_could_not_be_sent_to` | P7C-65 | P7C-84 | データ移行 | 直接キー参照 |
| `server.error.the_file_is_larger_than_10_mb` | P7C-65 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.error.the_request_could_not_be_read` | P7C-65 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.error.the_server_returned_an_invalid_home_url` | P7C-65 | P7C-64 | 診断・共有サーバー文言 | 共用関数と変換経路を確認 |
| `server.error.the_smtp_port_must_be_between_1_and` | P7C-65 | P7C-15 | アカウント接続・差出人 | 英語原文一致・呼出し経路未確定 |
| `server.error.this_account_connection_method_can_t_be` | P7C-65 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.this_account_connection_method_is_not_available` | P7C-65 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.this_account_has_no_archive_folder` | P7C-65 | P7C-09 | メール関連 | 直接キー参照 |
| `server.error.this_account_has_no_trash_folder` | P7C-65 | P7C-09 | メール関連 | 直接キー参照 |
| `server.error.this_calendar_is_no_longer_offered_refresh` | P7C-65 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.error.this_calendar_is_no_longer_synced_refresh` | P7C-65 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.error.this_contact_was_restored_from_the_trash` | P7C-65 | P7C-73 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.error.this_identity_cant_send_through_its_own_server` | P7C-65 | P7C-15 | アカウント接続・差出人 | 英語原文一致・呼出し経路未確定 |
| `server.error.this_mailbox_is_already_connected_to_gofer` | P7C-65 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.this_series_is_no_longer_available_refresh` | P7C-65 | P7C-27 | カレンダー・予定 | 直接キー参照 |
| `server.error.this_view_s_symbol_cannot_be_changed` | P7C-65 | P7C-09 | メール関連 | 直接キー参照 |
| `server.error.thread_cannot_be_archived_from_this_folder` | P7C-65 | P7C-09 | メール関連 | 直接キー参照 |
| `server.error.translated_html_was_removed_by_sanitization` | P7C-65 | P7C-42 | 設定・外観・地域 | 英語原文一致・呼出し経路未確定 |
| `server.error.translation_provider_cannot_preserve_html_structure` | P7C-65 | P7C-09 | メール関連 | 英語原文一致・呼出し経路未確定 |
| `server.error.user_deletion_runtime_unavailable_retry_later` | P7C-65 | P7C-53 | 管理機能 | 直接キー参照 |
| `server.error.web_push_is_not_set_up_for` | P7C-65 | P7C-72 | その他・共有 | 直接キー参照 |
| `server.error.web_push_is_not_set_up_for_alt` | P7C-65 | P7C-85 | その他・共有 | 直接キー参照 |
| `server.error.your_accounts_changed_reload_the_page_and` | P7C-65 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.error.your_rules_changed_reload_the_page_and` | P7C-65 | P7C-38 | メールルール | 直接キー参照 |
| `server.error.contact_books_lookup_failed` | P7C-64 | P7C-04 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.msg.a_folder_condition_names_a_folder_of` | P7C-66 | P7C-38 | メールルール | 直接キー参照 |
| `server.msg.account_settings_changed_or_the_connection_was` | P7C-66 | P7C-74 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.msg.an_identity_from_the_provider_can_only` | P7C-66 | P7C-15 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.authenticator_disabled_and_recovery_codes_revoked_other` | P7C-66 | P7C-49 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.authenticator_enabled_generate_and_save_recovery_codes` | P7C-66 | P7C-49 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.authenticator_replaced_other_signed_in_devices_were` | P7C-66 | P7C-49 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.caldav_discovery_needs_this_mailbox_s_password` | P7C-66 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.msg.calendar_discovery_failed_the_caldav_server_url` | P7C-66 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.msg.calendar_discovery_is_not_available_for_this` | P7C-66 | P7C-20 | カレンダー・予定 | 直接キー参照 |
| `server.msg.calendars_were_found_but_the_caldav_settings` | P7C-66 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.msg.carddav_password_is_required` | P7C-66 | P7C-74 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.msg.choose_at_least_one_carddav_address_book` | P7C-66 | P7C-74 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.msg.could_not_read_the_saved_caldav_password` | P7C-66 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.msg.google_calendar_access_is_missing_reconnect_this` | P7C-66 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.msg.google_oauth_is_not_configured_for_this` | P7C-66 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.msg.google_sign_in_connected_you_can_now` | P7C-66 | P7C-45 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.google_sign_in_disconnected_that_identity_can` | P7C-66 | P7C-45 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.invitation_add_to` | P7C-66 | P7C-25 | カレンダー・予定 | 直接キー参照 |
| `server.msg.invitation_forwarded_by` | P7C-66 | P7C-25 | カレンダー・予定 | 直接キー参照 |
| `server.msg.mail_needs_an_account_to_come_from` | P7C-66 | P7C-84 | データ移行 | 直接キー参照 |
| `server.msg.microsoft_calendar_access_is_missing_reconnect_this` | P7C-66 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.msg.microsoft_graph_auth_is_not_configured` | P7C-66 | P7C-14 | アカウント接続・差出人 | 参照元を再調査 |
| `server.msg.microsoft_oauth_is_not_configured_for_this` | P7C-66 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.msg.microsoft_sign_in_connected_you_can_now` | P7C-66 | P7C-45 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.microsoft_sign_in_disconnected_that_identity_can` | P7C-66 | P7C-45 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.only_the_signature_of_an_identity_from` | P7C-66 | P7C-15 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.passkey_added_you_can_register_another_device` | P7C-66 | P7C-46 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.passkey_removed_other_signed_in_devices_were` | P7C-66 | P7C-46 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.password_changed_other_signed_in_devices_were` | P7C-66 | P7C-82 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.real_time_notifications_are_unavailable_periodic_polling` | P7C-66 | P7C-33 | 同期・処理 | 直接キー参照 |
| `server.msg.recovery_codes_replaced_the_previous_unused_codes` | P7C-66 | P7C-49 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.responding_requires_calendar_write_access_for_this` | P7C-66 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.msg.that_account_is_no_longer_here_choose` | P7C-66 | P7C-38 | メールルール | 直接キー参照 |
| `server.msg.that_session_is_no_longer_active` | P7C-66 | P7C-83 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.the_account_s_folders_could_not_be` | P7C-66 | P7C-84 | データ移行 | 直接キー参照 |
| `server.msg.the_address_book_was_deleted_but_its` | P7C-66 | P7C-74 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.msg.the_identities_could_not_be_reordered` | P7C-66 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.the_identity_could_not_be_deleted` | P7C-66 | P7C-15 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.the_sender_name_could_not_be_saved` | P7C-67 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.the_default_identity_could_not_be_saved` | P7C-66 | P7C-15 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.the_organizer_cancelled_this_event` | P7C-66 | P7C-25 | カレンダー・予定 | 直接キー参照 |
| `server.msg.the_provider_could_not_be_asked_for` | P7C-67 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.the_rule_could_not_be_deleted` | P7C-67 | P7C-38 | メールルール | 直接キー参照 |
| `server.msg.the_rule_could_not_be_made_active` | P7C-67 | P7C-38 | メールルール | 直接キー参照 |
| `server.msg.the_rule_could_not_be_saved` | P7C-67 | P7C-38 | メールルール | 直接キー参照 |
| `server.msg.these_emails_are_already_in_that_account` | P7C-67 | P7C-84 | データ移行 | 直接キー参照 |
| `server.msg.this_identity_can_t_send_through_its` | P7C-67 | P7C-15 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.this_invitation_could_not_be_matched_to` | P7C-67 | P7C-25 | カレンダー・予定 | 直接キー参照 |
| `server.msg.this_invitation_has_changes_that_aren_t` | P7C-67 | P7C-25 | カレンダー・予定 | 直接キー参照 |
| `server.msg.this_invitation_is_missing_organizer_details` | P7C-67 | P7C-25 | カレンダー・予定 | 直接キー参照 |
| `server.msg.this_provider_does_not_list_the_addresses` | P7C-67 | P7C-14 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.this_server_is_on_a_private_network` | P7C-67 | P7C-16 | アカウント接続・差出人 | 直接キー参照 |
| `server.msg.verify_this_session_before_changing_the_password` | P7C-67 | P7C-83 | セキュリティ・認証 | 直接キー参照 |
| `server.msg.you_organize_this_event` | P7C-67 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.passkey.security_key` | P7C-67 | P7C-83 | セキュリティ・認証 | 直接キー参照 |
| `server.passkey.sync_capable` | P7C-67 | P7C-83 | セキュリティ・認証 | 直接キー参照 |
| `server.passkey.synced` | P7C-67 | P7C-83 | セキュリティ・認証 | 直接キー参照 |
| `server.passkey.this_device` | P7C-67 | P7C-83 | セキュリティ・認証 | 直接キー参照 |
| `server.pattern.allowlist_domain` | P7C-67 | P7C-16 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.allowlist_provider` | P7C-67 | P7C-16 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.allowlist_server` | P7C-67 | P7C-16 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.avatar_too_large` | P7C-67 | P7C-75 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.caldav_no_calendars` | P7C-67 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.caldav_no_home` | P7C-67 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.calendar_created` | P7C-67 | P7C-29 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.calendar_refused_http` | P7C-67 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.carddav_connect_failed` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.carddav_discover_many` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.carddav_discover_one` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.carddav_discover_two` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.connect_to` | P7C-67 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.pattern.contacts_import_stopped.one` | P7C-67 | P7C-05 | 連絡先・アドレス帳 | contactImportStoppedから生成、部分結果はI18N-060参照 |
| `server.pattern.contacts_import_stopped.other` | P7C-67 | P7C-05 | 連絡先・アドレス帳 | contactImportStoppedから生成、部分結果はI18N-060参照 |
| `server.pattern.contacts_synced_accounts.one` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.contacts_synced_accounts.other` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.contacts_synced_one_account.one` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.contacts_synced_one_account.other` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.create_calendar_denied` | P7C-67 | P7C-29 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.create_calendar_failed` | P7C-67 | P7C-29 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.dav_delete_address_book` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.dav_delete_calendar` | P7C-67 | P7C-27 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.dav_rename_address_book` | P7C-67 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.dav_rename_calendar` | P7C-67 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.dav_rename_unconfirmed_address_book` | P7C-68 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.dav_rename_unconfirmed_calendar` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.delivery_managed` | P7C-68 | P7C-25 | カレンダー・予定 | 直接キー参照 |
| `server.pattern.discovered.caldav.one` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.discovered.caldav.other` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.discovered.google.one` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.discovered.google.other` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.discovered.jmap.one` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.discovered.jmap.other` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.discovered.microsoft.one` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.discovered.microsoft.other` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.duplicate_contacts_choose` | P7C-68 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.duplicate_contacts_resolve` | P7C-68 | P7C-75 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.folder_exists` | P7C-68 | P7C-09 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.folder_in_trash` | P7C-68 | P7C-09 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.folder_name_char` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.folder_not_in_trash` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.folder_trash_failed` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.forward_limit` | P7C-68 | P7C-25 | カレンダー・予定 | 生成元・使用元を追加確認 |
| `server.pattern.google_calendar_unauthorized` | P7C-68 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.http_plaintext_refused` | P7C-68 | P7C-16 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.ics_partial` | P7C-68 | P7C-30 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.ics_too_many` | P7C-68 | P7C-30 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.import_reason` | P7C-68 | P7C-30 | カレンダー・予定 | 変換パターンと原文の機能、発生元未特定 |
| `server.pattern.import_reason_unnamed` | P7C-68 | P7C-30 | カレンダー・予定 | 変換パターンと原文の機能、発生元未特定 |
| `server.pattern.invitation_refused` | P7C-68 | P7C-25 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.jmap_connected` | P7C-68 | P7C-14 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.jmap_not_found` | P7C-68 | P7C-14 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.jmap_plaintext_refused` | P7C-68 | P7C-16 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.jmap_rejected` | P7C-68 | P7C-14 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.label_exists` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.mail_sync_started.one` | P7C-68 | P7C-81 | 同期・処理 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.mail_sync_started.other` | P7C-68 | P7C-81 | 同期・処理 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.message_large` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.message_larger_than` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.message_over_limit` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.message_oversize` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.microsoft_no_repeat` | P7C-68 | P7C-78 | カレンダー・予定 | 変換パターンと原文の機能、発生元未特定 |
| `server.pattern.name_limit` | P7C-68 | P7C-64 | 診断・共有サーバー文言 | 共用関数と変換経路を確認 |
| `server.pattern.no_refresh_token` | P7C-68 | P7C-14 | アカウント接続・差出人 | 生成元・使用元を追加確認 |
| `server.pattern.no_trash_for` | P7C-68 | P7C-76 | メール関連 | 変換パターンと原文の機能、発生元未特定 |
| `server.pattern.not_an_address` | P7C-68 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.pattern.own_child_deleted` | P7C-68 | P7C-76 | メール関連 | 変換パターンと原文の機能、発生元未特定 |
| `server.pattern.own_child_moved` | P7C-68 | P7C-76 | メール関連 | 変換パターンと原文の機能、発生元未特定 |
| `server.pattern.own_folder_deleted` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.own_folder_moved` | P7C-68 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.own_folder_renamed` | P7C-69 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.plaintext_needs_exception` | P7C-69 | P7C-16 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.private_network` | P7C-69 | P7C-16 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.reconnect_reason` | P7C-69 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.pattern.refresh_reopen` | P7C-69 | P7C-27 | カレンダー・予定 | 変換パターンと原文の機能、発生元未特定 |
| `server.pattern.rule_bad_pattern` | P7C-69 | P7C-38 | メールルール | 文言・変換パターン上の対象、発生元未確認 |
| `server.pattern.selected_contact_from_failed` | P7C-69 | P7C-75 | 連絡先・アドレス帳 | 直接キー参照 |
| `server.pattern.send_as_denied` | P7C-69 | P7C-15 | アカウント接続・差出人 | 直接キー参照 |
| `server.pattern.smtp_connected` | P7C-69 | P7C-15 | アカウント接続・差出人 | 直接キー参照 |
| `server.pattern.transfer_already_in` | P7C-69 | P7C-84 | データ移行 | 直接キー参照 |
| `server.prefix.account_cleanup_failed` | P7C-69 | P7C-12 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.account_create_failed` | P7C-69 | P7C-14 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.account_update_failed` | P7C-69 | P7C-14 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.address_book_refused` | P7C-69 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.authenticate` | P7C-69 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.prefix.caldav_autodiscover_failed` | P7C-69 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.caldav_signin_failed` | P7C-69 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.calendar_cache_failed` | P7C-69 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.calendar_creation_failed` | P7C-69 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.calendar_discovery_failed` | P7C-69 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.calendar_refresh_failed` | P7C-69 | P7C-78 | カレンダー・予定 | 直接キー参照 |
| `server.prefix.carddav_save_failed` | P7C-69 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.carddav_signin_failed` | P7C-69 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.carddav_test_failed` | P7C-69 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.contact_sync_delete_failed` | P7C-69 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.contact_sync_failed` | P7C-69 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.contact_values_failed` | P7C-69 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.decrypt_smtp_password` | P7C-69 | P7C-15 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.folder_create_failed` | P7C-69 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.get_account` | P7C-69 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.prefix.get_config` | P7C-69 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.prefix.get_credentials` | P7C-69 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.prefix.github_unreachable` | P7C-69 | P7C-85 | その他・共有 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.github_unreadable` | P7C-69 | P7C-85 | その他・共有 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.jmap_contacts_save_failed` | P7C-69 | P7C-74 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.mark_account_deleting` | P7C-69 | P7C-12 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.reconnect_account` | P7C-69 | P7C-77 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.selected_contact_failed` | P7C-69 | P7C-75 | 連絡先・アドレス帳 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.server_said` | P7C-69 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.prefix.teams_credentials_unconfirmed` | P7C-69 | P7C-25 | カレンダー・予定 | 変換パターンと原文の機能、発生元未特定 |
| `server.prefix.teams_event_unconfirmed` | P7C-69 | P7C-79 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.prefix.test_notification_failed` | P7C-69 | P7C-85 | その他・共有 | 文言・変換パターン上の対象、発生元未確認 |
| `server.session.browser_on_platform` | P7C-70 | P7C-83 | セキュリティ・認証 | 直接キー参照 |
| `server.session.go_http_client` | P7C-70 | P7C-83 | セキュリティ・認証 | 直接キー参照 |
| `server.text.a_condition_can_be_at_most_500_characters` | P7C-70 | P7C-38 | メールルール | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.a_folder_condition_can_only_be_is_or` | P7C-70 | P7C-38 | メールルール | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.a_rule_can_have_at_most_10_actions` | P7C-70 | P7C-38 | メールルール | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.a_rule_can_have_at_most_20_conditions` | P7C-70 | P7C-38 | メールルール | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.a_rule_can_only_move_mail_to_one` | P7C-70 | P7C-38 | メールルール | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.add_another_usable_sign_in_method_or_required` | P7C-70 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.add_another_usable_sign_in_method_or_required_x` | P7C-70 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.add_another_usable_sign_in_method_or_required_x_x` | P7C-70 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.completed_successfully` | P7C-70 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.text.could_not_check_for_updates_try_again_later` | P7C-70 | P7C-85 | その他・共有 | 英語原文一致・呼出し経路未確定 |
| `server.text.a_rule_can_have_at_most_10_categories` | P7C-70 | P7C-38 | メールルール | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.events_with_guests_can_only_be_deleted_by` | P7C-70 | P7C-27 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.events_with_hidden_guest_details_cannot_be_deleted` | P7C-70 | P7C-27 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.github_is_limiting_requests_right_now_try_again` | P7C-70 | P7C-85 | その他・共有 | 英語原文一致・呼出し経路未確定 |
| `server.text.github_is_limiting_requests_right_now_try_again_2` | P7C-70 | P7C-85 | その他・共有 | 英語原文一致・呼出し経路未確定 |
| `server.text.gofer_could_not_check_the_allowed_mail_servers` | P7C-70 | P7C-77 | アカウント接続・差出人 | 英語原文一致・呼出し経路未確定 |
| `server.text.gofer_could_not_sign_in_to_the_account` | P7C-70 | P7C-82 | セキュリティ・認証 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.gofer_could_not_sign_in_to_the_account_x` | P7C-70 | P7C-82 | セキュリティ・認証 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.gofer_won_t_connect_to_this_server_without` | P7C-70 | P7C-77 | アカウント接続・差出人 | 変換パターンと原文の機能、発生元未特定 |
| `server.text.google_sign_in_could_not_be_connected_disconnect` | P7C-70 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.invitations_and_events_with_guests_cannot_be_deleted` | P7C-70 | P7C-27 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.mail_cant_be_moved_to_sent_or_drafts` | P7C-70 | P7C-76 | メール関連 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.microsoft_sign_in_could_not_be_connected_disconnect` | P7C-70 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.one_of_the_accounts_is_no_longer_available` | P7C-70 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.text.online_meetings_cannot_be_deleted_in_gofer_yet` | P7C-70 | P7C-27 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.only_calendar_resources_containing_one_appointment_can_be_2` | P7C-70 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.only_regular_appointments_can_be_deleted_in_gofer` | P7C-70 | P7C-27 | カレンダー・予定 | 変換パターンと原文の機能、発生元未特定 |
| `server.text.password_is_required_for_plain_auth` | P7C-70 | P7C-77 | アカウント接続・差出人 | 英語原文一致・呼出し経路未確定 |
| `server.text.recurring_events_and_individual_occurrences_cannot_be_deleted` | P7C-70 | P7C-27 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.refresh_this_calendar_before_deleting_the_events_version` | P7C-70 | P7C-27 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.scheduling_messages_and_invitations_cannot_be_deleted_in` | P7C-70 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.series_with_exceptions_invitations_or_online_meetings_must_2` | P7C-70 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.signed_in_there_are_no_calendars_here_yet` | P7C-70 | P7C-78 | カレンダー・予定 | 英語原文一致・呼出し経路未確定 |
| `server.text.that_account_is_not_available_for_mail_repair` | P7C-70 | P7C-77 | アカウント接続・差出人 | 参照元を再調査 |
| `server.text.that_account_is_not_available_for_mail_sync` | P7C-70 | P7C-81 | 同期・処理 | 英語原文一致・呼出し経路未確定 |
| `server.text.the_account_is_no_longer_available` | P7C-70 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.text.the_account_was_not_active` | P7C-70 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.text.the_attempt_did_not_complete` | P7C-70 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.text.the_copies_are_saved_but_the_originals_could` | P7C-70 | P7C-84 | データ移行 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.the_name_can_be_at_most_120_characters` | P7C-70 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.text.the_name_can_t_have_line_breaks_or` | P7C-70 | P7C-64 | 診断・共有サーバー文言 | 共用関数と変換経路を確認 |
| `server.text.the_oauth_client_configuration_was_rejected_by_the` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.the_oauth_client_configuration_was_rejected_by_the_2` | P7C-71 | P7C-82 | セキュリティ・認証 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.the_organizer_cancelled_this_event` | P7C-71 | P7C-79 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.the_provider_authorization_is_no_longer_valid` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.the_provider_authorization_is_no_longer_valid_2` | P7C-71 | P7C-82 | セキュリティ・認証 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.the_provider_requires_consent_again` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.the_provider_requires_consent_again_2` | P7C-71 | P7C-82 | セキュリティ・認証 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.the_rule_has_the_same_action_twice` | P7C-71 | P7C-38 | メールルール | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.the_security_request_expired` | P7C-71 | P7C-82 | セキュリティ・認証 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.the_submitted_verification_was_not_accepted` | P7C-71 | P7C-82 | セキュリティ・認証 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_event_cannot_be_deleted_in_gofer` | P7C-71 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_event_cannot_be_deleted_in_gofer_refresh` | P7C-71 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_event_cannot_be_edited_in_gofer_events` | P7C-71 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_event_cannot_be_edited_in_gofer_refresh` | P7C-71 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_event_has_changed_refresh_the_calendar_before_2` | P7C-71 | P7C-78 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_invitation_has_changes_that_aren_t_in` | P7C-71 | P7C-79 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_provider_must_supply_a_strong_event_version_2` | P7C-71 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_series_cannot_be_safely_deleted_in_gofer` | P7C-71 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_series_timezone_is_not_supported_delete_it` | P7C-71 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_series_uses_floating_times_delete_it_in` | P7C-71 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_series_uses_repeat_settings_that_gofer_cannot_2` | P7C-71 | P7C-80 | カレンダー・予定 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.this_server_is_on_a_private_network_so` | P7C-71 | P7C-16 | アカウント接続・差出人 | 文言・変換パターン上の対象、発生元未確認 |
| `server.text.too_many_attempts_were_made` | P7C-71 | P7C-64 | 診断・共有サーバー文言 | 未特定 |
| `server.text.unable_to_connect_external_sign_in_right_now` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.unable_to_connect_google_sign_in_right_now` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.unable_to_connect_microsoft_sign_in_right_now` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.unable_to_read_the_external_sign_in_removal` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.unable_to_read_the_external_sign_in_request` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.unable_to_read_the_google_sign_in_removal` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.unable_to_read_the_google_sign_in_request` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.unable_to_read_the_microsoft_sign_in_removal` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |
| `server.text.unable_to_read_the_microsoft_sign_in_request` | P7C-71 | P7C-82 | セキュリティ・認証 | 英語原文一致・呼出し経路未確定 |

## translatedの別枠レビュー

translated 116キーは初回翻訳対象・維持率から除外。JSON `translated_review` の `review_assignment` に関連バッチまたは日付・数値の横断品質レビューを割り当てた。日付・数値の共用範囲は地域設定および最終統合で確認する。既存訳・原文／訳文ハッシュの確認と、未翻訳Cの初回翻訳は別に扱う。各工程で既存確定訳を変更する承認を意味しない。

## 検証と残課題

- 自動照合：英語辞書・進捗の未翻訳2,986と台帳の一致、由来の重複・漏れ0、C/Dの完全分割、Cグループおよびバッチの重複・漏れ0、one／otherと確認済み連結文の同一グループを検査。
- 正規 `node scripts/translation-progress.cjs validate`：7,660キー、プレースホルダー、基準版、登録済みハッシュの一致を確認。
- JSONの参照・動的生成候補は静的調査であり、全経路・値・表示条件の完全特定、実機やブラウザでの動作は未確認。個別の未確認事項は各キーの `unresolved` を参照する。
- 対象は正式固定済み。各バッチの確定と最終独立監査の状況は末尾を参照する。


## P7C-01 最終確定

ユーザー承認により固定31キー／28グループをreviewedに確定。初回翻訳 `097f4015dd8de9d36b83627dc1920d705e541eea`、ChatGPT修正 `4eb439d9a5fe2d03eee849d2ca19d14be76683d6`、承認済み最終辞書 `83e957acabcd4dfe63606e730eb561d10014a7fa`、開始時調査HEAD `8346950164f701468bd0852f0455ead58862c5f0`、途中の運用方針更新後・最終確定前の調査HEAD `090abe68220790bccb35139d793b1c4e4458b75e`。確定時の辞書追加変更なし。先行14キーの承認訳との逐語照合はChatGPT側で実施済みとのユーザー報告。Codexは先行14キーの逐語照合を行わず、追加3キーは逐語照合した。

初回から変更14キー／14グループ、維持17キー／14グループ、維持率54.84%／50.00%。由来はユーザー指摘に基づくChatGPT提案6／6（G0007・G0008・G0014・G0015・G0016・G0026）、ChatGPT独立レビュー提案8／8（G0003・G0006・G0009・G0012・G0017・G0018・G0023・G0024）。Codex機能的整合性監査後の追加修正3／3（G0006・G0009・G0018）は既変更対象との重複であり加算しない。G0009はユーザーが表現を調整した。G0002は実機検証時の合意訳を維持。Codexによる固定対象全体の独立した日本語品質再レビューは実施していない。

英語原文と同期停止時のコピー保持の不一致をI18N-048に登録。実機・全経路は未確認。対象31キーの原文・訳文SHA-256を各31件登録し、正規validate・report、進捗スクリプトのテスト、登録済みハッシュ全件（各4705件）を検証した。全体はuntranslated 2955、translated 116、reviewed 4561、intentional_english 28、context_needed 0。P7C-01確定31／2859キー・28／2663グループ、残り2828キー／2635グループ。最終確定時点では次バッチに着手していない。その後、ChatGPTの最終独立監査で承認済み辞書との完全一致、固定対象31キーのみの進捗変更、登録済み原文・訳文SHA-256計9,410件の一致（不一致0件）を確認した。I18N-048の関連実装・テストと標準作業方針も確認済み。研究文書の軽微な記録上の指摘は文書修正で対応する。実機検証および正規スクリプトのChatGPTによる独立実行は未実施。次バッチへの移行可と判定し、ユーザーの開始指示を待つ。

## P7C-02 最終確定

ユーザー・ChatGPTのレビューとユーザー承認を受け、固定50キー／41グループをreviewedに確定。翻訳開始HEAD `6ed73505efac61f9d8d800db83988170d124cf66`、初回翻訳 `c8538bb40f850613499701934de40c2e4333d975`、承認済み辞書 `fbbb6ff15632873bd9f3f1cf9b061f3db3ff6e9c`、開始時調査HEAD `a26d2c905fa0638bf38672886e388ada1b5f4f66`。ChatGPTによる承認済み23グループ／28キーの逐語照合・差分検証はユーザー報告。Codexは承認文の逐語照合を実施せず、固定対象の機能的整合性と変更範囲を確認した。最終確定時の辞書追加変更なし。

初回訳から変更28キー／23グループ、維持22キー／18グループ、維持率44.00%／43.90%。機能理解の難易度が特に高いため、維持率だけで全文参照方式の有効性を判断しない。G0037の集計値とG0064の失敗時状態の誤認は初回翻訳時の実装調査不足。全文参照方式、現行作業分担、固定バッチ構成を維持する。Codexによる固定対象全体の独立した日本語翻訳品質再レビューは未実施。

I18N-049〜052を既存問題と区別して登録。G0029・G0037の集計とGofer Sync説明、完全削除の通信エラー時の件数、ゴミ箱移動時の部分削除・内部失敗、同期設定保存後の解放失敗を扱う。静的確認に限り、実機・全経路・最新上流・上流Issue重複は未確認。G0065の時期は承認訳で扱い、実行時期と失敗時の再試行は後続実機確認に残す。

P7-C累積は81／2859キー・69／2663グループ、残り2778キー／2594グループ。全体はuntranslated 2905、translated 116、reviewed 4611、intentional_english 28、context_needed 0。今回原文・訳文SHA-256を各50件登録し、全登録済み各4755件、計9510件。P7C-03には着手せずChatGPTの最終独立監査を待つ。

### P7C-02 最終独立監査・補足

初回訳からの変更由来は、ユーザー直接提案8キー／7グループ（G0034・G0038・G0041・G0045・G0046・G0050・G0062）、ユーザー指摘に基づくChatGPT提案5キー／4グループ（G0029・G0033・G0043・G0057）、ChatGPT独立レビュー提案15キー／12グループ（G0030・G0031・G0037・G0040・G0044・G0056・G0060・G0061・G0064・G0065・G2340・G2341）、Codex機能的整合性監査による追加修正0。G0029のユーザーによる表現調整は重複計上しない。別枠修正0。

ChatGPT最終独立監査では翻訳確定HEAD `386066801e184481767f3c02256041664192ddf4` と調査確定HEAD `c8848102b356fcce5fb64b1ddc2d72629bc51648` の実リモート一致、承認済み辞書からの追加差分0、固定50キーのみの進捗変更、全登録済み原文・訳文SHA-256計9,510件の独立再計算一致（不一致0）、用語集・ガイドライン・I18N-049〜052の記録を確認した。翻訳・進捗・ハッシュ監査ALL PASS。正規スクリプトのChatGPTによる独立実行、実機・ブラウザー検証は未実施。全体レビュー確定4,639／7,660キー（60.56%）。P7-C累積81キー／69グループ、2／78バッチ完了、初回訳変更42キー／37グループ、維持39キー／32グループ、維持率48.15%／46.38%。次バッチへの移行可と判定し、ユーザーの開始指示を待つ。

## P7C-03 最終確定

ユーザー・ChatGPTのレビューと承認を受け、固定48キー／46グループをreviewedに確定。開始時翻訳HEAD `386066801e184481767f3c02256041664192ddf4`、初回翻訳 `11481913ea9f32d53ff196ac00497b2aac37537e`、ChatGPT反映 `a216d946ade56660fbd0f4843893dd18c40cc225`、開始時調査HEAD `40f2074fa0a27ba9abe4824a46109f1cb9470c40`、承認済み追加修正・用語集 `616477be7e7629d9474ac231ae5208626dc705bf`。ChatGPTによる承認済み11キーの逐語照合・対象外差分・リモート確認はユーザー報告。Codexはその逐語照合を重複実施せず、追加3キーの承認文との照合、対象全体の機能的整合性と変更範囲を確認した。

レビュー時の初回訳からの変更は11キー／10グループ。由来はユーザー直接提案1キー／1グループ（G0092）、ユーザー指摘に基づくChatGPT提案2キー／1グループ（G0089）、ChatGPT独立レビュー8キー／8グループ（G0070・G0072・G0073・G0079・G0083・G0102・G0103・G0111）。G0070のユーザー表現調整は重複計上しない。機能監査による追加修正はG0089の2キー／1グループ、G0079の1キー／1グループで、いずれも既変更対象と重複する。

最終辞書と初回辞書の実差分は10キー／10グループ、維持38キー／36グループ、維持率79.17%／78.26%。G0089の前半キーが追加修正により初回訳に戻ったため、レビュー時点の11キー／10グループ・維持37キー／36グループ（77.08%／78.26%）と最終実績を区別する。P7-C累積は129／2859キー・115／2663グループ、残り2730キー／2548グループ。初回訳からの最終変更52キー／47グループ、維持77キー／68グループ。

G0089は生成テンプレートが前半と動的アカウント名の間に半角空白を出力するため、空白を含む連結例を静的に確認した。G0079の同期完了を断定する英語説明と実装の不一致候補をI18N-053に登録し、承認訳は同期対象と移動条件を示す。実機・全経路・最新上流は未確認。固定対象全体の監査後、新たな未承認修正候補なし。連結文の確認方針と、候補発見後も監査を完了してまとめて報告する方針をガイドライン・研究文書に統合した。

全体はuntranslated 2857、translated 116、reviewed 4659、intentional_english 28、context_needed 0。対象48キーの原文・訳文SHA-256を各48件登録し、登録済み計9,606件を独立再計算して不一致0。正規validate・reportと進捗スクリプトのテストを実施。ブラウザー・実機検証は未実施。P7C-04には着手せず、ChatGPTの最終独立監査を待つ。

### P7C-03 最終独立監査

ChatGPT最終独立監査はALL PASSとユーザーが報告した。承認済み辞書、固定48キーのみの進捗変更、登録済み原文・訳文SHA-256計9,606件の一致を確認済み。初回翻訳の最終維持率はキー79.17%／グループ78.26%。P7C-04はユーザーの開始指示により初回翻訳を開始する。

## P7C-04 最終確定

ユーザー・ChatGPTのレビューと承認を受け、固定50キー／47グループをreviewedに確定。開始時翻訳HEAD `616477be7e7629d9474ac231ae5208626dc705bf`、初回翻訳 `f4ce936af343301171147257257403cee8cbc8e3`、ChatGPT反映 `988ff454b4202cd8145cc098f829c3b23ebcd354`、開始時調査HEAD `957933d3451b466b52cd91b01e0f6020035904cb`、承認済み追加修正・用語集 `8c8bd4bdda27cc4aa80afc48a5270c2e6f4fb300`。ChatGPTによる承認済み11キーの逐語照合・対象外差分・プレースホルダー・リモート確認はユーザー報告。Codexはその逐語照合を重複実施せず、追加2キーの承認文との照合、固定対象全体の機能的整合性と変更範囲を確認した。

レビュー時点の初回訳からの変更は11キー／10グループ、維持39キー／37グループ、暫定維持率78.00%／78.72%。由来はユーザー指摘に基づくChatGPT提案3キー／3グループ（G0124・G0125・G0134）、ChatGPT独立レビュー8キー／7グループ（G0117・G0119・G0139・G2331・G2339・G2342・G2364）。機能的整合性監査による追加修正はG2339・G2331の2キー／2グループで既変更対象と重複する。G2339が初回訳に戻ったため、最終辞書と初回辞書の実差分は10キー／9グループ、維持40キー／38グループ、最終維持率80.00%／80.85%。

G0117はCardDAVのアドレス帳ホームURLの取得条件、G0124・G0125は認証情報を扱う機能が利用できない条件、G0134はメール受信側の認証情報の共用を静的に確認。G0137・G0145の同期条件をI18N-049に追記し、G2353の設定保存後の処理開始失敗をI18N-054、G2339の接続前を含む一覧取得失敗をI18N-055、G2331の共用エラーと再試行操作の不一致をI18N-056に登録した。実機再現、各問題の全影響範囲、最新上流、上流Issue重複は未確認。英語辞書・製品コードは変更しない。

P7-C累積は179／2859キー・162／2663グループ、残り2680キー／2501グループ。初回訳からの最終変更62キー／56グループ、維持117キー／106グループ。全体はuntranslated 2807、translated 116、reviewed 4709、intentional_english 28、context_needed 0。対象50キーの原文・訳文SHA-256を各50件登録し、全登録済み計9,706件の独立再計算は不一致0。正規validate・reportと進捗スクリプトのテストを実施。ブラウザー・実機検証は未実施。P7C-05には着手せず、ChatGPTの最終独立監査を待つ。


## P7C-05 機能的整合性監査（当時の記録）

承認済み辞書HEAD 6bf6cf0724f5b8babc03b1f6754a0dd21b483bd2を同期し、固定48キー／37グループ全体を静的に監査。G0150は未振り分けへの戻し、G0152・G0156はピル全文を動的値に渡す。既存判定は指定保存場所に限る。書き込み結果はoperation ID単位で、再試行待ちと初回実行待ち等が同じ結果に含まれる。G2471の生成元はcontactImportStoppedと確認。

I18N-057〜060を問題候補として登録。当時はG0179・G0181・G2471の判断候補についてレビュー待ちで、進捗・確定ハッシュ・辞書は変更しなかった。その後の承認・確定は次節を参照。実機再現・最新上流・上流Issue重複は未確認。


## P7C-05 最終確定

ユーザー・ChatGPTレビューと追加修正の承認を受け、固定48キー／37グループをreviewedに確定。初回翻訳 6e801a2391d388517d984b9a51492b41988e7e57、承認済みレビュー反映 6bf6cf0724f5b8babc03b1f6754a0dd21b483bd2、承認済み追加修正 b7c423d0682ca88ea07b55aa5e99a65abd8dc66b、監査記録 fb59df47fb90bf3131a73172dfcac484ba1e221b。承認済み辞書の追加変更なし。ChatGPTの承認訳逐語照合・対象外差分・固定対象・プレースホルダー・リモートHEAD／Blob検証ALL PASSはユーザー報告。Codexは追加5キーの機能的整合性と変更範囲を確認し、承認訳との逐語照合は重複実施しない。

ユーザー直接提案8キー／6グループ、ChatGPT独立レビュー6キー／4グループ、機能監査による追加修正5キー／3グループ。既変更対象との重複3キー／2グループ（G0179・G0181）。初回辞書からの実差分は16キー／11グループ、維持32キー／26グループ、維持率66.67%／70.27%。Codexによる独立した日本語品質再レビューは未実施。

P7-C累積は227／2859キー・199／2663グループ、残り2632キー／2464グループ。累積の初回訳からの変更78キー／67グループ、維持149キー／132グループ。全体はuntranslated 2759、translated 116、reviewed 4757、intentional_english 28、context_needed 0。今回48キーの原文・訳文ハッシュを各48件登録し、全登録済み9802件を独立再計算して不一致0。正規validate・report、進捗スクリプトのテストを実施。

I18N-057〜060についてChatGPTによる静的実装・台帳確認をユーザーが報告し、承認済み訳の対応を記録。実機再現、全経路、最新上流、上流Issue／PR重複は未確認。ブラウザー・実機検証は未実施。連絡先一覧の選択・フィルター、インポートの保存・書き込み結果と進捗、未完了・中断時表示、表示幅・折返しを後続で確認する。最終独立監査の結果は未確認。P7C-06は新たなユーザー指示により初回翻訳を開始する。

### P7C-05 確定記録の照合

Codexが初回辞書と承認済み追加修正の実差分を照合し、16キー／11グループ、追加修正5キー／3グループ、うち既変更3キー／2グループを確認。固定48キーはすべてreviewedで、正規reportの全体集計は上記と一致し、validateは登録済みハッシュの不一致を検出しなかった。P7C-01〜05の確定用語・条件は翻訳ブランチの正本用語集に記録され、P7C-01の関連方針は連絡先同期の既存節にある。I18N-060の旧承認状態と本書の古い工程状態は文書上の不整合として修正。最終独立監査を実施したことやその結果は推定しない。

## P7C-06 初回翻訳（当時の記録）

ユーザーの開始指示により固定50キー／48グループを初回翻訳。翻訳コミット `5ccd34a9`。同期先で削除されたGofer Sync有効連絡先の要対応状態と候補値の競合確認、別の独立した連絡先を作る複製を区別した。一括選択は解決ダイアログに表示された連絡先が対象で、一覧は最大500件。連絡先を残す場合は削除元を除き、メインの保存場所が削除された場合は新たな保存場所を選ぶ。LastSeenAtはメール観測の最新値、作成・更新は連絡先の日時。画像選択時の種類とサイズ、保存時の形式・内容検証を静的に確認した。当時は対象外・確定訳・進捗・ハッシュを変更せず、レビューを待った。ブラウザー・実機検証は未実施。

## P7C-06 最終確定

ユーザー・ChatGPTレビューと追加修正の承認を受け、固定50キー／48グループをreviewedに確定。初回翻訳 `5ccd34a9`、承認済みレビュー反映 `71034fef`、追加修正・正本用語集 `c22b4e6b6a9243381339fa667b8347d5abed0151`、確定作業開始時の調査HEAD `3e129f8b04bd35e4bd75598fe3895bc3d9cc84f2`。承認済み追加修正はG0202・G0224・G0226。既存確定訳 `js.contacts.unresolved.kept_count.one`・`other` は別枠で「連絡先を{count}件残しました」に修正し、reviewedと原文ハッシュを維持した。

変更由来はユーザー直接提案2キー／2グループ（G0214・G0215）、ユーザー指摘に基づくChatGPT提案1／1（G0199）、ChatGPT独立レビュー7／7（G0198・G0200・G0201・G0202・G0208・G0210・G0219）、機能的整合性監査後の追加修正3／3（G0202・G0224・G0226）。G0202の1／1は既変更対象との重複。初回辞書との実差分は12キー／12グループ、維持38キー／36グループ、維持率76.00%／75.00%。別枠2キーは集計に含めない。Codexによる独立した日本語品質再レビューは実施していない。

G0202は要対応解除・同期対象の変更と同期処理の登録・再開・成功を区別。G0224・G0226は共用テンプレートが項目名の後に半角空白を挿入し、連絡先用説明を続けることを静的確認した。連結例は「テキスト項目 ：どちらの行の先頭または末尾にも配置できます。」および「アイコンのみの項目 ：プロフィール画像の位置と各行の末尾にのみ配置できます。…」。両キーの直接使用は連絡先用テンプレートとその生成物のみ。メール用は別キーで変更しない。G0220の原文と上限判定をI18N-061、残す処理後の同期登録結果をI18N-062に登録。ChatGPTによるI18N-062サーバー側の独立確認は未実施。

P7-C累積は277／2859キー・247／2663グループ、残り2582キー／2416グループ、6／78バッチ。初回訳から累積変更90キー／79グループ、維持187キー／168グループ。全体はuntranslated 2709、translated 116、reviewed 4807、intentional_english 28、context_needed 0、レビュー確定4835／7660。正規スクリプトで50キーの原文・訳文ハッシュを新規登録し、別枠2キーの訳文ハッシュを更新。全登録済み原文・訳文各4951件、計9902件を独立再計算し不一致0。正規validate・report、進捗スクリプトのテストを実施。P7C-05のI18N-060旧承認状態と本書の旧工程状態は前回文書修正済みで、最終独立監査の結果は未確認のまま維持する。

実機再現、表示幅・折返し、各問題の全影響範囲、最新上流および上流Issue／PRとの重複は未確認。ブラウザー・実機検証は未実施。当時はP7C-07に着手せず、ChatGPTの最終独立監査を待っていた。

### P7C-06 最終独立監査結果

ChatGPTの最終独立監査は、翻訳・進捗・ハッシュ・文書監査がALL PASS（ユーザー報告）。I18N-061はCodexとChatGPTが双方独立に静的確認した。I18N-062はCodexがサーバー側を静的確認し、ChatGPTはJavaScript側を独立確認したが、ChatGPTによるサーバー側の独立確認は未実施。

共用テンプレート本体のChatGPT独立確認、ChatGPT側での正規検証スクリプトの独立実行、ブラウザー・実機検証は未実施。上記はP7C-06の監査結果であり、P7C-05の最終独立監査結果は引き続き未確認。P7C-07の翻訳には着手していない。

## P7C-07 機能的整合性監査・最終確定

ユーザー・ChatGPTレビューと承認を受け、固定48キー／47グループをreviewedに確定。初回翻訳 `1f5a622f82f757add84cedd18aba3e0604310bf2`、承認済み辞書 `bd6258aa6c3b26f9213657350acf568f28e94108`、辞書Blob `2e0dae1aa5c7e879f1e908fa02f8e581f677082b`、開始時調査HEAD `a99542daa451ba4a26111211e827dfc1cdc38738`。承認済み11キーの逐語照合・全キー集合・重複・プレースホルダー・変更範囲・リモートHEAD／BlobのChatGPTによる検証はユーザー報告。Codexは逐語照合を重複実施せず、固定対象全体の機能的整合性と変更範囲を確認した。承認済み辞書を変更していない。

初回訳からの変更は11キー／11グループ、維持37キー／36グループ、維持率77.08%／76.60%。変更由来はユーザー直接提案2キー／2グループ、ユーザー指摘に基づくChatGPT提案1キー／1グループ、ChatGPT独立レビュー8キー／8グループ（ユーザー報告）。読点整理は既存ガイドラインの適用で新規規範変更ではない。監査で確定用語の適用漏れ、既存訳との不整合、実装文脈の誤認、規範文書の参照漏れに基づく新たな修正候補は確認しなかった。文書整理に起因する明確な品質低下は現段階では確認されていない。維持率のみで品質低下を判定しない。

G0243は削除済みを除いたプロバイダーのカード数とプロバイダー・アカウント・アドレス帳の組合せ数を区別する。関連する既存見出しの条件不一致をI18N-063に登録し、既存確定訳は変更しない。G0267は移動先への書き込み成功後に元を接続先からも削除する順序、G0271はメモ欄、G0276〜0278はメイン・追加項目・取得元履歴を静的確認した。G0261はI18N-055の取得失敗と整合し、G0265の同期中とG0272の保存後の削除失敗を完了状態と区別した。I18N-053も確認した。実機・ブラウザー検証は未実施。

P7-C累積325／2859キー・294／2663グループ、7／78バッチ。初回訳から累積変更101キー／90グループ、維持224キー／204グループ。全体はuntranslated 2661、translated 116、reviewed 4855、intentional_english 28、context_needed 0、レビュー確定4883／7660。対象48キーの原文・訳文ハッシュを新規登録し、正規validate・reportと進捗スクリプトのテストを実施。登録済み原文・訳文各4999件、計9998件の独立再計算は不一致0。最終独立監査は未実施で、P7C-08には着手しない。

### P7C-07 最終独立監査結果

ChatGPTの最終独立監査はALL PASS（ユーザー報告）。

## P7C-08 機能的整合性監査・最終確定

ユーザー・ChatGPTのレビューと承認を受け、固定44キー／42グループをreviewedに確定。初回翻訳 `1c120ff5e9d3a2de00ca745a69485fecc10a6cf4`、用語集更新 `50d581e13a29facf35a6dea34de59732beeddbd6`、承認済み辞書 `cbe396b008d2b7cff5c6a7c954629e3aa219e4cc`、辞書Blob `f8a007eba405250caf281cf1cddc2e322427fad1`、開始時調査HEAD `fc8e528c1bc043cb1def545de14b30fecbcfb9d9`。ChatGPTによる承認訳逐語照合・固定対象・英日キー集合・変更キーのプレースホルダー・リモート反映後全文照合PASSはユーザー報告。Codexは逐語照合を重複せず固定対象全体の機能的整合性と実差分を確認し、承認済み辞書を変更していない。

初回訳から変更13キー／12グループ、維持31キー／30グループ、維持率70.45%／71.43%。ユーザー直接提案1キー／1グループ（G0310）、ユーザー指摘に基づくChatGPT提案3／3（G0288・G0292・G0315）、ChatGPT独立レビュー9／8（G0281・G0282・G0283・G0293・G0298・G0311・G0313・G0318）。別枠修正0。Codexによる独立した日本語品質再レビューは未実施。

G0282・G0283・G0293は値の取得元ラベルの重複排除後の件数と連結、G0288は対象項目に複数の異なる値がない条件、G0292は2段階の進行表示、G0311は削除後の自動登録禁止、G0315は差出人とTo・Cc・Bccの宛先を確認。G0301の書き込み中表示と判定の不一致をI18N-064、G0307・G0318の個別解除範囲をI18N-065、G0288の原文と判定条件の不一致をI18N-066に登録した。実機再現・全経路・最新上流・上流Issue／PRとの重複は未確認。承認済み訳と機能の整合に関する未承認の追加修正候補は確認しなかった。

「ローカルのアドレス帳」は承認済みの正本用語集に従い、既存確定訳 `settings.contacts.local_title` は変更しない。アドレス帳・連絡先の既存訳は最終段階の横断監査で調査する。初回訳のG0310における用語表記は今回の承認済み用語変更で修正された。その他の規範参照漏れ・確定用語の適用漏れ・実装文脈の誤認に基づく新たな修正候補は監査で確認しなかった。文書整理に起因する明確な品質低下は現段階では確認されず、維持率だけで判定しない。ブラウザー・実機検証は未実施。

P7-C累積369／2859キー・336／2663グループ、8／78バッチ。累積維持255キー／234グループ、維持率69.11%／69.64%。全体はuntranslated 2617、translated 116、reviewed 4899、intentional_english 28、context_needed 0、レビュー確定4927／7660。正規validate・report、進捗スクリプトのテストを実施し、登録済み原文・訳文各5043件、計10086件を独立照合して不一致0。最終独立監査を待ち、P7C-09には着手しない。

### P7C-08 最終独立監査結果

ChatGPTの最終独立監査はALL PASS（ユーザー報告）。ChatGPT側の正規検証スクリプトの独立実行、ブラウザー・実機検証、I18N-064〜066の全関連実装経路の独立再調査は未実施であり、実施済み監査とは区別する。

## P7C-09 機能的整合性監査・最終確定

初回翻訳 `52d513967fc1990bc9f4ceb949a150a3649d34e3`、承認済み辞書 `3a0c84a319ade165a6b76c69d784af432adb2626`、辞書Blob `949856f29e46ca488fc97587e8e18977520a405c`、開始時調査HEAD `ea2de49485a9ca9d4f163c4c27a8645c2eb1090d`。承認済み辞書は変更せず、固定50キー／48グループを監査・reviewedに確定した。初回訳から8キー／8グループ変更、42キー／40グループ維持、維持率84.00%／83.33%。ユーザー直接提案G0345・G0353、ユーザー指摘に基づくChatGPT提案G0352、ChatGPT独立レビューG0322・G0342・G0346・G0351・G0359。別枠修正なし。

コピー後に移動元をゴミ箱へ移す／完全削除する順序と、Message-ID重複も保存済みとみなして移動元の削除対象になる条件を確認。G0329・G0334は開始時の対象数、G0338は新規コピー数を使い、結果表示の不一致候補をI18N-067に記録した。I18N-034の中止要求とは別問題。G0345の同一エラーの原因混在はI18N-009、G2362・G2393の文書表示未翻訳はI18N-013に追記。G2382・G2383でフォルダー検索失敗も不存在と同じ表示になる候補をI18N-068に記録した。

G0350・G0355・G0356は用途名、G0351・G0353は実際のフォルダー名を挿入する。保存・作成後の同期要求はパネル描画後に発行され、承認訳は開始・完了を断定しない。G0342・G0343・G0345の通常ハンドラーは別キーを直接返し、変換キーへの別経路は未確定。G2489・G2490の動的パターンと生成元を確認。承認済み訳への未承認修正候補は確認しなかった。実機、全経路、最新上流、上流Issue／PR重複は未確認。

P7C-09の初回作業では、正当な停止条件がないのに途中終了した。これは作業継続規則に反した作業遂行上の問題であり、規範文書の不足や翻訳品質の低下を意味しない。その後の指示で残作業を完了した。

P7-C累積419／2859キー・384／2663グループ、9／78バッチ。累積維持297キー／274グループ、維持率70.88%／71.35%。全体はuntranslated 2567、translated 116、reviewed 4949、intentional_english 28、context_needed 0、レビュー確定4977／7660。正規validate・report、進捗スクリプトのテストを実施。登録済み原文・訳文各5093件、計10186件の独立再計算は不一致0。P7C-10には着手せず、ChatGPTの最終独立監査を待つ。

### P7C-09 ChatGPT最終独立監査結果

ChatGPTは実リモートの両HEAD・辞書Blob、固定50キーのreviewed登録、進捗の既存エントリーとメタデータ、英日キー集合、プレースホルダー・空値、初回訳との差分、変更ファイル、用語集と研究文書・問題管理台帳を確認し、実施済みの独立監査項目はすべてPASSと報告した。ChatGPT側での登録済みSHA-256全10186件の独立再計算、正規検証スクリプト・自動テストの独立実行、問題候補の全関連実装経路の独立再調査、ブラウザー・実機検証は未実施。Codexの検証実績とは区別する。

## P7C-10 機能的整合性監査・最終確定

初回翻訳 `6997c28c604977d8bbcf978608f0772f684cb3a9`、初回辞書Blob `f5d98413adfce708366cfffbe3e042aad985d565`、開始時調査HEAD `994871e6ff423791e022f15fc00d34c413254826`。ChatGPT側の辞書反映工程が完了しなかったため、今回に限りユーザー指示でCodexが承認済み11キーを反映した。承認済み辞書Blob `84880b34d4a6345e182e813159487a3d1670ef56` を逐語・差分照合し、最終確定時に辞書を追加変更しない。固定35キー／34グループをreviewedに確定。

初回訳からの変更11キー／11グループ、維持24キー／23グループ、維持率68.57%／67.65%。ユーザー直接提案G0387・G0393、ユーザー指摘に基づくChatGPT提案G0370・G0376・G0378・G0379、ChatGPT独立レビューG0366・G0367・G0374・G0382・G0385。G0374はユーザーによる表現調整を含む。Codexによる固定対象全体の独立した日本語品質再レビューは行っていない。

メールリンクの登録要求・ブラウザーの承認・リンク経由の確認、作成形式・閲覧時の配色、下書きの作成・既存下書きの更新を区別。共通署名のアカウント別割り当てと差出人情報の専用署名による優先、HTMLソースからビジュアル編集への切替時・保存時のサニタイズを静的に確認した。整理前正本L140には、安全でないタグは署名のプレビュー時にも除去されるとある。今回の用語集再編に伴う補足で、プレビューの再検証は未実施。G0387の `*.` はホスト名・ドメイン名の先頭に付ける形式。通常の許可リスト追加ハンドラーは種類別の別キーに置き換え、共用変換キーへの他の到達経路は未確定。問題として登録すべき具体的な不一致は確認せず、新規登録・既存項目更新は不要と判断した。

G0388はGmail以外とトークンプロバイダーがnilの場合のエラー共用をI18N-069に登録。Gmailアカウントでnilとなる実際の到達条件、表示経路、実機再現、全影響範囲、ChatGPT独立確認、最新上流と既存Issue／PRの重複は未確認。承認済み訳の追加修正候補は確認しなかった。

Codexの初回翻訳工程ではP7C-09に続き、正当な停止条件のない途中終了が再発した。ChatGPT側でも規範文書の分割参照および辞書反映工程の途中終了が繰り返され、作業規則と翻訳ガイドラインの全文、正本用語集の分割参照、固定バッチの抽出を行ったが、辞書反映・Commit・反映後検証は完遂していない。これらは作業遂行上の問題であり、翻訳品質や規範文書の参照方式の評価とは区別する。今回の最終確定指示に関する行き違いは、この途中終了とは区別する。恒久的な担当分担・規範文書は変更しない。

P7-C累積454／2859キー・418／2663グループ、10／78バッチ。累積維持321キー／297グループ、維持率70.70%／71.05%。全体はuntranslated 2532、translated 116、reviewed 4984、intentional_english 28、context_needed 0、レビュー確定5012／7660キー。正規validate・report、進捗スクリプトのテストを実施。固定35キーのみの進捗変更と、登録済み原文・訳文各5128件、計10256件の独立再計算で不一致0を確認した。ブラウザー・実機検証は未実施。P7C-11には着手せず、ChatGPTの最終独立監査を待つ。

### P7C-10 ChatGPT最終独立監査と担当分担改定

ChatGPTによる実施済み独立監査項目はALL PASS、確定を妨げる不整合や追加修正はなし。GitHubから取得したデータで両実リモートHEAD、基準からのコミット関係・変更5ファイル、辞書Blob、承認済み11キーの逐語一致と初回訳との差分11キー／11グループ、対象外の辞書変更0、英日各7660キーの集合・空値・非文字列・プレースホルダー、固定35キーのreviewed、対象外進捗変更0、既存エントリーの削除・その他の属性変更なし、全体進捗、用語集差分、研究文書・作業遂行問題の記録、I18N-069の内容と未確認事項を確認した。

ChatGPT側では登録済みSHA-256全10256件の独立再計算、正規検証スクリプト・自動テストの独立実行、JSON重複キーの独立検査、I18N-069の全関連実装経路の独立再調査、ブラウザー・実機検証は未実施。規範文書の参照完了状況と確定差分の独立確認は別であり、Codexの検証実績と混同しない。

ユーザー承認によりP7C-11以降は段階別承認方式に恒久的に復帰する。辞書変更と確定文書・進捗管理をCodexが担当し、ChatGPTは翻訳レビューと最終確定前後の独立監査を担当する。直接反映方式は利用枠と効率を目的としたが、P7C-10でChatGPT側の途中終了が繰り返されたため、作業遂行と工程管理の確実性を優先した。翻訳品質の低下を理由とせず、作業遂行の問題と分けて評価する。詳細は [JA_WORKFLOW.md](JA_WORKFLOW.md#codexchatgptの標準作業分担) を参照する。

今回の文書改定でもCodexが正当な停止条件なく途中終了し、ユーザーの再指示で継続した。P7C-10最終確定指示の行き違いは、このような途中終了とは区別する。規範文書不足や翻訳品質の低下とは扱わない。

### 担当分担改定のChatGPT独立監査

ユーザー報告によると、調査コミット `59d7839b2e7b90da72810698d4ab9e8d5af64662`、翻訳HEAD `1a62be69689f24cdaca82dc19ba0fa94cee09323`、日本語辞書Blob `84880b34d4a6345e182e813159487a3d1670ef56` を対象とした実施済み独立監査はALL PASSで、追加修正は不要。変更は `JA_WORKFLOW.md`、`JA_TRANSLATION_GUIDELINES.md`、`JA_LOCALIZATION.md`、本書の4文書に限定され、実リモートの両HEADと基準コミットとの関係、6工程と承認・独立監査の境界、旧方式の現行規則からの除去、参照先と歴史的記録を確認した。辞書・進捗・固定対象JSONのBlobは改定前後で一致し、正本用語集・製品コードに変更はない。翻訳品質基準・全文参照方式・固定バッチ構成は維持され、改定の目的は作業遂行の安定性と工程管理の確実性である。

ChatGPT側の正規検証スクリプト実行、登録済み原文・訳文各5128件のSHA-256再計算、`git diff --check`、ローカルworktree確認、リポジトリ全体の関連文書の網羅的再調査は未実施。Codexの実績と区別する。この監査はP7C-11工程4とは別である。

## P7C-11 最終確定

固定10キー／10グループをreviewedに確定。初回翻訳 `256ce34e233316cac0fa3a7bc7a918b6b9d7b436`、承認訳反映 `fa4c00e70fec4e2be4b0abe8a30ec785718b8a4b`、承認済み辞書Blob `c792be7616c219e45ac7ac6a6e5136143d460eb2`、開始時調査HEAD `59d7839b2e7b90da72810698d4ab9e8d5af64662`。確定時に辞書は変更しない。初回訳からの変更はユーザー直接提案G0400・G0401・G0402の3キー／3グループ、維持7キー／7グループ、維持率70.00%／70.00%。受信者視点を考慮した用語適用条件の改善であり、誤訳訂正ではない。機能的整合性監査による追加修正、保留、別枠修正、意図的な英語維持は各0。

主催者宛ての回答メール本文には「回答」を用い、本人の操作・状態の「返答」、通常メールの「返信」と区別する。参加・欠席・未定の回答と他の参加者の状態表示、予定全体の取消と招待対象からの除外、予定名が空の場合の代替「予定」を正本用語集に統合。`calendar_notification.go` と `user_calendar_notification.go` は新規招待と変更通知に同じ招待キーを使う。これは原文・実装側の共用仕様であり、現時点で具体的な不一致を確認していないため、問題管理台帳への新規登録・既存項目更新は不要と判断した。I18N-019・020は別の未翻訳経路として維持する。実際のメール送受信・表示、全到達条件と最新上流は未確認。

工程4のChatGPT独立監査は実施済み項目ALL PASS（ユーザー報告）。実リモートHEAD、辞書Blob、承認済み3キーの逐語一致、対象外変更なし、英日各7660キーの集合・空値・非文字列・プレースホルダー、進捗と固定対象JSONの未変更、既存確定用語との整合を確認。ChatGPT側では規範文書全文参照の残り、動的回答メール生成元の独立再調査、登録済みハッシュ全件再計算、正規スクリプトの独立実行、ローカルworktree・実機検証は未実施。Codexの実績と区別する。

P7-C累積464／2859キー・428／2663グループ、11／78バッチ。累積初回訳維持328キー／304グループ。全体はuntranslated 2522、translated 116、reviewed 4994、intentional_english 28、context_needed 0、レビュー確定5022／7660。正規validate・reportと進捗スクリプトのテストを実施し、固定10キーだけの進捗変更と全登録済み原文・訳文各5138件、計10276件を独立再計算して不一致0を確認。ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待ち、P7C-12には着手しない。

### P7C-11 工程6の最終独立監査

ユーザー報告によるとChatGPTの実施済み独立監査はALL PASS、追加修正不要。監査基準は翻訳HEAD `8fdeebff941a2bb0f7a735c175bab1a0f3a25fe3`、調査HEAD `589ba5fce38a7f0b465655722c5540bcd7d71826`、辞書Blob `c792be7616c219e45ac7ac6a6e5136143d460eb2`、進捗Blob `45f2be5325187dd33a183c5395b4279b0f3955eb`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`。実リモート両HEAD、確定時の辞書不変、初回差分3キー／3グループ、固定10キーのreviewedと対象外進捗・メタデータ、英日各7660キーの集合・空値・非文字列・プレースホルダー、固定対象、用語集・研究文書と承認された4文書の変更範囲、全体進捗、P7-Cの11バッチ・464キー／428グループを確認。登録済み原文・訳文各5138件のSHA-256も独立再計算し不一致0。レビュー確定5022／7660（65.56%）、初回維持率70.00%／70.00%、P7-C累積維持率は328／464＝70.69%、304／428＝71.03%。

ChatGPT側で正規validate・reportと自動テスト、JSON重複キー検査、規範文書全文参照の残り、動的回答メール生成元ソースの独立再調査、ローカルworktree・ブラウザー・実機確認は未実施。規範文書は取得結果の出力上限による切詰めで全文参照未完了、動的経路は固定対象台帳とCodex報告に基づく。正規検証・自動テスト・全ハッシュ再計算、worktreeのクリーン状態と両ブランチPushはCodexの実績であり、ChatGPTの独立実行と区別する。この工程6は前記の工程4および担当分担改定の独立監査とは別である。

## P7C-12 最終確定

固定48キー／47グループをreviewedに確定。初回翻訳 `aca9e7650bf02b2c5a0bc37f7cc729c9b1f5fcff`、承認訳反映 `265c4547ad4aa86287069350acfc2a5e1c4097e5`、辞書Blob `aec2f4235eb504e7f5f1ba1e4cfe70d55aed2470`、開始時調査HEAD `589ba5fce38a7f0b465655722c5540bcd7d71826`。確定時の辞書変更なし。初回から変更16キー／15グループ、維持32キー／32グループ、維持率66.67%／68.09%。由来はユーザー直接提案3キー／2グループ（G0431の2キー・G0438）、ユーザー指摘に基づくChatGPT提案2／2（G0437・G2329）、ChatGPT独立レビュー11／11（G0405・G0410・G0414・G0424・G0427・G0428・G0429・G0441・G0442・G0447・G2531）、Codex機能監査による追加修正0。変更は日本語表現、対象明確化、用語適用、句読点、敬語の調整を含み、すべてを機能的誤訳訂正と扱わない。

G0431は前半 `Gmail「`、strong要素内のメールアドレス、後半 `」のフォルダー一覧を再取得し、メタデータを再確認します。メールボックスが大きい場合は時間がかかることがあります。` を連結。修飾語を前半へ移し、空文字列・キー統合・実装変更なしで自然な日本語を実現した。単一プレースホルダーキーは強調表示の維持を含めた任意の実装改善候補であり、台帳登録しない。G0437・G2329は一般的なUIとして十分丁寧で簡潔な表現であり、既存ガイドラインで説明できるため改定不要。

G0404の削除意図保存後の起動失敗、G0406の旧経路のblob削除失敗、G0441のアドレス帳表示条件を各々I18N-070・071・072に静的問題候補として登録。実機再現・全到達条件・最新上流・上流Issue／PR重複は未確認。承認訳は維持する。

工程4のChatGPT実施済み独立確認はALL PASS（ユーザー報告）。両実リモートHEAD、初回・承認辞書・進捗・固定対象のBlob、工程1〜3の変更ファイル、承認16キー逐語一致、実差分16キー／15グループと対象外変更なし、固定48キー／47グループとuntranslated維持、英日各7660キーの集合・空値・非文字列・プレースホルダー、G0405・0406のクライアント通知条件、G0431の連結順・強調、G0437・0438の分岐、G2329の同時削除上限と再試行条件を確認した。追加修正は不要。

ChatGPT側では規範文書全文参照の残り、固定全48キーの参照元ソース独立再調査、登録済み全10276件のSHA-256再計算、JSON重複検査、正規validate・report・自動テストの独立実行、ローカルworktree、ブラウザー・実機検証は未実施。Codex工程3では承認16キーの逐語照合、実差分と固定32キーの維持、対象外変更なし、正規validate・report・進捗スクリプトのテスト、登録済み原文・訳文各5138件の再計算不一致0、両HEAD・worktreeを確認した。

P7-C累積512／2859キー・475／2663グループ、12／78バッチ、初回訳維持360キー／336グループ、維持率70.31%／70.74%。全体はreviewed 5042、intentional_english 28、translated 116、untranslated 2474、context_needed 0、レビュー確定5070／7660（66.19%）。確定対象48キーだけの進捗変更、正規validate・report・進捗スクリプトのテストを確認し、登録済み原文・訳文各5186件、計10372件を独立再計算して不一致0。工程6の最終独立監査を待ち、P7C-13には着手しない。

### P7C-12 工程6の最終独立監査

ChatGPTの実施済み独立監査はALL PASS、承認訳への追加修正不要。監査基準は翻訳HEAD `41959d381e951e976e483377979ca93431c62337`、調査HEAD `8dc695a7349051c79d1df57e788d1fa15ab7b1c8`、辞書Blob `aec2f4235eb504e7f5f1ba1e4cfe70d55aed2470`、進捗Blob `f4c54ace4c9df4518eb636f33d3c04b2beeb77c1`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`。実リモート両HEAD、承認済み辞書不変、初回辞書からの実差分16キー／15グループと対象外変更なし、固定48キー／47グループのreviewed登録、対象外進捗・既存エントリー・メタデータの維持、英日各7660キーの集合・空値・非文字列・名前付きプレースホルダー、固定対象JSON、確定時の変更範囲5ファイル、正本用語集・問題管理台帳I18N-070〜072・研究文書の更新内容、P7C-11工程6の記録を独立確認した。登録済み原文・訳文各5186件、計10372件のSHA-256は登録件数を独立確認した。全件独立再計算は未実施であり、不一致0はCodexの検証実績。全体レビュー確定5070／7660（66.19%）、P7-C確定512キー／475グループ／12バッチ、初回維持率66.67%／68.09%、累積維持360キー／336グループ（70.31%／70.74%）。

正規validate・report、進捗スクリプトの自動テスト、全登録済みハッシュ再計算、両worktreeのクリーン状態、Commit／PushはCodexの検証実績。ChatGPT側の登録済みSHA-256全10372件の独立再計算、正規スクリプト・自動テストの独立実行、JSON重複キーの独立検査、規範文書全文参照の残り、固定全48キーの参照元ソースコードの独立再調査、ローカルworktree、ブラウザー・実機検証は未実施。工程4の重点実装確認は前記の記録と区別する。

最終監査結果の直接記録方式をユーザーが承認した。書き込み開始前に既存の記録コミット `88da7f03835a31bfa0287ec4f664e2f37417ecd6` を検出し、工程5完了時からの差分が本書の監査記録のみであることを確認した。既存記録のSHA-256独立再計算に関する誤記を実際の監査報告に合わせて訂正し、重複追記を避けた。今回の明示承認に基づき、[現行作業規則](JA_WORKFLOW.md) に工程6の直接記録方式を統合する。辞書・進捗・固定対象・用語集・問題管理台帳は変更せず、P7C-13には着手しない。記録コミット後の実リモートHEAD・変更範囲・記録内容の確認は作業報告で示す。

## P7C-13 工程4と条件付き最終確定

工程4はユーザー報告によればChatGPTが実リモートの辞書・進捗を工程1と比較し、承認23キー、変更集合、残り21キー、対象外辞書・進捗・メタデータと固定44キーのtranslated状態を独立確認し、実施済み項目はALL PASS。ChatGPT側の規範文書全文参照の残り、実装ソースの独立再調査、登録ハッシュの独立再計算は未完了であり、Codexの検証とは区別する。

ユーザーは今回限り、工程3で検出したG0465の承認済み追加修正と影響範囲の検証通過後、工程5へ直接進むことを承認した。恒久的な作業規則変更ではない。G0465はプロバイダーの設定情報によるOAuth2対応の提示とし、認証成功とは区別する。固定44キー／44グループをreviewedに登録。初回訳からの実差分23キー／23グループ、維持21キー／21グループ、維持率47.73%／47.73%。変更由来はユーザー直接0、ユーザー指摘に基づくChatGPT提案10、ChatGPT独立レビュー13、Codex機能監査による追加修正1（G0465、既変更対象と重複）。G0465を二重計上しない。I18N-073・074はOAuth権限説明と要求scopeの不一致候補として登録した。工程6のChatGPT最終独立監査を待ち、P7C-14には着手しない。

Codexは固定対象のみの進捗変更、登録済み原文・訳文各5230件、計10460件のSHA-256を再計算し不一致0、正規validate・reportおよび進捗スクリプトの自動テストを確認した。P7-C確定556／2859キー、519／2663グループ、13／78バッチ。全体はreviewed 5086、intentional_english 28、translated 116、untranslated 2430、context_needed 0、レビュー確定5114／7660。ブラウザー・実機確認は未実施。

### P7C-13 工程6の最終独立監査

ChatGPTの実施済み独立監査はALL PASS、追加翻訳修正不要。監査基準は翻訳HEAD `e3acc31f7a603f479315ff246d1d7c39c0ff27c6`、調査HEAD `bab7960dcff69d8345ca9fa4cc244932f75bc994`、辞書Blob `0f303f073ba30b36a8f517328ef1c5dbda867d67`、進捗Blob `11c92d9e16cbe073c1d4e7ff87586457a0299dc7`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`。実リモート両HEAD、最終確定時の辞書変更がG0465のみで追加承認訳と逐語一致、残り43キーおよび固定対象外の辞書値維持、初回辞書からの実差分23キー／23グループ、固定44キーのreviewed登録、対象外進捗・メタデータの維持、英日各7660キーの集合一致・空値・非文字列・名前付きプレースホルダー、固定対象JSONの維持、正本用語集・I18N-073・074・研究文書の更新差分、最終確定時の変更範囲6ファイルを独立確認した。登録済み原文・訳文各5230件、計10460件のSHA-256は登録件数を確認した。全体レビュー確定5114／7660（66.76%）、P7-C確定556キー／519グループ／13バッチ、初回訳維持21キー／21グループ（47.73%）、前バッチ累積記録に基づく累積維持381キー／357グループ（68.53%／68.79%）。

正規validate・report、進捗スクリプトの自動テスト、登録済みSHA-256全10460件の再計算不一致0、git diff --check、両worktreeのクリーン状態およびCommit／PushはCodexの検証実績。ChatGPT側の全ハッシュ独立再計算、JSON重複キーの独立検査、正規スクリプト・自動テストの独立実行、規範文書全文参照の残り、固定44キーの実装ソース独立再調査、ローカルworktree、ブラウザー・実機検証は未実施。実際の外部認可画面・付与結果、最新上流、上流Issue／PR重複も未確認。工程4の実施済み照合とは区別する。

工程6の記録はChatGPTが本書に直接追記する。工程3で発見した追加修正候補の承認後に重複監査を行う必要性についてユーザーとChatGPTが再検討したが、現行作業規則の改定は本監査記録とは別に扱う。辞書・進捗・固定対象・用語集・問題管理台帳・作業規則は変更しない。P7C-14には着手しない。記録コミット後の実リモートHEAD、親コミット、変更範囲と記録内容は作業報告で示す。

## P7C-14 最終確定

工程4の独立監査通過とG0505・G2334の追加修正はユーザー指示により確認した。工程3の機能監査を再利用し、追加承認訳2キーを反映して逐語一致と影響範囲を確認。固定51キー／44グループをreviewedに確定した。初回翻訳HEAD `e775aa45894a3aee599a71bce543cc55d1f56193`、工程3辞書HEAD `0def4910851db618f1a31d5e93662656a283f7b0`、工程5開始調査HEAD `6f964947c99b9d1d5ebc4d4ae46ffefd953b96f7`、確定辞書Blob `1369a858863f6eb848ef6fcb5d91f33ee480814c`。

初回辞書からの実差分は24キー／18グループ、維持27キー／26グループ、維持率52.94%／59.09%。工程2の変更由来はユーザー直接0、ユーザー指摘に基づくChatGPT提案2キー／2グループ（G0492・G0499）、ChatGPT独立レビュー22キー／16グループ。工程5で反映したCodex機能監査による追加修正2キー／2グループ（G0505・G2334）は工程2の変更対象と重複し、差分合計に二重計上しない。

Gmail標準送信と差出人情報別の独自SMTPの原文説明範囲をI18N-075、通常到達しない既存ユーザー選択分岐をI18N-076、JMAP検出失敗詳細の内部定型文をI18N-077に登録。JMAP接続成功および保存済み接続テスト結果の翻訳漏れはI18N-015に統合し、外部サーバーの自由文と内部定型文を区別した。独自SMTP送信はユーザーの実機報告であり、Codexの実機再現ではない。その他の実機表示・全到達条件・最新上流・上流Issue／PR重複は未確認。

P7-C累積607／2859キー・563／2663グループ、14／78バッチ。初回訳の累積維持408キー／383グループ、維持率67.22%／68.03%。全体はreviewed 5137、intentional_english 28、translated 116、untranslated 2379、context_needed 0、レビュー確定5165／7660（67.43%）。固定対象以外の辞書・進捗と進捗メタデータの維持、正規validate・report、進捗スクリプトの自動テスト、登録済み原文・訳文各5281件のSHA-256独立再計算（計10562件、不一致0）を確認。ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

### P7C-14 工程6の最終独立監査

ChatGPTの実施済み独立監査はALL PASS、追加翻訳修正不要。監査基準は翻訳HEAD `f89d6c4fc10dfbb1b42e6320666a6502c674c761`、調査HEAD `5d0f1062525cc17bbac135bbdb84a7368eb68aba`、辞書Blob `1369a858863f6eb848ef6fcb5d91f33ee480814c`、英語辞書Blob `d9ad2b68de301ac15c8834f49326003b43f7d48f`、進捗Blob `202209eb0c915ab1203c8e87d3ef9bb5a2e9e27e`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`。実リモート両HEAD、工程3からの辞書差分2キーと追加承認訳の逐語一致、初回辞書からの実差分24キー・対象外変更なし、固定51キーのreviewed登録と対象外進捗エントリー維持、対象51キーの名前付きプレースホルダー、固定対象JSON、工程5の変更範囲6ファイル、用語集の標準送信・JMAP接続テストの記載、問題台帳I18N-075〜077の登録と研究文書の確定記録を独立確認した。登録済み原文・訳文各5281件、計10562件のSHA-256をデコード後のUTF-8文字列から独立再計算し、不一致0。全体レビュー確定5165／7660（67.43%）、P7-C確定607キー／563グループ／14バッチ、初回訳維持27キー／26グループ（52.94%／59.09%）、累積維持408キー／383グループ（67.22%／68.03%）。工程4ではG0505・G2334の実装根拠を直接確認し、追加承認後に工程5へ進んだ。

正規validate・report、進捗スクリプトの自動テスト、git diff --check、両worktreeのクリーン状態とCommit／PushはCodexの検証実績。ChatGPT側の正規スクリプト・自動テストの独立実行、JSON重複キー検査、全キーの実装経路再調査、規範文書全文参照の残り、ローカルworktree、ブラウザー・実機検証は未実施。Gmail独自SMTP送信はユーザー実機報告。I18N-015への統合はCodex報告と確定記録に基づき、全発生経路の独立再現は未実施。

ChatGPTが本監査記録を直接追記する。辞書・進捗・固定対象・用語集・問題管理台帳・作業規則は変更しない。P7C-15には着手しない。記録コミット後の実リモートHEAD・親コミット・変更範囲・記録内容は作業報告で示す。


## P7C-15 最終確定

ユーザーの工程5指示により追加修正なしで承認済み辞書Blob `00c9105e0adb69de752c9b5dd07c0e35441f738f` を維持し、固定43キー／41グループをreviewedに確定。初回翻訳HEAD `38cef3b40d1cb9b8d17601a1b8e55345defcd1c4`、承認済み辞書HEAD `068b6eb957352f45dda55aeeda87162c487b1b3b`、開始時調査HEAD `6fbd8221d374ec4ac96436ba16023c7f014225c9`。工程4の独立監査の詳細は本指示に含まれていないため、実施範囲や結果を推定しない。

初回から変更22キー／20グループ、維持21キー／21グループ、維持率48.84%／51.22%。変更由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案3キー／3グループ（G0520・G0535・G0543）、ChatGPT独立レビュー19キー／17グループ。追加修正なし。

差出人の追加不可案内と現行の表示判定をI18N-078に登録し、Gmail・JMAPの通常分岐、Gmail以外の扱いとGoogleの2027年1月の外部仕様変更予定を区別した。差出人専用SMTP接続テストの準備エラーが翻訳されない2経路をI18N-015に追記した。静的確認であり、実機表示・全到達条件・最新上流・上流Issue／PR重複は未確認。確定用語と用途の区別は翻訳ブランチの正本用語集に統合した。

P7-C累積650／2859キー・604／2663グループ、15／78バッチ。初回訳の累積維持429キー／404グループ、維持率66.00%／66.89%。全体はreviewed 5180、intentional_english 28、translated 116、untranslated 2336、context_needed 0、レビュー確定5208／7660（67.99%）。対象外の辞書・進捗と進捗メタデータを維持。正規validate・report、進捗スクリプトの自動テスト、登録済み原文・訳文各5324件のSHA-256再計算（計10648件、不一致0）を確認。ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

## P7C-15 最終独立監査（工程6）

ChatGPT独立監査：確認済み範囲ALL PASS、追加修正なし。監査基準翻訳HEAD `f416a11e09dd1c7e06ec48b0547c503126f5f26a`、調査HEAD `1efc3478b987a303be1a9416f0ccc17533be92e7`。実リモート両HEAD、辞書Blob `00c9105e0adb69de752c9b5dd07c0e35441f738f`、英語辞書Blob `d9ad2b68de301ac15c8834f49326003b43f7d48f`、進捗Blob `ff982e9554507eed608e16f5959d3c441bcfe7e6`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03` を確認。

工程4では承認訳22キーの逐語一致、固定対象外変更なし、差出人追加可否と表示分岐、別SMTP制約、並び順検証、SMTP接続テスト準備エラーの未翻訳2経路を独立静的確認し、追加修正なしと判断した。工程6では承認済み辞書Blob維持、日英7660キー集合一致、全キーのプレースホルダー多重集合一致、初回訳からの変更22キー・対象外変更0、固定43キーのみreviewed登録、対象外進捗・メタデータ維持、固定対象Blob維持を独立確認。登録済み原文・訳文各5324件、計10648件のSHA-256を独立実装（既知テストベクトル一致）で再計算し不一致0。確定進捗reviewed 5180、intentional_english 28、translated 116、untranslated 2336。P7-C累積650キー／604グループ／15バッチ、初回訳維持率48.84%／51.22%は確定記録と整合。

翻訳コミットの用語集差分、調査コミットの4変更ファイル、I18N-078新規登録とI18N-015追加記録、P7C_SCOPE.md・JA_LOCALIZATION.mdの確定記録を確認。I18N-078の外部仕様変更とGoferの表示分岐は区別されている。Googleの案内の独立再取得、Gofer Gmail APIへの影響、実機再現は未実施。

正規validate・report、進捗スクリプト自動テスト、git diff --check、ローカルworktreeのクリーン状態はCodexの検証実績。ChatGPT側の正規スクリプト・自動テスト独立実行、JSON重複キー検査、全実装経路の再調査、規範文書全文参照の残り、ローカルworktree、ブラウザー・実機検証は未実施。監査記録のみをChatGPTが直接更新し、次バッチには着手しない。

## P7C-16 最終確定

ユーザー指示による工程4独立監査通過後、G0567の追加承認訳を反映し、固定47キー／46グループをreviewedに確定。開始基準は翻訳HEAD `639b84121f5f418823f1b61e43ffa985aa8cebf8`、調査HEAD `134a72e81aea6912e33a388f5933c8cd08f2118f`、辞書Blob `5e2218cba66888ebcabe91254fe79d8ef32581d2`。工程4の独立監査の具体的範囲は指示に含まれないため推定しない。

初回から変更22キー／21グループ、維持25キー／25グループ、維持率53.19%／54.35%。変更由来はユーザー直接提案0／0、ユーザー指摘に基づくChatGPT提案9キー／8グループ、ChatGPT独立レビュー13キー／13グループ。G0567の追加修正は機能的整合性監査による追加指摘・承認済み修正であり、既変更対象と重複するため維持率の変更には含めない。別枠5キーは維持率に含めず、reviewed状態と原文ハッシュを保持して訳文ハッシュを更新した。

セキュリティの例外の用語、例外追加を可能な対応として示す方針、「!」の表示対象と認証情報・同期状態の区別を正本用語集に統合。接続テスト案内と省略可能な保存の差をI18N-079、OAuth再接続成功通知と認証情報保存・サービス復帰失敗をI18N-080に登録し、I18N-042・043との関連を整理した。いずれも静的確認で実機再現と全到達条件は未確認。

P7-C累積697／2859キー・650／2663グループ、16／78バッチ。初回訳の累積維持454キー／429グループ、維持率65.14%／66.00%。全体はreviewed 5227、intentional_english 28、translated 116、untranslated 2289、context_needed 0、レビュー確定5255／7660（68.60%）。追加承認訳の逐語一致、対象外辞書維持、進捗は固定47キーと別枠5キーのみ変更、正規validate・reportと進捗スクリプト自動テストを確認。登録済み原文・訳文各5371件、計10742件を再計算し不一致0。ブラウザー・実機検証は未実施。工程6の最終独立監査を待つ。

## P7C-16 最終独立監査（工程6）

ChatGPT独立監査：確認済み範囲ALL PASS、追加翻訳修正不要。監査基準は翻訳HEAD `59566ffb00d999c052e6a0ab2e9a9a165bfbd58a`、調査HEAD `0db075b8129279418762ed1cd7f2380699013f2a`、日本語辞書Blob `314a5bf2265f5e20d592ab18085b0c4e4bc1ba15`、英語辞書Blob `d9ad2b68de301ac15c8834f49326003b43f7d48f`、進捗Blob `132d816366ce462c602750b2bb8b014784ee7109`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`。工程4では実リモート辞書の承認27キーと変更範囲、固定47キーのtranslated状態、接続テスト省略経路とGmail OAuth成功通知の実装を独立確認し、G0567の追加修正とG0559の訳文維持・製品側問題登録を提案、ユーザー承認後に工程5へ進んだ。

工程6では実リモート両HEAD、G0567のみの辞書変更と追加承認訳逐語一致、固定47キーのreviewed登録、別枠5キーのreviewed状態・原文ハッシュ維持、進捗変更52キー、英日各7660キーの集合・空値・非文字列・プレースホルダー多重集合、固定対象Blob維持、初回差分22キー／21グループを独立確認した。登録済み原文・訳文各5371件、計10742件のSHA-256を既知テストベクトルで確認した独立実装により再計算し不一致0。工程3の別枠5キーのハッシュ不一致は解消。工程5の変更範囲6ファイル、正本用語集のセキュリティの例外・不足認証情報と接続テストの方針、I18N-079・080の登録、P7C_SCOPE.md・JA_LOCALIZATION.mdの確定記録を確認した。全体レビュー確定5255／7660（68.60%）、P7-C確定697キー／650グループ／16バッチ、初回維持25キー／25グループ（53.19%／54.35%）、累積維持454キー／429グループ（65.14%／66.00%）。

正規validate・report、進捗スクリプトの自動テスト、ローカルworktreeのクリーン状態とCommit／Push、規範文書全文参照はCodexの実績。ChatGPT側の正規スクリプト・自動テストの独立実行、JSON重複キー検査、規範文書全文参照の残り、全実装経路の独立再調査、ローカルworktree、ブラウザー・実機検証は未実施。工程3・5の簡素化した指示で主要な標準作業と工程境界を維持できたことを確認した。変更由来の内訳はChatGPT側から補足し、別枠ハッシュは工程5で解消した。工程1の途中終了とは区別し、作業規則の追加変更は行わない。

本監査記録のみChatGPTが直接更新する。辞書・進捗・固定対象・用語集・問題管理台帳・作業規則は変更せず、P7C-17には着手しない。

## P7C-17 最終確定

工程4の独立監査はPASS（ユーザー報告。個別の確認範囲は指示に含まれないため推定しない）。G0578・G0582、G0579・G0583、G0593の追加承認訳を反映し、固定48キー／46グループをreviewedに確定。初回翻訳 `0e1fde4a5e959cbfd1e878704cdf174185e9efc5`、工程3 `63af092095a144402037f506517912fc2797f428`、開始調査HEAD `82f60c6a886e399030470f240792f047cb7d0b35`。

初回から変更7キー／7グループ、維持41キー／39グループ、維持率85.42%／84.78%。変更由来はChatGPT独立レビュー2キー／2グループ、Codex機能的整合性監査5キー／5グループ。表示中の月・週と実際の今月・今週を区別し、サーバーとJavaScriptを揃える。読み取り専用は後続の理由文と同じ段落で連結されるため句点で区切る。招待転送の処理失敗と結果未確認の混同はI18N-081に登録し、承認訳は維持。実機再現・全到達条件は未確認。

工程1では規範文書の取得出力が切り詰められ、全文参照が完了しないまま初回訳を反映・Pushした。その未完了を報告後、ユーザー指示により作業規則・翻訳ガイドライン・正本用語集を行範囲で分割して全文参照し、48キー／46グループを規範に照合した。工程3で追加候補を検出し、工程4で5キーの追加修正が承認された。今後は切り詰め時に未取得範囲を再取得し、全文参照完了後に初回翻訳に着手する規則をJA_WORKFLOW.mdに明記した。

P7-C累積745／2859キー・696／2663グループ、17／78バッチ。累積維持495キー／468グループ、維持率66.44%／67.24%。全体はreviewed 5275、intentional_english 28、translated 116、untranslated 2241、context_needed 0、レビュー確定5303／7660（69.23%）。追加承認5キーの逐語一致、対象外辞書不変、固定48キーのみの進捗変更とメタデータ維持、正規validate・report、進捗スクリプトの自動テスト、両worktreeのdiff --checkを確認。登録済み原文・訳文各5419件、計10838件を独立再計算し不一致0。Goテスト、ブラウザー・実機検証は未実施。工程6の最終独立監査を待つ。

### P7C-17 工程6：ChatGPT最終独立監査（2026-12-12）

確認済み範囲ALL PASS。翻訳HEAD `8fdacd0cb22585752263e430b4923d72f308a121`、監査前調査HEAD `b9e8a54bc8a872722584d442bdc24512d94544ec`、辞書Blob `be868d62b556170f1dd1bd29b4d84af997b7b58f`、進捗Blob `234708b59e8593546a848ee89d2a6254032fbda1`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03` を実リモートで確認。工程3からの追加承認5キーは逐語一致、対象外辞書変更なし。初回との差分7キー、維持41キー／39グループ（85.42%／84.78%）。固定48キーのみreviewedに追加、対象外進捗エントリーと固定対象は不変。原文・訳文のキー集合各7660件一致、登録済み原文・訳文SHA-256各5419件（計10838件）を独立再計算し不一致0。レビュー確定5303件（reviewed 5275＋intentional_english 28）。

工程4でリモート差分・追加候補の表示月週、読み取り専用の連結、I18N-081のJS例外経路を独立確認した。工程5の用語集・問題管理台帳・研究記録・作業規則の差分は承認範囲内。分割読み込み・切り詰め時再取得・全文参照後の初回翻訳着手を明記し、同一セッション内の再参照省略条件を維持した。ChatGPT側も工程2で分割取得により規範文書参照を補完した。追加翻訳修正不要。

正規validate・report、自動テスト、ローカルworktreeの状態はCodex報告による。ChatGPT側では正規スクリプト・自動テストの独立実行、JSON重複キー検査、全実装経路の独立再調査、ブラウザー・実機検証、I18N-081の全到達条件・実機再現は未実施。本監査記録のみChatGPTが直接更新し、P7C-18には着手しない。

## P7C-18 最終確定

工程4の終了とG0631・G0632の追加修正をユーザーが承認。工程5では追加承認訳を逐語反映し、変更箇所の用途と対象外維持を確認して固定37キー／37グループをreviewedに確定した。初回翻訳HEAD `66eb96d8b871421217cca6494319d683ea168544`、工程3翻訳HEAD `e4c1cabe3f4df4ccfe255e48e2633bdcbf3a443c`、開始調査HEAD `7bcedf42dd6f348e825d4199b956e28898b9a9ed`。

初回から変更4キー／4グループ、維持33キー／33グループ、維持率89.19%／89.19%。変更由来はChatGPT独立レビュー2キー／2グループ（G0629・G0634）、Codex機能的整合性監査2キー／2グループ（G0631・G0632）。時間軸の均等表示には1日全体が収まる段階もあり、購読フィードの予定は1件も読めない場合を明示する。G0655の検出結果と選択状態の不一致候補をI18N-082に登録し、承認訳を維持。G0643・G0648・G0657の翻訳経路はI18N-019に追記した。

ChatGPT工程4での独立確認は、ユーザー報告によれば両実リモートHEAD、承認訳との逐語一致、変更範囲、追加修正候補の実装根拠。規範文書の全文参照とI18N-019の翻訳経路の独立照合は未完了。工程2の同じ未完了事項について、ユーザーは今回に限り工程3への移行を承認した。これらを実施済みの独立確認と混同しない。

P7-C累積782／2859キー・733／2663グループ、18／78バッチ。累積維持528キー／501グループ、維持率67.52%／68.35%。全体はreviewed 5312、intentional_english 28、translated 116、untranslated 2204、context_needed 0、レビュー確定5340／7660（69.71%）。正規validate・report、進捗スクリプトの自動テスト、両worktreeのdiff --check、固定対象のみの進捗変更とメタデータ維持、登録済み原文・訳文各5456件のSHA-256再計算（計10912件、不一致0）を確認。Goテスト、ブラウザー・実機検証は未実施。I18N-082の最終的な表示条件・実機再現とI18N-019の実機再現は未確認。工程6の最終独立監査を待つ。

### P7C-18 工程6：ChatGPT最終独立監査

確認済み範囲ALL PASS。監査基準は翻訳HEAD `7e4bd9b7660a2c8f86c9100feebc8bca84c72256`、調査HEAD `fce3802bbeb95f0d2168c4416ce8b64516c69d60`。両実リモートHEADとの一致を独立確認した。基準Blobは日本語辞書 `f2193509dbe7e4118d4a1de9079fe201f2c1d985`、進捗JSON `d0f9e54f45aa063fd3fc74d4c4e7bf9b9513c9f8`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、本書 `8674f30bca40ebb7582271c8f288f29adf4a32cb`。

工程5の追加承認訳2キーの逐語一致と変更範囲、初回辞書との全キー比較による変更4キー・維持33キー、固定対象37キー／37グループのreviewed登録、進捗変更集合の完全一致と対象外・メタデータ維持、固定対象のBlob維持、対象のプレースホルダー照合、進捗集計を独立確認した。英日辞書各7660キー、登録済み原文・訳文各5456件（計10912件）のSHA-256を取得したJSONのデコード後文字列から独立再計算し、不一致0。初回訳維持率89.19%／89.19%。工程5の用語集・問題台帳・研究文書の差分は承認範囲内。工程4ではG0631・G0632およびI18N-082の関連コードを独立確認した。追加翻訳修正不要。

正規validate・report、進捗スクリプトの自動テスト、ローカルworktreeの状態はCodex報告による。ChatGPT側の正規スクリプト・自動テストの独立実行、JSON重複キー検査、全実装経路の独立再調査、規範文書の全文参照、I18N-019の翻訳経路の独立照合、ブラウザー・実機検証、I18N-082の最終表示条件・全到達条件・実機再現は未実施または未完了。工程2の参照未完了は今回に限るユーザー承認済みの例外であり、恒久的な規則変更ではない。工程4・5の承認と確認済み範囲に基づき最終監査を終了する。本監査記録のみChatGPTが直接更新し、P7C-19には着手しない。

## P7C-19 最終確定

ユーザーの工程4完了・追加修正承認を受け、G0667「このアカウントから送信します。」とG0679「カレンダーの同期設定を確認してください」を反映し、固定43キー／42グループをreviewedに確定。初回・工程3翻訳HEADは `71afd11a528cd6e7a1591a0fef9587e6f08b1be3`、開始調査HEADは `4280e476cddc1b508081115631284aeeb5023c6c`。初回との差分は2キー／2グループ、いずれもCodex機能的整合性監査による追加候補。維持41／43キー（95.35%）、40／42グループ（95.24%）。

招待転送のメールは送信待ちに登録した時点と実際の送信開始を区別する。同期対象の追加は選択保存後に同期予約が失敗し得るため、追加失敗と断定しない。同期エラー詳細の初期表示とJavaScript更新の翻訳経路をI18N-083、同期対象の保存結果と失敗通知の不一致をI18N-084に登録。Codexによる静的確認であり、実機再現・全到達条件・最新上流・上流Issue／PR重複は未確認。製品コードは変更しない。

P7-C累積825／2859キー・775／2663グループ、19／78バッチ。累積維持569キー／541グループ（68.97%／69.81%）。全体はreviewed 5355、intentional_english 28、translated 116、untranslated 2161、context_needed 0、レビュー確定5383／7660（70.27%）。追加承認2訳の逐語一致、対象外辞書維持、固定43キーのみの進捗変更とメタデータ維持、正規validate・report、進捗スクリプトの自動テスト、両worktreeのdiff --checkを確認。登録済み原文・訳文各5499件、計10998件のSHA-256を再計算し不一致0。Goテスト、ブラウザー・実機検証は未実施。ユーザー報告によれば工程4は完了し追加2訳は承認済み。工程6のChatGPT最終独立監査を待つ。P7C-20には着手しない。

### P7C-19 工程6：ChatGPT最終独立監査

確認済み範囲ALL PASS。監査基準は翻訳HEAD `c0ec45869142a51a1b368c9f09b465c8a2e14dda`、調査HEAD `b64e21cceb1e40305d48e61ec8f6923e171b6885`。両実リモートHEADとの一致を独立確認した。基準Blobは日本語辞書 `051f721487b7303b179420340a2acb5c224af8a7`、進捗JSON `eb37063073c90f7c32e8029d337853afb5c808d5`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、本書 `0fb3911e6e9a4628e541fa58e75a6e68e28883cd`。

追加承認訳2キーの逐語一致、初回辞書との差分2キー／2グループ、開始基準からの辞書・進捗変更集合と固定43キーの一致、工程5の進捗変更集合、対象外と進捗メタデータの維持、固定対象43キー／42グループのreviewed登録、固定対象Blobの維持、対象プレースホルダーと進捗集計を独立確認した。英日辞書各7660キーの集合一致、登録済み原文・訳文各5499件（計10998件）のSHA-256をデコード後のUTF-8文字列から独立再計算し不一致0。初回訳維持率95.35%／95.24%。工程5の用語集・問題台帳・研究文書の差分を確認し承認範囲内。G0667はcalendar_forward.go、user_calendar_forward.goとapp.jsの送信登録・通知経路を独立確認し、G0679とI18N-083・084は工程4で関連コードを独立確認した。追加翻訳修正不要。

工程2では両ブランチのAGENTS.md・CONTRIBUTING.md、現行作業規則、翻訳ガイドライン、正本用語集全1052行を参照し、関連研究履歴と照合した。分割取得の途中で複数回応答を終了したが、再開後に未取得範囲の参照を完了した。例外承認による参照省略は行っていない。正規validate・report、進捗スクリプトの自動テスト、ローカルworktreeの状態はCodex報告による。ChatGPT側の正規スクリプト・自動テストの独立実行、JSON重複キー検査、全実装経路の独立再調査、Goテスト、ブラウザー・実機検証、I18N-083・084の全到達条件・実機再現・最新上流・既存Issue／PRとの重複確認は未実施。本監査記録のみChatGPTが直接更新し、P7C-20には着手しない。


## P7C-20 最終確定

開始基準は翻訳HEAD `a2dc7583607791421b46833f3c416b65aae4e158`、調査HEAD `68d7fd6334a0cca26368e2bb808d8bb2c0e0fccf`、辞書Blob `375e3e5e17d8deb77887141ed2ff6c9162868ac7`、進捗Blob `fb294b4058896abf7fb4c5dea879bb64195ca69e`。追加承認に従いG0718を「このアカウントのカレンダーへの書き込み権限を確認できません。予定の作成を許可するには「アカウント」から再接続してください。」、G2385を「このカレンダーは現在同期されていません。ページを更新してください。」に変更。固定50キー／47グループをreviewedとした。G0736とG2376を指定どおり維持。

初回辞書 `2b65f9aaf0ec09b744f37220ddc9ed7ceab259f5` との差分は15キー／15グループ、維持35／50キー・32／47グループ（70.00%／68.09%）。最終採用訳の変更由来は、工程2のユーザー承認訳13キー／13グループ（個々の提案主体は未確認）、Codex機能的整合性監査の追加候補1／1（G0718）、ChatGPT代替案1／1（G2385）。後者2件は工程2でも変更済みの対象と重複し、総変更数に加算しない。G2385の共用先には状態変更が同期対象外を意味しない場合が残り、I18N-088で管理。G0718・G0723／G0740・G2376はI18N-085〜087に登録した。いずれもCodexの静的確認で、実機再現・全到達条件・最新上流・既存Issue／PRの重複は未確認。

工程2のChatGPT独立翻訳レビューは規範文書の全文参照が未完了で、ユーザー承認の例外として対訳表ベースの全グループレビューに切り替えた。通常の独立レビューと同等の検証実績とは扱わない。工程4ではユーザー報告によれば、ChatGPTが実リモート辞書の全キー差分、承認済み15キーとの逐語一致、変更ファイル・変更範囲、辞書Blobの一致を独立確認し、すべてPASS。発生条件の評価はCodexの調査結果に基づき、ChatGPTによる独立したソースコード検証は未実施。

P7-C累積875／2859キー・822／2663グループ、20／78バッチ。累積維持604キー／573グループ（69.03%／69.71%）。全体はreviewed 5405、intentional_english 28、translated 116、untranslated 2111、context_needed 0、レビュー確定5433／7660。固定対象の原文・訳文SHA-256各50件をreviewedとして登録。追加承認2訳と指定維持2訳の逐語一致、固定対象50キーのみの進捗変更・メタデータ維持、初回からの辞書差分、正規validate・report、進捗スクリプト自動テスト、両worktreeのdiff --checkを確認。登録済み原文・訳文各5549件（計11098件）のSHA-256を再計算し不一致0。Goテスト、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待ち、P7C-21には着手しない。

### P7C-20 工程6：ChatGPT最終独立監査

確認済み範囲ALL PASS。監査基準は翻訳HEAD `a871eaab555bea2a6ba3de2eba2c8a2fdd6a6ffa`、調査HEAD `1e1bbaf74882d610b52c87f91a4b857ec8c286ba`。両実リモートHEADとの一致をcompareで独立確認した。基準Blobは日本語辞書 `e10a0c798688681f0d2ee1091dda8a72a0403293`、進捗JSON `106d9ca428a41bf25cfe831472e92953a9a12581`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、本書 `2ac806a07b7e50a33063702125aeb2ad6dca4518`。

工程5の辞書差分は追加承認2キーのみで逐語一致。G0736・G2376の指定維持、初回辞書との全キー比較による変更15キー／15グループ・維持35キー／32グループ（70.00%／68.09%）、固定50キー／47グループと進捗変更集合の完全一致、translatedからreviewedへの遷移、対象外進捗・原文ハッシュ・メタデータ維持、固定対象Blob維持、対象の名前付きプレースホルダーを独立確認。英日辞書各7660キーの集合一致と日本語値の非空文字列、登録済み原文・訳文各5549件（計11098件）のSHA-256をデコード後のUTF-8文字列から独立再計算し不一致0。SHA-256実装はabcの既知値でも確認した。工程5の変更ファイル一覧は翻訳2件・調査4件、正本用語集の追加2行とI18N-085〜088の登録内容、研究記録の確定結果を確認した。P7-C確定875キー／822グループ／20バッチ、累積維持604キー／573グループ（69.03%／69.71%）、全体レビュー確定5433／7660（70.93%）。追加翻訳修正不要。

工程2は規範文書全文参照未完了のためユーザー承認の今回限りの対訳表ベース例外。工程4は辞書差分等の独立照合を実施したが、実装条件の評価はCodex調査に依存した。工程6でも実装ソースの独立再調査、規範文書の全文参照、JSON重複キー検査、正規validate・reportおよび進捗スクリプト自動テストの独立実行、ローカルworktree、Goテスト、ブラウザー・実機検証は未実施または未完了。正規検証とローカル状態はCodex報告による。I18N-085〜088は台帳記載を確認したが全到達条件・実機再現・最新上流・既存Issue／PR重複は未確認。G2385の原文と実装条件のずれは残存問題として維持する。JA_LOCALIZATION.mdは変更ファイル一覧を確認したが本文差分の独立照合は未実施。工程4・5の承認および確認済み範囲に基づき最終監査を終了する。本監査記録のみChatGPTが直接更新し、P7C-21には着手しない。


## P7C-21 最終確定

ユーザー報告による工程4の確認済み範囲ALL PASSと追加修正なしの指示を受け、翻訳HEAD `fe23e35da1521bb03913dd7948e60295337c4462`、日本語辞書Blob `fd2f87528b143b81a0c07597769b4459768c049e` を維持し、固定48キー／39グループをreviewedに確定。開始調査HEADは `72ca107145536acf9661e40201da60a4963c0c30`、固定対象Blobは `e9dee4b59fb7c31baba11df64613001576e81b03`。

初回翻訳HEAD `447eada874245c3d5d6b53647b1dd7b1b48a4ed3` から4キー／4グループを変更、44キー／35グループを維持（91.67%／89.74%）。変更由来はユーザー指摘に基づくChatGPT提案がG0741・G0742、ChatGPT独立レビューがG0757・G0777。工程3の機能的整合性監査では追加修正候補なし。終了日は該当する予定の開始日を当日まで含む上限であり、選択日に必ず予定が発生するわけではない。個別編集は対象の予定を更新し、繰り返し条件の変更は全体編集に限定される。

整理後の正本用語集は初回翻訳で適切に活用され、今回のレビューで確定用語の適用漏れによる修正はなかった。採録基準に照らし、新たな標準訳・重要な訳し分けや例外の追記は不要と判断し、用語集を維持した。製品側の新規問題は登録しない。

P7-C累積923／2859キー・861／2663グループ、21／78バッチ。累積維持648キー／608グループ（70.21%／70.62%）。全体はreviewed 5453、intentional_english 28、translated 116、untranslated 2063、context_needed 0、レビュー確定5481／7660（71.55%）。固定対象48キーのみの進捗変更、対象外・メタデータ維持、辞書維持、正規validate・report、進捗スクリプトの自動テスト、両worktreeのdiff --checkを確認。登録済み原文・訳文各5597件、計11194件のSHA-256を再計算し不一致0。Goテスト、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待ち、P7C-22には着手しない。

### P7C-21 工程6：ChatGPT最終独立監査

確認済み範囲ALL PASS。監査基準は翻訳HEAD `fe23e35da1521bb03913dd7948e60295337c4462`、調査HEAD `50206db758f567cdcd0ecf6b8722d81c2a17a7df`。両実リモートHEADとの一致を独立確認した。基準Blobは日本語辞書 `fd2f87528b143b81a0c07597769b4459768c049e`、進捗JSON `6dc0741e64d670222905f60917d82585052b0eb7`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、本書 `78c7c75e2931efeb1abac4fe381abf3a8ff47c2e`。

工程4で承認4訳の逐語一致、初回辞書との差分4キー／4グループ、開始基準からの辞書変更集合と固定48キーの一致、プレースホルダー不一致0を独立確認した。工程6で辞書維持、固定48キーのreviewed登録、進捗変更集合の完全一致、対象外とメタデータ維持、英日辞書各7660キーの集合一致、日本語値の非空文字列を確認し、登録済み原文・訳文各5597件（計11194件）のSHA-256を独立再計算して不一致0（abc既知値も確認）。工程5の変更3文書と研究履歴の追加内容を確認した。用語集維持、初回訳維持率91.67%／89.74%、確定用語適用漏れによる修正なし。追加翻訳修正不要。

工程2は対訳表と関連用語集の照合に基づき、規範文書全文参照と実装独立調査は未完了。工程4ではcalendar_create.templ、calendar_recurrence.templ、calendar_recurrence.goの関連箇所を独立確認したが、終了日の予定生成処理・個別編集の全更新経路はCodexの静的調査に依存する。工程6でも規範文書全文参照、JSON重複キー検査、正規validate・reportと進捗スクリプト自動テストの独立実行、ローカルworktree、Goテスト、ブラウザー・実機検証は未実施または未完了。正規検証とローカル状態はCodex報告による。用語集整理の効果は今回の翻訳に限る評価であり、恒久的な品質改善やトークン削減効果は未確定。本監査記録のみChatGPTが直接更新し、P7C-22には着手しない。


## P7C-22 最終確定

ユーザー報告による工程4の確認済み範囲ALL PASSと追加承認を受け、開始翻訳HEAD `d8b5a3afaf1bad89759ac09a17a6b2690958fb35`、辞書Blob `2243b41691ac1f518beb2162d0252db1d55328ec`、調査HEAD `14f4c7f311179d29d72ee93fd874f09e16f8a8b7` を基準にG0815・G0817の承認訳を反映し、G0823を維持。固定45キー／45グループをreviewedに確定。工程4の独立監査の詳細範囲はユーザー報告以上には断定しない。

初回翻訳HEAD `4ffa7ad853f1d93b9c261fc6956e17f42ab14363` との差分は18キー／18グループ、維持27キー／27グループ（60.00%／60.00%）。変更由来はユーザー指摘に基づくChatGPT提案2キー／2グループ（G0800・G0808）、ChatGPT独立レビュー15／15、Codex機能的整合性監査の追加承認2／2（G0815・G0817）。G0815は工程2でも変更済みで重複するため、由来別19件の合計と実変更18件は一致しない。

整理後の正本用語集に関して明確な確定用語の適用漏れはなく、主な修正は日本語の自然さ、利用者視点での再構成、機能的整合性に関するものだった。評価は今回の対象に限り、用語集の恒久的な品質改善を断定しない。新たな標準訳の追記は不要として正本用語集を維持。G0823の取得上限と原文の不一致をI18N-089に登録した。静的確認であり実機再現は未確認。

P7-C累積968／2859キー・906／2663グループ、22／78バッチ。累積維持675キー／635グループ（69.73%／70.09%）。全体はreviewed 5498、intentional_english 28、translated 116、untranslated 2018、context_needed 0、レビュー確定5526／7660（72.14%）。固定対象45キーの原文・訳文SHA-256をreviewedとして登録。追加承認2訳とG0823の逐語照合、対象外維持、固定対象のみの進捗変更とメタデータ維持、正規validate・report、進捗スクリプト自動テスト、登録済み全ハッシュの再計算、両worktreeのdiff --checkを確認。Goテスト、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待ち、P7C-23には着手しない。

### P7C-22 工程6：ChatGPT最終独立監査

確認済み範囲ALL PASS。監査基準は翻訳HEAD `62040909c0c5dbf8f196ae2ab94a27212318aa80`、調査HEAD `1eb18da2036dfb1353f53baefceb2f686f04fa6d`。両実リモートHEAD一致を独立確認。日本語辞書Blob `5f045e05b0bf21a51a01bd27f61552a2afeb6e4c`、進捗Blob `7e9330f1e43a98545c7e53766e91538024aff23f`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`、正本用語集Blob `c5c9232317cceb443274fe9bde86a8a0be86787a`、本書の監査基準Blob `104531a1828f75e1b4e18879a6f50aa9d7e58710`。

工程5の追加承認G0815・G0817との逐語一致と辞書差分2キーのみ、初回辞書との差分18キー／18グループ、固定45キーのreviewed登録と進捗変更集合の完全一致、対象外進捗・メタデータ維持、英日各7660キーの集合一致、日本語値の非空文字列、名前付きプレースホルダー不一致0、固定対象・用語集Blob維持を独立確認。登録済み原文・訳文各5642件（計11284件）のSHA-256をデコード後UTF-8から独立再計算し不一致0（abc既知値も確認）。工程5の変更範囲は翻訳1ファイル・調査4ファイル。I18N-089の台帳記載・研究履歴と対象記録を確認。初回訳維持率60.00%／60.00%。最終採用訳の由来はユーザー指摘に基づくChatGPT提案2、ChatGPT独立レビュー14、Codex機能的整合性監査2（G0815の重複を除外）。全体レビュー確定5526／7660（72.14%）、P7-C確定968キー／906グループ／22バッチ、累積維持675キー／635グループ（69.73%／70.09%）。追加翻訳修正不要。

工程2で全対訳表と主要実装（calendar_occurrence.go、calendar_ics_transfer_providers.go、calendar_update_recurrence.go、calendar_create.go）を独立確認。工程4で承認17訳・対象外維持、G0815・G0817・G0823の関連実装を独立確認し追加2訳をユーザー承認。規範文書全文参照、全45キーの実装経路の独立調査、JSON重複キー検査、正規validate・reportと進捗スクリプト自動テストの独立実行、ローカルworktree、Goテスト、ブラウザー・実機検証は未完了または未実施。正規検証とローカル状態はCodex報告による。I18N-089の実機再現・全到達条件・最新上流・既存Issue／PR重複は未確認。確定用語の明確な適用漏れは見当たらないが整理の長期効果は未確定。工程6記録と別途承認済みの担当者別参照方式の改定を調査ブランチに行う。新方式はP7C-23から試行し、今回は遡及適用しない。


## P7C-23 最終確定

ユーザーから工程4の独立監査完了と追加承認を受け、G0864を「予定は保存されましたが、Teamsのリンクを確認できませんでした。Outlookで予定を確認してください。予定を再作成しないでください。」に変更し、固定41キー／41グループをreviewedに確定。開始翻訳HEAD `9d33304050ae187768cd06845b6e88f72479fcef`、開始辞書Blob `6163e83d1a2b84dcbef70ce23038919c777ce69b`、開始調査HEAD `506c04487d5501fc1eccb9c3f12a5d012607d3e7`。工程4の独立確認範囲はユーザー報告以上には断定しない。

初回翻訳HEAD `c8ed2b7bf19595ade84d3e369230c1d92bfbf2aa` から変更8キー／8グループ、維持33キー／33グループ（80.49%／80.49%）。最終採用訳の変更由来はユーザー指摘に基づく修正1（G0828）、ChatGPT独立レビュー6（G0825・G0826・G0839・G0846・G0849・G0851）、Codex機能的整合性監査の追加承認1（G0864）。G0864は工程2でも変更されており、重複を除外した。

G0864の英語原文とリンク確認不能条件の不一致をI18N-090に登録。作成時の保存済み予定の読み取り失敗を含む静的確認であり、実機再現・全到達条件・最新上流・既存Issue／PR重複は未確認。正本用語集の採録基準に照らし新規採録の必要な確定用語は認められず、用語集を維持した。

担当者別規範文書参照方式の初回試行では、明確な確定用語の適用漏れや参照不足による品質低下は認められなかった。今回の対象に限る評価であり、利用枠削減効果と長期的な品質改善効果は未確定。

P7-C累積1009／2859キー・947／2663グループ、23／78バッチ。累積維持708キー／668グループ（70.17%／70.54%）。全体はreviewed 5539、intentional_english 28、translated 116、untranslated 1977、context_needed 0、レビュー確定5567／7660（72.68%）。追加承認訳の逐語一致、対象外維持、固定対象のみの進捗変更とメタデータ維持、正規validate・report、進捗スクリプト自動テスト、登録済み全ハッシュの再計算を確認。Goテスト、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

### P7C-23 工程6：ChatGPT最終独立監査

確認済み範囲ALL PASS。監査基準は翻訳HEAD `8e85c0dae06f306e2dac4cc72449bc90f0dfd719`、調査HEAD `5ce25deb12c2c5bcbc52467bd56f77c9b6c134f6`。両実リモートHEAD一致を独立確認。日本語辞書Blob `a884c97e111310441b85503f9b6e95067a88ab9b`、進捗Blob `6482b12df5b4a08669b62106597cd651d3d274ff`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`、正本用語集Blob `c5c9232317cceb443274fe9bde86a8a0be86787a`、本書の監査基準Blob `5ca634d8d4d7b333bfacf5e9a90e7d09fc8b88eb`。

工程4で承認8訳・変更集合とG0864の作成時の確認不能条件を独立確認。工程6で追加承認G0864との逐語一致と辞書差分1キーのみ、初回辞書との差分8キー／8グループ、固定41キーのreviewed登録と進捗変更集合の完全一致、対象外進捗・メタデータ維持、英日各7660キーの集合一致、非空文字列、名前付きプレースホルダー不一致0、固定対象・用語集Blob維持を確認。登録済み原文・訳文各5683件（計11366件）のSHA-256をデコード後UTF-8から独立再計算し不一致0（abc既知値も確認）。工程5の変更範囲は翻訳1ファイル・調査4ファイル。I18N-090の台帳記載・研究履歴・対象記録を確認。初回訳維持率80.49%／80.49%、最終採用訳の変更由来はユーザー指摘に基づく修正1、ChatGPT独立レビュー6、Codex監査後の追加承認1（重複除外）。全体レビュー確定5567／7660（72.68%）、P7-C確定1009キー／947グループ／23バッチ、累積維持708キー／668グループ（70.17%／70.54%）。追加翻訳修正不要。

工程2では担当者別参照方式に従い報告範囲を取得し、一括取得時の切り詰めは分割再取得で補完した。独自の用語検索と主要実装（app.js、calendar_create.templ、calendar_response.templ、calendar_event.templ、user_calendar_response_form.go等）を確認し、G0849の返答前の状態取得失敗を確認した。明確な確定用語適用漏れ・参照不足による品質低下は見当たらない。利用枠削減・長期効果は未確定。全41キーの全到達経路の独立調査、JSON重複キー検査、正規validate・reportと進捗スクリプト自動テストの独立実行、ローカルworktree、Goテスト、ブラウザー・実機検証は未実施または未完了。正規検証とローカル状態はCodex報告による。I18N-090の全到達条件・実機再現・最新上流・既存Issue／PR重複は未確認。本監査記録のみChatGPTが直接更新し、P7C-24には着手しない。

## P7C-24 最終確定

工程4の独立監査完了とユーザーによる追加承認（ユーザー報告）を受け、G0876・G0913を反映し、G0867を維持。固定48キー／48グループをreviewedに確定した。工程1 HEAD `8b05fd8fff54d44a4765eef418d18888a6e1ee4f`、工程3 HEAD `e8071e0b2153d66df77f32375392d77e271e3d01`、工程5開始調査HEAD `7d601b71644681e03d4b2f368eca9a399f77132c`。

初回から変更13キー／13グループ、維持35キー／35グループ（72.92%／72.92%）。変更由来はユーザー直接提案3（G0872・G0883・G0884）、ユーザー指摘に基づくChatGPT修正1（G0871）、ChatGPT独立レビュー7（G0874・G0878・G0879・G0882・G0891・G0894・G0903）、Codex機能監査後の追加承認2（G0876・G0913）。G0913は工程2でも変更済みのため最終由来では追加承認側に数え、重複を除外した。

G0871のTeams参加情報除去の形式依存をI18N-091、G0867の通知送信完了の未確認をI18N-092、G0876の重複防止登録と送信済み表現の差をI18N-093、G0913の更新番号検証と新旧比較のエラー共用をI18N-094として独立登録。静的確認であり、実機再現、全到達条件、最新上流、既存Issue／PR重複は未確認。G0867は原文にない確認操作を追加せず承認訳を維持。新たな確定用語の採録は不要として正本用語集を維持した。

P7-C累積1057／2859キー（36.97%）・995／2663グループ、24／78バッチ。初回訳累積維持743キー／703グループ（70.29%／70.65%）。全体はreviewed 5587、intentional_english 28、translated 116、untranslated 1929、context_needed 0、レビュー確定5615／7660（73.30%）。工程4の独立確認の詳細はユーザー報告以上に断定しない。工程6のChatGPT最終独立監査を待つ。

追加承認2訳の逐語一致、G0867と他の対象外の維持、初回訳からの変更13キー、固定48キーのみの進捗変更とメタデータ維持を確認。正規validate・report、進捗スクリプトの自動テスト、登録済み原文・訳文各5731件（計11462件）のSHA-256再計算、両worktreeのdiff --checkは成功。Goテスト、ブラウザー・実機検証、ビルドは未実施。

### P7-C中間実機検証の方針

P7-Cの中間ビルド・Portainer更新・実機検証はキー確定率50%を開始条件とせず、機能領域の翻訳・独立監査完了を区切りとする。次回はカレンダー・予定の主担当バッチ完了後（P7C-30、途中のP7C-79・80を含む）を予定する。共有サーバー文言の後続バッチに残る関連キーは未確定として区別する。完了領域を重点確認し、既存領域は基本的な回帰確認とする。主要機能への翻訳反映、操作説明、英語残存、長文の折り返し・表示幅を重点的に確認し、全キーの実機検証は要求しない。ビルド・公開・実機検証は現行作業規則の手順と個別の指示に従う。P7C-24工程5ではビルドを実行しない。

### P7C-24 工程6：ChatGPT最終独立監査

確認済み範囲ALL PASS。監査基準は翻訳HEAD `79208f1011af3ab73d85bac941228380f05d56d6`、調査HEAD `e9361eec15cd3cda894c5d87c933b286962138dc`。両実リモートHEAD一致を独立確認。日本語辞書Blob `e505a3760cd1fd91e955c67a5f7279269b363f27`、進捗Blob `607e74f79d1d7cc6f1dc34ff6f7bca3f9d30ac6f`、正本用語集Blob `c5c9232317cceb443274fe9bde86a8a0be86787a`、本書の監査基準Blob `41372497b9a4d6923931a898f98fed2f67fd0877`。

工程4で承認12訳の逐語一致と辞書変更集合、Teams置き換え成功判定・参加情報除外、返答重複防止登録、予定更新番号比較の関連コードを独立確認。工程6では追加承認2訳の逐語一致、工程3からの差分2キーのみ、G0867維持、初回辞書との差分13キー／13グループと対象外維持、既知の固定対象48キーのreviewed登録と進捗変更集合一致、対象外進捗・メタデータ維持、英日各7660キーの集合一致、日本語非空文字列、名前付きプレースホルダー不一致0、正本用語集Blob維持を確認。登録済み原文・訳文各5731件（計11462件）のSHA-256をデコード後UTF-8から独立再計算し不一致0（abc・空文字の既知値も一致）。工程5の変更範囲は翻訳1ファイル・調査4ファイル。I18N-091〜094の台帳記載、研究履歴、中間実機検証方針を確認。初回訳維持率72.92%／72.92%、全体レビュー確定5615／7660（73.30%）、P7-C確定1057キー／995グループ／24バッチ、累積維持743キー／703グループ（70.29%／70.65%）。追加翻訳修正不要。

工程2の対訳レビューでは報告された規範文書範囲を取得したが一括出力の切り詰めがあり、一部を分割再取得した。全必須範囲の取得完了、全48キーの全到達経路の独立調査、現行固定対象JSONのパスでのBlob再照合、JSON重複キー検査、正規validate・reportと自動テストの独立実行、ローカルworktree、Goテスト、ビルド、ブラウザー・実機検証は未実施または未完了。正規検証・ローカル状態はCodex報告による。I18N-091〜094の実機再現、全到達条件、最新上流・既存Issue／PR重複は未確認。本監査記録のみChatGPTが直接更新し、P7C-25には着手しない。

## P7C-25 最終確定

工程4の独立監査通過と追加承認を受け、G0915・G0924・G0925を反映し、固定51キー／51グループをreviewedに確定。初回翻訳HEAD `aaef11d3c76857aebce5e6a44c603b4663f2f174`、工程3 HEAD `743885dade11eec7aa1c556d007d20bc1106fed2`、工程5開始調査HEAD `b8b7c1ccd64ed6b7070066054451eb43a9e03efa`。工程4の独立確認範囲はユーザー指示以上に断定しない。

初回から変更12キー／12グループ、維持39キー／39グループ（76.47%／76.47%）。変更由来はユーザー指摘に基づくChatGPT提案5、ChatGPT独立レビュー6、Codex機能的整合性監査1。返答選択・バージョン検証の案内共用をI18N-095、Teams準備データの破棄失敗の通知経路をI18N-096に登録。静的確認であり、実機再現、全到達条件、最新上流、既存Issue／PR重複は未確認。

G0915のETagに基づく返答の重複防止と、G0924の返答フォームの識別情報の欠落・不正を区別。個別の「現在の予定内容」「招待の情報」は用途に応じた承認訳であり、SEQUENCE等を含む他のバージョン文言への一律適用はしない。翻訳ガイドラインの実装文脈と利用者に見える結果を優先する既存規則で扱えるため、正本用語集は維持した。G0925には既存の「会議の作成途中のデータ」を適用。

P7-C累積1108／2859キー（38.75%）・1046／2663グループ、25／78バッチ。累積初回訳維持782キー／742グループ（70.58%／70.94%）。全体はreviewed 5638、intentional_english 28、translated 116、untranslated 1878、context_needed 0、レビュー確定5666／7660（73.97%）。追加承認3訳の逐語一致、工程3から3キーのみの辞書変更、初回から12キーのみの変更、固定51キーのみの進捗変更とメタデータ維持を確認。正規validate・report、進捗スクリプトの自動テスト、登録済み原文・訳文各5782件（計11564件）の独立再計算は不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。


### P7C-25 工程6：ChatGPT最終独立監査

翻訳HEAD `49071f12d1f0774673486df11f78cd8f58af5f15`、調査HEAD `adfc9f616148ff7379db7eb451d29db735187023` を直接取得。追加承認3訳の逐語一致、工程3から辞書3キーのみ、初回辞書との差分12キー、辞書7660キー、固定51キーのreviewed登録、進捗差分51キーと対象外進捗変更なし、報告された辞書・進捗・固定対象・用語集Blobの一致を独立確認し、確認範囲内PASS。全体レビュー確定5666、P7-C確定1108キー・1046グループ・25バッチ、初回維持39/51（76.47%）。個別実装の独立照合、全登録ハッシュの独立再計算、正規検証・自動テストの独立実行、ローカル状態、実機検証は未完了または未実施。これらの静的監査・検証結果はCodex報告による。追加翻訳修正は提案しない。ユーザー承認により中間実機検証を機能領域単位へ変更し、上記方針を更新した。JA_LOCALIZATION.mdの50%記載は当時の履歴として扱う。P7C-26以降には未着手。

## P7C-79 最終確定

工程4のChatGPT独立監査は確認範囲内ALL PASS、追加修正なし（ユーザー報告）。承認済み辞書を維持し、固定3キー／3グループをreviewedに確定。初回翻訳HEAD `196a544e56cdf68e8994e99d6ebd99f4e7117d25`、工程3・工程5翻訳HEAD `8a790d156deeefaacf4e9be872f7d156ec77726d`、工程5開始調査HEAD `8043245f34dca701615e622e79a73a9ad863dfb4`。工程4の具体的な独立確認範囲はユーザー報告以上に断定しない。

初回から変更1キー／1グループ（G2561、ユーザー指摘に基づくChatGPT提案）、維持2キー／2グループ（66.67%／66.67%）。G2561は準備済みTeams会議の確定処理に伴うエラーで、既知の動的詳細は変換、未知の詳細は原文を維持する。G2608・G2621はP7C-25の同一原文の確定訳と一致する。各対象キーの実画面への到達条件は未確認であり、未特定のみを理由に製品上の問題とはしない。正本用語集を維持し、問題管理台帳への新規登録は行わない。

P7-C累積1111／2859キー（38.86%）・1049／2663グループ、26／78バッチ。累積初回訳維持784キー／744グループ（70.57%／70.92%）。全体はreviewed 5641、intentional_english 28、translated 116、untranslated 1875、context_needed 0、レビュー確定5669／7660（74.01%）。承認済み辞書の維持、初回から対象1キーのみの変更、固定3キーのみの進捗変更とメタデータ維持を確認。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各5785件（計11570件）の独立再計算は不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

### P7C-79 工程6：ChatGPT最終独立監査

翻訳HEAD `8a790d156deeefaacf4e9be872f7d156ec77726d`、調査HEAD `ea60a76d2fda05bfaca62bd4981104cbd02892a8` を直接取得。工程4では承認訳・同一原文の関連確定訳・serverTextの接頭辞、再帰変換、完全一致変換を独立確認。工程6では報告された辞書・進捗・固定対象・用語集Blob一致、承認済み辞書維持、初回辞書との差分G2561のみ、固定3キーのreviewed登録と進捗変更集合一致、調査変更3文書・JSONのみ、問題管理台帳変更なし、研究記録を確認し、確認範囲内ALL PASS。追加修正不要。全体レビュー確定5669/7660（74.01%）、P7-C確定1111キー・1049グループ・26バッチ。初回維持2/3（66.67%）。規範文書の全指定範囲、Teams確定処理の全分岐・実画面到達条件、全登録ハッシュの独立再計算、正規検証・自動テストの独立実行、ローカル状態・実機検証は未完了または未実施。Codexの検証報告と区別する。本監査記録のみChatGPTが直接更新。次はP7C-26、カレンダー主担当終了P7C-30後の中間実機検証方針を維持。

## v0.27.0正式移行後の実行対象

P7-Cの固定対象・ID・バッチと旧版実績を維持する。新版の対象は [移行対応表](v0.27.0-stage2/scope-projection.json) を参照し、originalは旧バッチで扱う。retired・moved_to_e・reachability_pendingは対応表の処理先を確認する。P7C-26は36キー全件originalであり、翻訳再開前に新版辞書・進捗と対象集合を照合する。P7-Eは [正式対象](P7E_SCOPE.json) を参照する。

## P7C-26 最終確定（v0.27.0）

工程4のChatGPT独立監査は確認範囲内PASS、追加修正なし（ユーザー報告）。承認済み辞書Blob `7c2df2b71f854666d463d7cc0c45fd48e49df20d` を維持し、originalの固定36キー／36グループをreviewedに確定。初回翻訳HEAD `6ee388f69b0f64d7101f20297de083045c225090`、工程3翻訳HEAD `1d6f40d9d8339cea24907bd720f6f625c933b0c9`、工程5開始調査HEAD `0c22189677650b09e6ac29b9daa5093d17a3872b`。工程4の具体的な独立確認範囲はユーザー報告以上に断定しない。

初回から変更9キー／9グループ、維持27キー／27グループ（各75.00%）。変更由来はユーザー直接提案G0963、ユーザー指摘に基づくChatGPT修正案G0967・G0973・G0975・G0976・G0978・G0981、ChatGPT独立レビューG0982・G0990。Codex機能的整合性監査による追加修正なし。

別枠の既存確定訳 `server.text.google_could_not_generate_this_meet_link_toggle` はユーザー指摘に基づく修正。reviewed・原文ハッシュを維持し、承認訳のハッシュ `e481848a810dffd2efc41d40b97c03e0cea60170399c389d87c515774b182d15` に更新した。固定対象・維持率には含めない。正本用語集の共用画面・操作に、オンの設定をいったんオフにして再度オンにする操作の「オンにし直す」を追加。

v0.27.0進捗は全8785キー中reviewed 5616、intentional_english 28、translated 116、untranslated 3022、context_needed 3。レビュー確定は5644／8785（64.25%）。P7-Cの新版投影originalに限る確定は1145／2814キー・1083／2619グループ。旧版の固定対象・実績値は変更しない。

正規validate・report、進捗スクリプトの自動テスト、および登録済み原文・訳文各5760件の独立再計算は不一致0。進捗変更は固定36キーと別枠1キーのみで、別枠の状態・原文ハッシュを維持。Goテスト、ビルド、ブラウザー・実機検証は未実施。予定の個別／全体削除、返答・転送、Meet／Teams準備、表示幅と折り返しは後続実機検証の対象。工程6のChatGPT最終独立監査を待つ。

### P7C-26 工程6：ChatGPT最終独立監査

翻訳HEAD `98d9898de8e4020d9afbffd13fcbeb332520e9c6`、調査HEAD `f3f5f4ed8727fe4b7196f82e65556265e9b36a31` を実リモートから直接取得。辞書Blob `7c2df2b71f854666d463d7cc0c45fd48e49df20d`、進捗Blob `920f1b483b78ee9b4c072d96dabd4e66ef57b058`、用語集Blob `102edced235fabb08e512a654435dc1cf4c984c0`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`、移行対応表Blob `c25986bd396a9786787ca975a4ad28d598cd4b68` を照合。工程4では承認10訳の逐語一致、指定外変更なし、主要修正箇所の実装（Meet・Teams再準備、招待の未送信と結果未確認、同一予定再試行、主催者の重複追加防止、個別削除通知）を独立確認し、登録済み原文・訳文各5724件の再計算で承認済み別枠訳文の予定された不一致1件のみを検出した。

工程6では承認済み辞書維持、初回辞書から固定9キーと別枠1キーのみの差分、固定36キーのreviewed登録、進捗変更集合37キーとメタデータ維持、別枠のreviewed・原文ハッシュ維持と新訳文ハッシュ `e481848a810dffd2efc41d40b97c03e0cea60170399c389d87c515774b182d15` への更新、日英8785キーの集合・空値・プレースホルダー、登録済み原文・訳文各5760件（計11520件）の独立SHA-256再計算で不一致0を確認。翻訳変更は共用画面・操作の承認済み用語集1行のみ、調査変更は進捗JSON・P7C_SCOPE.md・JA_LOCALIZATION.mdのみ。固定対象・問題管理台帳の変更なし。変更由来と初回維持27/36キー・グループ（75.00%）、レビュー確定5644/8785（64.25%）、P7-C新版original確定1145/2814キー・1083/2619グループを照合し、確認範囲内PASS、追加修正不要。

正規validate・report、進捗スクリプト自動テスト、差分チェック、ローカルworktreeの状態はCodex報告による。ChatGPT側のJSON重複定義の独立検査、正規検証・自動テストの独立実行、固定全36キーの全実装分岐の独立網羅確認、ローカル状態確認は未実施。Goテスト・ビルド・実機検証は双方未実施。P7C-30（途中のP7C-80を含む）完了後のカレンダー関連中間実機検証方針を維持する。本監査記録のみChatGPTが直接更新し、次バッチには未着手。

## P7C-27 最終確定（v0.27.0）

工程4のChatGPT独立監査は確認範囲内PASS、固定対象への追加修正なし（ユーザー報告）。固定50キー／50グループはすべて新版投影originalで、承認済み訳を維持してreviewedに確定。初回翻訳HEAD `21d6d0f07a3e0d0baf238214884c6cc853c0d8b1`、工程3翻訳HEAD `1524c853833d9d9ab620ed73ca749445206e248d`、工程5開始調査HEAD `906bc89a317557784bb2c0432271c0bc3c7d8a8d`。工程4の具体的な独立確認範囲はユーザー報告以上に断定しない。

初回から変更17キー／17グループ、維持33キー／33グループ（各66.00%）。変更由来はユーザー直接提案G1009・G1010、ユーザー指摘に基づくChatGPT提案G1017・G1019・G1020・G1021・G1022・G1024・G1026・G1028・G1031・G1035・G2594、ChatGPT独立レビューG1012・G1016・G1037・G2585。Codex機能的整合性監査による固定対象への追加修正なし。G1007は初回訳を維持。

別枠の既存確定訳 `js.calendar.delete.unconfirmed` はG1028と同一原文・同一機能のため追加承認訳に統一し、reviewed・原文ハッシュを維持して訳文ハッシュを `6a4e7cbbafec97f13acdbee84427463f48fb4d3debd4ff15ad64412fb4020adf` に更新。固定対象・維持率には含めない。Event versionの利用者向け方針を正本用語集に、エラー後の操作案内「再試行してください」の方針と例を翻訳ガイドラインに反映した。既存確定訳の広範囲な表記統一は最終横断監査へ送る。

新版全8785キー中reviewed 5666、intentional_english 28、translated 116、untranslated 2972、context_needed 3。レビュー確定5694／8785（64.82%）。P7-Cの新版投影originalに限る確定は1195／2814キー・1133／2619グループ。旧版の固定対象・実績値は変更しない。

正規validate・report、進捗スクリプトの自動テスト、および登録済み原文・訳文各5810件の独立再計算は不一致0。工程5の辞書変更は別枠1キーのみ、進捗変更は固定50キーと別枠1キーのみで、別枠の状態・原文ハッシュと対象外・メタデータを維持。問題管理台帳はI18N-091・092等の既知事項を確認し、新たな問題の登録・更新を要する発見はなく維持。Goテスト、ビルド、ブラウザー・実機検証は未実施。削除範囲、接続先への影響、確認文と表示幅は後続実機検証の対象。工程6のChatGPT最終独立監査を待つ。

### P7C-27 工程6：ChatGPT最終独立監査

翻訳HEAD `28b120154cf2ed1fed6fea0ecdc4185fab6dd5a8`、調査HEAD `757ba2d06ef1470d903293f2b8b151225b7b40de` を実リモートから直接取得。辞書Blob `3f6012e5a8bcf6dde8cb81961498bca602c84e65`、進捗Blob `1f63cd12ed36f79774f18172c96f49fb691eadba`、用語集Blob `969f44a2acd282f26eca6eec076a1011866c47b2`、ガイドラインBlob `2162ad4ee0b1ed25ee7cbfedc157a342eb1111ed`、移行対応表Blob `c25986bd396a9786787ca975a4ad28d598cd4b68` を照合。工程4では承認17訳の逐語一致、固定対象内のみの差分、削除処理のETag・ChangeKeyを用いる変更検出の主要実装、別枠候補の同一原文とreviewed状態を確認した。

工程6では工程3の固定対象訳維持、別枠 `js.calendar.delete.unconfirmed` のみの辞書変更とG1028・承認訳との一致、別枠のreviewed・原文ハッシュ維持、訳文ハッシュ `6a4e7cbbafec97f13acdbee84427463f48fb4d3debd4ff15ad64412fb4020adf`、固定50キーのreviewed登録、進捗変更集合51キーと対象外・メタデータ維持、日英8785キーの集合一致・空訳・プレースホルダー、登録済み原文・訳文各5810件（計11620件）の独立SHA-256再計算で不一致0を確認。翻訳コミットの変更は辞書・正本用語集のみ、調査コミットの変更は進捗JSON・P7C_SCOPE.md・JA_LOCALIZATION.md・JA_TRANSLATION_GUIDELINES.mdのみ。承認済みEvent version方針と再試行方針・例文の反映、広範囲の表記統一の延期、研究記録を確認。問題管理台帳変更なし。初回維持33/50キー・グループ（66.00%）、変更由来2・11・4件、全体レビュー確定5694/8785（64.82%）、新版original確定1195/2814キー・1133/2619グループを照合し、確認範囲内PASS、追加修正不要。

正規validate・report、進捗スクリプト自動テスト、差分チェック、ローカルworktree状態はCodex報告による。ChatGPT側のJSON重複定義の独立検査、正規検証・自動テストの独立実行、固定全50キーの全実装分岐の独立網羅確認、G2585等の発生元特定、ローカル状態確認は未実施または未完了。Goテスト・ビルド・ブラウザー・実機検証は双方未実施。P7C-30（途中のP7C-80を含む）完了後のカレンダー関連中間実機検証方針を維持する。本監査記録のみChatGPTが直接更新し、次バッチには未着手。

## P7C-80 最終確定（v0.27.0）

工程4のユーザー・ChatGPT独立監査を経て、固定9キー／9グループの承認済み初回訳を維持しreviewedに確定。初回翻訳・工程3翻訳HEAD `ba9dcd5d5f0db4c3c64a32723847ec2bc8239ed6`、辞書Blob `ec87b44d015cd36f933b849f154530c1dd5d003f`、工程5開始調査HEAD `f2264aedacac39c8426201b8b51dc5512b1068a6`。工程4の確認範囲はユーザー報告以上に断定しない。

初回訳維持9／9キー・9／9グループ（各100.00%）、変更・追加修正なし。正本用語集・翻訳ガイドラインは維持。編集用の共通エラー・詳細の連結、削除用への置換、翻訳時の一致条件に関する製品側問題候補をI18N-097に登録した。静的確認と実機再現・全到達条件・全影響範囲・最新上流・既存Issue／PR重複等の未確認事項を区別し、製品コード・辞書は変更しない。

v0.27.0全8785キー中reviewed 5675、intentional_english 28、translated 116、untranslated 2963、context_needed 3。レビュー確定5703／8785（64.92%）。P7-C新版投影originalに限る確定は1204／2814キー・1142／2619グループ。旧版の実績・分母は変更しない。

正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各5819件の独立再計算は不一致0。進捗変更は固定9キーのみで対象外とメタデータを維持。Goテスト、ビルド、ブラウザー・実機検証は未実施。エラーの実際の到達・表示とカレンダー削除の操作・表示幅は後続確認対象。工程6のChatGPT最終独立監査を待つ。

### P7C-80 工程6：ChatGPT最終独立監査

翻訳HEAD `ba9dcd5d5f0db4c3c64a32723847ec2bc8239ed6`、調査HEAD `428b836c4e6e8a738f39b920ccbbf2934171b741` の実リモート一致を確認。辞書Blob `ec87b44d015cd36f933b849f154530c1dd5d003f`、進捗Blob `96bcf379921613fb045f8b4cc53f3678a08d2cd9`、問題管理台帳Blob `f752ee6da926c616bded324383b83f4080460f7e`、用語集Blob `969f44a2acd282f26eca6eec076a1011866c47b2`、ガイドラインBlob `2162ad4ee0b1ed25ee7cbfedc157a342eb1111ed` を照合。工程2・4で固定9キーの初回訳、既存編集用訳との整合、辞書変更集合、承認訳維持を確認し、工程6で切り詰められたガイドライン・用語集の指定範囲を分割再取得した。

工程6では固定9キーのreviewed登録、進捗変更集合9キーとメタデータ維持、日英8785キーの集合一致・空訳・プレースホルダー、登録済み原文・訳文各5819件（計11638件）の独立SHA-256再計算で不一致0を確認。翻訳HEAD・辞書・用語集・ガイドライン維持、調査コミットの変更は進捗JSON・P7C_SCOPE.md・JA_LOCALIZATION.md・I18N_IMPLEMENTATION_ISSUES.mdのみ。初回維持9/9キー・グループ（100.00%）、全体レビュー確定5703/8785（64.92%）、新版original確定1204/2814キー・1142/2619グループを照合。I18N-097の承認済み記録と未確認事項を確認した。

`calendar_update_provider.go` のcalendarUpdateUnsupportedによる共通文と詳細の連結、`calendar_series.go` のタイムゾーン・floating time・繰り返し条件の生成例、`calendar_delete.go` の置換・再確認案内連結、`internal/handler/server_text.go` の完全一致・パターン・接頭辞・再帰翻訳処理と固定9キーの対応付けを独立確認。共通文＋詳細の組み合わせが登録されず、接頭辞でも処理されない例があることを静的に確認した。製品側問題候補の登録は妥当で、辞書の追加修正不要。確認範囲内PASS。

正規validate・report、進捗スクリプト自動テスト、差分チェック、ローカルworktree状態はCodex報告による。ChatGPT側のJSON重複定義の独立検査、正規検証・自動テストの独立実行、全9キーの全実装分岐・全到達条件・全影響範囲の網羅確認、最新上流・既存Issue/PR重複、ローカル状態確認は未実施。Goテスト・ビルド・ブラウザー・実機検証は双方未実施。P7C-30完了後のカレンダー関連中間実機検証方針を維持する。本監査記録のみChatGPTが直接更新し、次バッチには未着手。

## P7C-28 最終確定（v0.27.0）

工程4のChatGPT独立監査とユーザー追加承認を受け、G1043・G1064を反映して固定48キー／48グループをreviewedに確定。初回翻訳HEAD `1328ff5f5279a493f4106b2a96ff0fe4be52ebc5`、工程3翻訳HEAD `a6e9a831635ea82bf2627abfd2072fd31d8c527e`、工程5開始調査HEAD `7eaa65277bf208fb3a46adc26d9a2c157a7adca0`。工程4の具体的な独立確認範囲はユーザー報告以上に断定しない。

初回から変更7キー／7グループ、維持41キー／41グループ（各85.42%）。変更由来はChatGPT独立レビューG1049・G1066・G1071・G1072・G1073（G1066はユーザーによる表現調整あり）、Codex機能的整合性監査G1043・G1064（G1064はChatGPTによる修正案の調整あり）。確定用語の明確な適用漏れはなく、正本用語集・翻訳ガイドラインは維持。

G1043のカレンダー書き込み権限の案内と表示条件をI18N-098、G1064の移動前検証の文言と表示条件をI18N-099に登録。Codex静的確認およびChatGPT独立コード確認済み（ユーザー報告）。実機再現、全到達条件・全影響範囲、最新上流、既存Issue／PR重複は未確認。製品コード・英語原文は変更しない。

v0.27.0全8785キー中reviewed 5723、intentional_english 28、translated 116、untranslated 2915、context_needed 3。レビュー確定5751／8785（65.46%）。P7-C新版投影originalに限る確定は1252／2814キー・1190／2619グループ。旧版の実績・分母は変更しない。

追加承認2訳の逐語一致、工程3から固定2キーのみの辞書変更、初回から固定7キーのみの変更、固定48キーのみの進捗変更とメタデータ維持を確認。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各5867件の独立再計算は不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。終日予定、権限・移動の案内、読み上げ、表示幅と折り返しは後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

### P7C-28 工程6：ChatGPT最終独立監査

翻訳HEAD `0214e0df32fa224137b18c84956c576ee8400d73`、調査HEAD `a8f7ec6884b46cf8c30a7c7c9983a8f26384ede9` の実リモート一致を確認。辞書Blob `072cdcafd27c3c08a39dbf200718824f72253fb6`、進捗Blob `41285628ff8a6d87567544989d5a97acfd87164d`、問題管理台帳Blob `e7e93265e9843b4881fb710ce379a22badd31b93`、用語集Blob `969f44a2acd282f26eca6eec076a1011866c47b2`、ガイドラインBlob `2162ad4ee0b1ed25ee7cbfedc157a342eb1111ed`、移行対応表Blob `c25986bd396a9786787ca975a4ad28d598cd4b68` を照合。

工程2では全48グループの訳文と初回辞書差分を確認し、`calendar_update_provider.go` のcalendarUpdateDraftLocationによる予定データ検証を独立確認。工程4では承認5訳の逐語一致・変更集合と、`assets/js/app.js` のupdateCalendarCreateFormによる書き込み可否・認可判定、moveCalendarEventの終日扱い・タイムゾーン欠落の判定を確認し、追加2訳をユーザーが承認した。

工程6では承認7訳の逐語一致、工程3から固定2キーのみ・初回から固定7キーのみの辞書変更、固定48キーのreviewed登録と進捗変更集合48キー、対象外・メタデータ維持、日英8785キーの集合一致・空訳・プレースホルダー、登録済み原文・訳文各5867件（計11734件）の独立SHA-256再計算で不一致0を確認。工程5の翻訳変更は辞書のみ、調査変更は進捗JSON・P7C_SCOPE.md・JA_LOCALIZATION.md・I18N_IMPLEMENTATION_ISSUES.mdのみ。I18N-098・099の登録内容と未確認事項、初回維持41/48キー・グループ（85.42%）、変更由来5・2件、全体レビュー確定5751/8785（65.46%）、新版original確定1252/2814キー・1190/2619グループを照合。確認範囲内PASS、追加修正不要。

正規validate・report、進捗スクリプト自動テスト、差分チェック、ローカルworktree状態はCodex報告による。ChatGPT側のJSON重複定義の独立検査、正規検証・自動テストの独立実行、全48キーの全実装分岐・全到達条件・全影響範囲の網羅確認、最新上流・既存Issue/PR重複、ローカル状態確認は未実施。Goテスト・ビルド・ブラウザー・実機検証は双方未実施。P7C-30完了後のカレンダー関連中間実機検証方針を維持する。本監査記録のみChatGPTが直接更新し、次バッチには未着手。

## P7C-29 最終確定（v0.27.0）

工程4のChatGPT独立監査とユーザー追加承認を受け、固定G1109・G1113と別枠1キーを反映し、固定42キー／42グループをreviewedに確定。初回翻訳HEAD `be353737524b4aa5fd2f0bd30a88aac8769ecb54`、工程3翻訳HEAD `d1e572d6aebb254e0e33dfce34349a0e14ca0988`、工程5開始調査HEAD `d10d570f9c3999b46a521fd2a4d1cabd1c758561`。工程4の具体的な確認範囲はユーザー報告以上に断定しない。

初回から最終変更11キー／11グループ、維持31キー／31グループ（各73.81%）。G1113は初回訳に復帰し変更数に含めない。最終変更の工程2由来はユーザー指摘に基づくChatGPT提案G1089・G1090・G2474の3件、ChatGPT独立レビューG1086・G1087・G1092・G1095・G1098・G1104・G1109・G1121の8件。G1109の工程5追加承認修正は既変更の1件と重複し、Codex機能的整合性監査で提示した復旧成功の断定を避ける候補に基づく。G1113の工程5修正は初回訳への復帰である。

別枠の既存確定訳 `server.error.mailbox_oauth_is_not_configured_for_this_gofer` をG1098に統一し、reviewed・原文ハッシュを維持して訳文ハッシュを `123abbb31c046564d9c1eda10d8437274cf7e4c1a9a0b3b0272d677703a769e5` に更新。固定対象・維持率には含めない。正本用語集・翻訳ガイドラインは維持。G1109の重複防止と復旧成功の区別、G1113の選択済みカレンダーやユーザー別の取得エラー条件は静的に確認し、実機・全到達条件は未確認。既存のI18N-088・097等を維持し、製品コードは変更しない。

v0.27.0全8785キー中reviewed 5765、intentional_english 28、translated 116、untranslated 2873、context_needed 3。レビュー確定5793／8785（65.94%）。P7-C新版投影originalに限る確定は1294／2814キー・1232／2619グループ。旧版の実績・分母は変更しない。

追加承認3訳の逐語一致、工程3から固定2キー・別枠1キーのみの辞書変更、初回から固定11キーのみの変更、固定42キーと別枠1キーのみの進捗変更、別枠のreviewed・原文ハッシュと対象外・メタデータの維持を確認。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各5909件の独立再計算は不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。作成再試行、保存結果、権限案内、オンライン会議と長文の表示は後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

### P7C-29 工程6：ChatGPT最終独立監査

翻訳HEAD `9849e799878dc00d7bfe48832016ee79c5787b7d`、調査HEAD `778495a4123cc93b24ea59b96a85124752ad759c` と実リモートの一致を確認。辞書Blob `9e6d9f11e11243077fc993d655ad3dec8b4436f8`、進捗Blob `166c7c5db7a99f136effbcd914b3c361c32a0654`、固定対象Blob `e9dee4b59fb7c31baba11df64613001576e81b03`、移行対応表Blob `c25986bd396a9786787ca975a4ad28d598cd4b68`、用語集Blob `969f44a2acd282f26eca6eec076a1011866c47b2`、ガイドラインBlob `2162ad4ee0b1ed25ee7cbfedc157a342eb1111ed`、問題管理台帳Blob `e7e93265e9843b4881fb710ce379a22badd31b93` を照合。

工程2では提示された全42グループの対訳、関連既存訳、ガイドライン・用語集の指定範囲を確認し、12修正をユーザーが承認。工程4では工程3の12承認訳の逐語一致・変更集合、calendar_create.goの作成後保存失敗・設定済みカレンダー不在、calendar_create_provider.goの要求IDを用いる接続先別の重複防止、calendar_update.goのカレンダー不在、server_text.goの文言対応と別枠OAuthキーのreviewed状態を直接確認し、追加3訳をユーザーが承認。G1090の発生元は未特定。

工程6では追加承認3訳の逐語一致、工程3から固定2キー・別枠1キーのみの辞書変更、初回から固定11キー・別枠1キーの変更、固定42キー／42グループのreviewed登録と進捗変更集合43キー、対象外・メタデータ維持、別枠キーのreviewed・原文ハッシュ維持と訳文ハッシュ `123abbb31c046564d9c1eda10d8437274cf7e4c1a9a0b3b0272d677703a769e5`、日英8785キーの集合一致・空訳・プレースホルダー、登録済み原文・訳文各5909件（計11818件）の独立SHA-256再計算で不一致0を確認。翻訳変更は辞書のみ、調査変更は進捗JSON・P7C_SCOPE.md・JA_LOCALIZATION.mdのみ。固定対象・用語集・ガイドライン・問題管理台帳維持。初回維持31/42キー・グループ（73.81%）、変更由来3・8件とG1109の重複・G1113の初回訳復帰、全体レビュー確定5793/8785（65.94%）、新版original確定1294/2814キー・1232/2619グループを照合。確認範囲内PASS、追加修正不要。

正規validate・report、進捗スクリプト自動テスト、差分チェック、ローカルworktree状態はCodex報告による。ChatGPT側のJSON重複定義の独立検査、正規検証・自動テストの独立実行、全42キーの全実装分岐・全到達条件・全影響範囲の網羅確認、G1090の発生元特定、ローカル状態確認は未実施または未完了。Goテスト・ビルド・ブラウザー・実機検証は双方未実施。CodexセッションはC26・27・80・28・29の計185キーを処理し、C29終了時のコンテキスト使用率は92%（ユーザー報告）。C30は新規セッションへの切り替えを推奨する。P7C-30完了後のカレンダー関連中間実機検証方針を維持。本監査記録のみChatGPTが直接更新し、次バッチには未着手。

## P7C-30 最終確定（v0.27.0）

工程4のChatGPT独立監査は確認範囲内PASS、追加承認2訳を反映し、固定33キー／30グループをreviewedに確定。初回翻訳HEAD `cf77d160782fb5a0bda2bceecd2bda42d1f0371f`、工程3翻訳HEAD `01bc45c8a19ce1bbbba372582f4c0924d9c8fb9e`、工程5開始調査HEAD `c5d9b5df0edcf1c31c86bfd375d75de70010b2cf`。工程4の具体的な確認範囲はユーザー報告以上に断定しない。

初回訳からの変更は9キー／9グループ。変更由来はChatGPT独立レビュー7キー／7グループ（G1125・G1126・G1127・G1133・G1137・G1141・G1143）、Codex機能的整合性監査2キー／2グループ（G1140・G2497）。初回訳維持24／33キー（72.73%）、21／30グループ（70.00%）。

G1126の英語原文はエクスポートをCalDAVに限定するが、選択対象にはJMAP・Gmail・Outlookも含まれる。G1140・G2497の英語原文はサーバーによる受付拒否を示すが、通信エラーやタイムアウト等でも処理全体が中断し得る。いずれも日本語承認訳で条件に合わせて対応した原文不備として記録し、個別問題番号は付けない。新規カレンダー作成後の失敗時に連結された内部定型英語が翻訳されず残り得る問題はI18N-100に登録。固定対象外のHTTPステータス付き失敗理由は変更しない。正本用語集・ガイドラインは維持。

v0.27.0全8785キー中reviewed 5798、intentional_english 28、translated 116、untranslated 2840、context_needed 3。レビュー確定5826／8785（66.32%）。P7-C新版投影originalの確定は1327／2814キー・1262／2619グループ。旧版の実績・分母は変更しない。

追加承認2訳の逐語一致、工程3から固定2キーのみ・初回から固定9キーのみの辞書変更、固定33キーのみの進捗変更とメタデータ維持を確認。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各5942件の独立SHA-256再計算を実施し不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。インポート・エクスポートの操作、結果、文字切れ・折り返し等は後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

### P7C-30 工程6：ChatGPT最終独立監査

翻訳HEAD `21d9c1cfcf9b808a02af568908fd27dd3bc8c3e2`、調査HEAD `bd0acf8460e837d532e75ae7fb75dccb14be0f0e` の実リモート一致を確認。辞書Blob `fcf23cd317a1597b7f2d96850645bc77bec9af26`、進捗Blob `eff6cf26eef8c7e96f8c27d53b8f990b0ca9e746`、問題管理台帳Blob `d39cfdddba956ea6a994416ca291ad7a449cd7c2`、用語集Blob `969f44a2acd282f26eca6eec076a1011866c47b2`、ガイドラインBlob `2162ad4ee0b1ed25ee7cbfedc157a342eb1111ed`、作業規則Blob `8cb9b86c8a2bfc83a668193fe27042b837b941e9`、移行対応表Blob `c25986bd396a9786787ca975a4ad28d598cd4b68` を照合。

工程2・4では固定33キー／30グループの原文・初回訳・差分、承認7訳の逐語一致、calendarTransferProviderと選択肢生成、インポート停止時の件数・エラー生成、serverTextの完全一致・パターン・接頭辞・再帰変換を独立確認。追加2訳と問題管理方針はユーザー承認済み。工程6では追加2訳の逐語一致、工程3から固定2キーのみ・初回から固定9キーのみの辞書変更、固定33キーのreviewed登録・進捗変更集合33キー・対象外とメタデータ維持、日英8785キーの集合一致・空訳・プレースホルダー、登録済み原文・訳文各5942件（計11884件）の独立SHA-256再計算で不一致0を確認。翻訳コミットは辞書のみ、調査コミットは進捗JSON・P7C_SCOPE.md・JA_LOCALIZATION.md・I18N_IMPLEMENTATION_ISSUES.mdのみ。I18N-100の分類・静的根拠・未確認事項、G1126・G1140・G2497の原文不備の研究記録、固定対象外のHTTP理由維持を確認。初回維持24/33キー（72.73%）・21/30グループ（70.00%）、変更由来7・2件、全体レビュー確定5826/8785（66.32%）、新版original確定1327/2814キー・1262/2619グループを照合。確認範囲内PASS、追加修正不要。

正規validate・report、進捗スクリプト自動テスト、差分チェック、ローカルworktree状態はCodex報告による。ChatGPT側の規範文書の全指定範囲の分割再取得、JSON重複定義の独立検査、正規検証・自動テストの独立実行、JavaScript全表示経路・全33キーの全実装分岐・全到達条件・全影響範囲の網羅確認、最新上流・既存Issue/PR重複、ローカル状態確認は未実施または未完了。Goテスト・ビルド・ブラウザー・実機検証は双方未実施。C30の主担当完了を区切りとして、ユーザーの個別承認後に中間ビルド・Portainer更新・カレンダー領域の重点実機検証へ移行する。本監査記録のみChatGPTが直接更新し、次バッチ・ビルドには未着手。

## P7C-31 最終確定（v0.27.0）

工程4のChatGPT独立監査PASS・ユーザー追加承認を受け、固定G1160・G1164と別枠の既存確定訳2キーを反映し、固定48キー／35グループをreviewedに確定。初回翻訳HEAD `ec6d98d94698d0dc1654affdeffd369a7bba6337`、工程3翻訳HEAD `e4582ab3ef3e7e304a3ba4107ad61fe6e07d640d`、工程5開始調査HEAD `9cb74263dbd28a0734406acbccfe3f49e7c4742a`。工程4の確認範囲はユーザー報告以上に断定しない。

初回から変更7キー／7グループ、維持41／48キー（85.42%）・28／35グループ（80.00%）。工程2の変更由来はユーザー指摘に基づくChatGPT提案5件（G1153・G1160・G1161・G1163・G1172）、ChatGPT独立レビュー2件（G1164・G1169）。工程4で追加承認したG1160・G1164は既変更の2件と重複し、変更数に重ねて計上しない。G1163は承認訳を維持。

G1152・G1154・G1162は連続したメール処理失敗以外のファイル・フォルダー等のエラーにも使われ、G1153・G1161はサインイン前の設定・認証情報取得の失敗も含む。日本語訳で条件に合わせた原文不備として記録し、個別の問題番号は付けない。G1160は同じMessage-IDの既存メールもコピー先に保存済みと扱い、移動時には元メールを削除対象とする場合がある。再開時は保留中の削除を先に処理する。

G1163の回数はメール変更・下書き・送信済みコピーでは処理取得時、ラベル変更では失敗記録時に更新される。種別による更新時点の差を確認したうえで、利用者向けに「実行回数」を維持する。次回日時は初回実行待ちも含む。G1164の再試行は既存の処理識別子を維持して実行待ちに戻し、受付と開始・完了は別。結果不明時には結果確認として登録する経路もある。G1172はrule以外の既定分岐で、通常の利用者操作はyouとして記録されるが、未知・空の発生元も分岐上は除外されない。実機・全到達条件は未確認。

再試行・再実行・再開・続行、実行回数・次回実行日時・次回再試行日時の方針は実装上の動作・状態・用途で判断し、受付と開始・完了を区別する。正本用語集と翻訳ガイドラインの既存規定を補強。別枠の既存確定訳 `settings.operations.details.next_try` を「次回実行日時」、`settings.operations.details.attempts` を「実行回数」に修正し、同じ処理データの一覧・詳細を統一した。両キーのreviewedと原文ハッシュを維持し訳文ハッシュのみ更新、維持率には含めない。広範囲な既存訳の統一は最終横断監査へ送る。I18N-027・028の既存記録を照合し、今回の原文不備は承認済み日本語訳と本記録で対応するため問題管理台帳は維持。

v0.27.0全8785キー中reviewed 5846、intentional_english 28、translated 116、untranslated 2792、context_needed 3。レビュー確定5874／8785（66.86%）。P7-C新版投影originalに限る確定は1375／2814キー・1297／2619グループ。旧版の実績・分母は変更しない。

追加承認4訳の逐語一致、工程3から固定2キー・別枠2キーのみ、初回から固定7キーのみの辞書変更、固定48キー・別枠2キーのみの進捗変更、別枠のreviewed・原文ハッシュと対象外・メタデータ維持を確認。正規validate・report、進捗スクリプト自動テスト、全登録原文・訳文各5990件の独立SHA-256再計算を実施し不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。ジョブ再開、一覧・詳細の状態と日時、表示幅・折り返しは後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

### P7C-31 工程6：ChatGPT最終独立監査

翻訳HEAD `9d6245210c60a88dab8992352b0db16f8e8e7eb9`、調査HEAD `c6bdf17339f2189c19340203e0fe0a8856811f7b` の実リモート一致を確認。辞書Blob `50960075057c1e555d982fed27a05d7eeca08c07`、進捗Blob `2a6d8da5c4857bd357e141dffddd8c3f0e6a2305`、用語集Blob `27e13f07bc563e9dfe124542978d27596cce0956`、ガイドラインBlob `50e5ccd83f2db0e5a866558634fe33a12366ac6e`、工程5研究記録Blob `ad28fcb922a067cd90be8d73d3975b38818fc0c9`、作業規則Blob `8cb9b86c8a2bfc83a668193fe27042b837b941e9`、移行対応表Blob `c25986bd396a9786787ca975a4ad28d598cd4b68`、問題管理台帳Blob `d39cfdddba956ea6a994416ca291ad7a449cd7c2` を照合。

工程2・4で固定48キー／35グループの原文・訳文・承認差分、関連規範とP7B-14の判断履歴、ジョブ再開・保留削除・Message-ID既存判定、再試行登録、回数更新条件、一覧・詳細の表示データ、処理発生元・集計単位の主要実装を独立確認。工程6では追加承認4訳との一致、工程3から固定2キー・別枠2キーのみの辞書変更、初回から固定7キー／7グループの変更、固定48キーreviewed登録と進捗変更集合50キー、対象外・進捗メタデータ維持、別枠2キーのreviewed・原文ハッシュ維持と訳文ハッシュ更新を照合。日英8785キーの集合・空訳・プレースホルダーの不一致なし。行頭キー走査では英語に既知のcontacts.avatar.title重複のみ、日本語に重複なし。登録済み原文・訳文各5990件（計11980件）のSHA-256を独立再計算し不一致0。

翻訳コミットの変更ファイルは辞書・正本用語集、調査コミットは進捗JSON・P7C_SCOPE.md・JA_LOCALIZATION.md・JA_TRANSLATION_GUIDELINES.md。用語集の既存2項目への統合とガイドラインの関連規定補強、研究記録の原文不備・機能判断・別枠理由を確認。作業規則・問題管理台帳・実機確認記録・移行対応表は維持。初回訳維持41/48キー（85.42%）・28/35グループ（80.00%）、変更由来5・2件と追加修正の重複除外、全体レビュー確定5874/8785（66.86%）、新版original確定1375/2814キー・1297/2619グループを照合。確認範囲内PASS、追加修正不要。

正規validate・report、進捗スクリプト自動テスト、差分チェック、ローカルworktree状態はCodex報告による。ChatGPT側の正規検証・自動テスト独立実行、進捗JSONの重複定義検査、全48キーの全実装分岐・全到達条件・全プロバイダー経路の網羅確認、最新上流・既存Issue/PR重複、ローカル状態確認は未実施。Goテスト・ビルド・ブラウザー・実機検証は双方未実施。ジョブ再開、一覧・詳細の表示とカウンター更新、表示幅・折り返しは後続実機確認対象。Codexコンテキスト使用率はC30終了43%、C31工程1終了56%、工程5終了66%（ユーザー報告）。本監査記録のみChatGPTが直接更新し、次バッチは未着手。

## P7C-32 最終確定（v0.27.0）

工程4の辞書差分・承認訳照合PASSとユーザー追加承認を受け、固定G1201〜G1205の6キーを反映し、固定31キー／21グループをreviewedに確定。初回翻訳HEAD `618cbc836927d3ade2cf925c6d9e7641a2163e63`、工程3翻訳HEAD `c0a8e92587949e587b4e918dd7440192dedeae3a`、工程5開始調査HEAD `0b60ac76628a761f9291dafb3f4ab4cae68a3496`。工程4の実装コード独立確認は未完了で、工程6で補完する（ユーザー報告）。

初回からの変更は6キー／5グループ、維持25／31キー（80.65%）・16／21グループ（76.19%）。工程2はユーザー指摘に基づく文末修正で、工程4の機能的整合性監査後の追加承認は同じG1201〜G1205に重なり、変更数を二重計上しない。追加修正は英語原文の説明不足に起因し、初回翻訳や規範文書の再参照方式に起因する品質低下とは区別する。

G1201〜G1205の英語原文は取消後に変更前の状態へ戻ると説明するが、移動元フォルダーの削除、同種の別変更の残存等により一律には復元されない。ラベルは対象変更の逆操作でありラベル全体の過去状態を復元するものではない。ユーザー承認訳は対象・制約を示す。サーバーへ取消要求は送らず、Gofer内の保留変更のみを取り消し、完了可能な変更は継続する。実装の静的確認であり、全プロバイダー・全到達条件・実機は未確認。

G1197は更新日時、欠ける場合は登録日時を使用し、専用の保留開始時刻を保持していない。G1198のサーバーで削除されたという原文は、検出結果に一定期間現れないことから削除済みと判定する実装との差がある。両訳は今回維持し、表示条件・原因の実機確認を後続に残す。対象外 `settings.operations.undo.delete` は維持。取消処理の不可逆性の警告と復元条件を、正本用語集の既存Undo項目に統合。

一括取消でアカウント別の部分失敗が成功通知に反映されない問題候補はI18N-101に登録。Codex静的確認とChatGPTの実装独立確認未完了を区別し、実機・全条件・最新上流・Issue／PR重複は未確認。原文と実装の不一致は承認日本語訳と本記録で対応し、別の個別番号を必須としない。

v0.27.0全8785キー中reviewed 5877、intentional_english 28、translated 116、untranslated 2761、context_needed 3。レビュー確定5905／8785（67.22%）。P7-C新版投影originalに限る確定は1406／2814キー・1318／2619グループ。旧版の分母・実績は変更しない。

追加承認6訳の逐語一致、工程3から固定6キーのみ・初回から固定6キー／5グループのみの辞書変更、固定31キーのみの進捗変更とメタデータ維持を確認。正規validate・report、進捗スクリプト自動テスト、全登録原文・訳文各6021件の独立SHA-256再計算で不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。取消の表示・部分失敗・長文の折り返しと保留条件は後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

## P7C-32 工程6 最終独立監査（2026-12-15）

- **判定：PASS。** 監査基準の実リモート翻訳HEAD `1bc450a2fc628b74a8369fe1296dda0b0d3d6a53`、調査HEAD `8956e46773fb2a5f8959548d7b4bd29f87bfd6d7`。辞書Blob `ed84d5fae5645adce9c3cdb5575ee4dec918c5ab`、進捗 `68d5634f539e33fcae4169f04c5f1eb238a2134a`、用語集 `ffdbf63623fbfc45454925e478b819123792f93e`、対象記録 `b318250fd7f9ebabf2a21a60095d347396fac649`、問題台帳 `1de720f7f3a087115fbd488e4594b959920e7fe1` を取得・照合。
- ChatGPT独立確認：移行表original固定31キー／21グループ、辞書・進捗差分は固定対象のみ、追加承認6キー逐語一致、初回差分6キー／5グループ、対象外・進捗メタデータ維持。英日各8785キー集合一致、空訳・プレースホルダー不一致0。登録済み原文・訳文各6021件（計12042件）のSHA-256を独立再計算し不一致0。全体確定5905／8785、C新版original確定1406／2814キー・1318／2619グループ。
- 工程4の未完了実装確認を補完：`internal/views/settings.templ` 6806–6860、6990–7040、7197–7216、7276、7322–7326行、`internal/storage/mail_operation_groups.go` 36–40、266–300行、`mail_operations_undo.go` 68–195行から集計・発生元・保留日時・取消範囲・復元制約を確認。`folder_reconciliation.go` 19、116–146、237–259行で24時間の猶予と削除判定・保留処理を確認。追加承認訳と維持判断は妥当。
- I18N-101を独立静的確認：`internal/handler/mail_operations.go` 349–393行、`user_mail_operations.go` 167–223行でアカウント別Skippedと成功応答、`assets/js/app.js` 12509–12527行で内訳を使用しない成功通知を確認。台帳の工程5時点の記述は履歴として維持し、本記録で確認状況を補足する。実機・全到達条件・最新上流・Issue／PR重複は未確認。
- 正本Undo項目の1行変更、研究履歴・対象記録・問題台帳の追加、両ブランチ変更範囲を確認。Codexの正規validate・report・進捗自動テスト・差分チェック成功は報告実績であり、ChatGPTによる再実行ではない。ローカルworktree、Goテスト、ビルド、ブラウザー・実機、全プロバイダー・全到達条件、JSON重複の独立検査は未実施。追加修正不要。

## P7C-33 最終確定（v0.27.0）

工程4のChatGPT独立監査通過とユーザー追加承認を受け、G1221・G1234を反映し、新版originalの固定46キー／46グループをreviewedに確定。旧固定50キーのうち1キーはretired、3キーはmoved_to_eであり、別枠レビューのtranslated 10キーは含めない。対象集合はユーザー承認済み。初回翻訳HEAD `778601bac2693b2873a24813467eedc2791149bb`、工程3翻訳HEAD `d07ecd5ad01b17799a8c6116e65b9e18a596d436`、工程5開始調査HEAD `81590bed694eb140f2586a17ed7a1a136930b69b`。

初回から変更9キー／9グループ、維持37／46キー・37／46グループ（各80.43%）。変更由来はユーザー指摘に基づく修正4件、ChatGPT独立レビュー4件、Codex機能的整合性監査後の追加修正2件。G1221は工程2と工程4の変更対象が重複し、変更数には1件として計上する。工程4の関連実装の独立確認と追加承認はユーザー報告による。

G1221は英語原文の全アカウントという説明と、削除中・メール同期無効アカウントを除く `internal/views/helpers.go` の統合タグ生成条件との差に対応する。G1234はフォルダーの更新成功数と処理終了数を区別する。`internal/mail/sync.go` の `fullFolderSync` と `internal/mail/outlook_graph.go` はフォルダー処理の失敗・中止時にも終了イベントを発行し、`account_folders_done` を設定する。`assets/js/app.js` の `updateMailSyncFolderProgress` は終了イベントでフォルダーをcompleteとし、件数が総数以上ならアカウントをsyncedとする経路がある。これらは静的な経路の確認であり、実機での表示・イベント順序、全プロバイダー・全到達条件は未確認。製品不具合とは断定しない。ChatGPTの独立確認はユーザー報告と区別して記録する。

v0.27.0全8785キー中reviewed 5923、intentional_english 28、translated 116、untranslated 2715、context_needed 3。レビュー確定5951／8785（67.74%）。P7-C新版投影originalの確定は1452／2814キー・1364／2619グループ。旧版の固定実績・分母は変更しない。正本用語集・翻訳ガイドライン・作業規則・問題管理台帳は維持。Goテスト、ビルド、ブラウザー・実機検証は未実施。同期の失敗・中止・部分結果、タグ表示、文字切れ・折り返しは後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

追加承認2訳の逐語一致、工程3から固定2キーのみ・初回から固定9キーのみの辞書変更、固定46キーのみの進捗変更とメタデータ維持を照合。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各6067件（計12134件）の独立SHA-256再計算を実施し不一致0。

## P7C-33 工程6 最終独立監査（2026-12-16）

- **判定：PASS。** 監査基準の実リモート翻訳HEAD `df8bdde1fb1cff856d570aef316a878a348b10e5`、調査HEAD `b09e77b2a15b32a301cd76e732d998eefb9d88a1`。辞書Blob `ce387a39613ffcef19b38010adf5abcffcd1aef8`、進捗 `23624bbb9edcf3c1f44763acfa3d6668e04eae91`、対象記録 `d8921c216b5221efb5971b02617d7418c3fcbbf7`、移行対応表 `c25986bd396a9786787ca975a4ad28d598cd4b68` を取得・照合。
- ChatGPT独立確認：新版originalのグループID付き固定46キー／46グループ、全件reviewed、工程3から辞書変更2キー・追加承認2訳逐語一致、初回から変更9キー／9グループ、維持37／46（80.43%）。進捗変更は固定46キーのみ、対象外とメタデータ維持。英日各8785キー集合一致、空訳・プレースホルダー不一致0。登録済み原文・訳文各6067件（計12134件）のSHA-256を独立再計算し不一致0。全体確定5951／8785、C新版original確定1452／2814キー・1364／2619グループ。
- 工程4の独立静的確認：`internal/views/helpers.go` 695行付近の削除中・メール同期無効アカウント除外、`internal/views/folders_manage.templ` 23–100行および `internal/handler/folder_manage.go` 200行付近の管理画面分岐と取得経路からG1221を確認。`internal/mail/sync.go` 1230–1350、1588–1665行、`internal/mail/user_imap_manual.go` 119–175行、`assets/js/app.js` 13504–13506、13761–13762、13815–13880行から処理終了数・失敗中止時の終了イベント・表示状態を確認しG1234を支持。全イベント経路・実機表示・全プロバイダー・全到達条件は未確認。製品不具合とは断定しない。
- 工程5の両ブランチ変更範囲、研究履歴・対象記録の追記、正本用語集・ガイドライン・作業規則のBlob維持を確認。Codexの正規validate・report・自動テスト・差分チェック成功は報告実績でありChatGPTによる再実行ではない。ローカルworktree、Goテスト、ビルド、ブラウザー・実機、JSON重複の独立検査は未実施。追加修正不要。

## P7C-81 最終確定（v0.27.0）

ユーザー・ChatGPTの翻訳レビューで初回訳全件が承認された。固定3キー／2グループの小規模バッチについてユーザー承認による例外として工程3・4の個別報告・担当交代を省略し、Codexが必要な機能的整合性を確認して工程5で確定した。未承認修正候補・不整合は確認範囲内でなし。初回訳維持3／3キー・2／2グループ（各100%）。辞書変更なし。初回翻訳HEAD `5f40336710fc9e5786ab605ebfe3a4c18c2d262a`、工程5開始調査HEAD `2f4a4c98c093e1672008f1661b3d27c298e4d787`。

G2507の複数アカウント用原文は `internal/handler/handler.go` の `handleSyncMail` および `internal/handler/user_sync_controls.go` の `handleUserManualSync` で生成され、`htmlStatus` を通じ `serverText` のパターンで件数を抽出、数値整形と複数形選択を行う。通常の単数原文はパターンより先に完全一致する別キーを使用する。パターンoneの通常の単数経路への到達は確認していない。日本語のone／otherは同訳で、単数用の既存確定訳とも一致する。

G2599の原文は `handler.go` の `handleSyncMailAccount` が指定IDをメール同期対象一覧で見つけられないときに生成する。`user_storage.go` の通常ユーザー向けルートは `handleUserManualSync` に振り分け、該当IDがなければ別の404応答を返す。MCPの `sync_accounts` は事前にアカウントを確認して旧ハンドラーを直接呼ぶが、G2599に実際に到達する条件は確定していない。静的確認であり、実機・全到達経路・全プロバイダーは未確認。

v0.27.0全8785キー中reviewed 5926、intentional_english 28、translated 116、untranslated 2712、context_needed 3。レビュー確定5954／8785（67.77%）。P7-C新版originalの確定は1455／2814キー・1366／2619グループ。旧版の実績・分母、正本用語集・翻訳ガイドライン・作業規則・問題管理台帳は維持。Goテスト、ビルド、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

承認3訳の逐語一致、辞書変更なし、進捗変更が固定3キーのみでメタデータ・対象外維持を照合。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各6070件（計12140件）の独立SHA-256再計算を実施し不一致0。

## P7C-81 工程6 最終独立監査（2026-12-16）

- **判定：PASS。** 監査基準の実リモート翻訳HEAD `5f40336710fc9e5786ab605ebfe3a4c18c2d262a`、調査HEAD `0351a6e69eb2c1ebaf169fb62d1ad96218bbf121`。辞書Blob `6517ab462c9be8ad431eee033330c589e8bb0071`、進捗 `12cbc87bbb8dd5c9163a7074255a756f0e6df2e2`、対象記録 `75213cc5ece648553d6a909103f5cfa47024b598`、移行対応表 `c25986bd396a9786787ca975a4ad28d598cd4b68` を取得・照合。
- ChatGPT独立確認：新版original固定3キー／2グループ、全件reviewed、初回辞書から変更なし、承認3訳一致、初回訳維持率各100%。進捗変更は固定3キーのみ、対象外とメタデータ維持。英日各8785キー集合一致、空訳・プレースホルダー不一致0。登録済み原文・訳文各6070件（計12140件）のSHA-256を独立再計算し不一致0。全体確定5954／8785、C新版original確定1455／2814キー・1366／2619グループ。
- 工程2でG2507のパターン変換・既存単数確定訳との整合および関連ハンドラーの一部を独立確認。G2599の全到達条件、G2507のone経路、全プロバイダー・実機は未確認。ユーザー承認による今回限りの工程3・4個別報告・担当交代省略と機能的整合性確認の記録を確認。恒久的な作業規則変更なし。
- 調査ブランチの変更範囲は進捗・対象記録・研究履歴の3ファイル。正本用語集・ガイドライン・作業規則のBlob維持を確認。Codexの正規validate・report・自動テスト・差分チェック成功は報告実績でありChatGPTによる再実行ではない。ローカルworktree、Goテスト、ビルド、ブラウザー・実機、JSON重複の独立検査は未実施。追加修正不要。

## P7C-34 最終確定（v0.27.0）

工程4の承認訳・辞書差分独立監査PASSとユーザー追加承認を受け、G1255とG1270の3キーを反映し、新版original固定38キー／33グループをreviewedに確定。旧固定42キーのうちretired 1、moved_to_e 3は含めない。初回翻訳HEAD `3be0e3b076e9b1a75402402f4371127f75886949`、工程3翻訳HEAD `6aea09a0dc738c9e4221e800f74ec87493d7a43b`、工程5開始調査HEAD `b0ba4324c85079ec91c25a796aea4042e758dc40`。工程4の確認範囲はユーザー報告による。

初回から変更16キー／15グループ、維持22／38キー（57.89%）・18／33グループ（54.55%）。変更由来はユーザー指摘に基づく修正7グループ、ChatGPT独立レビュー7グループ、Codexの機能的整合性監査後の追加修正2グループ。G1270は既変更2キーと追加修正が重複し、変更数に二重計上しない。G1255・G1270の追加修正は英語原文と実装上の意味の不一致への対応として区別する。G1263のアドレス帳は既存確定用語の適用漏れに対する修正。

Pollingの機能名・設定項目名、説明中の名詞・動作、技術診断・説明の訳し分けを正本用語集の既存項目に統合。自然なです・ます調と過剰にへりくだらない方針、自然な敬語の維持、既存確定訳の横断整理を最終総合監査まで延期し機械的な一括置換をしない方針を翻訳ガイドラインに記録。

フォールバック理由の翻訳漏れをI18N-102に登録。初期描画後の30秒更新でdata属性の英語を再利用する経路と、接続中の理由の末尾ピリオドによる `i18n.Stored` の完全一致漏れの可能性を区別する。Codex静的確認、実機・全到達条件・最新上流・Issue／PR重複・ChatGPT独立実装確認は未確認。製品コードは変更しない。

v0.27.0全8785キー中reviewed 5964、intentional_english 28、translated 116、untranslated 2674、context_needed 3。レビュー確定5992／8785（68.21%）。P7-C新版originalの確定は1493／2814キー・1399／2619グループ。旧版の実績・分母は維持。Goテスト、ビルド、ブラウザー・実機検証は未実施。Webhook接続、IDLE制限・復帰、理由表示、長文の折り返しは後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

追加承認2グループ・3キーの逐語一致、工程3から固定3キーのみ・初回から固定16キー／15グループのみの辞書変更、固定38キーのみの進捗変更と対象外・メタデータ維持を確認。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各6108件（計12216件）の独立SHA-256再計算を実施し不一致0。

## P7C-34 工程6 最終独立監査（2026-12-16）

- **判定：PASS。** 監査基準の実リモート翻訳HEAD `7fd025f9abac97d31e04c2d5e67a8f654a03ad3f`、調査HEAD `13939c355fb58b809b043e478873e9bd0065b33c`。辞書Blob `b61c87625eb22a2038ee7ffb621dd06efd24479e`、英語辞書 `9b5c2a547ae4842a9861fc2bf9b3fd037c85a102`、進捗 `403da2ecc8bb259829ee09b548fe2826f32c08ba`、対象記録 `3c986924844f51aef54144e91a7f1221a5ffce9a`、移行対応表 `c25986bd396a9786787ca975a4ad28d598cd4b68` を取得・照合。
- ChatGPT独立確認：固定38キー／33グループの全件reviewed、工程3から追加承認3キーのみ変更し逐語一致、初回から16キー／15グループ変更、維持22キー／18グループ（57.89%／54.55%）。対象外辞書・進捗・メタデータ維持、英日各8785キー集合一致、空訳・非文字列・プレースホルダー不一致0。登録済み原文・訳文計12216件のSHA-256を独立再計算し不一致0。全体確定5992／8785、C新版original確定1493／2814キー・1399／2619グループ。
- 工程4でG1255のエラー詳細生成、G1270の接続数履歴の更新・保持、G1261の連結結果を独立確認。I18N-102は初期描画の翻訳と生理由のdata属性、30秒更新、接続中理由の生成元と末尾ピリオド、SSEからStoredへの渡し方を独立静的確認。全到達条件・全影響範囲・実機再現・上流重複は未確認。
- 工程5の変更範囲は翻訳側の辞書・用語集、調査側の進捗・対象記録・研究履歴・問題管理台帳・ガイドライン。用語集のPolling既存1項目への統合、自然な敬語と横断整理延期の方針、I18N-102の2経路の記録を確認。用語集Blob `ea415197d7a80aa244900e49732d55db97f237e7`、ガイドライン `e66a640b55fc1aa0de1ba4bffd42d669ebecb786`、台帳 `1148bee742e840c7e5c99605efd7d1c2e38c0d4c`。製品コード・作業規則の変更なし。
- Codexの正規validate・report・自動テスト・差分チェック成功とローカルworktree確認は報告実績であり、ChatGPTによる再実行ではない。JSON重複の独立検査、Goテスト、ビルド、ブラウザー・実機確認は未実施。追加修正不要。Codexコンテキスト使用率は開始57%、工程1終了67%、工程5終了78%（ユーザー報告）。C35は機能領域が変わるため新規セッションを推奨。本監査記録のみ更新し次バッチには着手しない。

## P7C-35 最終確定（v0.27.0）

工程4のChatGPT独立監査通過・追加修正なしをユーザーから受け、新版original固定48キー／42グループをreviewedに確定。初回翻訳HEAD `f817fc9f1148579fc1ade342dd1b117fc34eb328`、工程3翻訳HEAD `36695bdd1e8962fce8ed476ee6a9ac4b731a1675`、工程5開始調査HEAD `927b3ffe08c34a948764778fcaeec8cf28f17258`。工程4の判定はユーザー報告による。

初回からの変更は8キー／8グループで、いずれもChatGPT独立レビューの提案をユーザーが承認。維持は40／48キー（83.33%）、34／42グループ（80.95%）。工程5で辞書変更なし。G1312・G1328は先行ルールによる別アカウントへの移動処理の登録と実行完了を区別する。後続翻訳に必要な登録と完了の区別を正本用語集に追加した。

カテゴリ追加で変更0件の通知は、対象IDが存在しない場合にも生じ得る実装上の可能性がある。通常UIでの到達条件は未確認であり、製品不具合と断定しない。旧形式の履歴と外部エラー詳細は原文のまま表示される。これらはCodexの静的確認であり、実機・全到達条件は未確認。問題管理台帳・翻訳ガイドライン・作業規則は維持する。

v0.27.0全8785キー中reviewed 6012、intentional_english 28、translated 116、untranslated 2626、context_needed 3。レビュー確定6040／8785（68.75%）。P7-C新版originalの確定は1541／2814キー・1441／2619グループ。旧版の実績・分母は維持する。

初回からの辞書変更8キー／8グループ、工程5の辞書維持、進捗変更が固定48キーのみで対象外・メタデータを維持したことを確認。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各6156件（計12312件）の独立SHA-256再計算は不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。カテゴリ操作、履歴の連結・表示幅・折り返し、別アカウント移動は後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

## P7C-35 工程6 最終独立監査（2026-12-17）

- 判定：PASS（下記の未実施事項を除く）。監査基準の翻訳HEAD `74b297e1c323b56a9655753eec25d35a68821c24`、調査HEAD `8b0c74c39ccffc6184353498369cef1f8886b30d`。辞書Blob `2405f36e8b549145e9b7df4ddd684fbb04ff7067`、英語辞書 `9b5c2a547ae4842a9861fc2bf9b3fd037c85a102`、進捗 `e2a8205804c259bacd20cb9902ee8a711ab62488`、用語集 `b2d0e2aac4225fb1318762ff3e368fa24a49d453`、対象記録 `29368bc66f61d85856b496e3c06dcf0eaecb409c`、移行対応表 `c25986bd396a9786787ca975a4ad28d598cd4b68`。
- 独立確認：新版original固定48キー／42グループがreviewed、進捗変更は固定48キーのみで対象外とメタデータを維持。全48キーのハッシュ登録とプレースホルダー一致を確認したが、ハッシュ値の独立再計算は未実施。工程3差分は承認8キーのみで逐語一致、工程5で辞書変更なし。初回訳維持40／48キー・34／42グループ。全体の状態別集計はreviewed 6012、intentional_english 28、translated 116、untranslated 2626、context_needed 3。
- 工程5の変更範囲は翻訳側の用語集、調査側の進捗・対象記録・研究履歴。用語集の別アカウント移動の登録と完了の区別を確認。G1312・G1328の実装文脈は工程2・4で独立確認。カテゴリ追加0件通知の異常時の通常UI到達性は未確認。
- Codex報告のvalidate・report・自動テスト・差分チェック成功、登録済み原文・訳文各6156件のハッシュ再計算不一致0、worktree状態は独立再実行・直接確認していない。JSON重複検査、Goテスト、ビルド、ブラウザー・実機検証も未実施。追加修正不要。Codexコンテキスト使用率は工程5終了時41%（ユーザー報告）。

## P7C-36 最終確定（v0.28.0）

工程4のChatGPT独立監査PASS・追加修正なしをユーザーから受け、v0.28.0で有効なoriginal固定40キー／36グループをreviewedに確定。初回翻訳HEAD `bbe2f29b7d42f0b03064da1d75779f526e4b3988`、工程3翻訳HEAD `2a20330a61560153d2c286794ae766225dc7bcb6`、工程5開始調査HEAD `49344976e3eb1ebfbd78ceaa90d891753f1ac1f3`。工程4の判定はユーザー報告による。工程5で辞書変更なし。

初回からの変更はユーザー承認の7キー／7グループ、維持は33／40キー（82.50%）、29／36グループ（80.56%）。提案元の内訳は未指定。G1334は同一メール・移動先の移動レコードの存在を表し、移動完了を保証しない。ワーカーは処理開始を試みた後、開始できなかった場合も含めレコードをキューから削除する。これはCodexの静的確認で、実機・全到達条件は未確認。対象外の同種の既存訳2キーは指示に従い維持した。

G1364は初回訳を維持。`mailrules.UniqueName` は同名ルールの追加時に番号を付け、長い名前は上限に収まるよう短縮する。名前の短縮を含む表示・操作結果は後日の実機確認対象とする。正本用語集・翻訳ガイドライン・作業規則・問題管理台帳は維持する。

v0.28.0全8908キー中reviewed 6049、intentional_english 28、translated 115、untranslated 2713、context_needed 3。レビュー確定6077／8908（68.22%）。v0.28.0の辞書に存在するP7-C旧originalの確定は1580／2813キー・1476／2618グループ。削除キーを除いた現行の集計であり、旧版の分母・実績は変更しない。

承認7訳の逐語一致、初回から対象7キーのみの変更、工程5の辞書維持、進捗変更が固定40キーのみで対象外・メタデータを維持したことを確認。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各6192件（計12384件）の独立SHA-256再計算は不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。カテゴリ・条件、履歴の連結と表示幅、不足参照の再有効化、同名ルール・長い名前の短縮は後続実機確認対象。工程6のChatGPT最終独立監査を待つ。

## P7C-36 工程6 最終独立監査（2026-12-19）

- **判定：PASS（下記の未実施事項を除く）。** 監査基準の実リモート翻訳HEAD `2a20330a61560153d2c286794ae766225dc7bcb6`、調査HEAD `a9168ce3812c277e47690d653f26a46191ffd73e`。辞書Blob `32d85deab5fadc7b8804e93d0d089b996140c6a2`、進捗Blob `997d5baef5be5930f6680c0eab407dbb9ff43bc0`、対象記録Blob `e3159239b9a701ef04f5dc5d8b7456cd2d8c47f7`。
- 独立確認：初回コミットの辞書変更40キーと工程5の進捗変更40キーが一致し、全件reviewed、原文・訳文ハッシュが登録されている。対象外進捗とメタデータ維持、対象40キーのプレースホルダー一致、英日辞書各8908キーの集合一致。全体の状態別集計はreviewed 6049、intentional_english 28、translated 115、untranslated 2713、context_needed 3。固定グループの独立抽出とハッシュ値の独立再計算は未実施。
- 工程3差分は承認7キーのみで訳文は逐語一致。工程5で翻訳HEAD・辞書を維持し、調査側の変更は進捗・対象記録・研究履歴の3ファイル。G1334のレコード存在判定とワーカーによる処理開始後の削除、G1364の同名時の番号追加・長い名前の短縮を静的に独立確認。G1364の表示・操作結果は後日実機確認する。追加修正不要。
- Codex報告の正規validate・report・進捗自動テスト・差分チェック成功、登録済みハッシュ各6192件の再計算不一致0、worktree状態は独立再実行・直接確認していない。JSON重複検査、Goテスト、ビルド、ブラウザー・実機、全到達条件も未確認。

## P7C-37 最終確定（v0.28.0）

工程4のChatGPT独立監査は確認範囲内PASS・追加修正なし（ユーザー報告）。承認済み辞書を維持し、v0.28.0のoriginal固定48キー／41グループをreviewedに確定。初回翻訳HEAD `1e386e789f5630b17f39c7ebd8e8519515b68c48`、工程3翻訳HEAD `072a6de8d27d25b30d9ddd616cae2803ea5b83ef`、工程5開始調査HEAD `d5e404afa2c9cf2def7d77aa803ff8a81e1a74fd`。工程5で辞書変更なし。

初回からの変更はユーザー承認10キー／8グループ、維持38／48キー（79.17%）・33／41グループ（80.49%）。提案元の内訳は未指定。G1397の「メールマガジン」は当該文章での採用であり、正本用語集の方針は変更しない。G1387は変更見込みの数値と文言を別要素に描画するため、表示・折り返しを後日の実機確認対象とする。

手動実行の失敗件数が変更済み・未変更数と重なり得ることと、変更0件時に失敗数の案内を表示しない経路をI18N-103に登録。既存台帳に同一経路の記録は見つからず、I18N-101の一括取り消しとは別。Codexの静的確認であり、実機・全到達条件・影響範囲・最新上流・上流Issue／PR重複・ChatGPT独立実装確認は未確認。承認済みG1376〜G1378は維持し、製品コードは変更しない。

v0.28.0全8908キー中reviewed 6097、intentional_english 28、translated 115、untranslated 2665、context_needed 3。レビュー確定6125／8908（68.76%）。v0.28.0辞書に存在するP7-C旧originalの確定は1628／2813キー・1517／2618グループ。削除キーを除いた現行の集計で、旧版の分母・実績は変更しない。

承認8グループ・10キーの逐語一致、初回から対象10キーのみの変更、工程5の辞書維持、進捗変更が固定48キーのみで対象外・メタデータを維持したことを確認。正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各6240件（計12480件）の独立SHA-256再計算は不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。手動実行の結果・停止、G1387の表示・折り返しは後日実機確認する。工程6のChatGPT最終独立監査を待つ。

## P7C-37 工程6 最終独立監査（2026-12-19）

- **判定：PASS（下記の未実施事項を除く）。** 監査基準の実リモート翻訳HEAD `072a6de8d27d25b30d9ddd616cae2803ea5b83ef`、調査HEAD `79f26c298671fb5e2a37cfad39fa63bfc4115708`。辞書Blob `c2ab1533784a879b4a4c7b054f89138e8e35e730`、進捗Blob `5c29b74cd247a023a0719c454c801985b60d9793`、対象記録Blob `53cf70c5a5346da6e373c64149933f77f15064b8`。
- 独立確認：工程3は承認8グループ10キーのみの辞書変更で逐語一致し、工程5で翻訳HEAD・辞書を維持。初回翻訳の辞書変更48キーと工程5の進捗変更48キーが一致し、全件reviewed、原文・訳文ハッシュが登録されている。対象外進捗・メタデータ維持、対象48キーのプレースホルダー一致、英日辞書各8908キーの集合一致。固定グループの独立抽出、登録ハッシュ値の独立再計算は未実施。
- 工程5の変更は進捗・対象記録・研究履歴・問題管理台帳の4ファイル。I18N-103の対象経路について、変更0件時の早期returnと失敗数表示の分岐、実行結果の変更・未変更・失敗集計を独立静的確認した。実機再現・全到達条件・最新上流と上流Issue／PR重複は未確認。G1387の表示・折り返しは後日実機確認する。追加翻訳修正不要。
- 正規validate・report、進捗スクリプト自動テスト、登録済み原文・訳文各6240件のSHA-256再計算、差分チェック、両worktreeのクリーン状態はCodexの報告による。ChatGPT側では正規検証・自動テスト、全ハッシュ再計算、JSON重複キー検査、固定対象の全実装経路調査、ローカルworktree、Goテスト・ビルド・ブラウザー・実機検証は未実施。維持率38/48キー（79.17%）・33/41グループ（80.49%）は工程5記録との照合による。

## P7C-38 最終確定（v0.28.0）

工程4の独立監査完了・追加3訳のユーザー承認を受け、v0.28.0のoriginal固定42キー／42グループをreviewedに確定。工程4の結果はユーザー報告による。初回翻訳HEAD `49f5d6a4ce102859882169cd9cc3b855efa65345`、工程3翻訳HEAD `01fa42b72ad96849d6e3e80c54e83afb20f67b98`、工程5開始調査HEAD `58d6103cd32c8683809e74766f4107c9c853fcf4`。工程5で翻訳3キーを変更した。

初回からの変更は12キー／12グループ、維持30／42キー・30／42グループ（各71.43%）。G1426はユーザー指摘。G1415はユーザー指摘による工程3の変更をCodexの機能的整合性監査に基づきChatGPTが再構成した承認訳に更新した。同一グループのため一度だけ数える。G1410・G1422・G1425・G1434・G2400・G2432・G2442・G2565は工程2のChatGPT提案、G1423・G1424は工程4のChatGPT追加指摘による。

G1415はルールの迷惑メール操作と「迷惑メールとして報告」の移動結果を対応づけた。IMAP・JMAPはサーバーのフィルター学習もキューに登録し、GmailはSPAMラベルの追加と受信トレイ等のラベル除去、Outlookは移動APIを使う。全プロバイダーで独立した報告操作と移動操作を順に行うとは説明しない。G1423・G1424はmailRuleFolderNameの欠落先表示で、移動要約の「{folder}に移動」に挿入されると「「フォルダー名」（見つかりません）に移動」「アカウントの「フォルダー名」（見つかりません）に移動」となる。条件要約・検索文字列・実行範囲名の共用経路も静的確認した。実画面の表示は未確認。

G1426はルール名の入力例で、既存のrules.emptyの「メールマガジン」と統一した。正本用語集のNewsletter「ニュースレター」は標準用語として維持する。入力例に既存訳を適用した個別判断のため、採録基準に従い用語集への追記は行わない。G2565は比較値の500文字制限で、既存の「比較する文字列」と整合する。ラベル名の制限とは区別する。

追加3訳の逐語一致、工程3の承認訳維持、初回から固定12キーのみの変更、進捗変更が固定42キーのみで対象外・メタデータを維持したことを確認。v0.28.0全8908キー中reviewed 6139、intentional_english 28、translated 115、untranslated 2623、context_needed 3。レビュー確定6167／8908（69.23%）。現行辞書に存在するP7-C旧originalの確定は1670／2813キー・1559／2618グループ。旧版の分母・実績は維持する。

正規validate・reportと進捗スクリプト自動テスト、差分チェックを実施。登録済み原文・訳文各6282件のSHA-256再計算は不一致0。Goテスト、ビルド、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

### P7C-38 工程6 ChatGPT最終独立監査（確認範囲内PASS）

- 基準：翻訳HEAD `c294ab568a8113cc509c321cffc04461d9ff151b`、調査HEAD `f3d5bfdf9f6132141c96b003e11b38e95d9e6c1c`。辞書Blob `a3c1eacb3bb9db2b834589046c00999f582b787a`、進捗Blob `226af912e2b03b82f17e1f9830e821a8096790cd`、対象記録Blob `9318383b0a5de4dab390378a4363f50c0e63d38c`。両リモートHEAD一致を確認。
- 工程5の辞書差分はG1415・G1423・G1424のみで追加承認訳と逐語一致。報告と移動の説明、欠落フォルダー名と「に移動」の連結を確認。初回訳から12キー変更、30／42維持（71.43%）。工程5の調査差分は進捗・対象記録・研究履歴のみ。対象42キーのreviewed登録、対象外進捗・メタデータ維持、英日各8908キーの集合一致、原文・訳文ハッシュ各6282件の登録形式、対象42キーのプレースホルダー一致を確認。追加修正不要。
- 正規validate・report、自動テスト、差分チェック、SHA-256全12564件再計算の不一致0、両worktreeのクリーン状態はCodex報告。ChatGPTではこれらの再実行・ローカル確認、固定グループの独立再抽出、Goテスト・ビルド・ブラウザー・実機検証は未実施。

## P7C-39 最終確定（v0.28.0）

ユーザー報告による工程4独立監査完了・差し戻し不要の判断とG1439の追加承認を受け、original固定48キー／47グループをreviewedに確定。初回翻訳HEAD `5774e9968adb406ff33d8df35294f771819df81a`、工程3翻訳HEAD `a655abcfea677348ede6df8bd1b913f6b0f6633c`、工程5翻訳HEAD `53b54f663155a76327a6d53e3791b7d4115b9f75`、工程5開始調査HEAD `b0f0dc3a51e83ad9b3f433d8aa8772767883c386`。

初回訳から変更8キー／8グループ、維持40／48キー（83.33%）・39／47グループ（82.98%）。最終訳の由来はユーザー指摘2件（G1457・G1468）、ChatGPT独立レビュー5件（G1444・G1450・G1458・G1463・G1473）、Codexの機能的整合性監査による追加承認修正1件（G1439）。G1439は工程2のChatGPT提案6件にも含まれ、工程3で反映後に工程4で再修正を承認。変更数には一度だけ計上した。

G1439（js.settings.discovery.checking）の確定訳は「プロバイダーのXML、MXレコード、DNS SRVレコードを確認し、一般的なホスト名を検証しています…」。assets/js/settings-page.js:2720–2726では検出要求の前に単独表示する。internal/handler/handler.go:3323でProbeHeuristicsを有効にし、internal/mail/autodiscover/autodiscover.go:1024–1086で一般的なホスト名から候補を生成し、IMAP・SMTP双方の応答確認に成功した候補を採用する。検証を進行中の処理として示し、認証成功や設定保存とは区別した。G1438の検出元・接続先とG1441のOAuth案内の連結には影響しない。

G1444は競合通知後の再読み込みを待つ案内。G1447は初期描画とJavaScript更新の2キーで同訳。表示スタイル、カラーモード、画面の配置、文字の太さは既存の設定名に合わせた。G1439は個別の処理段階の説明で、新たな標準訳・訳し分け・例外はなく、正本用語集とガイドラインへの追記は不要。新たな製品実装上の問題は確認されず、問題管理台帳の更新なし。

工程5でG1439の逐語一致と他47キーの維持、進捗差分が固定48キーのみで対象外・メタデータの変更がないことを確認。全8908キー中reviewed 6187、intentional_english 28、translated 115、untranslated 2575、context_needed 3。レビュー確定6215／8908（69.77%）。現行辞書に存在するP7-C旧originalの確定は1718／2813キー・1606／2618グループ。

正規validate・report、進捗スクリプト自動テスト、差分チェックを実施。登録済み原文・訳文各6330件のSHA-256再計算は不一致0。Goテスト、JS統合テスト、ビルド、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

### P7C-39 工程6 最終独立監査（ChatGPT）— PASS

- 監査基準は翻訳HEAD `53b54f663155a76327a6d53e3791b7d4115b9f75`、調査HEAD `8f538fef2f32549f50e481af044da07d2d2fcfd8`。日本語辞書Blob `66c7e7c538c52bc6f0295931aa0088a908f10b9b`、進捗 `a984ef94220203add5bb41155ec8063c96bf8f54`、対象記録 `6ea26f92579ed18897d3b73d549813faabe9e4ae`、研究履歴 `e803c1070209755a03de277b4547ea1382b16cf5` をGitHubで確認。
- 工程5の翻訳変更はG1439のみで追加承認訳と逐語一致。初回訳との差分は承認済み8件でG1439の重複なし。維持40／48キー・39／47グループ。調査変更は進捗・対象記録・研究履歴のみ。工程1の辞書差分48キーと進捗の新規reviewed 48キーが一致し、既存進捗とメタデータは不変。英日各8,908キーの集合、対象のプレースホルダー、全体の状態別件数、確定6,215件を照合。登録済み原文・訳文各6,330件のSHA-256を独立再計算し、不一致0。追加修正不要。
- 正規validate・report、進捗スクリプト自動テスト、差分チェック、両worktreeのクリーン状態はCodex報告。ChatGPTではこれらの再実行・ローカル確認、固定グループの独立再抽出、Goテスト、JS統合テスト、ビルド、ブラウザー・実機検証は未実施。

## P7C-40 最終確定（v0.28.0）

ユーザー報告による工程4独立監査PASSとG1517の追加承認を受け、固定48キー／46グループをreviewedに確定。初回翻訳HEAD `eaa52b18aceaa944c76afd888d530d76d87caee9`、工程3 HEAD `82606e99ec12cee11b69d7d9640541875d615b6e`、工程5開始調査HEAD `4d9b8adfa54ba81cc0f6b58bebc84b11fcfe1b8d`。

G1517の確定訳は「サイドバーに表示するGoferのロゴです。別の色を選ばない限り、メインカラーに合わせて色が決まります。」。変更由来はCodexの機能的整合性監査。internal/themebuilder/builder.goのlogoは未指定時にsidebar-primaryを返す。背景や表示条件に合わせて生成するサイドバー用の色で、通常のprimaryと色値が一致するとは限らない。

初回訳から変更6キー／6グループ。維持42／48キー（87.50%）、40／46グループ（86.96%）。ユーザー指摘はG1491・G1492、ChatGPT独立レビューはG1505・G1511・G1522、機能的整合性監査による追加承認修正はG1517。G1511のユーザーによる追加語順調整は重複計上しない。G1522は3キー構成と「このリスト」のリンク範囲を維持。

G1487の通常操作からの到達経路は未確認。G1511を含む個別色の補助説明の省略表示（truncate）は後日の実機確認対象。C41のG1529はG1521の確定訳と整合させ、G1530は既存確定件名「読書会」と整合させる。今回の対象外キーは維持した。

既存のメインカラー・サブカラー・フォーカス枠の適用で足りるため、正本用語集とガイドラインへの追記は不要。新たな製品実装上の問題の登録なし。

工程5でG1517の逐語一致、他47キーの維持、対象外進捗・メタデータの維持を確認。全8908キー中reviewed 6235、intentional_english 28、translated 115、untranslated 2527、context_needed 3。レビュー確定6263／8908（70.31%）。P7-C旧originalの確定は1766／2813キー・1652／2618グループ。

正規validate・report、進捗スクリプト自動テスト、差分チェックを実施。登録済み原文・訳文各6378件のSHA-256再計算は不一致0。Goテスト、JS統合テスト、ビルド、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

### P7C-40 工程6 最終独立監査（ChatGPT）— PASS

- 監査基準は翻訳HEAD `89bef43c54e693ca3045f48e592742f3da2b1ebb`、調査HEAD `38e789dc55d5872f2a538f50424aeb3becab990a`。日本語辞書Blob `84845656f630f65d0f26cf28e53489a082ad032f`、進捗 `365ece5f9de057db5fa110c2635f7e761a3263e6`、対象記録 `6e60ce7fdd40340f7f7ec6ec3bff983137c66310`、研究履歴 `d80cab9dcaa6cb02a9cdf030921a5c7537bb7c84` をGitHubで確認。
- 工程5の辞書変更はG1517のみ。初回訳との差分は承認済み6件と逐語一致し、維持42／48キー・40／46グループ。調査変更は進捗・対象記録・研究履歴のみ。工程1の48キーと新規reviewedの集合は一致し、既存進捗・メタデータは不変。英日各8,908キーの集合、対象のプレースホルダー、全体の状態別件数、確定6,263件を照合。原文・訳文各6,378件のSHA-256を独立再計算し、不一致0。追加修正不要。
- 正規validate・report、進捗スクリプト自動テスト、差分チェック、両worktreeのクリーン状態はCodex報告。ChatGPTではこれらの再実行・ローカル確認、固定グループの独立再抽出、Goテスト、JS統合テスト、ビルド、ブラウザー・実機検証は未実施。

## P7C-41 最終確定（v0.28.0）

ユーザー報告による工程4独立監査PASS・追加修正なしを受け、固定30キー／25グループをreviewedに確定。初回翻訳HEAD `b55c64b5d8c30b9dcb0983460459a0e0c7d91d7e`、工程3 HEAD `9a53bef290e5ce21445327aa2d06449bedc824e7`。

初回訳維持29／30キー（96.67%）、24／25グループ（96.00%）。変更はG1549の1キー／1グループで、由来はユーザー指摘。ChatGPT独立レビュー追加修正、Codex機能的整合性監査追加修正、ChatGPT工程4追加修正は各0件。別枠3キー（rules.filters.remove_pill、contacts.filters.remove_pill、js.contacts.filter.remove）は変更数・維持率から除外した。

4キーを「「{filter}」のフィルターを解除」に統一。メールルールと連絡先の初期描画・動的更新で、アカウント、操作、カテゴリ、フォルダー、有効／無効、保存先、取得元、メール履歴、要対応の挿入結果を静的確認した。別枠3キーはreviewedと原文ハッシュを維持し、訳文ハッシュを更新した。

G1550の直接の呼び出し元と通常操作からの到達経路は未確認。同一原文の既存確定訳を適用した。G1540に続く共用文言js.settings.check_connectionは後続翻訳対象。G1534の代替名には確認タイトル側のかぎ括弧が付く。読み上げソフトの発音、長いフィルター名の表示、省略は実機未確認。

既存のフィルター表記方針を適用した個別修正のため、正本用語集・ガイドラインへの追記は不要。新たな製品実装上の問題の登録なし。

全8908キー中reviewed 6265、intentional_english 28、translated 115、untranslated 2497、context_needed 3。レビュー確定6293／8908（70.64%）。登録済み原文・訳文各6408件のSHA-256再計算は不一致0。正規validate・report、進捗スクリプト自動テスト、差分チェックを実施。Goテスト、ビルド、ブラウザー・実機検証は未実施。工程6のChatGPT最終独立監査を待つ。

### P7C-41 工程6 ChatGPT最終独立監査（PASS）

- 翻訳HEAD `9a53bef290e5ce21445327aa2d06449bedc824e7`、調査HEAD `95df56cebbeb01c1a3bb82b9bc71c8a138427731` と実リモートの一致を確認。日本語辞書Blob `b66adc900edbda8af2d23648b9ac749a511227c6`、進捗Blob `43993f1ab4f476e4105e8f2fc530bf4557d60d35` を取得。
- 工程1・3・5の実差分、進捗の新規30キーと既存変更3キー、承認4訳、初回訳維持29／30キー・24／25グループ、変更由来、未確認事項を照合。英日各8908キー、確定6293件。原文・訳文各6408件のSHA-256を独立再計算し不一致0。追加修正不要。
- 正規validate・report・自動テスト・ローカルworktree状態はCodex報告。ChatGPTでは再実行、固定グループの独立再抽出、全使用箇所の再調査、Goテスト、ビルド、実機検証は未実施。

## P7C-42 最終確定（v0.28.0）

ユーザー報告による工程4のDot独立監査通過とG1582の承認を受け、投影記録のoriginal 46キー／46グループをuntranslatedからreviewedに更新。初回翻訳HEAD 9db702d74a3bf639077bf3a0f7737c2eb2bd8e4a、工程3 HEAD b03e326d1afc083df65dd0896367f76e3203b0cc。

初回訳維持39／46キー・39／46グループ（各84.78%）。変更7件はユーザー指摘4件（G1569・G1581・G1595・G1597）、Dot独立レビュー2件（G1586・G1596）、Codex機能的整合性監査1件（G1582）。G1596のユーザー追加調整は重複計上しない。工程5の辞書変更はG1582「実行中のGoferのバージョンとビルド情報を確認します。」のみ。リリース、ブランチ、コミットなど実際の表示項目に合わせた。

別枠のjs.signin.passkey.waitingとsettings.translation.button_descriptionは集計外。登録と認証でデバイスまたはセキュリティキーの応答待ちを統一し、翻訳設定カードの説明を簡潔化。既存reviewedと原文ハッシュを維持し訳文ハッシュのみ更新。工程3の差異2件は解消。正本用語集のTranslate actionを承認訳に更新。カード内の個別調整のため一般規則の変更なし。

署名の自動保存と割り当て、サーバー上のアドレス帳削除、先読みの条件と通信量、ローカルフォルダーのバックアップ案内の連結を静的確認。既知のI18N-013・031に対象を追記。文書表示のエラー言語、JMAPでの進捗到達条件、先読みの体感、読み上げ、固定空白・折り返しは実機未確認。

全8908キー中reviewed 6311、intentional_english 28、translated 115、untranslated 2451、context_needed 3。レビュー確定6339／8908（71.16%）。正規validate・report、進捗スクリプト自動テストに合格。原文・訳文各6454件のSHA-256再計算で不一致0。Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機検証は未実施。工程6のDot最終独立監査を待つ。

### P7C-42 工程6 Dot最終独立監査（PASS）

- 監査基準は翻訳HEAD `bb648a6448080b02d884d8d9f775f2fa2f33349c`、調査HEAD `f58d5ca3d073df91a1b2344790b43198fdf1591d`。両実リモートHEADと一致。日本語辞書Blob `a63113be8e126af962a32b99680f0ddcfb4b9de8`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `7ca200ffbac42bdbc45a2d9b99dcd1470bbd06a0`、対象記録 `dc6d86af82456dce8498bcf602d315d7b1067f1c`、研究履歴 `e89ca1344e6af97e13c1085885ba033b956a9ad5`、問題管理台帳 `2cdb6205cb41b2860c854494b26ae9d0b184911c` を直接取得・照合。
- 工程1・3・5のGitHub上の実差分、固定投影の46キー／46グループ、承認訳9キーの逐語一致、初回訳から固定7キー／7グループ変更・39／46維持（84.78%）、別枠2キーのみを独立確認。変更由来はユーザー指摘4（G1569・G1581・G1595・G1597）、Dot独立レビュー2（G1586・G1596）、Codex機能的整合性監査1（G1582）。工程5の辞書変更はG1582のみ。用語集の変更は既存Translate actionの承認訳更新のみ。調査差分は進捗・対象記録・研究履歴・既知問題I18N-013・031の追記のみ。製品コード・作業規則・ガイドライン・固定対象に変更なし。追加修正不要。
- 進捗の新規reviewed 46キーと固定対象が一致し、別枠2キーのreviewed・原文ハッシュを維持した訳文ハッシュ更新以外の既存進捗・メタデータに変更なし。英日8908キーの集合、空訳なし、全キーのプレースホルダー一致、英語の既知同一値重複を除き辞書のキー重複なし、v0.28.0タグ・基準コミット・英語辞書・catalog SHA-256の一致を独立確認。原文・訳文各6454件、合計12908件のSHA-256を独立再計算し不一致0、工程3の一時的差異2件解消。全体reviewed 6311、intentional_english 28、translated 115、untranslated 2451、context_needed 3、確定6339／8908（71.16%）。
- 正規validate・report、進捗スクリプト自動テスト、差分チェック、両worktreeのクリーン状態はCodex報告。Dotではこれらの再実行・ローカル確認、全使用箇所の再調査、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機検証は未実施。既知のI18N-013・031と後続実機確認事項は維持。今回の独立監査結果は上記の直接確認とCodex報告を区別した判定。

## P7C-43 最終確定（v0.28.0）

ユーザー報告による工程4のDot独立監査PASS・追加修正なしを受け、固定37キー／37グループをreviewedに確定。初回HEAD 0a219c5df4ebf1ca874f8fc4de30291c91d0f8be、工程3 HEAD 3d0ecdea3f75c0d3d5d9455947600427fe33e4fe。

初回訳維持34／37キー・34／37グループ（91.89%）。変更はユーザー指摘3件（G1603・G1609・G1613）。Dot独立レビュー、Codex機能的整合性監査、工程4の追加修正は各0件。別枠62キーはtranslatedからreviewedに変更し、原文・訳文と両ハッシュを維持。固定対象の集計から除外した。

日時・数値の共用範囲、月名を使う日月年順・月日年順の混在表記、各画面の実表示は既存のアドレス帳等とともに最終統合品質レビューへ引き継ぐ。辞書レビュー確定と実機確認は別に管理する。自動既読のタイマー解除条件はI18N-104に静的根拠と実機未確認事項を記録した。

全登録原文・訳文各6491件のハッシュ再計算で不一致0。正規validate・report、進捗自動テストを確認。工程6のDot最終独立監査を待つ。

### P7C-43 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `3d0ecdea3f75c0d3d5d9455947600427fe33e4fe`、調査HEAD `164cbe2155c3e38680c3b6d6fb298359b5bdcdcd` は実リモートと一致。日本語辞書Blob `46599bc7c143e1f1815c652a8930c0e73fa86592`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `1bcfa77b52a7f958445f9186cc537f198392b615`、対象記録 `bf392405d8b8c3cfa84c6f91fbb95ca684bd3eea`、研究履歴 `a46669b5bc52a826aa1cd260ac5df35648d35c7b`、問題管理台帳 `c6d9758ce4784445a8c72cecf1177c59e6c28507`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を直接取得・照合。
- 工程1の固定37キー／37グループのみの初回辞書変更、工程3の承認3訳（G1603・G1609・G1613）との逐語一致と対象外不変、工程5の辞書・用語集不変を独立確認。初回維持34／37キー・グループ（91.89%）。変更はユーザー指摘3件、Dot独立レビュー・Codex整合性監査・工程4追加修正各0件。調査差分は進捗JSON・対象記録・研究履歴・問題管理台帳4ファイルのみ。作業規則・ガイドライン・固定対象・投影・製品コード不変。追加翻訳修正不要。
- 固定37キーのuntranslatedからreviewed、ユーザー承認済み別枠62キーのtranslatedからreviewedへの変更集合99キー完全一致。別枠の辞書・原文と訳文ハッシュ、対象外進捗・メタデータは維持。英日各8908キー集合、非空文字列・全キーのプレースホルダー、行頭キー走査で既知の英語同一値重複のみ、進捗エントリー重複なし。v0.28.0タグ解決先・英語辞書・catalog SHA-256一致。既知テストベクトルで確認した独立SHA-256実装により登録済み原文と訳文各6491件、合計12982件を再計算し不一致0。全体reviewed 6410、intentional_english 28、translated 53、untranslated 2414、context_needed 3、レビュー確定6438／8908（72.27%）。P7-C現行固定確定1879／2813キー・1760／2618グループ（別枠除外）。
- I18N-104の静的根拠（app.jsのメール要求後タイマー、対象ID照合、閉じる経路に解除なし）と実機未確認の記録、最終統合品質レビューへの日時・数値・アドレス帳などの実表示確認の引継ぎを照合。台帳の既存内容は維持。索引のI18N-104行の直前に空行があり表から分離する軽微な整形事項は、担当範囲外のため修正せず後続文書更新時の整形候補とする。
- 正規validate・report、進捗スクリプト自動テスト、差分チェック、両worktreeクリーンはCodexの報告。Dotは工程2で取得済みJS日時処理を9日付形式×3時刻形式のサンプルと範囲・数値・自動既読表示で独立実行確認したが、正規スクリプトの再実行・ローカル確認、全実装経路の網羅、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機検証は未実施。以上の直接確認範囲とCodex報告を区別してPASSと判定する。

## P7C-44 最終確定（v0.28.0）

工程4のDot独立監査PASS・ユーザー承認により固定11キー／11グループをuntranslatedからreviewedに確定。初回HEAD `48e8851b3f57c2c694ebf44ce993680ed52cc1f0`、工程3 HEAD `a0ecbb3b40fcc944d35962108e19daba708261e2`。別枠対象0件。

初回訳維持10／11キー・グループ（90.91%）。G1644のユーザー指摘1件のみ変更。Dot独立レビュー、Codex機能的整合性監査、工程4の追加修正は各0件。承認訳を維持し辞書変更なし。

地域設定の時刻形式・週の開始曜日・タイムゾーンの適用と通知方法の選択・権限・テスト通知を静的確認。通知の利用可否を示す状態欄と実際の有効な通知方法欄は判定が異なる。Web Push対応環境ではブラウザーのタブを選択してもWeb Pushの利用可能表示が出る経路がある。動的通知表示のC72対象キーは変更せず、後続バッチで静的表示との整合を確認する。I18N-032・104の未確認事項を維持。

全登録原文・訳文ハッシュ、正規validate・report、進捗自動テスト、差分を検証。通知権限・実配送・表示、画面幅やテーマによる表示、既存の最終統合品質レビュー事項は実機未確認。工程6のDot最終独立監査を待つ。

### P7C-44 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `a0ecbb3b40fcc944d35962108e19daba708261e2`、調査HEAD `bf8df503a10c80ad5cfb8efe9d6aa233c865016c` と実リモートHEADの一致を確認。日本語辞書Blob `17241b683383af122de74b221fcf08bd5c415289`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `9ab8a685880f3bb2c8ea2ed958ca76349de1040f`、対象記録 `50612f0ac35f1c319f765459aa14a34e24d04c77`、研究履歴 `0a7ad4d4e9cfb1108a3bd187d5b595145debc838`、問題管理台帳 `5cf115f2b677c08ae0ed3ceb075c86c12a871bbe`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を直接取得・照合。
- 工程1の固定11キー／11グループのみの辞書変更、工程3のG1644承認訳との逐語一致、初回訳維持10／11キー・グループ（90.91%）、工程5で辞書・用語集不変を独立確認。変更由来はユーザー指摘1件、Dot独立レビュー・Codex機能的整合性監査・工程4追加修正各0件。別枠対象なし。調査差分は進捗・対象記録・研究履歴の追記とI18N-104索引直前の空行1行削除のみ（台帳既存内容維持）。作業規則・ガイドライン・固定対象・投影・製品コード不変。
- 進捗変更集合は固定11キーのuntranslated→reviewedのみ、対象外進捗・メタデータ維持。英日8908キー集合、空訳なし、プレースホルダー多重集合一致、行頭キー走査で既知の英語同一値重複以外の辞書・進捗エントリー重複なし。v0.28.0タグと基準コミット、英語辞書・catalog SHA-256一致。独立SHA-256実装を既知テストベクトルで確認し全登録原文・訳文各6502件、合計13004件を再計算、不一致0。全体reviewed 6421、intentional_english 28、translated 53、untranslated 2403、context_needed 3、レビュー確定6449／8908（72.40%）。P7-C現行固定確定1890／2813キー・1771／2618グループ。
- 工程2・4で地域設定の選択肢、時刻形式・週開始曜日と再読み込み、送信予約でのタイムゾーン、通知権限・自動選択・有効方式と対応可否の別表示・テスト通知の主要経路、G1644出典リンクとライセンス表示維持を静的確認。C72（js.notify.active_method、js.notify.method.off、js.notify.method.none）との後続整合確認、I18N-032・104と最終統合確認事項は維持。追加翻訳修正不要。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dotは正規スクリプト再実行・ローカル確認、全使用経路の再調査、通知権限・実配送・表示、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機検証は未実施。直接確認した範囲とCodexの検証実績を区別してPASSと判定する。

## P7C-45 最終確定（v0.28.0）

工程4のDot独立監査PASS・ユーザー承認により固定49キー／48グループをreviewedに確定。初回HEAD 155e1ef5462ae882a391cf8a82547969802c7bfb、工程3 HEAD 687fe27dcefd0948caf44f735cf137b817c3b46e。

初回訳維持45／49キー（91.84%）、45／48グループ（93.75%）。ユーザー指摘に基づくDot提案はG1650の2キー／1グループ。Dot独立レビューはG1680・G1685の2キー／2グループ。Codex機能監査・工程4追加修正は各0件。別枠5キーはtranslatedからreviewedに変更し、辞書値・両ハッシュを維持。維持率から除外した。G1657は初回訳を維持し、G1677はP7-E-69への移管を維持。

OAuthエラーG1680・G1681・G1685はserver_text.goに対応がある。確認したuser_account_oauth.go経路では本文をログに記録し、設定画面へはエラーコードを返す。辞書訳の直接表示は未確認。許可リスト取得失敗はcreate_failed、許可条件による拒否は種類に応じたコードを返す。表示経路の製品側確認事項として維持し、製品コードは変更しない。

最終統合品質レビューでは実際の設定画面を確認し、プルダウン等に付随する説明文の冗長な「します。」等の整理を検討する。機能上の条件・注意事項を維持し、画面文脈に応じて判断する。既存の日時・数値・アドレス帳等の確認事項を維持。辞書と一般翻訳規則は変更しない。

全登録ハッシュ、正規validate・report、進捗自動テスト、差分を検証。認証・再接続・履歴表示と表示幅の実機確認は未実施。工程6のDot最終独立監査を待つ。

### P7C-45 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `687fe27dcefd0948caf44f735cf137b817c3b46e`、調査HEAD `e308d46a42095db326e1f34a324d56f8e04093b6` と実リモートHEADの一致を確認。日本語辞書Blob `dce4330cedef2f2d37ddb1eae73da95ebac29434`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `7bec40cbbec93d9fa504e07cb360ced5ce7b72cd`、対象記録 `15009454b5029d81990eaeb630b4aa6c40803391`、研究履歴 `47a63ae54e8fbffebbba09f5b077b2e8259d41f3`、問題管理台帳 `5cf115f2b677c08ae0ed3ceb075c86c12a871bbe`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を直接取得・照合。
- 工程1で現行固定49キー／48グループのみ変更、工程3で承認4キー（G1650単複、G1680、G1685）の逐語一致とその他不変、工程5で辞書・用語集不変を独立確認。初回維持45／49キー（91.84%）、45／48グループ（93.75%）。ユーザー指摘に基づくDot提案2キー／1グループ、Dot独立レビュー2キー／2グループ、Codex機能監査・工程4追加修正各0。G1657初回訳を維持、P7-E-69移管G1677不変。調査差分は進捗・対象記録・研究履歴3ファイルのみ。台帳・作業規則・ガイドライン・固定対象・投影・製品コード不変。
- 固定49キーのuntranslatedからreviewed、別枠5キーのtranslatedからreviewedのみ、進捗変更集合54キーと完全一致。別枠辞書値・両ハッシュ、対象外進捗・メタデータ維持。英日各8908キー集合、非空文字列・全プレースホルダー多重集合一致、既知の英語同一値重複以外に辞書・進捗エントリーの行頭キー重複なし。v0.28.0タグ解決先・英語辞書・catalog SHA-256照合一致。既知テストベクトルで確認した独立実装により全登録原文・訳文各6551件、計13102件のSHA-256を再計算し不一致0。全体reviewed 6475、intentional_english 28、translated 48、untranslated 2354、context_needed 3、レビュー確定6503／8908（73.00%）。P7-C現行固定確定1939／2813キー・1819／2618グループ。
- 工程2・4で所有者のDB記録とセットアップ完了抑止（具体的修復手段は断定しない）、外部サインインIDのGoferアカウントへの関連付け、認証イベント・追加認証待ち、ページ表示、OAuthメールアドレス・プロバイダーID照合、許可リスト、カレンダー権限の主要実装を静的確認。OAuthエラー本文は確認経路でログ記録、画面にはエラーコードを渡すこと、許可リスト取得失敗と拒否の区別を確認。直接表示は未確認として研究記録に引継ぎ。ユーザー承認済みの設定実画面に基づく補助説明の冗長表現（「します。」等）の整理候補と機能条件・注意事項維持の方針を確認し、最終統合品質レビューに残す。追加翻訳修正不要。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dotでは正規スクリプト再実行・ローカル確認、全使用経路の網羅、認証・再接続・履歴表示・表示幅の実機確認、Goテスト、製品JS統合テスト、ビルド、ブラウザー検証は未実施。直接確認した範囲とCodex報告を区別してPASSと判定。ユーザー指示により本日の作業はC45で終了し、C46には着手しない。

## P7C-46 最終確定（v0.28.0）

工程4のDot独立監査PASSとユーザー承認により、固定50キー／50グループをreviewedに確定し、別枠の js.settings.passkey.cancelled もtranslatedからreviewedに確定。C45既存reviewedのG1658・G1672は承認訳を反映し、状態・原文ハッシュを維持して訳文ハッシュのみ更新した。

初回訳維持43／50キー・グループ（86.00%）。変更由来はユーザー指摘に基づくDot提案3キー、Dot独立レビュー4キー。別枠のユーザー指摘1キーと、C45既存reviewedのCodex監査発見・ユーザー承認2キーは維持率に含めない。別枠訳文の工程3時点の登録ハッシュ差異は今回解消。

G1716の登録日は日付のみで、共用のsecurity.last_usedもパスキー・外部サインインIDの最終利用日として日付のみ表示される。セッション履歴の日時表示は日時のまま維持する。

認証アプリ未登録でもパスキー本人確認フォームのdata-fallbackが設定され、一部のクライアントエラーで代替案内が連結され得る。G1709・G1727・G1731関連としてI18N-105に記録。確認できた静的条件と、実機再現・サーバー側の全到達条件・最新上流等の未確認事項を分けた。製品コードと承認訳は変更しない。

正規validate・report、進捗自動テスト、全登録ハッシュ、承認訳、変更集合、対象外維持、差分を検証。工程6のDot最終独立監査・記録を待つ。

### P7C-46 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `f35ff9fb9af9ab242234a7b854e255da98f13528`、調査HEAD `4b446ceeea89b0f72add9ce9a2a82a7f114f217d` と実リモートHEADの一致を確認。日本語辞書Blob `7cf6cd3a3fb9970832496e02dec5bac23c145f6d`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `a7a444b9a195ee1908676e945736d8741dde9123`、対象記録 `291b34cf66ce3dc895a1fcd3fe84a0ae1d4d6382`、研究履歴 `b722ccb1d520aaa03c1acf821bbec3bf74900c8f`、問題管理台帳 `c09e2ff77ecb7e6369f64c5826543da14ed229ee`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を直接取得・照合。
- 工程1の固定50キー／50グループのみの辞書変更、工程3の固定7キー・別枠1キー、工程5のC45既存reviewed 2キー（G1658・G1672）のみの追加変更と承認訳10キーの逐語一致を確認。初回訳維持43／50キー・グループ（86.00%）。ユーザー指摘に基づくDot提案3件、Dot独立レビュー4件、固定対象内のCodex機能監査・工程4追加修正各0件。別枠のユーザー指摘1件とCodex監査発見・ユーザー承認の既存確定訳2件は維持率対象外。辞書全体の開始時との差は53キーのみ。調査差分は進捗・対象記録・研究履歴・I18N-105追加の4ファイルのみで既存記録を維持。作業規則・ガイドライン・用語集・固定対象・投影・製品コード不変。
- 進捗変更集合は固定50キーのuntranslated→reviewed、別枠1キーのtranslated→reviewed、既存reviewed 2キーの訳文ハッシュ更新の53キーのみ。別枠と既存reviewed 2キーの原文ハッシュ、対象外進捗・メタデータ維持。英日各8908キー集合・非空文字列・プレースホルダー多重集合一致、既知の英語同一値重複（contacts.avatar.title）以外に辞書・進捗エントリーの行頭キー重複なし。v0.28.0タグ・基準コミット・英語辞書・catalog SHA-256一致。既知テストベクトルで確認した独立SHA-256実装により全登録原文・訳文各6601件、計13202件を再計算し不一致0（工程3の別枠訳文差異解消）。全体reviewed 6526、intentional_english 28、translated 47、untranslated 2304、context_needed 3、レビュー確定6554／8908（73.57%）。P7-C現行固定確定1989／2813キー・1869／2618グループ。
- 工程2・4でMicrosoftデバイス認証の自動遷移、外部ID追加と本人確認、パスキー作成・登録・削除・追加認証、セッション無効化・更新の主要実装を静的確認。パスキーの登録日・最終利用日と外部IDの接続日・最終利用日はDate、セッション履歴はDateTimeを使用することを直接照合し、G1716・G1658・G1672の承認訳と共用表示を確認。I18N-105は認証アプリ未登録でもパスキー利用可かつ本人確認が必要な場合にdata-fallbackが出力され、認証コード入力用の別フォームはHasTOTPの場合に限り表示されること、JSの一部エラーでG1709が連結される静的経路を独立確認。サーバー側G1727・G1731の案内と全到達条件・実機再現・上流状態・既存上流Issue／PR重複は未確認として維持。追加翻訳修正不要。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dotは正規スクリプト再実行・ローカル確認、全使用経路の網羅、実際の認証・セッション無効化・履歴表示・表示幅・読み上げ、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機検証は未実施。独立確認とCodex報告を区別してPASSと判定する。

## P7C-47 工程5 最終確定（v0.28.0）

工程4のDot独立監査PASSとユーザー承認を受け、固定42キー／39グループをreviewedに確定。別枠なし。G1776はP7-E-52-G05への移管を維持。初回訳維持34／42キー（80.95%）、31／39グループ（79.49%）。変更由来はユーザー指摘に基づくDot提案3キー、Dot独立レビュー5キー。工程1補完で確認したG1749・G1751・G1753はDot指摘と重複し、変更数に二重計上しない。

工程1で未完了だった規範文書全文参照は、翻訳・調査worktreeの7文書、計1,853行を再取得して補完した。補完時に検出したG1749・G1751・G1753はいずれも工程3の承認訳に反映した。

G1764は200人上限超過、選択不正、フォーム解析失敗で共用される。確認画面の上限超過専用案内と全件選択の別経路を区別し、I18N-106に記録。通常操作での到達条件、実機再現、最新上流、既存上流Issue／PR重複は未確認。製品コード・英語原文・承認訳は変更しない。

工程5で固定42キーのみuntranslatedからreviewedに変更し原文・確定訳SHA-256を登録。対象外進捗・ハッシュ・メタデータは維持。工程6 Dot最終独立監査・記録を待つ。

### P7C-47 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `3a1c79d4d32b38e6435fb5969d4164d93e8e5ed8`、調査HEAD `5b60c909ff9a20e2c3052c93e2305bd9602f3420` と実リモートHEADの一致を確認。日本語辞書Blob `e43e4bcb5f777bce6a708d8f32de13e87a6a770e`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `fe4f9a7f5f6d211c8abea2cf3ffa9f72f55b0a91`、対象記録 `9092d930db2c8c22c927f476189065600c7e7ad7`、研究履歴 `d96d6ca4453af8029d51bf6275588511e17814a2`、問題管理台帳 `569fcad22e270637f806f030fdffca091afaa8e1`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を直接取得・照合。
- 工程1の固定42キー／39グループのみの辞書変更、工程3の承認8キー（G1738〜G1740、G1749、G1751、G1753、G1761、G1775）との逐語一致、工程5の辞書不変、初回訳維持34／42キー（80.95%）・31／39グループ（79.49%）を独立確認。ユーザー指摘に基づくDot提案3キー、Dot独立レビュー5キー。Codex機能監査・工程4追加修正各0。別枠なし、G1776のP7-E-52-G05移管を維持。調査差分は進捗・対象記録・研究履歴・I18N-106追加の4ファイルで既存記録維持。作業規則・ガイドライン・用語集・固定対象・投影・製品コード不変。
- Codexはコンテキスト圧縮後の規範文書全文再参照が当初未完了であると報告。工程1補完で7文書・1853行の全文参照と固定42キーの再照合を完了した報告を受け、両HEAD・各Blob・文書行範囲・辞書・進捗維持を直接確認。補完時のG1749・G1751・G1753は既にDotが指摘した箇所と重複するため変更数に二重計上しない。工程5も確定記録用スクリプトの構文エラーで一旦停止したとの報告があり、ユーザーの継続指示後に完了した。現行の再参照・正当な停止条件の規定を維持し、未完了をPASSとしない。
- 進捗変更集合は固定42キーのuntranslated→reviewedのみ、対象外進捗・ハッシュ・メタデータ維持。英日各8908キー集合、非空文字列、プレースホルダー多重集合一致、既知の英語同一値重複（contacts.avatar.title）以外に辞書・進捗エントリーの行頭キー重複なし。v0.28.0タグ・基準コミット・英語辞書・catalog SHA-256一致。既知テストベクトルで確認した独立SHA-256実装により全登録原文・訳文各6643件、計13286件を再計算し不一致0。全体reviewed 6568、intentional_english 28、translated 47、untranslated 2262、context_needed 3、レビュー確定6596／8908（74.05%）。P7-C現行固定確定2031／2813キー・1908／2618グループ。
- 工程2・4でパスキー登録・削除要求と応答の読み取り失敗、セキュリティ例外の完全一致と許可対象、管理者操作・履歴保存期間、全体認証方針と個別認証要件（パスキー単独充足の可否）、ユーザー削除開始・再開・待機・停止、招待再発行の主要実装を静的確認。I18N-106について、一括変更のCodeInvalid・CodeTooManyとPOSTフォーム解析失敗でG1764が共用される分岐、重複・空白除去後の通常上限200人、ダイアログの件数超過専用案内、全件選択時の別経路を直接確認。通常操作での到達条件、実機再現、最新上流と既存上流Issue／PRの重複は未確認として記録済み。追加翻訳修正不要。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dotは正規スクリプト再実行・ローカル確認、全使用経路の網羅、実際のパスキー操作・セッション無効化・一括操作・削除処理・表示幅とテーマ別表示、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機検証は未実施。独立確認とCodex報告を区別してPASSと判定する。

### P7C-48 工程5 最終確定

- 固定29キー／28グループをreviewedに確定し、原文・訳文SHA-256を登録。初回訳維持25／29キー、24／28グループ。Dot独立レビュー4キーのみ変更。ユーザー指摘・Codex監査・工程4追加修正0。廃止3キー除外、別枠なし。
- G1782・G1795の共用経路と狭い英語原文をI18N-107へ記録。G1800の正規化後ドメイン・ワイルドカード表示、全体2段階認証と個別2要素認証の訳し分けを確認。
- 正規検証、全登録ハッシュ、逐語一致、変更集合・対象外維持、差分チェックを実施。製品コード・英語原文・承認訳と規範文書は不変。実機・最新上流・既存Issue／PR照合等は未確認。工程6 Dot最終独立監査を待つ。

### P7C-48 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `4f36c64a5ec920eb50515ac40c9898ebb9bc24ef`、調査HEAD（工程5補完後）`72a6a94983958963258270980043faddde173e8e` と実リモートHEADの一致を確認。日本語辞書Blob `006e645cb369a7d1a27a5623a94411f1c0ace6c0`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `dcc9da03c8497e454686f4048a932eb60a18b204`、対象記録 `f17bef0a1e6fc60df766799ad4b1d059656deac4`、研究履歴 `506df735f06e0573c9ef99bfe7c5350eeb367fa6`、修正後問題管理台帳 `3ef3198416255871d55341f16d7dbfe5fe374027`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を直接取得・照合。工程5補完コミットは問題管理台帳のみの変更と確認し、他のBlobは監査済み基準から不変。
- 工程1の固定29キー／28グループのみの辞書変更、工程3の承認4キー（G1780・G1782・G1786・G1800）との逐語一致、工程5の辞書不変、初回訳維持25／29キー（86.21%）・24／28グループ（85.71%）を独立確認。Dot独立レビュー4件、ユーザー指摘・Codex機能監査・工程4追加修正各0。別枠なし、廃止済みG1799・G1802・G1810除外維持。工程5調査変更は進捗・対象記録・研究履歴・問題管理台帳4ファイルのみ。作業規則・ガイドライン・用語集・固定対象・投影・製品コード不変。
- 工程5はCodex報告によればPowerShellの追記コマンド構文エラーで一旦停止し、ユーザーの継続指示後に再開。最初の確定Push（`13b04c9dcde70db97155b94360e41a5051cecae9`）の独立監査でI18N-107本文2件・索引なしを発見し、工程5の記録補完を指示。補完後の差分は台帳の索引1行追加・重複本文6行削除のみで、詳細本文と既存記録の逐語維持、I18N-107索引1件・見出し1件を独立確認した。未完了の段階をPASSとせず、補完後に判定。
- 進捗変更集合は固定29キーのuntranslated→reviewedのみ、対象外進捗・ハッシュ・メタデータ維持。英日各8908キー集合・非空文字列・プレースホルダー多重集合一致、既知の英語同一値重複（contacts.avatar.title）以外に辞書・進捗エントリーの行頭キー重複なし。v0.28.0タグ・基準コミット・英語辞書・catalog SHA-256一致。既知テストベクトルで確認した独立SHA-256実装により全登録原文・訳文各6672件、計13344件を再計算し不一致0。全体reviewed 6597、intentional_english 28、translated 47、untranslated 2233、context_needed 3、レビュー確定6625／8908（74.37%）。P7-C現行固定確定2060／2813キー・1936／2618グループ。
- 工程2・4で現在有効なセッションの無効化件数、一般ユーザー・管理者の再設定トークン発行とパスワード変更要求、追加本人確認、全体2段階認証と個別2要素認証、認証要件変更対象、許可リストのドメイン・サーバー・プロバイダー判定、正規化後ドメインとワイルドカード（親ドメインを含まない）を静的確認。I18N-107について、共通発行フォーム・IssueCredentialResetの対象種別分岐・共通エラー分類と本人確認案内を独立確認。G1782・G1795の英語原文は実装の共用範囲より狭いが、日本語承認訳は両方に対応。対象別の全エラー到達条件、実機再現、最新上流・既存上流Issue／PRとの重複は未確認として維持。追加翻訳修正不要。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dotは正規スクリプト再実行・ローカル確認、全使用経路の網羅、実際の認証・管理操作・許可リスト適用と表示幅・テーマ別表示、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機検証は未実施。独立確認とCodex報告を区別してPASSと判定する。

### P7C-49 工程5 最終確定

- 固定29キー／29グループをreviewedに確定。初回訳維持21／29キー・グループ（72.41%）。Dot提案7件、Dot独立レビュー1件、Codex監査・工程4追加修正0件。別枠なし。
- 工程1の `mfa_management.go` 分岐の読み違いを工程3で訂正。再設定時は既存リカバリーコードを保持し、新規設定時に既存コードを無効化する。Dot独立確認でも再確認。G1834・G2405は原文側問題として扱わない。
- G1817をI18N-108、G1829をI18N-109として記録。両訳は承認訳を維持。通常経路での到達、実機、最新上流、上流Issue／PR重複は未確認。正規検証・進捗自動テスト・全登録ハッシュ・逐語一致・変更集合・対象外維持・差分を確認。工程6 Dot最終独立監査を待つ。

### P7C-49 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `ff99e6a50d927c6d8a685894f362a7f5352fa391`、調査HEAD（工程5補完後）`5b07778dd98aebb5481384a216585a6d78bce65e` と実リモートHEADの一致を確認。日本語辞書Blob `6234ce39a8dcb7f993bff48a670580fd27115407`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `808e7bf99346928943d5d6d21b7ae71c6049e1d0`、対象記録 `314e339e7e665974f2e17546a3b8d61342037681`、補完後研究履歴 `a2e02bd353e8e5de89912c85b2d96cfe70120a75`、問題管理台帳 `09eb3f916d87e3636b4e254b595d91ba52d30e2f`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を直接照合。
- 工程1の固定29キー／29グループのみの辞書変更、工程3の承認8キー（G1817・G1823・G1825・G1829・G1834・G2403〜G2405）との逐語一致、工程5の辞書不変を確認。初回訳維持21／29キー・グループ（72.41%）。ユーザー指摘に基づくDot提案7キー、Dot独立レビュー1キー、Codex機能監査・工程4追加修正各0件。別枠なし。調査差分は進捗・対象記録・研究履歴・問題管理台帳の4ファイルのみ。作業規則・ガイドライン・用語集・固定対象・投影・製品コード不変。
- 工程1の再設定時のリカバリーコード無効化という誤認はDotが条件分岐と既存テストの保持期待値を独立確認して指摘し、工程3でCodexが訂正。新規設定・無効化と再設定の違いを確認、G1834・G2405は原文側問題から除外。工程5ではFETCH_HEADの権限エラーと進捗読み取り途中停止の報告を受け、リモート参照の読み取り専用照合とJSON直接解析による再開を指示して完了。初回確定コミット `992c8f593858953415657f3baddc104c29d72ab0` の独立監査でI18N-108・109索引行が索引表外にあること、研究履歴のHEAD時点表記と報告のハッシュ件数が不正確なことを確認。補完差分は台帳2行の索引表内移動と研究履歴1行の訂正のみ、既存記録・詳細本文・辞書・進捗・対象記録維持。両IDの索引表内各1行・本文見出し各1件を確認。未完了段階をPASSとせず補完後に判定。
- 進捗変更集合は固定29キーのuntranslated→reviewedのみ、対象外進捗・ハッシュ・メタデータ維持。英日各8908キー集合・非空文字列・プレースホルダー多重集合一致、既知の英語同一値重複（contacts.avatar.title）以外の辞書・進捗エントリー重複なし。v0.28.0タグ・基準コミット・英語辞書・catalog SHA-256一致。既知テストベクトルで確認した独立SHA-256実装で全登録原文・訳文各6701件、計13402件を再計算して不一致0。全体reviewed 6626、intentional_english 28、translated 47、untranslated 2204、context_needed 3、レビュー確定6654／8908（74.70%）。P7-C現行固定確定2089／2813キー・1965／2618グループ。
- 工程2・4で認証アプリの新規設定・再設定・無効化、認証方針と残存するサインイン方法、確認時の現在端末へのセッション再発行・他セッション無効化、リカバリーコードの生成・保存確認・置き換え・無効化を静的に確認。I18N-108は条件別の無効化可否案内と実行時のErrLastAuthenticator共用エラー、I18N-109はevery sign-inとPasskeyTOTPRequired等による条件差・設定済み説明との差を独立確認。既存台帳と重複せず、承認訳維持。通常操作での全到達条件、実機再現、最新上流・既存上流Issue／PRとの重複は未確認。追加翻訳修正不要。
- 正規validate・report、進捗自動テスト、差分チェック、全登録ハッシュ再計算、両worktreeクリーンはCodex報告。Dotで正規スクリプト再実行・ローカル状態確認、全使用経路の網羅、実際の認証アプリ登録・再設定・無効化、コード生成・保存確認・置き換え・実際のセッション無効化、表示幅・テーマ別表示、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機検証は未実施。直接独立確認とCodex報告を区別してPASSと判定する。

### P7C-50 工程5 最終確定

- 開始基準は翻訳HEAD `158bed7a410d75908e25db38250839e743d16664`、調査HEAD `35a6e8484bf5310c5d21bc8d65ab233974fb239a`。最終実リモートHEADは後述の実測値と区別して記録する。
- 固定50キー／46グループをreviewedに確定。初回訳維持40／50キー（80.00%）、36／46グループ（78.26%）。ユーザー指摘に基づくDot提案8件、Dot独立レビュー2件、Codex監査・工程4追加修正各0件。別枠なし。
- 工程4承認訳10件は工程3で逐語反映済みであり、工程5の辞書変更なし。G1850・G1853・G1859は全体処理済み数と総数、G1858は新規保存数を表示する。G1879は日付のみ、G1860は日時を維持。G1876は異なる接続方法に加え、旧JMAPプロフィールで接続先URLが欠落する同一プロバイダーの場合にも適用される。
- I18N-110（G1852、関連G1851）とI18N-111（G1876）を問題管理台帳へ登録。前者はHTTP 200応答本文の実更新数を移行側が見ず要求ID数を集計する経路。通常／完全削除は処理登録と接続先の完了を区別し、I18N-067と原因を分けて相互参照した。後者は既存テストの旧JMAPプロフィール期待条件を記録。いずれも通常経路の到達条件・実機・最新上流・既存Issue／PR重複は未確認。
- 正規validate・report・進捗自動テスト、対象集合、承認訳、対象外とメタデータの維持、全登録ハッシュ再計算、差分を確認。確定後のハッシュは原文・訳文各6,751件、計13,502件で不一致0。工程5の調査変更は進捗JSON、問題管理台帳、対象記録のみ。最終実リモートHEAD・BlobはCommit／Push後に記録する。Dot工程6の最終独立監査を待つ。

### P7C-50 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `158bed7a410d75908e25db38250839e743d16664`、調査HEAD（研究記録補完後）`720338ccc32470632a442bf97d279af7643b7fc6` と実リモートHEADの一致を確認。日本語辞書Blob `5eedfb75d958231dd37de2d08103cb4f190d772a`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `4f46b275a7b3193efde9e78eec7c1ef60c196341`、対象記録 `f3af9fdd6fe2ffc19806f1556ba8ab456d6923c9`、研究履歴 `0fa5194f9888553e383027cae8451b08c0d30f19`、問題管理台帳 `a4f6c77399bcd7dabf852ed19e975132b815070a`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を照合した。
- 工程1の固定50キー／46グループのみの辞書変更・工程3の承認10キー（G1838・G1839・G1840・G1850・G1853・G1858・G1859・G1876・G1879・G2365）の逐語一致・工程5の辞書不変を確認。初回訳維持40／50キー（80.00%）、36／46グループ（78.26%）。ユーザー指摘に基づくDot提案8キー、Dot独立レビュー2キー、Codex機能監査・工程4追加修正各0件。別枠なし。補完を含む調査差分は進捗・対象記録・研究履歴・問題管理台帳4ファイルのみ。作業規則・ガイドライン・用語集・固定対象・投影・製品コード不変。
- 工程5は名前解決失敗とHEAD確認後の途中停止が繰り返されたとのCodex報告を受け、ユーザーの継続指示後に初回確定コミット `b7ad33f55cb2c6ce4d2527f5f6b8314f8cef4ae5` を確認。独立監査でI18N-109の見出しと本文の間にI18N-110・111が挿入され、I18N-067からの相互参照・JA_LOCALIZATIONのC50記録が欠け、C50節がC49工程6より前に配置されていたことを確認。Codexによる補完はローカル2文書変更・台帳処理未完了で停止したとの報告。ユーザーの今回の指示に基づき、Dotが実リモートを基準に3文書のみを補完した（`1ffcbcff71a259b210d86d0136c33faf984c1c53`、`dbc6ede72bbb333633dbd88ba74dd3dd6e7199db`、`720338ccc32470632a442bf97d279af7643b7fc6`）。既存本文・新規詳細・索引保持、本文所属と順序、I18N-067・110の相互参照、C49工程6保持、研究履歴の追記を実リモートで逐語確認。ローカル未コミット変更には触れておらず、次回作業の前に差分保全と同期が必要。通常の担当分担・規則を変更するものではない。
- 進捗変更集合は固定50キーのuntranslated→reviewedのみ、対象外進捗・ハッシュ・メタデータ維持。英日各8908キー集合・非空文字列・プレースホルダー多重集合一致、既知の英語同一値重複（contacts.avatar.title）以外の辞書・進捗エントリー重複なし。v0.28.0タグ、英語辞書Blob・catalog SHA-256一致。既知テストベクトルで確認済みの独立SHA-256実装により全登録原文・訳文各6751件、計13502件を再計算し不一致0。全体reviewed 6676、intentional_english 28、translated 47、untranslated 2154、context_needed 3、レビュー確定6704／8908（75.26%）。P7-C現行固定確定2139／2813キー・2011／2618グループ。
- 工程2・4で全体進捗に渡す総数の助数詞、処理済み数と新規保存数、日付のみのLongMonthDateと日時のShortDateTime、コピー後の元メール削除・重複判定、ユーザー設定の認証情報除外と同期無効での追加、連絡先競合・保存先保持を静的確認。I18N-110ではゴミ箱不可時のno_trash応答、HTTP 200で要求数を削除数へ加算する経路と通常／完全削除のキュー登録を確認し、I18N-067と区別。I18N-111では旧JMAPプロフィールの接続先欠落によるCanReplace=falseと既存テストの期待条件を独立確認。承認訳維持。通常経路の到達条件・実機・最新上流・既存上流Issue／PRとの重複は未確認。追加翻訳修正不要。
- 正規validate・report、進捗自動テスト、差分チェック、初回確定時の両worktreeクリーンはCodex報告。Dotでは補完後の実リモート差分・本文・全登録ハッシュを独立確認した。正規スクリプトの再実行、ローカルworktree状態、全使用経路の網羅、実際のコピー・移動・削除・復元・プロフィール取込・再接続・連絡先競合・表示幅とテーマ、Goテスト、製品JS統合テスト、ビルド・ブラウザー・実機検証は未実施。直接確認とCodex報告を区別してPASSと判定する。

### P7C-51 工程5 最終確定

- 開始基準は翻訳HEAD `51b5214ef4592e157acffbd5483f54bc3e43747c`、調査HEAD `2cfa23f56fa878484b4f3e57f98d331524ca3a78`。固定36キー／32グループをreviewedに確定。別枠なし。
- 工程4追加承認のG1892を逐語反映。初回訳維持25／36キー（69.44%）、23／32グループ（71.88%）。ユーザー指摘に基づくDot提案10キー／8グループ、Dot独立レビュー1キー／1グループ。工程4追加修正G1892は先行変更との重複1キーで二重計上しない。
- G1892の英語は再接続が必要なアカウントのルールを広く無効と説明するが、役割指定フォルダーは未解決判定の対象外。実装は未解決の参照があるルールを無効にし、元々有効でアカウント等の条件を満たす場合に、必要な参照フォルダーがすべて解決されてから再有効化する。承認訳は参照先を特定できない条件を明示した。実機再現・最新上流・上流Issue／PR重複は未確認。
- G1888をI18N-112、G1903をI18N-113に登録。G1893の旧JMAPファイルのunsupported経路はI18N-111に補足。G1906の動的名称はI18N-035既報。通常操作での到達、実機、プロバイダー別挙動、最新上流・上流Issue／PR重複は未確認。
- 正規validate・report・進捗自動テスト、承認訳・変更集合・対象外維持・差分を確認。確定後の全登録SHA-256は原文・訳文各6,787件、計13,574件で不一致0。Goテスト、製品JS統合テスト、ビルド・ブラウザー・実機確認は未実施。Dot工程6の最終独立監査を待つ。

### P7C-51 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `e8d3755b6329f2b4b8aa14c941d4fe4b59b8beaf`、調査HEAD `c975e29a1f493fe648bdc0e63c7e9e34a1820506` をGitHub実リモートで照合。日本語辞書Blob `c73f019fb40d9ee4e206e89efff57c345c11d843`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `2d53171ad4f8401342cd1c3c95024bc826dfd965`、対象記録 `867894605758c77eb073054affc232534f408cff`、研究履歴 `fd9ba39274564064369c9b9b563b7e10f1bfc34d`、問題管理台帳 `af62d23b69beb04703f6563f27fed38fa3ee2a73`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を基準とした。
- 工程1の固定36キー／32グループのみの辞書変更、工程3の承認11キー／9グループの逐語一致、工程5のG1892のみの追加承認訳反映と全承認訳逐語一致を独立確認。初回訳維持25／36キー（69.44%）、23／32グループ（71.88%）。ユーザー指摘に基づくDot提案10キー／8グループ、Dot独立レビュー1キー／1グループ。工程4追加修正G1892は先行変更との重複1キー、二重計上なし。別枠なし。工程5の調査差分は進捗・対象記録・研究履歴・問題管理台帳4ファイルのみ。作業規則・ガイドライン・用語集・固定対象・投影・製品コードは維持。
- 進捗変更集合は固定36キーのuntranslated→reviewedのみ。対象外進捗とメタデータ維持。英日各8,908キー集合、非空訳、プレースホルダー多重集合一致。既知の英語同一値重複（contacts.avatar.title）以外の辞書・進捗エントリー重複なし。英語辞書Blob・基準catalog SHA-256一致。既知テストベクトルで確認した独立SHA-256実装で全登録原文・訳文各6,787件、計13,574件を再計算し不一致0。全体reviewed 6,712、intentional_english 28、translated 47、untranslated 2,118、context_needed 3、レビュー確定6,740／8,908（75.66%）。P7-C現行固定確定2,175／2,813キー・2,043／2,618グループ、固定残638キー。
- 工程2・4でユーザー設定の選択・置き換え・再接続、ルールの参照解決と再有効化、メールのアップロード・確認・保存・処理済み数と新規保存数、既存フォルダーのMessage-ID照合、空IDの判定除外、インポート元名・助数詞・日時と状態の連結を実装で確認。役割指定フォルダーはMissing()の対象外であり、未解決フォルダー参照を持つ場合の無効化と再有効化条件をG1892の工程4追加承認訳で明確化。I18N-112のAccountFailures共用、I18N-113の再インポート保証とローカルDB照合・インポート元ごとの空でないIDの登録条件との差を独立確認。I18N-111のG1893関連補足、I18N-035既報維持を確認。
- P7C_SCOPE・JA_LOCALIZATIONのC51工程5記録はC50の後へ追記され、既存記録を維持。I18N-112・113の索引行は冒頭索引表内に各1件、本文見出しは111以後に各1件あり、本文所属・順序と既存本文保持を確認。I18N-111の関連表示追記以外の旧台帳記録は変更なし。C50未コミット2文書はCodex報告によりstash `86266dcab1c94f276eca53493ab627ddcd1f6412` に保全・同期済み。追加翻訳修正および記録補完不要。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーン・stash維持はCodex報告。Dot側の正規スクリプト再実行・ローカル状態確認、通常操作での全到達条件・実機再現、プロバイダー別挙動、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅検証は未実施。独立確認とCodex報告を区別してPASSと判定する。

### P7C-52 工程5 最終確定

- 工程4独立監査PASSとユーザー承認を受け、追加翻訳修正なしで固定18キー／16グループをreviewedに確定。別枠なし。開始基準は翻訳HEAD `9dcbc4e1cab0c7e1af7896e86bced52a06c989e4`、調査HEAD `d8171b403e98648babbf57dfdd988c2281728051`、日本語辞書Blob `f66e2f3d1efc9a7230bf6309a3f976e07341cfca`。
- 初回訳維持12／18キー（66.67%）、11／16グループ（68.75%）。変更由来はユーザー指摘に基づくDot提案G1920の1キー／1グループ、Dot独立レビューG1918・G1919・G1923・G1924の5キー／4グループ。Codex監査・工程4追加修正・別枠は各0件。
- G1912・G1913と既存確定キーの翻訳適用漏れをI18N-114に記録し、一覧取得失敗のキー不一致を扱うI18N-036と区別。G1917のフォルダー抽出と空状態をI18N-115、G1918〜G1924の保存済み原本の判定と英語原文の差をI18N-116に記録。承認済み日本語訳を維持。
- G1915は通常完了時に更新されるUpdatedAtを基準とし、非実行中で7日を超えたジョブを一覧取得時に削除する。G1922は全選択フォルダーの処理済み数と総数で、総数には既存キーが「通」を付ける。G1926はC51 G1910の概要に固定空白を介して連結される。例は「インポート元2件、メール12通。 Goferでalex@example.comからエクスポートしたメールです。」。
- 実機再現、通常操作からの全到達条件、プロバイダー別挙動、最新上流、既存上流Issue／PR重複は未確認。Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機確認は未実施。正規検証、全登録ハッシュと変更集合を確認し、Dot工程6の最終独立監査を待つ。

### P7C-52 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `9dcbc4e1cab0c7e1af7896e86bced52a06c989e4`、調査HEAD `a753c828ccfbbc8c68e65c99371a7cf080153105` をGitHub実リモートで照合。日本語辞書Blob `f66e2f3d1efc9a7230bf6309a3f976e07341cfca`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `93d1ca3e06f37e1c85317d0eabb3107d297078d8`、対象記録 `cf9c0446857e7f6da25a6ca795735b549020606e`、研究履歴 `590f379be605e2d10652556d54d246af85547e52`、問題管理台帳 `affe645ec2a613e1f31cdc50b158186a3863bee6`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を基準として照合。
- 工程1の固定18キー／16グループのみの辞書変更、工程3の承認6キー／5グループ（G1918・G1919・G1920・G1923単複・G1924）の逐語一致、工程5辞書無変更を独立確認。初回訳維持12／18キー（66.67%）、11／16グループ（68.75%）。ユーザー指摘に基づくDot提案1キー／1グループ、Dot独立レビュー5キー／4グループ。Codex機能監査・工程4追加修正各0件、別枠なし。調査差分は進捗・対象記録・研究履歴・問題管理台帳の4ファイルのみ。作業規則・ガイドライン・用語集・固定対象・投影・製品コード維持。
- 進捗変更集合は固定18キーのuntranslated→reviewedのみ。対象外進捗とメタデータ維持。英日各8,908キー集合、非空訳、プレースホルダー多重集合一致。既知の英語同一値重複（contacts.avatar.title）以外の辞書・進捗エントリー重複なし。英語辞書Blob・基準catalog SHA-256一致。既知テストベクトルで確認した独立SHA-256実装で全登録原文・訳文各6,805件、計13,610件を再計算し不一致0。全体reviewed 6,730、intentional_english 28、translated 47、untranslated 2,100、context_needed 3、レビュー確定6,758／8,908（75.86%）。P7-C現行固定確定2,193／2,813キー・2,059／2,618グループ、固定残620キー。
- 工程2・4でエクスポートの保存期間（UpdatedAt、非実行中、一覧取得時の削除）、フォルダー抽出、認証不足時の保存済み限定、原本RAWとparsed bodyキャッシュの区別、書き出し・未保存除外・失敗の集計と全体進捗、助数詞・日時・G1910とG1926の連結を静的確認。I18N-114のG1912・G1913および既存確定キーの翻訳適用漏れはMessage直接描画経路を独立確認し、I18N-036と区別。I18N-115の0通フォルダーを含む抽出とエラー・空状態の併記、I18N-116のRAWデータ不在・ダウンロード不可の未保存判定と読み取り失敗の別経路を確認。承認訳維持、追加翻訳修正不要。
- C52工程5の対象記録・研究履歴はC51の後に追記され、既存内容を維持。I18N-114〜116は冒頭索引表内に各1行、本文末尾に昇順で各1見出しあり、本文所属と既存本文の逐語維持を確認。追加補完不要。C51監査記録のfast-forward同期とC50保全stash維持はCodex報告。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dot側の正規スクリプト再実行・ローカル状態確認、通常操作での全到達条件・実機再現、プロバイダー別挙動、保存期間経過後の削除動作、最新上流・既存上流Issue／PRとの重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅検証は未実施。独立確認とCodex報告を区別してPASSと判定する。

### P7C-53 工程5 最終確定

- 工程4独立監査PASSとユーザー承認を受け、固定31キー／29グループと別枠既訳6キーをreviewedに確定。既存reviewedの `signin.mfa.use_recovery` は状態・原文ハッシュを維持して承認訳のハッシュを更新。別枠 `admin.age.future` も原文ハッシュを維持。G1952・G1953はP7-E-34に移管済みで対象外。追加翻訳修正なし。
- 初回訳維持27／31キー（87.10%）、25／29グループ（86.21%）。ユーザー指摘G1939が1キー、Dot独立レビューG1934・G1935・G1957が3キー。Codex監査・工程4追加修正は0件。別枠2キーの改訳は別集計。
- G1931は現行コードの直接参照先を確認できず、動的利用・実表示は未確認。G1955はユーザー詳細画面に直接参照され、必須状態、第二要素未登録、有効ユーザー、削除処理対象外の条件で表示される。個別の2要素認証要件と、全体方針・複数要件に共用される2段階認証表示は現行用語集に従って区別し、G1943・G1955を維持する。認証用語の横断的な整合は最終統合レビュー候補とする。
- 既存台帳を照合し、今回新たに確認された製品側問題はなく、台帳は変更しない。実機・表示幅・全到達条件、最新上流・既存上流Issue／PRとの重複は未確認。Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機確認は未実施。Dot工程6の最終独立監査を待つ。

### P7C-53 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `f29b051cf2d61e9686e11f163b6536fb0df6f917`、調査HEAD `052228c960be539ab46a189cf445c89a29cc50b3` をGitHub実リモートで照合。日本語辞書Blob `7997562b11fdb023d373c41eec2fd2b0816235df`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `17ef63830a241e6493973b78d58e19d51a3d1f80`、対象記録 `0ff323fd3ed1736034ef4a0171a81ff48fcbaf3e`、研究履歴 `4a0ac6a247a0d8ae12fc5b47c310d7cae1e95be9`、問題管理台帳 `affe645ec2a613e1f31cdc50b158186a3863bee6`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を基準として照合。
- 工程1の固定31キー／29グループのみの辞書変更、工程3の承認固定4キー（G1934・G1935・G1939・G1957）と別枠2キー（admin.age.future・signin.mfa.use_recovery）の逐語一致、変更集合、工程5で辞書無変更を独立確認。初回訳維持27／31キー（87.10%）、25／29グループ（86.21%）。ユーザー指摘G1939の1キー、Dot独立レビューG1934・G1935・G1957の3キー（G1935は協議による承認表現）、Codex監査・工程4追加修正各0件。別枠改訳2キーは別集計。翻訳側は承認範囲のみ、調査側は進捗・対象記録・研究履歴の3ファイルのみ変更し、用語集・作業規則・ガイドライン・固定対象・投影・台帳・製品コードを維持。
- 進捗変更集合38キーを独立照合。固定31キーのuntranslated→reviewed、別枠既訳6キーのtranslated→reviewed、既存reviewedのsignin.mfa.use_recoveryの訳文ハッシュのみ更新。既存原文ハッシュ・対象外進捗・メタデータ維持、移管G1952・G1953対象外。英日各8,908キー集合一致、空訳・プレースホルダー多重集合不一致なし。既知英語同一値重複（contacts.avatar.title）以外の辞書・進捗エントリー重複なし。基準catalog SHA-256一致。既知テストベクトルで確認した独立SHA-256実装で全登録原文・訳文各6,836件、合計13,672件を再計算し不一致0。工程3時点の承認済み別枠2件の旧訳文ハッシュ不一致は工程5で解消。全体reviewed 6,767、intentional_english 28、translated 41、untranslated 2,069、context_needed 3、レビュー確定6,795／8,908（76.28%）。P7-C現行固定確定2,224／2,813キー・2,088／2,618グループ、固定残589キー。
- 工程2・4では個別認証要件、パスキー単独で要件を満たす選択肢と全体・他のポリシーによる追加認証、認証アプリのコード入力案内、管理者・一般ユーザーのリカバリーコード切替リンク、管理者の本人確認、プロキシ削除後の接続経路、再設定トークンの表示・コピー、経過時間を実装と関連確定訳で確認。G1955の詳細画面の直接参照と必須認証設定未充足の表示条件を確認。G1943・G1955の共用状態表示は現行用語集に従い維持し、認証用語の横断確認は最終統合レビュー候補。G1931の直接参照先はCodex報告で未確認、動的利用・実表示も未確認のまま保持。追加翻訳修正不要。
- C53工程5の対象記録・研究履歴は既存本文を変更せず末尾へ追記され、各記録1件であることを確認。問題管理台帳BlobはC52確定時から不変。新規製品側問題なしはCodex報告と確認範囲内で整合。C52監査記録のfast-forward同期とC50保全stash維持はCodex報告。記録補完不要。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dot側の正規スクリプト再実行・ローカル状態確認、通常操作からの全到達条件、認証・再設定・再接続の実動作、最新上流・既存上流Issue／PRとの重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅検証は未実施。独立確認とCodex報告を区別してPASSと判定する。

### P7C-54 工程5 最終確定

- 工程4独立監査PASSとユーザー承認を受け、固定47キー／31グループをreviewedに確定。廃止G1981は対象外、別枠・追加翻訳修正なし。開始基準は翻訳HEAD `9d57953a967db5bda47be64e698a65a0d4caa1b4`、調査HEAD `90bb448e6aa9863d2bddac35d35cfbf7bc9df527`。
- 初回訳維持43／47キー（91.49%）、27／31グループ（87.10%）。ユーザー指摘G1982の1キー、Dot独立レビューG1970・G1987・G1988の3キー。Codex監査・工程4追加修正は各0件。
- 一括操作では条件一致人数、確認時の変更予定人数、実際の変更人数を区別する。G1982は全ユーザーに2段階認証を要求する全体方針を示す。G1987のエラーは管理者の認証準備で認証アプリが必要な場合に発生する経路を確認したが、一括操作からの通常到達条件は未確認。G1988はパスワード認証情報の有無を判定する。
- G1983は状態変更成功後のメール処理への反映失敗を示し、変更済みの結果と失敗理由を保持する。I18N-106は入力不正・人数上限超過での共用案内であり原因が異なる。既存台帳を照合し新規の製品側問題は確認されなかったため台帳は変更しない。
- 実機再現、通常操作からの全到達条件、最新上流、既存上流Issue／PR重複は未確認。Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機確認は未実施。Dot工程6の最終独立監査を待つ。

### P7C-54 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `9d57953a967db5bda47be64e698a65a0d4caa1b4`、調査HEAD `881b48aae2d678c2945601fc0914a6f531fe0205` をGitHub実リモートで照合。日本語辞書Blob `3242cda4102b962c64b91e45fae55e4f45539a66`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `c0e64226e919d29c19b27a319ba7ed65360f6735`、対象記録 `853873b867b2a7150a0e5f4ffaa7caaf9b17b769`、研究履歴 `24cfc0741eae9b07cb4b84505948fd8647777dea`、問題管理台帳 `affe645ec2a613e1f31cdc50b158186a3863bee6`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を基準として照合。
- 工程1の固定47キー／31グループのみの辞書変更、工程3の承認4キー（G1970・G1982・G1987・G1988）の逐語一致と変更集合、工程5辞書無変更を独立確認。初回訳維持43／47キー（91.49%）、27／31グループ（87.10%）。ユーザー指摘G1982の1キー、Dot独立レビューG1970・G1987・G1988の3キー。Codex監査・工程4追加修正各0件、別枠なし。調査差分は進捗・対象記録・研究履歴の3ファイルのみで、作業規則・ガイドライン・用語集・固定対象・投影・台帳・製品コード維持。
- 進捗変更集合は固定47キーのuntranslated→reviewedのみ。対象外進捗・既存原文ハッシュ・メタデータを維持し、廃止G1981は現行英日辞書から除外されたまま。英日各8,908キー集合一致、非空訳・プレースホルダー多重集合一致、既知英語同一値重複（contacts.avatar.title）以外の辞書・進捗エントリー重複なし。英語辞書Blob・基準catalog SHA-256一致。独立SHA-256実装で全登録原文・訳文各6,883件、合計13,766件を再計算し不一致0。全体reviewed 6,814、intentional_english 28、translated 41、untranslated 2,022、context_needed 3、レビュー確定6,842／8,908（76.81%）。P7-C現行固定確定2,271／2,813キー・2,119／2,618グループ、固定残542キー。
- 工程2・4で条件一致人数、変更予定人数、実際の変更人数、単複キーとユーザー人数・セッション数の区別、グループ所属変更後のChangedIDs、個別認証要件の設定・解除、全セッション無効化、状態変更成功とメール処理への反映失敗を静的確認。G1982は個別設定済みの理由判定後に全ユーザーへの2段階認証方針を判定。G1987はCodeNeedsAuthenticatorがErrInstanceMFAEnrollmentNeededから割り当てられ、理由の動的キーで表示される経路を確認。一括操作からの通常到達条件は未確認。G1988はpassword_credentialsの存在による判定で、実際のサインイン方法ではない。G1983は変更結果と後続処理失敗理由を保持する処理であり、I18N-106の入力不正・人数上限超過の共用案内とは原因を区別する。追加翻訳修正不要。
- C54工程5の対象記録・研究履歴はC53の後に追記され、各記録1件、既存本文を逐語維持。問題管理台帳BlobはC53から不変。新規製品側問題なしとの報告は確認範囲と整合し、追加補完不要。C53監査記録のfast-forward同期とC50保全stash維持はCodex報告。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dot側の正規スクリプト再実行・ローカル状態確認、通常操作からの全到達条件、G1987の到達性、200人超バックグラウンド処理、後続反映失敗の実機再現、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅検証は未実施。独立確認とCodex報告を区別してPASSと判定する。


### P7C-55 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定28キー／20グループと別枠既訳5キーをreviewedに確定。C54の既存reviewed 4キーは状態・原文ハッシュを維持し、承認済み訳文のハッシュを更新した。廃止G2012・G2013は対象外。追加翻訳修正なし。初回訳維持22／28キー（78.57%）、15／20グループ（75.00%）。ユーザー指摘G1998は2キー／1グループ、Dot独立レビューG2003〜G2006は4キー／4グループ。Codex監査・工程4追加修正は各0件。既存確定訳4キーと別枠既訳5キーは維持率の別集計。

一括操作は変更予定人数を確認見出しとボタンに用い、結果は実際の変更人数を示す。2要素認証の確認・ボタン・結果の表現を統一した。招待トークンは1回に限り使用でき、発行または再発行時の表示は1回限り。期限切れと管理者による無効化を区別する。一般ユーザーは招待された本人が認証情報を設定し、管理者は招待ページでパスワードを設定後、管理画面への初回サインイン時に認証アプリを設定してリカバリーコードを保存する。コピー用テキストは招待先、招待ページ、招待トークン、有効期限の4行を維持する。

既存台帳のI18N-106は一括変更の異なる入力エラーでの共用案内を記録している。今回の確認範囲に新規製品側問題は確認されなかった。開始基準は翻訳HEAD `344f7eb2da142871bd08a80bb02d70bb96dc9039`、調査HEAD `86c0f62ea7630b03f78bfe7b5f745280794caf7f`。通常操作からの全到達条件、200人超のバックグラウンド処理、招待操作とコピーの実動作、最新上流・既存Issue／PRとの重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅は未確認。工程6の独立監査を待つ。

### P7C-55 工程6 Dot最終独立監査（PASS）

- 監査基準の翻訳HEAD `344f7eb2da142871bd08a80bb02d70bb96dc9039`、調査HEAD `3caf1f117dc9e70f075a79e22c2f6a3b7fee9378` をGitHub実リモートで照合。日本語辞書Blob `5801b568f5445b29882dc92c2004b762307e74cc`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、用語集 `7073c7833519711da0e72cbf9f10bfa7d94624f8`、進捗 `3f7ed01e919f08553a995c8e9321ce602ef28df0`、対象記録 `17e1b68be1ac4f2f58faeee97dd45c752b8a446c`、研究履歴 `f625383bb8b515d1f77ecb34e6107c25d69c9980`、問題管理台帳 `affe645ec2a613e1f31cdc50b158186a3863bee6`、固定対象JSON `e9dee4b59fb7c31baba11df64613001576e81b03`、投影 `c25986bd396a9786787ca975a4ad28d598cd4b68` を基準として照合。
- 工程1の固定28キー／20グループのみの辞書変更、工程3の承認固定6キー（G1998単複・G2003〜G2006）と既存reviewed 4キー（G1967・G1978単複）の逐語一致、変更集合、工程5辞書無変更を独立確認。初回訳維持22／28キー（78.57%）、15／20グループ（75.00%）。ユーザー指摘G1998の2キー／1グループ、Dot独立レビューG2003〜G2006の4キー／4グループ。Codex監査・工程4追加修正各0件。既存確定訳変更4キー／2グループと別枠既訳5キーは固定維持率の別集計。調査差分は進捗・対象記録・研究履歴の3ファイルのみで、作業規則・ガイドライン・用語集・固定対象・投影・台帳・製品コード維持。
- 進捗変更集合37キーを独立照合。固定28キーのuntranslated→reviewed、別枠既訳5キーのtranslated→reviewed、既存reviewed 4キーの状態・原文ハッシュを維持し訳文ハッシュのみ更新。対象外進捗・メタデータ・既存原文ハッシュ維持、廃止G2012・G2013は現行英日辞書から除外されたまま。英日各8,908キー集合一致、非空訳・プレースホルダー多重集合一致、既知英語同一値重複（contacts.avatar.title）以外の辞書・進捗エントリー重複なし。英語辞書Blob・基準catalog SHA-256一致。独立SHA-256実装で全登録原文・訳文各6,911件、合計13,822件を再計算し不一致0。工程3の承認済み既存確定訳4件に起因する旧訳文ハッシュ不一致は工程5で解消。全体reviewed 6,847、intentional_english 28、translated 36、untranslated 1,994、context_needed 3、レビュー確定6,875／8,908（77.18%）。P7-C現行固定確定2,299／2,813キー・2,139／2,618グループ、固定残514キー。
- 工程2・4で一括操作の確認見出し・ボタン・実行結果、単複と人数、個別2要素認証要件の用語統一、通常一括操作上限と条件一致全件の別経路、一般ユーザーと管理者の招待手順、トークンの1回限りの利用と発行時1回限りの表示、期限切れ・無効化・再発行の区別を静的確認。G2003・G2004は4行構造と後続3行を工程1訳から逐語保持。別枠既訳5キーを確認、訳文無変更。期限日時は有効・期限切れの招待に付与され、無効化済みには付与されない表示条件を独立確認。I18N-106との原因の区別を維持。追加翻訳修正不要。
- C55工程5の対象記録・研究履歴はC54の後に各1回追記され、既存本文を逐語維持。問題管理台帳BlobはC54から不変。新規製品側問題なしとの報告は確認範囲と整合。P7C_SCOPE.mdのC55工程5見出しのみ従来の階層（###）と異なったため、ユーザーの個別承認を受けて当該1行を修正し、本文の変更はせず本監査記録を追記した。JA_LOCALIZATION.mdの見出し階層は変更しない。C54監査記録のfast-forward同期とC50保全stash維持はCodex報告。
- 正規validate・report、進捗自動テスト、差分チェック、両worktreeクリーンはCodex報告。Dot側の正規スクリプト再実行・ローカル状態確認、通常操作からの全到達条件、200人超バックグラウンド処理、招待操作・コピーの実動作、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅検証は未実施。独立確認とCodex報告を区別してPASSと判定する。


### P7C-56 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定37キー／33グループをreviewedに確定。別枠・追加承認訳なし。G2047はP7-E-14-G01への移管を維持。初回訳維持27／37キー（72.97%）、23／33グループ（69.70%）。ユーザー指摘に基づく修正7キー／7グループ、Dot独立レビューG2015・G2018・G2035の3キー／3グループ、Codex監査・工程4追加修正は各0件。

G2027は検索条件なしで追加候補が0人のときに表示される。候補は管理者の権限範囲にあり、サービスアカウントを除く、削除処理対象外の一般ユーザーで、当該グループに未所属の人を対象に抽出する。G2043はグループ設定の更新競合時、入力フォームの保持を解除してグループ情報を再取得し、変更後の内容を表示する。

G2041の名前入力検証と文字数案内の不一致を、説明欄に関する既存I18N-037へ関連事項として補足した。グループ・ポリシー管理での共用を含む静的確認であり、実機再現は未確認。開始基準は翻訳HEAD `1dd7a9985065c1df1b5662b858df814e67ab8d4b`、調査HEAD `33e51b82515768fd514e6cc5badef1572254b2d6`。通常操作からの全到達条件、実機、最新上流・既存Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、全テーマ・表示幅は未確認。工程6のDot独立監査を待つ。

### P7C-56 工程6 最終独立監査（Dot）

**判定：PASS（2026-12-26）。** 監査基準の実リモートHEADは翻訳 `1dd7a9985065c1df1b5662b858df814e67ab8d4b`、調査 `d278b67c934b59736b80c9447510f163ec223f50`。主要Blobはja `0047a21844d7b14d73f4ada4bef52fab7e8255e2`、en `725b557fb5d5835683f7f7269b99b41617acf947`、進捗 `e8668c34a65d6b715978b9eaefe2e5827320a872`、本書 `b918d5f5af2551f95f45ecc2e33a89c94c101f74`、履歴 `79f3cab133231054c85703c0665806e0b9c77cd0`、台帳 `cca3ba7f349f2a0207a0ef1995aee7373e95cd67`。正本用語集・投影は変更なし。

実リモートの辞書・進捗を取得し、固定37キー／33グループのみreviewed、G2047移管維持、承認10訳逐語一致、初回訳維持27／37キー（72.97%）、23／33グループ（69.70%）、対象外・進捗メタデータ維持を独立確認。全8,908キーの英日集合・空訳・プレースホルダーに不一致なし。登録済み原文・訳文SHA-256を各6,948件、合計13,896件独立再計算し不一致0、英語カタログSHA-256も一致。reviewed 6,884、intentional_english 28、translated 36、untranslated 1,957、context_needed 3。全体確定6,912／8,908（77.59%）、P7-C固定確定2,336／2,813キー・2,172／2,618グループ。

工程5は調査側4ファイルのみ変更、承認済み辞書不変。研究履歴・本書へのC56工程5記録各1件と既存本文維持、I18N-037の索引・見出し各1件、名前欄補足1件・既存説明欄記録維持を照合。G2027の候補抽出・検索分岐、G2043の競合時再取得、G2041のdirectory.CleanNameおよびpolicy側の共用エラー経路をコード上で独立確認。追加修正不要。

Codex報告：正規validate・report、進捗自動テスト、差分チェックPASS、両worktree clean、C50保全stash維持。Dotはこれらのコマンド・ローカルworktree／stashを再実行・直接確認していない。通常操作からの全到達条件、競合・入力検証の実機再現、最新上流・既存Issue／PRとの重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。C57には着手しない。


### P7C-57 工程5 最終確定

工程4独立監査PASSと承認を受け、固定40キー／37グループをreviewedに確定。既存reviewedのadmin.invite.username_helpは状態・原文ハッシュを維持し訳文ハッシュのみ更新。廃止G2074〜G2076・G2081〜G2084を除外。初回訳維持28／40キー（70.00%）、26／37グループ（70.27%）。ユーザー指摘に基づく修正2キー／2グループ、Dot独立レビュー10キー／9グループ、別枠1キー。Codex監査・工程4追加修正は各0件。

G2050は管理者の2段階認証を示し認証アプリが必要。G2053は直接参照先・動的利用・実表示が未確認。G2086・G2088は既定ポリシーの変更通知であり、個別ポリシーの適用範囲と区別する。G2059をI18N-117、G2077をI18N-118に登録し、G2068をI18N-039、G2086・G2090をI18N-043に補足。

開始基準は翻訳HEAD a3d416d7e9e95ae0037c64e72b8fdcd90c88a143、調査HEAD 35e5bd1b4f06b5886bdf20bcbdfa306659853522。通常到達条件、500件超の表示、認証・接続・再接続の実機、最新上流・既存Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。工程6のDot独立監査を待つ。

### P7C-57 工程6 最終独立監査（Dot）

**判定：PASS（2026-12-26）。** 監査基準の実リモートHEADは翻訳 `a3d416d7e9e95ae0037c64e72b8fdcd90c88a143`、調査 `c14e1486897de6f3d3695ece8983a7c6ccb899dc`。主要Blobはja `c3f87ea531fe013d2a949d700d43360a8903a992`、en `725b557fb5d5835683f7f7269b99b41617acf947`、進捗 `43dd4ac981bcb6466a1f9f7918fbff5a74bb06f4`、本書 `afe9bdf7656464e2a6f70fa277173c818487c6d1`、履歴 `6bcf07042c0db55d88d76b66bfe7f2159d119b0d`、台帳 `f240781c1ee75f86d0971916acb34f255ec014f4`。正本用語集・投影は変更なし。

実リモートの辞書・進捗を取得し、固定40キー／37グループのreviewed、廃止7キー除外、別枠 `admin.invite.username_help` の状態・原文ハッシュ維持と訳文ハッシュ更新、承認13訳逐語一致、初回訳維持28／40キー（70.00%）、26／37グループ（70.27%）、進捗変更集合41キー、対象外・メタデータ維持を独立確認。全8,908キーの英日集合・空訳・プレースホルダー不一致なし。登録済み原文・訳文SHA-256各6,988件、計13,976件を独立再計算し不一致0、英語カタログSHA-256一致。reviewed 6,924、intentional_english 28、translated 36、untranslated 1,917、context_needed 3。全体確定6,952／8,908（78.04%）、P7-C固定確定2,376／2,813キー・2,209／2,618グループ。

工程5は調査側4ファイルのみ変更、辞書不変。研究履歴・本書へのC57工程5記録各1件と既存本文維持、I18N-117・118の索引・本文各1件・昇順、I18N-039・043補足各1件と既存記録維持を照合。G2050の管理者認証アプリ必須、G2068と別枠のユーザー名検証、G2059の取得上限、G2077の理由直接挿入、既定ポリシー変更・保存時の再接続通知をコード上で独立確認。G2053の直接参照・動的利用・実表示は未確認として記録。追加修正不要。

Codex報告：正規validate・report、進捗自動テスト、差分チェックPASS、両worktree clean、C50保全stash維持。Dotはこれらのコマンド・ローカルworktree／stashを再実行・直接確認していない。通常到達条件、500件超の表示、認証・接続・再接続の実機、最新上流・既存Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。C58には着手しない。


### P7C-58 工程5 最終確定

工程4の独立監査とユーザー承認を受け、固定43キー／39グループをreviewedに確定。G2094はP7-E-42-G10へ移管、G2095・G2097・G2098・G2100は廃止のまま。別枠 admin.user.mailbox_allowlist は状態・原文ハッシュを維持し訳文ハッシュを更新。admin.user.mailbox_dav はContacts横断見直しまで維持。初回訳維持32／43キー（74.42%）、31／39グループ（79.49%）。変更由来はユーザー指摘1キー／1グループ、Dot独立レビュー6キー／5グループ、Codex工程3監査の追加承認4キー／2グループ、別枠1キー。重複集計しない。

G2102は人数とポリシー影響の項目数に共用。G2106は未設定対象者の総数に対し一覧を一部省略し、全体方針と個別ポリシーでは認証要件が異なる。G2110・G2111・G2112・G2114・G2115・G2116・G2134はすべてShortDateTimeで年を省いた日付と時刻を表示。G2107は直接参照・動的利用・実表示未確認。G2125をI18N-119、G2128と別枠見出しをI18N-120、G2129をI18N-121に登録。

開始基準は翻訳HEAD 556d40c73e6c5c58df346d65e7df5b241fa987be、調査HEAD abd1d571334b20a9c15a6c0a007284a7fc6fa474。実機表示、通常到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。工程6の独立監査を待つ。

### P7C-58 工程6 最終独立監査（Dot）

**判定：PASS（2026-12-26）。** 監査基準の実リモートHEADは翻訳 `352e7ce272d076c93a98a71f001385d15599cd40`、調査 `7a7a733bb44faf1c96ccf67347d0e0c44c0b6176`。主要Blobはja `7e94f8715c747e78f0f64e790785b4c9ece4bd2a`、en `725b557fb5d5835683f7f7269b99b41617acf947`、進捗 `50a3a08e40b68eaa009c59e7707be5a7afc034d5`、本書 `e63070275d6c006cb4bf1a10d38bf8bebf23645c`、履歴 `6f7b7e6ccbeb6eeeb0bb12935854e040df468adc`、台帳 `c4675d891faad836167b862bf6ebe316193a5efe`。正本用語集・投影は変更なし。

実リモート辞書・進捗を取得し、固定43キー／39グループのreviewed、G2094移管・廃止4キー除外維持、別枠 `admin.user.mailbox_allowlist` の状態・原文ハッシュ維持と訳文ハッシュ更新、承認12訳逐語一致、工程5の辞書変更4キーのみ、初回訳維持32／43キー（74.42%）、31／39グループ（79.49%）、進捗変更集合44キー、対象外・メタデータ維持を独立確認。変更由来はユーザー指摘1、Dot独立レビュー6キー／5グループ、Codex工程3追加承認4キー／2グループ、別枠1。全8,908キーの英日集合・空訳・プレースホルダー不一致なし。登録済み原文・訳文SHA-256各7,031件、計14,062件を独立再計算し不一致0、英語カタログSHA-256一致。reviewed 6,967、intentional_english 28、translated 36、untranslated 1,874、context_needed 3。全体確定6,995／8,908（78.52%）、P7-C固定確定2,419／2,813キー・2,248／2,618グループ。

工程5の翻訳側1ファイル・調査側4ファイルの差分、C58工程5記録各1件と既存本文維持、I18N-119〜121の索引・本文各1件・昇順、既存台帳本文維持を照合。G2102の人数・項目数共用、G2106の総数・省略表示と認証要件、日時7キーのShortDateTime、G2118・見出しの適用範囲、G2125・2128・2129の実装を独立コード確認。G2107の直接参照・動的利用・実表示未確認、既存DAV訳の維持を記録。追加修正不要。

Codex報告：正規validate・report、進捗自動テスト、差分チェックPASS、両worktree clean、C50保全stash維持。Dotはこれらのコマンド・ローカルworktree／stashを再実行・直接確認していない。通常到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅未確認。C59には着手しない。


### P7C-59 工程5 最終確定

工程4の独立監査PASSとユーザー承認を受け、固定46キー／38グループをreviewedに確定。追加修正・別枠なし。初回訳維持34／46キー（73.91%）、30／38グループ（78.95%）。変更由来はユーザー指摘に基づくDot提案8キー／5グループ、Dot独立レビュー4キー／3グループ。Codex機能監査・工程4追加修正は各0件。

G2137は一般ユーザー一覧と管理者一覧を分け、詳細画面でユーザー種別を表示。G2148の「ステータス」と既存「状態」の横断統一は最終統合レビュー候補。G2143はパスワード再設定リクエストのShortDateTime、G2146は一致総数と表示範囲。プロフィール画像の定期チェックは待機・再試行可能・期限切れを対象とし、手動全件は時期を問わない。連絡先再取得は全体または指定ユーザーで実行し、画面の選択と実行中ジョブの対象は異なり得る。

G2154をI18N-122、G2163をI18N-123、G2166・G2170をI18N-124、G2172・G2173をI18N-125に登録。G2168・G2169の初期描画と動的更新の差は既存I18N-046に補足。実機、通常到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。工程6の独立監査を待つ。


### P7C-59 工程6 最終独立監査（Dot）

**判定：PASS（2026-12-27）。** 監査基準の実リモートHEADは翻訳 `5ad7ce3637fcf65597f836c1fc9e7a4d3e98ed37`、調査 `401a6ed3ca3360b4073cea4e50330152bf4d103d`。主要Blobはja `29b5e646b8ed2dcf7b49f3648f6e038c1dc249e4`、en `725b557fb5d5835683f7f7269b99b41617acf947`、進捗 `3bda911a473e85c7ab50391269043e69d2ef41a2`、本書 `f14ae0fb4353521f7e624d1c9c2e67a3453a29b8`、履歴 `56bcb5cf0d55b2b227af0e793f3920574b65585b`、台帳 `2d91f4ebcb5465a1247458d9764c071786a66a53`。正本用語集・固定対象投影は変更なし。

実リモート辞書・進捗・固定投影を取得し、固定46キー／38グループのreviewed確定・追加修正および別枠なし、承認12訳逐語一致、Go／JS共用訳一致、工程5の辞書無変更、進捗変更集合46キー、対象外・メタデータ維持を独立確認。初回訳維持34／46キー（73.91%）、30／38グループ（78.95%）。変更由来はユーザー指摘に基づくDot提案8キー／5グループ、Dot独立レビュー4キー／3グループ、Codex機能監査・工程4追加修正各0。全8,908キーの英日集合・空訳・プレースホルダー不一致なし。登録済み原文・訳文SHA-256各7,077件、計14,154件を独立再計算し不一致0、英語カタログSHA-256一致。reviewed 7,013、intentional_english 28、translated 36、untranslated 1,828、context_needed 3。全体確定7,041／8,908（79.04%）、P7-C固定確定2,465／2,813キー・2,286／2,618グループ。

工程5の調査側4ファイルのみの差分、C59工程5記録各1件と既存本文維持、I18N-122〜125の索引・本文各1件・昇順、I18N-046への補足の所属、既存台帳本文維持を照合。G2137の管理者一覧分離とユーザー種別、G2148の既存「状態」表記との横断確認、G2143・G2146の日時・表示範囲、G2154の変換分岐欠落、G2159〜G2163のチェック条件・スキップ集計、G2166・G2170・G2172・G2173の表示／実行対象差、G2168・G2169の動的更新経路を独立コード確認。承認済み訳を維持し、追加修正不要。

Codex報告：正規validate・report、進捗自動テスト、差分チェックPASS、両worktree clean、C50保全stash維持。Dotはこれらのコマンド・ローカルworktree／stashを再実行・直接確認していない。通常到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅は未確認。C60には着手しない。

### P7C-60 工程5 最終確定

v0.28.0。工程4のDot独立監査PASSとユーザー承認を受け、G2175〜G2218の固定48キー／44グループをreviewedに確定。初回訳維持39／48キー（81.25%）、35／44グループ（79.55%）。ユーザー指摘に基づくDot提案2キー／2グループ（G2182・G2210）、Dot独立レビュー7キー／7グループ（G2184・G2187・G2193・G2201・G2204・G2206・G2208）。Codex機能監査・工程4追加修正は各0件。別枠改訳のadmin.audit.verifyは維持率から除外し、原文ハッシュを維持して訳文ハッシュを更新、translatedからreviewedに変更。承認済み辞書は変更なし。

G2182の発生元別集計はActionSourceとActionKindの両方がある処理が対象。記録開始前などの情報がない処理はこの内訳から除外する。フォルダー同期は同期日時があればエラーの有無で一部完了・完了に分かれ、日時がなければ失敗。IDLEは正常でなく理由があればフォールバックで、定期確認の成功は示さない。判定待ちは設定済み数に含まれる。汎用SMTPは差出人専用SMTPとの共通送信経路を含み、接続・認証や送信の時間、試行数などをプロセス内で集計。再起動でリセットし、接続再利用の効果と管理負担の比較に使う。

管理者操作履歴とセキュリティの履歴はフィルター切替時の読み込み表示とユーザー管理無効時の案内を共用。閲覧にはActivityRead権限と原則10分以内の本人確認が必要。VerifyLongChangeで開始時に確認した長時間操作は同一ユーザー・同一セッションで継続中の例外がある。管理者操作履歴は管理概要・セキュリティ概要・ユーザー詳細でも共用。グループ削除は削除時の所属人数、追加・解除は実変更人数を使い、1人で情報があれば名前を表示する。G2189の整理の最終実行日時とG2212の履歴削除基準日時（解析成功時）はShortDateTime。

G2186・G2187・G2199・G2201を順にI18N-126〜129に登録。G2203・G2206はI18N-010に補足。静的確認済み。実機、通常到達条件、最新上流、上流Issue／PR重複は未確認。工程6のDot最終独立監査を待つ。


### P7C-60 工程6 最終独立監査（Dot）

**判定：PASS（2026-12-27）。** 監査基準の実リモートHEADは翻訳 `fab36d27e9a5f9a69c7602b4259ab3f2e57d86a1`、調査 `a216e7b631fd1c1ddedf3321a52aef3a935246f6`。主要Blobはja `1e2a0c5e0b484582eb231a492aab15267929ee44`、en `725b557fb5d5835683f7f7269b99b41617acf947`、進捗 `13ef4c886b9b45c13ccd913133102084af801663`、本書 `e26c83dea2b12614fcb87397c28b10cf4d12ad9a`、履歴 `06882b2240a3af15399daa29bf9f3ac562f02759`、台帳 `2a0b5292a6223be7b6d1f20b8013f8ec366d4712`。正本用語集・固定投影は変更なし。

実リモート辞書・進捗・固定投影を取得し、固定48キー／44グループと別枠既訳 `admin.audit.verify` のreviewed確定、別枠原文ハッシュ維持・承認訳ハッシュ更新、承認10訳逐語一致、工程5の辞書無変更、進捗変更集合49キー、対象外・メタデータ維持を独立確認。初回訳維持39／48キー（81.25%）、35／44グループ（79.55%）。変更由来はユーザー指摘に基づくDot提案2キー／2グループ、Dot独立レビュー7キー／7グループ、Codex機能監査・工程4追加修正各0、別枠改訳1キー（別集計）。全8,908キーの英日集合・空訳・プレースホルダー不一致なし。登録済み原文・訳文SHA-256各7,125件、計14,250件を独立再計算し不一致0、英語カタログSHA-256一致。reviewed 7,062、intentional_english 28、translated 35、untranslated 1,780、context_needed 3。全体確定7,090／8,908（79.59%）、P7-C固定確定2,513／2,813キー・2,330／2,618グループ。

工程5の調査側4ファイルのみの差分、C60工程5記録各1件と既存本文維持、I18N-126〜129の索引・本文各1件・昇順、I18N-010への補足の所属・既存台帳本文維持を照合。G2182の発生元・種別、G2186の未同期フォルダー集計、G2187のIDLE判定待ち・フォールバック、G2190〜G2198の状態、G2199の無効表示条件、G2201の担当グループ制限とG2203・G2206の共用、G2204の表示除外、G2208・G2210・別枠の追加本人確認条件と10分間・長時間操作例外、G2211〜G2218の管理履歴・日時・実変更人数を独立コード確認。追加修正不要。

Codex報告：正規validate・report、進捗自動テスト、差分チェックPASS、両worktree clean、C50保全stash維持。Dotはこれらのコマンド・ローカルworktree／stashを再実行・直接確認していない。通常到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、Dockerビルド、Portainer・ブラウザー・実機・全テーマ・表示幅未確認。C61には着手しない。

### P7C-61 工程5 最終確定

v0.28.0。工程4の独立監査と追加承認を受け、P7C-61の固定48キー／47グループ（G2219〜G2265）をreviewedに確定。別枠なし。初回訳維持42／48キー（87.50%）、41／47グループ（87.23%）。変更由来はユーザー指摘に基づくDot提案2キー（G2242・G2260）、Dot独立レビュー4キー（G2223・G2237・G2247・G2261）。Codex機能監査の追加候補G2261を工程4で承認し、工程5で「該当する履歴はありません」に修正。工程2変更済みの同一キーであり変更数に二重計上しない。

G2223はセキュリティの履歴の保存期間、G2221は管理者操作履歴の保存期間。G2242・G2243はユーザー自身のプロキシ追加の許可・禁止。旧許可リスト・旧プロキシのActionは現行表示分岐で扱われるが、現行での同一Actionの新規記録経路と実表示は未確認。G2222で埋め込まれる認証方針名のキーは対象外で、訳を変更していない。G2247のCredentialReset無効化Actionは管理者・一般ユーザーで共用され、発行時の問題I18N-107とは経路が異なる。

G2260の管理者操作履歴の閲覧範囲、Goferによる自動削除とチェーン検証の制約をI18N-130に、G2261の空表示の共用範囲をI18N-131に登録。I18N-107に無効化の共用Actionを関連事項として補足。通常画面からの到達条件、実機、最新上流・上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。工程6のDot最終独立監査を待つ。

検証実績：正規validate・report、進捗自動テスト、承認6訳逐語一致、辞書変更1キー、進捗変更48キー、登録原文・訳文ハッシュ各7,173件、全辞書プレースホルダー、対象外・進捗メタデータ維持、文書配置・既存本文維持および差分チェックを確認。reviewed 7,110、intentional_english 28、確定7,138／8,908キー。

### P7C-61 工程6 最終独立監査（Dot、2026-12-27）

**PASS。** 監査基準の実リモートHEADは翻訳 `dcb6fd8f09929623fec07e690f4074cf380d8265`、調査 `180e32c55f5b0c0cb4ca30d28aa92c1eb8667b09`。主要Blob：日本語辞書 `b2d340b38405819fd72a1a4de45215179b4536da`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、進捗 `b188414a0df87928379e9a3b45015066425e6090`、P7C_SCOPE `6bf6eb3050f7cc9ecce3e6ac55d20b0cefff39db`、JA_LOCALIZATION `9501203cf7b2aae837f65cb98cb4e4bf3f98efa0`、問題台帳 `a55ac6462ecc6c35e376aebf91d405148fa23093`。基準版v0.28.0・投影Blob `c25986bd396a9786787ca975a4ad28d598cd4b68` 維持。

独立照合：固定48キー／47グループの全reviewed登録、工程5の辞書差分G2261の1キー、承認6訳の逐語一致、初回訳との差分6キー／6グループ、対象外辞書・進捗とメタデータ維持。初回訳維持42／48キー（87.50%）、41／47グループ（87.23%）。G2261の工程4追加修正は重複計上しない。全英日8,908キーの空訳・プレースホルダー不一致なし。デコード済み文字列のSHA-256を独立再計算し原文・訳文各7,173件、計14,346件一致。英語カタログハッシュ一致。reviewed 7,110、intentional_english 28、translated 35、untranslated 1,732、context_needed 3。全体確定7,138／8,908、P7-C固定確定2,561／2,813キー、2,377／2,618グループ。

工程5の翻訳側1ファイル・調査側4ファイルのみの変更と親HEAD、C61工程5記録各1件、既存本文の保持、I18N-130・131の索引・本文各1件・昇順、I18N-107の補足位置を確認。履歴の動的Actionと旧許可リスト・プロキシ表示分岐、G2221・2223の異なる保存期間、G2242・2243の許可／禁止、G2247の無効化共用、G2260の閲覧権限・Gofer自動処理・CLIチェーン検証（最新側削除は単体で検出不可）、G2261の種類別／過去ページ空表示の共用を工程2・4の独立コード確認と再照合。追加修正不要。

Codex報告：正規validate・report、進捗自動テスト、差分チェックPASS、両worktree clean、C50保全stash維持。Dotは各コマンドやローカルworktree／stashを再実行・直接確認していない。旧Actionの現行新規記録経路、通常到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、Dockerビルド、Portainer・ブラウザー・実機・全テーマ・表示幅は未確認。C62には着手しない。


### P7C-62 合同工程5 最終確定

合同工程5としてC63と同時に進行。工程4のDot独立監査PASSとユーザー承認により、固定31キー／29グループをreviewedに確定。廃止G2292の2キーは対象外、別枠なし。初回訳維持27／31キー（87.10%）、25／29グループ（86.21%）。変更4キーの由来はユーザー指摘に基づくDot提案1キー（G2291）、Dot独立レビュー3キー（G2271・G2279・G2295）。Codex機能監査・工程4追加修正は0件。

G2271・G2278・G2279の英語権限名と、サービスアカウント管理・セッション無効化・再設定トークン発行／無効化とパスワード変更要求の実範囲の差をI18N-132に登録。I18N-107は再設定トークン発行の共用エラーと無効化Actionの関連記録であり別経路。G2285はユーザー判断により初回訳を維持。トークンの名前・ID・hintは履歴に記録され得るが秘密値そのものと区別し、全記録経路の網羅的な秘密値非混入は未確認。G2291は終了済み・中止済みのうち削除条件を満たす記録を一定件数ずつ整理し、実行待ち・処理中・失敗・結果不明を復旧用に保持。G2295の本人確認は登録状況に応じパスキーまたは認証アプリを使用する。

合同検証：正規validate・report、進捗自動テスト、承認10訳の逐語照合、辞書無変更、進捗変更42キー・対象外とメタデータの維持、原文・訳文ハッシュ各7,215件、全辞書プレースホルダー、文書配置・差分を確認。reviewed 7,152とintentional_english 28の合計7,180／8,908キー。

実機、全到達条件、最新上流、上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。合同工程6のDot最終独立監査を待つ。


### P7C-63 合同工程5 最終確定

合同工程5としてC62と同時に進行。工程4のDot独立監査PASSとユーザー承認により、固定11キー／11グループをreviewedに確定。廃止10キーは対象外、別枠なし。初回訳維持5／11キー・5／11グループ（45.45%）。変更6キーの由来はユーザー指摘に基づくDot提案4キー（G2305・G2307・G2309・G2316）、Dot独立レビュー2キー（G2312・G2313）。Codex機能監査・工程4追加修正は0件。

G2296・G2307のポリシー保存値と実効値の差をI18N-133、G2305の共用リスト削除警告をI18N-134、G2312の接続先設定の照合範囲をI18N-135に登録。G2309は個人・オープンモードでの既定ポリシー例外取り消しの用途に対応する承認訳を維持。G2313はユーザーに適用される既定プロキシ、G2316は対象ユーザー自身のプロキシ。

合同検証：正規validate・report、進捗自動テスト、承認10訳の逐語照合、辞書無変更、進捗変更42キー・対象外とメタデータの維持、原文・訳文ハッシュ各7,215件、全辞書プレースホルダー、文書配置・差分を確認。reviewed 7,152とintentional_english 28の合計7,180／8,908キー。

実機、全到達条件、最新上流、上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。合同工程6のDot最終独立監査を待つ。

### P7C-62 合同工程6 最終独立監査（Dot、2026-12-27）

**PASS。** C63と合同で監査。基準実リモートHEADは翻訳 `a470b08b807a9f7ebe7df753f303a8b92aa2e6a6`、調査 `65e8df2d11677f7459b61bbb5a6cf219a8e977bc`。主要Blob：日本語辞書 `242d95903c0ac32fd033aa24632e0fa8476e6f2e`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、進捗 `d0932059de595d7eaf260925a4cba012a66843f3`、P7C_SCOPE `5611c76c373fa87130a3a8d2c08ceb4f5cdf639e`、JA_LOCALIZATION `77a2dcb36849642fcce59b40c3d43f46bf568a52`、問題台帳 `ff051cde935dd8fdbc28c7aef679fd157b016196`。基準v0.28.0・投影Blob `c25986bd396a9786787ca975a4ad28d598cd4b68` を維持。

合同独立照合：固定42キー／40グループreviewed、廃止12キー除外、別枠なし。承認10訳逐語一致、工程3辞書Blob維持、初回訳から変更10キー、対象外辞書・進捗とメタデータ維持。全英日8,908キーに空訳・プレースホルダー不一致なし。デコード済み文字列のSHA-256独立再計算で原文・訳文各7,215件、計14,430件一致、英語カタログハッシュ一致。合同初回訳維持32／42キー（76.19%）、30／40グループ（75.00%）、ユーザー指摘に基づくDot提案5キー、Dot独立レビュー5キー。Codex監査・工程4追加修正なし。reviewed 7,152、intentional_english 28、translated 35、untranslated 1,690、context_needed 3、全体確定7,180／8,908。P7-C固定2,603／2,813キー、2,417／2,618グループ。

C62個別確認：31キー／29グループ、変更4キー（G2291ユーザー指摘、G2271・G2279・G2295 Dot独立レビュー）。維持27／31キー（87.10%）、25／29グループ（86.21%）。廃止G2292除外。工程2・4の独立コード確認と最終訳を照合し、認証方針・拒否権限名の連結、サービスアカウント管理・セッション無効化・再設定トークンの権限範囲、G2285初回訳維持と秘密値・名前・ID・hintの区別、G2291削除条件・一定件数の整理と復旧対象、G2295本人確認手段を確認。I18N-132の記録とI18N-107との区別を確認。追加修正不要。

合同文書確認：工程5は調査側4ファイルのみ。親HEAD・両バッチの工程5記録各1件と既存本文維持、I18N-132〜135の新規索引・本文各1件・昇順、既存台帳維持を確認。Codex報告：正規validate・report、進捗自動テスト、差分チェックPASS、両worktree clean、C50保全stash維持。Dotは各コマンドやローカルworktree／stashを再実行・直接確認していない。実機、通常到達条件、秘密値非混入の全経路、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、Dockerビルド、Portainer・ブラウザー・全テーマ・表示幅は未確認。

### P7C-63 合同工程6 最終独立監査（Dot、2026-12-27）

**PASS。** 合同の監査基準HEAD・主要Blob・全登録ハッシュ・検証実績および未確認事項は直前のP7C-62合同工程6記録を参照。C63個別確認：固定11キー／11グループ、廃止10キー除外、変更6キー（G2305・G2307・G2309・G2316ユーザー指摘、G2312・G2313 Dot独立レビュー）、初回訳維持5／11キー・5／11グループ（45.45%）。工程2・4の独立コード確認と最終訳を照合し、G2296・G2307のポリシー保存値と実効値の違い、プロバイダー指定によるサーバー制限と別条件、G2305共用リスト削除時の条件、G2309個人・オープンモードの例外取消、G2312接続先設定照合と適用・実通信の区別、G2313・G2316既定・対象ユーザー所有プロキシを確認。I18N-133〜135の記録を照合し追加修正不要。C62・C63の全6工程を完了、C64以降には着手しない。

### P7C-64 工程5 最終確定

単独の工程4独立監査PASS、追加改訳なし。v0.28.0の固定22キー／22グループをreviewedに確定、別枠なし。初回訳維持17／22キー・グループ（77.27%）。変更5キーはユーザー修正2キー（G2317・G2601）、Dot独立レビュー3キー（G2318・G2360・G2378）。Codex機能監査・工程4追加修正0件。承認5訳は逐語維持、辞書は変更しない。

HTTPガードはHost検査後に同一オリジンを検査し、ループバックの信頼例外、管理APIのcross-site拒否、HTMX通知と通常HTTP応答を区別する。G2317の英語原文とヘッダー不足・不正値を含む拒否条件、設定変更・再起動の復旧案内の差をI18N-136に登録。G2318はHost検査で別。G2378はDAV作成先URLの検証。共用名称検証は100文字と改行・制御文字、メールルール名は120文字の上限。host・detailを伴う接続・認証・設定取得などは概要と動的詳細を連結し、未知の外部詳細は原文を保持する。

G2524は完全一致キーが優先され、汎用パターンは登録済み理由の訳を挿入する。既知のOAuth理由3種の専用キーは対象外として維持。G2359・G2360などの発生元、G2524汎用パターンの通常到達条件は未特定。実機・全到達条件・最新上流・上流Issue／PR重複、Goテスト・製品JS統合テスト・ビルド・ブラウザー表示は未確認。

検証：正規validate・report、進捗自動テスト、承認5訳逐語照合、辞書無変更、進捗変更22キー・対象外とメタデータ維持、原文・訳文SHA-256各7,237件、全辞書プレースホルダー、文書配置・既存本文・索引・差分を確認。reviewed 7,174とintentional_english 28の合計7,202／8,908キー。工程6のDot最終独立監査を待つ。

### P7C-64 工程6 最終独立監査（Dot、2026-12-27）

**PASS（C64の確定・変更範囲）。** 監査基準の実リモートHEADは翻訳 `4f2a99a36d75415a2b8a8ac7022f82ec8ac8cbbe`、調査 `c7bfd43c1cc03caa51407c7991dcf3bb2568eb48`。主要Blob：日本語辞書 `53862a303ba0ac3e2a9c72dc9f4613eab9794463`、英語辞書 `725b557fb5d5835683f7f7269b99b41617acf947`、進捗 `bf204cdc76000ea7e1686137dd7a87ffb99f5095`、P7C_SCOPE `7d71eb7ef8025262bc4623c6cfaa3158fe313fd3`、JA_LOCALIZATION `168d93c6171a1e228c09144d22a004227485a231`、問題台帳 `cdfbeece2c5b11205269d474ed9bb4882d71ba6e`。基準版v0.28.0、投影Blob `c25986bd396a9786787ca975a4ad28d598cd4b68` 維持。

独立照合：固定22キー／22グループのreviewed確定、別枠なし、承認5訳逐語一致、工程3辞書Blob維持、初回訳差分5キー／5グループ、対象外辞書・進捗・メタデータ維持。初回訳維持17／22キー・グループ（77.27%）、ユーザー修正2キー（G2317・G2601）、Dot独立レビュー3キー（G2318・G2360・G2378）。全英日8,908キーに空訳・プレースホルダー不一致なし。原文・訳文SHA-256をデコード済み文字列から独立再計算、各7,237件・計14,474件一致。英語カタログハッシュ一致。reviewed 7,174、intentional_english 28、translated 35、untranslated 1,668、context_needed 3、全体確定7,202／8,908。P7-C固定2,625／2,813キー、2,439／2,618グループ。

工程5の調査側4ファイルのみの変更・親HEADと、両研究文書のC64工程5記録各1件・既存本文維持、I18N-136の索引・本文各1件と昇順を独立照合。既存台帳索引の欠落（I18N-045〜066、091〜096の28件）は開始時の索引107件／本文135件と確定後の索引108件／本文136件で同一。新規記録には欠落なく、既存本文は保持されているためC64確定の判定と分離する。台帳全件の索引一致は未達であり、索引補完は別途承認のうえ実施する。

工程2・4の独立コード確認と最終訳を照合：G2317・G2318のHTTPガード拒否条件、Host検査・同一オリジン・管理API・ループバック例外・HTMX通知と通常応答の区別、URL設定だけでは解決しない場合をI18N-136に記録。G2378のDAV作成先URL、共用名称検証、G2524の完全一致優先と汎用理由の挿入、未知の外部エラー詳細の維持を確認した。発生元未特定のG2359・G2360等、G2524の具体的通常到達条件は未確認として維持。追加修正不要。

Codex報告：正規validate・report、進捗自動テスト、差分チェックPASS、両worktree clean、C50保全stash維持。Dot自身はこれらのコマンド・ローカルworktree／stashを再実行・直接確認していない。実機、全到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、Dockerビルド、Portainer・ブラウザー・全テーマ・表示幅は未確認。次バッチは未着手。


### P7C-72 工程5 最終確定

v0.29.0の固定50キー／47グループをreviewedに確定。別枠push.reminder.inは訳「{span}後」と既存原文・訳文ハッシュを維持してreviewedへ移行し固定集計外とした。初回訳維持37／50キー（74.00%）、34／47グループ（72.34%）。変更13キーはユーザー指摘に基づくDot提案7キー、Dot独立レビュー6キー。G2643はDot提案後にユーザーが表現調整。G2642は工程3機能監査で結果未確認時の断定を指摘し工程4で「処理の結果を確認できませんでした」を追加承認。既変更キーと重複するため変更数を二重計上しない。

要対応はグループ化した一覧項目数、一括再試行は個別処理の実行待ち登録・スキップ件数。I18N-027は実行開始を保証しない段階の英語表示、I18N-101は一括取消の部分失敗通知。G2642・G2643の共用エラーと復元範囲は別問題。Aboutはリリース確認とmaster比較を区別し、比較不能にはコミット空・比較APIの404が含まれる。G2661はモバイル同期ボタンのARIA操作名。通知方式のAPI対応・許可・購読と実際の配信を区別し、テスト前の設定保存失敗はI18N-032と関連。

リマインダーは「今から（10:00）」「15分後（10:00）」のように連結。事前通知時間は設定値を表示し、実到着時点の残り時間ではない。G2662の現行参照経路は未確認。G2396、G2642、G2643、G2646、G2656の問題候補は台帳に記録。実機・全到達条件・最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CIは未確認。

承認13訳・辞書差分1キー・別枠維持、進捗51キーと対象外・メタデータ、登録SHA-256原文・訳文各7,279件、全9,020キーのプレースホルダー、正規validate・report・進捗自動テスト、文書・台帳・差分を確認。reviewed 7,217、intentional_english 28、translated 34、untranslated 1,730、context_needed 11。レビュー確定7,245／9,020キー。工程6のDot最終独立監査を待つ。


### P7C-72 工程6 Dot最終独立監査

**確認範囲内PASS、追加修正不要。** 対象基準v0.29.0、翻訳実リモートHEAD `814b5ec341fd65962ca1e577a6fa6985538e5503`、調査実リモートHEAD `d590c7c4ca0bca15af39fda1906e2397dc0e401b`。工程3からの辞書差分はG2642「処理の結果を確認できませんでした」の1キーのみ。最終承認13訳を独立期待値と逐語比較し全件一致。固定50キー／47グループと別枠既訳 `push.reminder.in` のreviewed確定、別枠訳「{span}後」および既存原文・訳文ハッシュ維持、進捗変更集合51キー・対象外・メタデータ維持を確認した。英日辞書9,020キーの集合・空訳・プレースホルダー多重集合に不一致なし。原文・訳文の登録SHA-256各7,279件（計14,558件）を独立再計算し全件一致、原文カタログハッシュも一致。初回訳維持37／50キー（74.00%）、34／47グループ（72.34%）、ユーザー指摘に基づくDot提案7キー・Dot独立レビュー6キー、G2642の追加承認の重複除外を照合。調査コミットは進捗・研究記録2文書・台帳の4ファイル、研究文書既存本文維持、I18N-137〜141の追加と全141件の索引・本文見出し一致・昇順・既存本文維持を確認。G2642のエラー詳細欠落時の共用、G2643の復元制約、G2656のコミット空・比較404、通知能力と配信成功の区別、リマインダー連結について静的判断を確認した。全体レビュー確定7,245／9,020キー（80.32%）、P7-C現存original確定2,669／2,813キー（94.88%）、未翻訳138キー・原文変更による再レビュー6キー。正規validate・report・進捗自動テスト・ローカルclean・stash維持はCodex報告でありDotによる再実行・ローカル確認ではない。参照未特定G2662、全到達条件、最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・実機表示は未確認。辞書、進捗、用語集、製品コード、台帳は追加変更しない。


### P7C-73・74・75 合同工程5 最終確定

工程4のDot独立監査PASSとユーザー承認を受け、v0.29.0の固定37キー／35グループを合同でreviewedに確定。別枠・追加翻訳修正なし。初回訳維持はC73が2／3キー・2／3グループ、C74が22／26キー・20／24グループ、C75が6／8キー・6／8グループ。合同30／37キー（81.08%）・28／35グループ（80.00%）。変更由来はDot独立レビュー7キー（G2386・G2411・G2435・G2487・G2534・G2488・G2366）。ユーザー指摘、Codex機能監査・工程4追加修正は各0件。承認訳と辞書を維持した。

ゴミ箱からすでに復元された連絡先の完全削除は競合となる。CardDAVのアドレス帳削除後に同期設定の更新が失敗する場合を削除自体の失敗と区別。Gofer Syncの新規同期先での事前検査と、Gmail・Outlookへの書き込み時に検出される同一メールアドレスの重複を区別。G2534は一括削除や編集時に同期先から外したコピーの削除関連エラーを扱う。

G2472・G2473の単複ペアは同訳で、選択には連絡先件数を使う。動的引数はアカウント数・メールアドレス・アドレス帳・URL・件数・プロバイダー・外部詳細等を維持。serverTextは完全一致、正規表現、接頭辞の順に照合し、未知の外部由来詳細は原文が残り得る。G2374・G2468は候補検出の集約エラーに置き換わる可能性があり、G2469・G2542の通常到達経路は未特定。

G2461のデコード前サイズ見積もりをI18N-142、G2487の有効化前限定の英語原文をI18N-143、G2534の明示的拒否とする英語原文をI18N-144に記録。I18N-061は選択時8MiBに関する別原因。承認訳は維持。実機・全到達条件・最新上流・上流Issue／PRとの重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は実施しない。工程6のDot最終独立監査を待つ。

検証は承認7訳逐語一致、辞書無変更、進捗37キー・対象外とメタデータ維持、登録SHA-256原文・訳文各7,316件、全9,020キーのプレースホルダー、正規validate・report・進捗自動テストを確認。reviewed 7,254、intentional_english 28、translated 34、untranslated 1,693、context_needed 11。レビュー確定7,282／9,020キー。台帳の索引と本文見出しは144件一致し昇順。従前の索引名と本文見出しの文言差21件は索引名を本文に合わせ、既存本文を維持した。


### P7C-73・74・75 合同工程6 Dot最終独立監査

**確認範囲内PASS、追加修正不要。** 対象v0.29.0、翻訳実リモートHEAD `7b2a89046c5f10b3644d5c411ffede48a9d72575`、調査実リモートHEAD `af363b6dd5483d7e962003f70a9b66cea369b398`。工程3から辞書Blob不変。承認7訳を独立期待値と逐語比較し全件一致。固定37キー／35グループ、進捗変更集合37キー・全件reviewed・対象外・メタデータ維持、別枠なしを確認。英日9,020キーの集合、空訳、プレースホルダー多重集合、単複ペアに不一致なし。登録原文・訳文SHA-256各7,316件（計14,632件）を独立再計算して全件一致、原文カタログハッシュも一致。初回訳維持C73＝2／3キー・グループ、C74＝22／26キー・20／24グループ、C75＝6／8キー・グループ、合同30／37キー（81.08%）・28／35グループ（80.00%）、変更由来Dot独立レビュー7キーを実差分で確認。調査コミットの変更範囲は進捗、研究文書2件、台帳のみ。研究文書既存部分保持、台帳I18N-142〜144追加、既存21索引名の本文見出しへの整合、既存本文・索引の他列を維持し全144件の索引名・本文見出しの一致と昇順を確認。I18N-142のBase64デコード前見積もりでは実データ2,097,151／2,097,152バイトが2,097,153バイトになる計算を独立確認し、訳文維持と製品側問題登録を妥当と判断。I18N-143・144は既存問題と原因を区別。全体レビュー確定7,282／9,020キー（80.73%）、P7-C現存original確定2,706／2,813キー（96.20%）、未翻訳101キー、原文変更に伴う再レビュー6キー。正規validate・report・進捗自動テスト、ローカルclean・stash維持はCodex報告でありDotで再実行・ローカル確認したものではない。通常到達経路未特定箇所、実機、全到達条件、最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CIは未確認。辞書、進捗、用語集、製品コード、台帳の追加変更なし。


### P7C-76・77・84・85 合同工程5 最終確定

工程4のDot独立監査PASS、追加翻訳修正なし、ユーザー承認を受け、v0.29.0の固定34キー／34グループをreviewedに確定した。別枠の既存reviewed server.check.plaintext_blockedは状態と原文ハッシュを維持し、承認済み訳文ハッシュのみ更新。G2583と同一原文・同一訳を維持し、固定実績には含めない。

| バッチ | 確定キー／グループ | 初回訳維持キー／グループ | 変更由来 |
| --- | --- | --- | --- |
| P7C-76 | 16／16 | 10／16・10／16 | Dot独立レビュー6キー（G2517〜G2521・G2586） |
| P7C-77 | 5／5 | 4／5・4／5 | ユーザー指摘に基づくDot提案1キー（G2583） |
| P7C-84 | 6／6 | 3／6・3／6 | ユーザー指摘に基づくDot提案1キー（G2419）、Dot独立レビュー2キー（G2375・G2530） |
| P7C-85 | 7／7 | 6／7・6／7 | ユーザー指摘に基づくDot提案1キー（G2554） |
| 合同 | 34／34 | 23／34キー・23／34グループ（67.65%） | ユーザー指摘に基づくDot提案3キー、Dot独立レビュー8キー |

別枠1キーは固定集計外。Codex機能監査・工程4追加修正は0件。承認12訳と辞書を維持した。

フォルダーのHasRoleは自動検出・手動割り当ての用途を含み、配下に用途付きフォルダーがある親の削除・移動を制限する。共有メールボックスは自身のshared_roleを別に扱う。自動取得上限25×2²⁰バイト、最大取得64×2²⁰バイトで、サイズ表示は2²⁰バイト単位に切り上げる。実サイズ判明・上限超過のみ判明の状態を区別。G2586はメールルールの送信済み・下書き移動先検証。

G2419の画面条件は読み取り可能な移行元と書き込み可能な異なる移行先の2アカウント。G2375は複数移行元の一部ジョブ開始後の失敗でも全体エラーを返す（I18N-145）。G2530はコピー・移動共用で移行先所属メールを除外する案内。G2603の保存済みエラーは一覧では翻訳されるが、状況APIからJS通知へ英語のまま連結され得る（I18N-146）。I18N-067・110の結果・削除数集計とは別。G2603の対象server.textキー自体の通常到達は未確認。

G2397は購読失効のほかサーバー側の鍵不足等でも再登録案内を返す（I18N-137補足、送信前保存失敗の共用見出しI18N-032とは別）。G2554はGitHub応答JSONの解析エラー。G2575・G2578はAboutテンプレートに英語を直接描画する（I18N-147）。G2553・G2554・G2579は対象キーの通常到達未確認。G2583と同一原文の専用server.check.plaintext_blockedは接続確認で直接使用される。

承認12訳逐語照合、辞書無変更、進捗35キー・対象外とメタデータ維持、別枠原文ハッシュ維持、正規validate・report、進捗自動テスト、全9,020キーのプレースホルダー、登録原文・訳文SHA-256各7,350件、文書配置・索引・差分を確認した。確定後の状態はreviewed 7,288、intentional_english 28、translated 34、untranslated 1,659、context_needed 11で、レビュー確定7,316／9,020。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。


### P7C-76・77・84・85 合同工程6 Dot最終独立監査

**確認範囲内PASS、追加修正不要。** 対象v0.29.0、翻訳実リモートHEAD `87d1e8d242f6ea0b7da4d97920353fda53d6816c`、調査実リモートHEAD `4eab6790c5ddcc0ea29caa6c31fb8f3653f4f643`。工程3後の辞書Blob不変、承認12訳を独立期待値と逐語比較し全件一致。固定34キー／34グループreviewed確定、別枠 `server.check.plaintext_blocked` のreviewed状態・原文ハッシュ維持と訳文ハッシュのみ更新（`d4fe659c55e16b1900207f7c40056d6a44a926fffba0df925a97b01462fec818`）、G2583と同一原文・同一訳を確認。進捗変更集合35キー・対象外・メタデータ維持。英日9,020キーの集合・空訳・プレースホルダーに不一致なし。原文・訳文SHA-256各7,350件（計14,700件）を独立再計算し全件一致、旧訳文ハッシュ不一致0件、原文カタログハッシュ一致。初回訳維持C76＝10／16、C77＝4／5、C84＝3／6、C85＝6／7、合同23／34キー・グループ（67.65%）、ユーザー指摘に基づくDot提案3、Dot独立レビュー8、別枠1を実差分で照合。調査コミットは進捗・研究文書2件・台帳のみ。研究文書既存部分維持、I18N-137へのG2397関連経路の補足、I18N-145〜147追加、既存索引・その他本文維持、全147件の索引名と本文見出し一致・昇順を確認。複数移行元の部分開始、英語保存エラーを返す状況APIとJS通知、Aboutエラー直接描画を静的に確認し、既存のI18N-032・067・110・137等との区別を妥当と判断。全体レビュー確定7,316／9,020キー（81.11%）、P7-C現存original確定2,740／2,813キー（97.40%）、未翻訳67キー・原文変更に伴う再レビュー6キー。正規validate・reportの復帰・進捗自動テスト・ローカルclean・stash維持はCodex報告でありDotで再実行・ローカル確認したものではない。通常到達経路未特定箇所、実機、全到達条件、最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CI未確認。辞書、進捗、用語集、製品コード、台帳は追加変更しない。


### P7C-78・v0.29.0移行再レビュー 工程5 最終確定

工程4のDot独立監査PASS、追加翻訳修正なし、ユーザー承認を受け、v0.29.0のC78固定34キー／30グループをreviewedに確定。初回訳維持25／34キー（73.53%）、21／30グループ（70.00%）。変更9キーはユーザー指摘に基づくDot提案3キー（G2413・G2420・G2590）とDot独立レビュー6キー（G2409・G2431・G2465・G2597・G2619・G2620）。翻訳工程1 HEAD `0ededc2a1fdd9db92bc3fff7134376ef71604cdd`、工程3 HEAD `77196ba6f8097d4da568565583b311cc468248d4`、開始調査HEAD `4944ac47f5e7033fe679196e14888d722f17067c`。辞書は工程3から変更しない。

v0.29.0移行時に旧reviewedからcontext_neededへ移った8キーを別枠で再レビューしreviewedへ確定。mail.folder_menu.rules、rules.active_note、rules.description、rules.filters.folder_pill、rules.intro、settings.section.rules.description、settings.add_account.display_name、settings.add_account.your_name。初回候補から修正4キー（ユーザー指摘2・Dot独立レビュー2）、維持4キーで、維持のうち2キーは大小文字変更のみの旧確定訳復帰。移行表と旧ハッシュは保全し、C78維持率とは別集計。C20 G0714は承認された既存reviewed改訳として原文ハッシュと状態を維持し訳文ハッシュのみ更新、C20の過去実績は変更しない。

Google・Microsoftはアカウントの「⋮」メニューの「再接続」からOAuth再認証し、「編集」は別経路。トークン取得エラーは必ずしも権限不足ではない（I18N-148）。CalDAVはカレンダーを検出後に設定を保存し、その保存が失敗し得る。返答可否には権限以外の制限・取得失敗もある（I18N-149）。検出件数はカレンダー数で単複両キーを維持し、後続の既定選択説明を連結する。CalDAV・JMAPの説明には英語残存の可能性があり（I18N-150）、I18N-082の選択状態との不一致は別。CalDAV予定データの編集・削除にはVEVENT数以外にも他コンポーネント、繰り返し、招待、ETag等の制約があり、1件なら操作可能と保証しない。I18N-097に連結エラーと完全一致への到達条件を補足。G2541の通常生成元は未特定。

メールルールのフォルダー絞り込みは移動先・コピー先を含む。新着時の処理と経過期間による定期確認を区別し、経過期間は同一アカウント内で残っているスレッドの最新メール日時も考慮する。無効なルールも手動実行でき、有効なルールは上から順に適用される。アカウントの表示名とメール差出人名を区別する。

承認14訳の逐語一致、辞書Blob不変、進捗43キーと対象外・メタデータ維持、移行表保全、原文・訳文の登録SHA-256各7,392件、全9,020キーのプレースホルダー、正規validate・report、進捗自動テスト、台帳索引・本文150件一致と差分を確認。確定後はreviewed 7,330、intentional_english 28、translated 34、untranslated 1,625、context_needed 3。レビュー確定7,358／9,020、P7-C確定2,780／2,813。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。


### P7C-78・v0.29.0移行再レビュー 工程6 Dot最終独立監査

**確認範囲内PASS、追加修正不要。** 基準v0.29.0、翻訳実リモートHEAD `77196ba6f8097d4da568565583b311cc468248d4`、調査実リモートHEAD `f419cced63aa1204d52cd5abf6db4ffe59d41df7`。承認14訳の逐語一致と工程3後の日本語辞書Blob `a6765e1cf7c0a573922d477b7c8cdef6b0532c5a` 不変を確認。C78固定34キー／30グループ、移行再レビュー8キーのreviewed確定、既存C20 G0714のreviewed状態・原文ハッシュ維持と訳文ハッシュのみ更新（`43f65cd435cb3703e2bde03673685ce3b5b0695dd8b6c788b36794bfde7d7106`）、進捗変更集合43キー・対象外・メタデータ維持、旧移行表Blob不変を確認。英日9,020キーの集合・空訳・プレースホルダー出現数に不一致なし。登録原文・訳文SHA-256各7,392件（計14,784件）を独立再計算し全件一致、旧訳文ハッシュ不一致0件、原文カタログハッシュ一致。実差分で固定初回訳維持25／34キー（73.53%）、21／30グループ（70.00%）、ユーザー指摘に基づくDot提案3・Dot独立レビュー6。移行候補修正4・維持4（旧確定訳復帰2を含む）、既存改訳1は固定集計外。調査コミットの変更は進捗・研究文書2件・台帳のみ。研究文書既存部分維持、I18N-148〜150追加・I18N-097補足、全150件の索引名と本文見出し一致・昇順を確認。OAuth再接続と編集の別経路、トークン取得失敗時の権限案内、招待返答可否、CalDAV/JMAP検出後の選択説明の翻訳経路、予定データ単位の制限を静的に照合し、台帳の扱いを妥当と判断。全体レビュー確定7,358／9,020（81.57%）、P7-C現存original確定2,780／2,813（98.83%）、残り33キーはC82・83。正規validate・report・進捗自動テスト・ローカルclean・stash維持はCodex報告。G2541の通常生成元、各キー全到達条件、実機表示、最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CIは未確認。辞書、進捗、用語集、製品コード、台帳は追加変更しない。


### P7C-82・83 合同工程5 最終確定

工程4のDot独立監査PASS、追加翻訳修正なし、ユーザー承認によりv0.29.0の固定C82 25キー／25グループ、C83 8キー／8グループをreviewedに確定。初回訳維持はC82 7／25（28.00%）、C83 8／8（100%）、合同15／33（45.45%）。変更18キーはユーザー指摘に基づくDot提案11（G2609・G2610・G2629〜G2637）とDot独立レビュー7（G2571〜G2573・G2584・G2587・G2611・G2612）。Codex機能監査・工程4追加修正0、別枠なし。工程1翻訳HEAD `655d677597aee0de074167fd8ce1ebf9efb6ec0d`、工程3翻訳HEAD `a48f2f12d94653a532e109b09b4c0f80ee0be276`、開始調査HEAD `aaac8432f4c3d257a91d57f5a01fae69853679b3`。承認18訳と辞書を維持する。

外部サインインIDの解除は残る主要サインイン方法が必要で、認証アプリだけを追加しても成立しない場合がある（I18N-151、アプリ自体の無効化はI18N-108）。IDの重複とリクエストの有効性を区別。OAuth再接続理由はinvalid_client、consent・interaction、その他に分類し、連結用と独立文の句点を区別。その他を認可失効とする原文は原因を限定できない（I18N-153）。フォームのリクエスト解析失敗では後続操作を中断し、実際の解除・関連付け失敗と区別する。

パスワード変更時は他の有効セッションを無効化し、端末台数ではない（I18N-121補足）。追加本人確認の案内はセッション操作・セキュリティ履歴でも共用（I18N-152）。対象セッション不一致等も失効と同じ案内になる（I18N-155）。パスキー表示はAttachment・BackupState・BackupEligibleに基づき閲覧端末との同一性や全端末への同期完了を検証しない（I18N-154）。セッションのブラウザー・プラットフォームはUser-Agentから識別する。OIDC接続結果の英語連結はI18N-156に記録。

G2581・G2582はインポート先・コピー先の既存確定訳と統一し、I18N-146の状況APIの別経路と区別。G2614・G2615のserver.text通常到達経路は未特定。正本用語集にはフォーム等の操作リクエスト解析失敗を「リクエストを確認できませんでした」とする条件と、OAuth authorization／consentの利用者向け接続案内を「アクセス許可」とする方針を追加。実データ・ファイルの読み取りや技術的な認可情報・処理とは区別する。既存確定訳の同用途の読み取り・OAuth認可表記は最終統合レビュー候補とし、遡及改訳しない。

承認18訳、辞書不変、進捗33キーと対象外・メタデータ維持、全9,020キーのプレースホルダーと登録原文・訳文各7,425件、正規validate・report・進捗自動テスト、文書と台帳の156件整合を確認。確定後reviewed 7,363、intentional_english 28、translated 34、untranslated 1,592、context_needed 3。レビュー確定7,391／9,020、P7-C現存originalは2,813／2,813。実機・全到達条件・最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CIは未確認。工程6のDot最終独立監査を待つ。


### P7C-82・83 合同工程6 Dot最終独立監査・P7-C完了

**確認範囲内PASS、追加修正不要。P7-Cの現存original全2,813キーのレビュー確定を完了。** 基準v0.29.0、翻訳実リモートHEAD `d725a3eceaa9b7f2dce83c7db454f5d353a7e2ef`、調査実リモートHEAD `9fcf541e80a83ca902a731a1060ae3d608def92d`。承認18訳と工程3後の日本語辞書Blob `a02464914c8945b6bfe315a2d6c2dad2ae5b0ecb` 不変を確認。固定33キー／33グループすべてreviewed、進捗変更集合33キー・対象外・メタデータ・旧移行表不変を確認。英日9,020キーの集合・空訳・プレースホルダー出現数に不一致なし。登録原文・訳文SHA-256各7,425件（計14,850件）を独立再計算して全件一致、原文カタログハッシュ一致。実差分の初回訳維持C82＝7／25（28.00%）、C83＝8／8（100%）、合同15／33（45.45%）。ユーザー指摘に基づくDot提案11キー、Dot独立レビュー7キー、追加修正・別枠なし。翻訳コミットは正本用語集のみで承認された操作リクエスト解析失敗の表現とOAuth接続案内の「アクセス許可」の2方針追加・既存本文維持を確認。対象外既訳の横断統合レビュー候補を保留。調査コミットは進捗・研究文書2件・台帳のみ。研究文書既存部分維持、I18N-151〜156追加・I18N-121補足、全156件の索引名・本文見出し完全一致・昇順を確認。外部サインインID解除条件、フォーム解析失敗、OAuth再接続理由、追加本人確認の共用、セッション無効化単位、パスキー登録情報による表示、OIDC結果の動的英語直接表示を静的照合し、台帳記録を妥当と判断。正規validate・report・進捗自動テスト・ローカルclean・stash維持はCodex報告。G2614・G2615通常到達経路、実機・全到達条件・最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CIは未確認。

現行v0.29.0固定投影に対して、P7-C現存original集合2,813キー（重複0）すべての状態がreviewedであることを独立照合し、P7-C未確定0キーを確認した。全体はreviewed 7,363、intentional_english 28、translated 34、untranslated 1,592、context_needed 3、レビュー確定7,391／9,020キー（81.94%）。P7-Cの最終確定と全体翻訳完了・実機検証完了は区別する。D/E/F・新版追加対象・既存未確定3キー・横断的最終品質管理は後続作業。辞書・進捗・用語集・製品コード・台帳を追加変更しない。
