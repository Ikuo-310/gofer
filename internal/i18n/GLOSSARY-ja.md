# 日本語用語集

Goferの日本語UIで使う標準訳と適用条件。多義語は原文キー・表示箇所・操作対象を確認する。

## 共通・日時・表記

### Goferについて・更新

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| About | Goferについて | |
| Branch / Commit / Commit date | ブランチ / コミット / コミット日 | Gitのコミット日時。ビルド日・公開日と区別 |
| Built with (Go build information) | Goのバージョン | 「Goferについて」の `info.GoVersion` 専用 |
| Release / Version / Development build | リリース / バージョン / 開発ビルド | 非リリースのソースビルド。ベータ版・リリース候補とは限らない |
| Release notes / Open-source software | リリースノート / オープンソースソフトウェア | |
| Check for updates / Check again (updates) | 更新を確認 / 再確認 | 更新の有無の確認。ダウンロード・インストールと区別 |
| See all changes / Updates (About) | すべての変更を表示 / 更新情報 | ソースビルドのコミット件数に続くGitHub比較リンク／節見出し |
| Gofer on GitHub | GitHubでGoferを見る | |
| Not checked / No releases / Up to date / newer commits | 未確認 / リリースはまだ公開されていません。 / Gofer最新版を利用中です。 / 新しいコミットが{count}件あります。 | 確認前／公開リリースなし／リリース版の更新なし／ソース版の比較結果。件数は比較先の説明に続く |

### 共用画面・操作

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Try again / retry | 再試行してください。 | 操作エラー後の再試行案内の原則。再実行・再開・続行とは区別する。 |
| this server / locally | Goferに保存 / Goferから削除 | Gofer自身の保存領域を指す場合。接続先メールサーバーやブラウザー端末とは区別し、保存データの削除と元のメールの削除を分ける。 |
| Choose the month / Choose the year | 月を選択 / 年を選択 | 共用カレンダーのアクセシブル名 |
| Clear selection | 選択を解除 | 共用選択欄の単一・複数選択を解除。項目の削除と区別 |
| Hour / Minute (time picker) | 時 / 分 | 時刻の選択。経過時間・所要時間と区別 |
| Select a date / Select time | 日付を選択 / 時刻を選択 | 共用の日付・時刻入力の既定表示 |
| Open Mail operations | メールの処理を開く | 既存の処理画面を開く操作 |
| Search / Select | 検索… / 選択… | 共用選択欄の検索入力／未選択時の既定表示。個別指定優先 |
| Toggle off and on | オンにし直す | オンになっている設定をいったんオフにして再度オンにする操作 |
| Request blocked | リクエストがブロックされました | HTMXの拒否通知見出し。理由は別の本文 |
| Page / screen / dialog / panel / tab | ページ / 画面 / ダイアログ / パネル / タブ | 独立したWebページ・ナビゲーション先／UI全体や表示領域／実装構造に応じて判断 |

### 履歴

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Activity (recorded history) | 履歴 | 記録は原則「履歴」。処理中は「処理」「活動」、利用者の操作は「操作」「編集」。カナ表記は文脈に応じて可 |
| Last activity / Recent activity (history) | 最新履歴 | 日時項目は表示値・並べ替え条件・画面で判断 |
| View activity / Clear activity | 履歴を表示 / 履歴を消去 | 対象が明らかなら機能固有の操作名を優先 |
| Contact activity | メール履歴 | 連絡先フィルターは「すべて」「メール履歴あり／メール履歴なし」 |
| Activity (katakana spelling) | アクティビティ | カナ表記では末尾の長音を省く。記録は原則「履歴」 |

### 日時・件数

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Months (duration) | ヶ月 | 月数は「ヶ月」。数値入力の単位は「日・週・ヶ月・年」、抽象的な単位名は「日・週・月・年」。メールの経過期間の入力欄・検索用表記には「日・ヶ月・年」を使う。暦月や他の文脈には機械的に適用しない。 |
| Time of day | 時刻 | 時計の時刻は「10時30分」。相対的な時点は「15分後」「1時間前」「1日前」。既存の期限表記などには機械的に適用しない |
| Duration | 時間 / 所要時間 | 継続期間は「30日間」「1週間」「3ヶ月」「10分間」「2時間」。数値の設定値は「15分」も可 |
| Elapsed time | 経過時間 | 相対表示は「5分前」など |
| Validity period | 有効期間 | トークン・招待などの有効な長さ |
| Expiration / expires | 有効期限 / 期限切れ | 期限の日時／失効した状態 |
| Retry in | N分後に再試行 | |
| Every N minutes | N分ごと | 動作の説明では「5分ごとに確認します」など。定期確認の設定名・間隔表示と区別 |
| Date / date range | 日付 / 日付範囲 | |
| Time range | 時刻範囲 | 時計上の範囲。所要時間と区別 |
| Count | 件数 / 通 / 人 / 個 | 集計対象に応じて選択。グループ・パスキー・セッション・メールアカウント・イベントは「件」、メンバー・ユーザー・管理者は「人」、未使用・未無効化のリカバリーコードは「個」 |
| 12-hour / 24-hour clock | 12時間制 / 24時間制 | 保存済み設定に従い、12時間制は午前・午後を使用 |
| Relative date | 相対日付 | 利用者の現地日付で「今日」「昨日」など |

### 固有名・識別子の表記

Gofer、Gmail、Outlook、iCloud、IMAP、SMTP、JMAP、CalDAV、CardDAV、OAuth、Web Push、ブランド名としてのPasskeyは公式の英字表記。コード・URL・ホスト名・規格の識別子・アカウント名・接続先名・照合が必要な外部設定名は原表記を保つ。利用者向けのスタイル名は日本語、内部識別子・CSSクラス・設定値・テーマIDは原形を保つ。

## メール・フォルダー・ラベル

### フォルダー・ラベルとメール一覧

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Inbox | 受信トレイ | 標準の用途。任意の同名フォルダーと区別 |
| Sent | 送信済み | 標準フォルダー |
| Drafts | 下書き | メールの状態・標準フォルダー |
| Spam | 迷惑メール | 標準フォルダー。技術説明・プロバイダーの名称では「スパム」も可 |
| Trash | ゴミ箱 | 標準フォルダー |
| Archive | アーカイブ | 操作・移動先 |
| Flag color | フラグの色 | メールの色指定。設定するとスターも付き、色だけを解除してもスターは残る。ツールバーでスターの付け外しに共用する短い表示は「スター」 |
| Starred / star | スター付き / スターを付ける | メールの状態／操作。解除側は原文を確認 |
| Scheduled | 送信予約 | |
| Folder | フォルダー | |
| Local folders | ローカルフォルダー | Goferのローカル保存領域 |
| Unified folders | 統合フォルダー | アカウント横断表示 |
| Label | ラベル | メールに付けるプロバイダーまたはGoferの分類 |
| Tag | タグ | ラベルと区別されるルール・カテゴリの概念 |
| Thread / conversation | スレッド | |
| Message | メール / メッセージ | 利用者向けのメール1通／MIME・サーバーの技術用語 |
| Mailbox | メールボックス | アカウントやサーバーのメールボックス。Goferのアカウント設定と区別 |
| On server / On this device（メールボックス容量） | サーバーでの保存容量 / Goferでの保存容量 | 接続先サーバー／Gofer側の容量。使用量詳細と共用。ブラウザー端末の容量や `mail.size.where_server` の所在説明と区別 |
| Schedule send | 送信予約 | |
| Subject | 件名 | |
| Search | 検索 | |
| Filter | フィルター | 検索条件・絞り込み。メールルールと区別 |
| Rule / mail rule | ルール / メールルール | 自動処理の条件と操作。「振り分けルール」は振り分け専用 |
| Newsletter | ニュースレター | |
| Unified tags | 統合タグ | アカウントをまたぐ同名ラベルの表示・管理。個々のラベルの統合・変更は行わない |

### 作成・閲覧・下書き

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Compose | 新規メール作成 | 新規作成専用。明らかなボタンでは「作成」可 |
| Compose window / Compose windows | メール作成画面 | 新規・返信・転送に共通の編集画面と表示設定 |
| Reply / Reply all | 返信 / 全員に返信 | |
| Forward | 転送 | |
| Attachment | 添付ファイル | |
| Mark as read / unread | 既読にする / 未読にする | |
| Move to | 移動 | ダイアログ・操作。必要に応じて移動先を明示 |
| Inline, expanded / Inline, one pane | 一覧を隠して表示 / 一覧と並べて表示 | メール一覧を隠す／編集画面と併記。狭い画面ではダイアログ |
| Message format | メール形式 | 作成時の既定形式（HTML／プレーンテキスト） |
| Message style | メール本文の配色 | 閲覧時の本文の文字色・背景色 |
| Follow theme | テーマに合わせる | 本文を現在のライト／ダークモードに合わせる。メール単位の切替も可 |
| Has recipient / Min characters | 宛先（To）あり / 最低文字数 | 下書きの自動保存。宛先はTo、文字数は宛先・件名・本文の空白を除く。文字数・添付・宛先のいずれかで保存し既存下書きも更新 |
| From / To / Cc / Bcc | 差出人 / 宛先 / Cc / Bcc | 表示はCc・Bcc。RFCヘッダー、検索構文、識別子、アドレス値は原形維持。同一表記キーは `intentional_english` |
| Envelope sender | エンベロープ送信者 / エンベロープ送信元 | メールソースの詳細ラベル／ドメインの差を説明する警告（UI-JA-002） |
| Remote images | 外部画像 | メールの外部から読み込む画像。必要に応じてプライバシーへの影響を明示 |
| Mark folder as read / Mark a folder as read | フォルダー内をすべて既読にする | フォルダー内メールの一括操作 |

### 差出人・署名

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Signature | 署名 | |
| Rendered | ビジュアル編集 | 署名の編集モード。HTMLソースと対になる。切替後も編集可 |
| After / Before quoted content | 引用の後に署名を配置 / 引用の前に署名を配置 | 返信・転送の引用に対する位置 |
| Place signature | 署名の配置位置 | 配置位置のアクセシブル名 |
| Signature sections | 署名管理タブ | 署名タブとアカウントタブの組のアクセシブル名。保存済み署名一覧と区別 |
| Identity | 差出人情報 | メールの名前・アドレス・返信先・署名・送信経路。認証IDと区別。取得した差出人の名前・アドレスは取得元、署名はGoferで設定 |
| Use for new messages | 新規メールに使用 | 新規メールの差出人を選ぶ操作。現在の状態・返信時の選択と区別。既定は新規作成の初期値。アカウントの差出人名が空ならアカウント名 |
| Reply-To | Reply-To | RFCヘッダー名。返信先未指定時は差出人アドレス |
| No further identities yet. / Used for new messages / Uses the account's signature | 追加の差出人情報はありません。 / 新規メールに使用 / アカウントの署名を使用 | 追加差出人一覧／既定状態／アカウント署名の使用状態 |
| Save assignments / save signature | アカウントへの署名の割り当てを保存 / 署名を保存 | アカウント別の新規・返信・転送の割り当て／署名自体の保存。差出人専用署名を優先。削除した署名は自動挿入されなくなる |
| Signature total | 署名：{count}件 | 共用署名の一覧件数 |

### フォルダーの割り当て・アイコン

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Folder roles | フォルダーの割り当て | IMAP標準用途の設定 |
| Folder role errors / individual role | フォルダーへの割り当て / 用途 | 割り当てエラー／個々の用途 |
| Chosen by you. | 手動で指定済み | 自動検出と対比 |
| Always the server's INBOX. | サーバーのINBOXに固定されています。 | IMAPの固定受信トレイ |
| Outlined / Filled | 縁取り / 塗りつぶし | フォルダー・ビューの外観選択肢と関連エラーで共用。「輪郭線」は使わない |

作成・不足案内の用途は「{folder}用のフォルダー」、検出された実名は「{folder}を自動検出」。Goferの割り当て保存とサーバーでの作成を区別。保存・作成後は「同期します」。Gmailのラベル作成案内は「新しいラベル」に統一。

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Choose a Sent folder | 送信済み用のフォルダーを選択 | アカウントのフォルダー選択リンク |

### メールの取得・エラー

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| message body is empty | メールの本文がありません | 本文翻訳用テキストの取得不能を含む。画像のみのHTMLでの発生は未確認 |
| message body unavailable | メールの本文を取得できません | 取得・利用不能。本文なしと区別 |
| failed to load message | メールを読み込めませんでした | メール情報の取得失敗を共用 |
| gmail message not found / outlook message not found | Gmailでメールが見つかりません / Outlookでメールが見つかりません | プロバイダーの検索結果なし・結果ID不足など |
| missing message / no messages selected | メールが指定されていません / メールが選択されていません | 対象指定の不足／操作対象の未選択。不在と断定しない |
| missing id | IDが指定されていません | 必須IDの指定不足。IDの種類を限定しない |
| store failed / update failed | 保存できませんでした / 更新できませんでした | 対象・原因を限定しない共用エラー |

エラーの「メールの本文」と見出し・設定の「メール本文」は併存。HTMLに翻訳可能なテキストがない場合（`server.error.message_html_has_no_translatable_text`）は、本文なし・取得不能と区別する。

## メールルール

### 操作と比較条件

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Active | ルールを有効にする | 新着メールへの自動適用。無効なルールも手動実行可 |
| Activity / Clear activity / Rule activity | 実行履歴 / 実行履歴を消去 / ルールの実行履歴 | 実行履歴の名称と消去操作。消去と確認で同じ表記 |
| Action / Actions | 操作 | メールに対する操作・操作フィルター |
| Change | 一括操作 | 選択ルールの有効化・並べ替え・カテゴリ・出力・削除 |
| Add categories / Remove categories | カテゴリを追加 / カテゴリを外す | ルールの分類。解除するのは選択したルールとの関連付け |
| Text to compare with / What to test / How to compare | 比較する文字列 / 比較する項目 / 比較方法 | 比較値／メールの項目／比較方法のアクセシブル名 |
| contains / doesn't contain | 含む / 含まない | 独立した比較選択肢 |
| starts with / ends with | 先頭が一致する / 末尾が一致する | 独立した前方／後方一致の選択肢 |
| is / isn't | 一致する / 一致しない | 文字列の完全一致・不一致、フォルダーへの所属・非所属 |
| matches pattern | 正規表現に一致する | Goの正規表現。単純なワイルドカードと区別 |
| In the message's account | メールと同じアカウント | メールが所属するアカウントの用途フォルダー |
| New rule | ルールの新規作成 | |
| Progress | 進捗状況 | 手動実行の進捗バーのアクセシブル名 |
| Stop here | 一致時に後続ルールを適用しない | 一致したメールへの現在の処理後に後続ルールを停止。手動実行の停止と区別 |
| Move to another account (rule activity) | 別アカウントへの移動を実行待ちに登録 | 移動処理の登録と移動の完了を区別。先行ルールの移動登録も後続の移動を抑止する |

比較欄は項目・方法・値の順で独立。文字列比較は大文字・小文字を区別せず、肯定はどれかに一致、否定はいずれにも一致しない場合に成立。

操作は「有効にする／無効にする」、一覧の状態フィルターは「有効／無効」。「すべてのアカウント」は適用範囲。Any account／Any action／Any categoryは絞り込みなし。「エクスポート」は全件・選択の両方に使用可。インポートはプレビューと確認後に既存ルールの末尾へ追加。

### 結果と件数

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Accounts / conditions / rules / messages | アカウント・条件・ルールは「件」 / 個々のメールは「通」 | アカウント・条件・ルールは「件」、個々のメールは「通」 |
| Rule deleted / turned on / turned off | ルールを{count}件削除しました。 / ルールを{count}件有効にしました。 / ルールを{count}件無効にしました。 | ルール自体の削除／有効化／無効化。メール・実行履歴の削除と区別 |
| Rule imported / skipped | ルールを{count}件インポートしました。 / {count}件のルールをスキップしました。 | インポートされた数とスキップされた数を区別する。 |
| No matching activity / rules | 該当する実行履歴はありません。 / 該当するルールはありません。 | 検索・絞り込み結果なし。ルールの一致条件と区別 |
| New-mail notifications leave the message out. | このメールは新着通知の対象外です。 | 「既読にする」操作の新着通知への効果 |
| would change so far. | 通のメールが変更対象です（集計途中）。 | 手動実行前の変更見込みの途中集計。数値と連結。処理済み件数・変更結果と区別。間隔・折り返しは実機未確認 |
| Stopped / Stops later rules | 停止しました。変更はありません。 / 一致時に後続ルールを適用しない | 前者は手動実行を停止し処理済み・変更済み件数がない場合。後者は一致したメールに現在のルールを処理した後、後続ルールを適用しない設定。 |

## 連絡先・アドレス帳・カレンダー

### アドレス帳・連絡先・保存場所

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Contacts | アドレス帳 | 機能・サービス・ページ・ナビ・設定名。ローカル機能は「ローカルのアドレス帳」。P7B-07以降の用途優先 |
| Contact / Contacts | 連絡先 | 人物・組織の登録データ。操作・検索・自動検出・自動登録禁止の対象 |
| Address book | アドレス帳 | 個別の保存・管理単位。機能名との区別が必要なら対象を補足 |
| Contact card | 連絡先カード | 個々の連絡先に関するカード。 |
| Contact sync | アドレス帳の同期 / 連絡先の同期 | アドレス帳全体の機能／個々の処理 |
| Main location (contacts) | 保存先 / メインの保存場所 | 短い既存ラベル／他の同期先との区別が必要な説明・確認 |
| Interaction (contacts) | 最新履歴 | 最後に関連メールで確認された日時。ゴミ箱では移動日時を表示し、並べ替えは最後のメール日時 |
| Local card (contacts) | ローカルカード | Gofer側に保存する連絡先データ |
| Provider card (contacts) | プロバイダーのカード | 接続先アカウントの連絡先データ |
| Sync target (contacts) | 同期先 | 変更を書き込む追加の保存場所。メインの保存場所と区別 |
| Origin (contacts) | 取得元 | 手動作成・検出・取込・同期の由来。保存場所と区別 |
| Alternate (contact field label) | 予備 | メールアドレス・電話番号の追加値 |
| Avatar (contacts) | プロフィール画像 | |
| Discovery sources (contacts) | 検出元 | 送信者・宛先など、メールでの参加者の種別 |
| Provider sync (contacts) | プロバイダーとの同期 | 接続した外部サービスとの同期。Gofer Syncと区別 |
| Google Contacts | Google コンタクト | |
| Gofer Sync | Gofer Sync | 個々の連絡先を選択した複数の場所で同期する機能名 |
| Gofer Local | Gofer Local | Gofer内の保存場所。英字・大小文字を維持 |
| Observed from mail / Found in mail / Observed | メールから自動検出 / メールから自動検出 / 自動検出 | メール由来のカード・項目の取得元／連絡先の自動検出 |
| Created / Edited / Updated | 作成日時 / 更新日時 / 更新日時 | 一覧・並べ替え・カード項目。Edited・UpdatedはUpdatedAtを使用する場合 |
| Choose another place for the contact. | 連絡先を保存する場所を選び直してください。 | Gofer Local・接続したサービスのアカウント・アドレス帳を含む。「連絡先の保存先」の重複を避ける |
| New picture ready / Picture will be removed | 新しい画像を選択済み / 画像は保存時に削除されます | 画像選択・準備／削除予定。保存完了と区別 |
| invalid contact avatar / invalid contact avatar action | プロフィール画像のデータが無効です / プロフィール画像の操作指定が無効です | 画像データ／維持・削除・置換の操作指定 |

保存と追加の同期先への反映は別。移動は移動先への保存成功後に接続先を含む元データを削除。追加の同期先を編集で外した場合は保存後にコピー削除が失敗し得る。カード数は削除済みを除き、場所数はプロバイダー・アカウント・アドレス帳の組合せ。

### 候補の選択・コピー・関連付け

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Multiple values found / No conflicting values found | 複数の候補が見つかりました / 競合する候補は見つかりませんでした | 候補が複数ある案内／同期設定で選択の必要な相違なし。候補があっても解決必須とは限らない |
| Conflict review | 競合する候補の確認 | 連絡先の各項目の値を比較・選択する画面。連絡先そのものの検索候補や技術的な値と区別 |
| Sync target / Searching sync locations / Could not search sync locations. | 同期先 / 同期する場所で連絡先を検索中 / 同期する場所で連絡先を検索できませんでした。 | 「同期先」と「連絡先」が重なる場合は「同期する場所」も可 |
| Account search failed | アカウント内の連絡先検索に失敗しました | アカウント・アドレス帳内の候補検索。Gofer Local・メインの保存場所を除く |
| Primary (contact sync setup) | メインの／すべての同期先で使用する | メールアドレス・電話番号／氏名・メモ・組織・役職。非選択値の扱いは候補選択の注記を参照 |
| Remote data is being shown | 同期または自動検出したデータを表示中 | 手動値がなく同期・自動検出由来の候補がある場合。自動検出プロフィールの除外があり表示範囲は未確定 |
| Gmail contact preflight is unavailable / Outlook contact preflight is unavailable | Gmailに同じメールアドレスの連絡先があるか確認できません / Outlookに同じメールアドレスの連絡先があるか確認できません | 新しい同期先で同じメールアドレスを検索する前段階。認証情報が利用できず検索を開始できない場合。照合は一致なし／条件を満たす1件と関連付け／複数件で保存中断。同一アドレスを一律に重複扱いしない |
| It is being written there now. | 指定した場所への書き込みを処理中です。 | 外部への複製で書き込みを登録した段階を含む。Gofer保存・接続先への書き込み開始・完了を区別 |
| Contact saved / Could not move the contact | 連絡先を保存しました / 連絡先を移動できませんでした | Gofer保存の成功／移動失敗。外部へ移動する場合は書き込み成功後に元を削除。複製は登録段階の通知もあり |
| {count} selected. | {count}件選択中 | 単複で共用 |
| Create contacts from message From addresses. | メールの差出人アドレスから連絡先を自動作成します。 | 差出人を検出元とする設定。自動検出・自動作成・自動登録を区別 |
| {count} contact(s) kept | 連絡先を{count}件残しました | 同期先で削除された連絡先を、その場所を除いて残した数。要対応の数と区別 |
| Duplicate | 複製 | 別の保存場所に独立データを作る。移動・同期と区別 |

候補確定と同期先への反映完了を区別。非選択のメール・電話は追加項目、氏名・組織・役職・メモは取得元履歴としてGoferに保持。

候補値の取得元の件数は手動・自動検出・同期由来の重複を除いた表示ラベル数。選択不要は同項目に異なる値がない状態。全コピーの一致・同期完了を保証しない。メインに有効なカードがなければ「保存未確認」。

### 同期状態・選択と停止

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Queued / Pending | 同期の実行待ち | 個々の連絡先の同期状態。サーバー・JavaScriptで統一 |
| Idle / Syncing / Synced / Sync failed | 待機中 / 同期中 / 同期済み / 同期失敗 | 個々の連絡先の同期処理。設定の有効・無効と区別 |
| Sync updated | 同期状態の更新日時 | 処理の更新日時。成功日時とは限らない |
| Enabled · Paused | 有効・一時停止中 | 設定は有効で削除された連絡先の対応待ち。無効化では同期先の選択を保持。一時停止・コピー削除と区別 |
| Remove from these places? | これらの同期先から連絡先を削除しますか？ | 外す同期先のコピー削除を確認。保存後の失敗もあり、削除対象を明示。メインの保存場所は保持 |
| Could not load enabled contact | Gofer Syncを有効にした連絡先を読み込めませんでした | 個々の連絡先のGofer Sync有効化。アカウントのアドレス帳サービスとは別 |
| Gofer Sync enabled / Gofer Sync complete | Gofer Syncを有効にしました / Gofer Syncが完了しました | 設定の有効化／処理の完了 |
| Contact sync queued / running | 同期を実行待ちに登録しました / 同期を処理中です | 受付・登録／処理開始。完了と区別 |
| Resolve (contact deletion during sync) | 処理方法を選択 | 同期先で削除された連絡先を残す／すべての場所から削除／後で決める選択画面 |

同期先で削除された連絡先のKeepは「残す」。要対応解除、同期対象変更、登録、再開、成功を区別。「残す」の通知は残った同期対象を示す。

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| CardDAV base URL is required / CardDAV URL is required | CardDAVのベースURLを指定してください / CardDAVのURLを指定してください | 必須入力。必要な操作を利用者に示す |
| Invalid contact sync settings. / Invalid contact sync test. | アドレス帳の同期設定を処理できませんでした。 / アドレス帳の同期テストを実行できませんでした。 | フォーム解析失敗。設定無効化・実行後の試験失敗と区別 |
| Contacts already sync / CardDAV connection succeeded. | アドレス帳の同期は設定済み / CardDAVへの接続に成功しました。 | 設定済み／接続テスト成功。同期処理の成功とは別 |
| Every contact has a new main location. | すべての連絡先の新しいメインの保存場所を指定しました。 | 同期停止前の振り分け。単複の件数付きも「メインの保存場所を指定」。保存・移動・停止の完了とは別。「連絡先の保存先」の重複を避ける |
| CardDAV / JMAP address books | CardDAVのアドレス帳 / JMAPのアドレス帳 | 個別のアドレス帳。CardDAVの検出準備・失敗とJMAPの検索中を区別 |

一覧の選択は読み込み済み・現在の一覧全体・上限までの先頭部分を区別。取得元・保存先の解除名はフィルター表示全体に「フィルターを解除」を付ける。停止前の振り分け取り消しは未振り分けへ戻す操作。

振り分けは停止確定前の新しいメインの保存場所の指定。未振り分け全体・検索結果・選択中・保存先ごとの移動可能件数を区別。Gofer Localは全件、他は有効な同期登録に対応するカードがある場合に選べる。Gofer Syncの集計条件はI18N-049参照。

「アドレス帳との同期を停止」はサーバーのデータを削除しない。停止先がメインで、他の場所にも保存されていれば新しいメインの保存場所を指定。他の場所に保存されていなければGofer Localで保持するかGoferから削除するかを選択。停止先がメインでなければメインを維持。

### 自動登録の禁止・ゴミ箱とインポート

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Observed contacts / Suppressed contacts | 自動検出した連絡先 / 自動登録を禁止した連絡先 | メール等からの検出・登録／削除後の同じアドレスからの再登録防止。見出し・操作名は「自動登録の禁止」。検出自体は停止しない。説明では「削除した連絡先が再び自動登録されることを防ぐ」。設定・診断でも共用し「自動再登録」は用語にしない |
| Clear suppressed contact | 自動登録の禁止を解除 | 禁止記録の解除。連絡先の削除・即時復元と区別 |
| In the Trash | ゴミ箱内 | 連絡先がゴミ箱にある状態。 |
| Deleting contacts… / Moving contacts to the Trash… | 連絡先を完全削除中… / 連絡先をゴミ箱に移動中… | 完全削除／ゴミ箱への移動の処理中表示 |
| Couldn't empty the Trash / Empty the Trash? / Couldn't restore | ゴミ箱を空にできませんでした / ゴミ箱を空にしますか？ / 復元できませんでした | ゴミ箱を空にする失敗・事前確認・復元失敗を区別する。 |
| {count} contacts deleted forever / moved to Trash / restored | 連絡先を{count}件完全に削除しました / 連絡先を{count}件ゴミ箱に移動しました / 連絡先を{count}件復元しました | 各操作結果。単複両キーで{count} |
| Checking the file… / Saving contacts… / Writing to the accounts… / Importing… | ファイルを確認中… / 連絡先を保存中… / アカウントに保存中… / インポート中… | 検証／Gofer保存／接続先へ書き込み／取込実行中 |
| No new contacts to import | 新規インポート対象の連絡先はありません | 既存をスキップし追加・更新なし |
| failed to render vCard | vCardを生成できませんでした | エクスポート用の生成失敗 |
| Invalid vCard import / invalid vCard import | vCardのインポート要求が不正です | 大文字始まりはフォームの解析失敗を含む。小文字始まりも同訳、直接の生成元は未確認 |
| Missing vCard file / missing vCard file | vCardファイルが指定されていません | vCardファイル未指定の別表記。 |
| {count} contacts imported / updated | 連絡先を{count}件インポートしました / 連絡先を{count}件更新しました | 追加／既存の更新。単複両キーで{count} |

ゴミ箱への移動は接続先のコピー削除後に実行。失敗時は移動できなかったことを示し、コピー残存は断定しない。予定日は保存期間経過後の完全削除予定。復元では接続先への書き戻しの登録と完了を区別。

インポートの既存判定は指定先の同じメールアドレス。ファイル内件数と追加・更新・スキップを分け、保存段階は連絡先、接続先書き込み段階は処理を数える。初回・再試行待ちを含む未完了は「バックグラウンドで処理を続けます」。失敗・結果未確認・途中中断と部分保存を区別し、部分保存数は「少なくとも」。

### カレンダーの表示・公開と空き状況

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Calendar | カレンダー | |
| Event | 予定 | プロトコル・API・プロバイダーの用語では「イベント」も可 |
| Guest / organizer | 参加者 / 主催者 | |
| Reminder | リマインダー | 予定前の通知 |
| Visibility (calendar event) | 予定の公開範囲 | 他の利用者への公開範囲。画面上の表示・非表示と区別 |
| Default visibility (calendar event) | 既定の公開範囲 | 非公開を明示せず既定値を使用 |
| Calendar view | カレンダーの表示形式 | |
| Day (calendar view) | 1日表示 | |
| 3 days (calendar view) | 3日間表示 | |
| Week (calendar view) | 週間表示 | |
| Work week (calendar view) | 平日表示 | 月曜から金曜 |
| Month (calendar view) | 月間表示 | |
| Show / hide a calendar | カレンダーを表示 / 非表示 | 画面の表示設定。同期の選択・停止と区別 |
| Empty displayed month / week | 表示中の月に予定はありません。 / 表示中の週に予定はありません。 | 表示中の時期。過去・未来も対象。サーバーとJavaScriptで統一 |
| Read-only (event details) | 読み取り専用。 | 同段落に編集制限・理由を続ける。句点を維持 |
| Loading actions… (calendar) | 操作メニューを読み込み中… | |
| Empty hours condensed | 予定のない時間帯を縮小表示しています。拡大すると元に戻ります。 | |
| Fit / Zoom level | 全体表示 / 表示倍率・1時間あたり{size}px | 空き時間帯を縮小する全体表示／均等な時間軸の倍率（1日全体を収める段階も含む） |
| Show as (calendar availability) | 空き状況 | 予定の空き状況。参加者の出欠と区別 |
| Busy (calendar availability) | 予定あり | 空き状況の時間枠を使用 |
| Free (calendar availability) | 予定なし | 予定は存在しても時間枠を空ける。予定そのものがないという意味ではない |
| Away (calendar availability) | 不在 | |
| Tentative (calendar availability) | 仮の予定 | 予定の空き状況。参加者の「未定」と区別 |
| Working elsewhere (calendar availability) | 別の場所で勤務 | |
| Untitled event | 無題の予定 | 予定カードの代替名 |

### 予定の編集・繰り返し・オンライン会議

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Series / entire series / occurrence / series ends | 繰り返しの予定 / 繰り返しの予定すべて / 繰り返しの中の個々の予定 / 繰り返しの終了 | 繰り返し条件による一連の予定。機能名・短い表示は「繰り返し予定」。操作範囲の個々／全体を区別し必要なら「すべて」を補う |
| Uses the last day in shorter months | 指定した日付がその月にない場合は、月末に予定が設定されます。 | 月・年単位の繰り返し |
| Checking the selection… | 削除対象を確認しています… | 削除範囲の取得・確認中。 |
| Old time / new time notification | 参加者に元の日時が通知されます。 / 参加者に新しい日時が通知されます。 | 移動取り消し／移動の事前案内 |
| Event created / updated / deleted / moved | 予定を作成しました / 予定を更新しました / 予定を削除しました / 予定を移動しました | 成功結果。繰り返し全体は範囲を明示し、単発／繰り返しの作成を区別 |
| Deletion not confirmed / Event not moved | 削除結果を確認できませんでした / 予定の移動 | 結果未確認と失敗を区別。移動見出しは失敗・未確認で共用 |
| Event version | 予定の変更確認に必要な情報 | 利用者向けの操作案内。実装上の検証条件に応じて表現する |
| Meeting saved. Guest notifications are being delivered. | 予定を保存しました。参加者への通知を送信中です。 | 予定保存済み・通知送信中。通知完了は未確認 |
| Copy without Teams / Meeting replaced | Teams情報を含まない予定のコピー / 会議の置き換え | Teams情報を除いたコピーを先に作り、元の予定を削除 |
| Meeting availability | オンライン会議の利用可否 | Meet／Teamsの利用可否。参加者・予定の空き状況と区別。カレンダー選択前の案内・表示失敗・要求不正にも適用 |
| Choose a calendar before checking meeting availability. | オンライン会議の利用可否を確認する前に、カレンダーを選択してください。 | Meet／Teamsの利用可否の確認前 |
| Microsoft Teams meeting | Microsoft Teams会議 | 予定のオンライン会議の参加先 |
| Repeat frequency / repeat interval | 繰り返し周期 / 繰り返し間隔 | 周期は日・週・月・年、間隔は1〜99の数値。繰り返しは「2日ごと」「2週間ごと」「2ヶ月ごと」。「2週間ごと」は周期が週、間隔が2 |
| choose a valid repeat frequency | 正しい繰り返し周期を選択してください | 周期値の入力検証 |
| invalid series confirmation | 繰り返し予定の日付リセットの確認内容が正しくありません | 個別変更した日付のリセット確認欄の値を検証。日時の検証と区別。同じ表記を確認案内・操作名にも適用 |
| Calendar OAuth is not configured | カレンダーのOAuth認証が設定されていません | Gmail／OutlookのOAuth基盤の未設定。CalDAVなどの認証と区別 |
| Could not load cached calendar events. | キャッシュされた予定を読み込めませんでした。 | 接続先から取得したローカルキャッシュの読込失敗。利用者による保存と区別 |
| invalid Teams details setting | Teamsの会議情報を削除する設定が正しくありません | 置き換え時に元のTeams参加情報を説明から除く設定の検証。リンク生成と区別 |
| enter valid guest email addresses | 参加者の名前またはメールアドレスを確認してください | 不正なアドレス・表示名の長さ超過で共用（I18N-026） |
| Calendar is busy / write access could not be verified | カレンダーで別の処理を実行中です / カレンダーの書き込み権限を確認できませんでした | 処理競合／権限の確認不能。空き状況・権限不足と区別 |
| Meeting request / draft / setting / link not ready | オンライン会議のリクエスト / 会議の作成途中のデータ / 会議の設定 / リンクの準備ができていません | Meet／Teamsの準備要求は招待メールと区別。作成途中データ・設定値・リンク未準備と失敗を区別 |
| Cancelled event / configuration changed | 取り消された予定 / カレンダーの設定が変更されました | 予定の取消／設定変更。操作のキャンセルと区別し、対象に応じ作成画面または予定を開き直す |
| Could not show meeting availability. / Invalid meeting availability request. | オンライン会議の利用可否を表示できませんでした。 / オンライン会議の利用可否を確認するリクエストが正しくありません。 | Meet／Teamsの利用可否の表示失敗／要求不正 |

### 招待・返答・回答・通知

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Calendar response / Incoming guest response / Mail reply | 返答 / 回答 / 返信 | 本人の意思・操作・送信・状態／他の参加者の意思・状態・受信処理／通常メール。Answer・Response・Replyは方向と用途で判断 |
| Event / Invitation / Invitation response / Cancelled event | 予定 / 招待 / 招待への回答 / 取り消された予定 | メールの予定カード種別。Invitation responseはiCalendarのMETHOD:REPLYで方向を問わず通常・スレッド表示で共用。送信済み画面は実表示未確認 |
| Outgoing invitation response | この招待への回答：参加します。 / この招待への回答：欠席します。 / この招待への回答：未定です。 | 主催者に参加者の意思を伝える送信メール本文。本人の操作・送信状態は「返答」 |
| Awaiting response / Reply / Not answered | 返答待ち / 要返答 / 未返答 | 本人の返答待ちの通常表示／短い表示（通常メールの返信と区別）／本人の返答欄が未入力 |
| Reply queued / Response saved / Response submitted / Response not confirmed | 返答の送信待ち / 返答を保存しました / 返答を送信しました / 返答の結果を確認できませんでした | メールの送信待ち／保存確認済み／プロバイダーで処理中の場合を含む提出済み／結果未確認 |
| Invitation/update / Guest cancellation | 招待・変更通知 / 予定の取消通知 | 送信する通知の種類。送信待ちメール・返答操作の取り消しと区別 |
| Delivery queued / sending / sent / failed / uncertain / canceled | 送信待ち / 送信中 / 送信済み / 送信失敗 / 送信結果不明 / 送信中止 | 送信済みは送信サーバーの受理。宛先での受信とは別。結果不明は失敗未確定で、再送で重複し得る |
| Guest reply processing | 参加者の回答の確認・反映・再試行 | 受信側の送信者認証・出欠の反映・受信メールの保持を区別。再試行は確認・反映の処理 |
| Move undone / Move not undone / Guest notifications are being delivered | 予定の移動を元に戻しました / 予定の移動を元に戻せませんでした / 参加者への通知を送信中です。 | 予定の移動・取り消しと参加者への通知は別段階。通知の完了を示さない |
| Accept (invitation response) | 参加 | |
| Decline / Reject (invitation response) | 欠席 | |
| Maybe (invitation response) | 未定 | |
| Optional (calendar attendee) | 参加は任意 | |
| Accepted / declined / tentative / awaiting / delegated | 参加 / 不参加 / 未定 / 未回答 / 代理を指定 | 他の参加者の回答・状態。人数は「人」、主催者は参加側。「未定」は空き状況の「仮の予定」と区別 |
| Invitation / cancellation email | 予定への招待：{summary} / 取り消し：{summary} | 件名・本文で共用。予定全体の取消・招待対象からの除外を含む |
| Empty event title in outgoing calendar email | 予定 | 招待・取消・転送・回答メールへの挿入用。予定カードの代替名とは別 |
| Add to calendar / Update in calendar / Remove from calendar | カレンダーに追加 / カレンダーの予定を更新 / カレンダーから削除 | 招待メールの操作。削除は取消通知に対応する既存予定が対象 |

### 購読・同期対象・インポート

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Subscription | 購読 | 読み取り専用のカレンダーフィード。アカウントの購読と区別 |
| Subscriptions (calendar list) | 購読カレンダー | 購読フィード一覧の見出し |
| Remove subscription (calendar) | 購読を解除 | Goferでの購読のみ解除。配信元のカレンダーは残る |
| Refresh (calendar subscription interval) | 更新間隔 | 購読フィードの定期取得。即時更新と区別 |
| Calendar address (subscription) | カレンダーのURL | 外部購読フィードのURL入力 |
| Stop syncing (calendar) | カレンダーの同期を停止 | 同期対象から外す操作。接続先のカレンダーは残る |
| Delete calendar / Remove from your list | カレンダーを削除 / カレンダーを一覧から削除 | 接続先で予定ごと削除／共有Googleカレンダーをアカウントの一覧から外す |
| Save subscription / Reading the calendar | 購読設定を保存 / カレンダーを読み込んでいます… | 設定保存／フィード取得と確認。URLを変えない編集では取得しない場合あり |
| Calendar source selection | 同期対象のカレンダーの選択 | 検出／選択の保存／実際の同期を区別 |
| Forwarded invitation by email / calendar sync selection error | このアカウントから送信します。 / カレンダーの同期設定を確認してください | 招待メールを送信待ちに登録／選択保存後の予約失敗・通信エラーも含む同期設定案内（I18N-084） |
| Selected calendars | 同期するカレンダー | 同期対象の選択。表示対象と区別 |
| Waiting for first refresh / Calendar sync pending | 初回同期待ち / カレンダーの同期待ち | 完了情報なし。準備・同期の開始を保証しない。初期画面とJavaScriptで同期中・完了・失敗と区別 |
| Refreshing calendars / Calendar synchronized / Calendar sync needs attention | カレンダーを同期中 / カレンダーの同期が完了しました / カレンダーの同期を確認してください | 予定データの同期状態。検出一覧の更新と区別 |
| Refreshing… (shared status) | 更新中… | カレンダー一覧の検出更新・メールの処理一覧で共用 |
| None of the calendar's events could be read. | カレンダーの予定を1件も読み込めませんでした。 | 予定があるフィードで読み取り成功が0件。予定なしと区別 |
| The calendar's server refused to send it. | カレンダーのサーバーが送信を拒否しました。非公開キーなど、URLに必要な情報がすべて含まれているか確認してください。 | 購読フィードの認証・アクセス拒否。非公開キーはURLに含まれる場合の例 |
| Calendar is busy | カレンダーで別の処理を実行中です。 | 別のカレンダー処理によるロック |
| Calendar write access could not be verified | このアカウントのカレンダーへの書き込み権限を確認できません。 | 予定作成時の書き込み権限確認。認証情報の利用不可も含み、読み取り権限は断定しない |
| Calendar no longer synced | このカレンダーは現在同期されていません。ページを更新してください。 | 同期対象なし・入出力中の状態変更で共用（I18N-088） |
| Import events / Create calendar | 予定をインポート / カレンダーを作成 | 既存のカレンダーに取込／新規作成後に取込。同じUIDの既存予定は維持 |
| Preparing / Signing in / Creating / Adding events / Imported | 準備中… / カレンダーにサインインしています… / カレンダーを作成しています… / カレンダーに予定を追加しています… / 予定をインポートしました | 取込段階。サインイン表示は要求から進捗開始までで、ファイル受信・解析も含み得る。件で数え、単複両キーを維持 |
| Discover calendars | カレンダーを探す | 接続した外部アカウントで利用可能なカレンダーの検出 |
| Refresh calendars (event synchronization) | カレンダーを同期 | 接続先との予定データの同期 |
| Refresh calendars (account settings discovery) | カレンダー一覧を更新 | 接続先で利用可能なカレンダーの一覧を再検出 |

## 同期・接続・アカウント

### アカウントとサービスの設定・検出

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Account (mail provider connection) | アカウント | 接続したサービス・認証情報 |
| Gofer user account | ユーザーアカウント | Goferへのサインイン。曖昧な場合は「ユーザー」を付ける |
| Add Email / Add email | メール機能を追加 | 既存アカウントへのメール機能追加 |
| Incoming Mail / Sending Mail | 受信設定 / 送信設定 | 接続設定の見出し。IMAP／SMTP |
| Check the connection | 接続を確認 | ウィザードの補足。テスト実行と区別 |
| Choose calendars or contacts (DAV service) | カレンダーまたはアドレス帳を選択してください。 | DAVのサービス選択 |
| invalid form | フォームデータが無効です | フォーム解析の共用エラー。`server.error.invalid_form_data` と統一 |
| Unable to read / Could not read ... request | ～のリクエストを確認できませんでした | フォームなどから受け取った操作リクエストの解析失敗。操作自体の失敗や、実データ・ファイルの読み取り失敗とは区別 |
| mailbox OAuth is not configured / mailbox OAuth is unavailable / unsupported oauth provider | メールアカウントのOAuthが設定されていません / メールアカウントのOAuthを利用できません / 対応していないOAuthプロバイダーです | 未設定／利用不可／非対応。メール以外のアドレス帳・カレンダーも共用 |

OAuthのauthorization・consentは、利用者向けの接続案内では「アクセス許可」を基本とし、技術的な認可情報や処理とは区別する。

OAuthはサインイン、アクセス許可、認可情報の保存、情報更新、同期開始を区別。保存・更新失敗は再接続、同期開始失敗は同期の再試行。具体的な操作名があれば「再試行」を重ねない。アドレス帳の権限は「アドレス帳へのアクセス」。

移行後の「!」は認証情報不足に対応する項目。必須入力や無効な欄・サービスと区別する。メール設定はテストを省略して保存可。認証情報の保存、同期設定の復帰、同期成功を分ける（I18N-079・080）。

STARTTLSは暗号化の確立とその後の応答確認。OAuth2は公開設定での対応、サーバーの応答での対応通知、認証成功を区別。自動検出と認証を含むテスト成功は別。

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Google auth is not configured / Google OAuth is not configured | Google認証が設定されていません / Google OAuthが設定されていません | 認証／OAuthの基盤未設定 |
| Microsoft OAuth is not configured | Microsoft OAuthが設定されていません | Microsoft OAuthの未設定。 |
| Shows events from the selected provider calendars. | 接続したサービスのカレンダーから、選択したカレンダーの予定を表示します。 | Gofer側で選択したカレンダーの予定を表示する。 |
| Syncs provider contacts into Gofer. | 接続したサービスの連絡先をGoferに同期します。 | 接続したサービスからGoferへの同期。アドレス帳サービスの未設定と同期に使っていない状態は別 |
| Calendar not configured. | カレンダーは設定されていません。 | カレンダーサービスの未設定 |
| Account created / Email added | アカウントを追加しました。 / メール機能を追加しました。 | 新規アカウント／既存へのメール追加。次にアドレス帳・カレンダーを設定可。メール設定変更はメールデータの変更と別 |
| webmail account is not available | 一般ユーザーのアカウントを利用できません | Gofer一般ユーザーの共用エラー。接続先メールアカウントと区別 |

アドレス帳一覧の取得失敗には接続前の設定・認証情報の失敗も含む。共用のアカウント設定変更エラーは操作の再試行を案内。

Gofer Syncの対象は移動前に無効化が必要。全同期先への保存完了を断定しない。アドレス帳／カレンダー専用アカウントはメールを後から追加可。連結時の固定空白を確認。

### 接続経路・通信設定

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Client ID | クライアントID | OAuth・外部サービスの設定欄 |
| Client Secret | クライアントシークレット | |
| Redirect URI | リダイレクトURI | 接続先に設定するコールバック。URI自体は原形維持 |
| Access Token | アクセストークン | |
| Refresh Token | リフレッシュトークン | |
| IMAP Host | IMAPホスト | IMAP受信設定 |
| SMTP Host | SMTPホスト | SMTP送信設定 |
| Connect through proxy / Connection route | 接続経路 | 既定経路・直接接続・登録プロキシの選択 |
| Connect through a proxy | プロキシを経由して接続 | プロキシ接続を有効にするスイッチのアクセシブル名 |
| Encryption | 暗号化方式 | TLS・STARTTLS・暗号化なしなどの通信方式 |
| Connection test / Test | 接続テスト | サーバー・アカウントの接続確認。WebhookではMicrosoftから通知URLへの到達性を購読の作成で確認 |
| STARTTLS | STARTTLS | プロトコルのコマンド・モード。大小文字を維持 |
| Reverse Proxy | リバースプロキシ | Goferの前段のプロキシ |
| Rate Limit | レート制限 | |
| Endpoint | エンドポイント | プロトコル・サービスの接続先。URI・ホスト値は原形維持 |
| No proxies are saved yet. / Saved. The account is reconnecting. | 保存済みのプロキシはありません。 / 保存しました。アカウントを再接続しています。 | 接続経路のプロキシ設定。保存と再接続開始は別。実際の開始は未確認 |

JMAPテストは候補探索と指定セッションURLの両方で「JMAPサーバーへの接続とサインインを確認します。」。検出URLの入力と保存は別。非暗号化の例外はプロトコル・ホスト・ポートの組合せ。

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Personal outbound proxies | 自分の外部接続用プロキシ | 自分のアカウントのみ。追加は管理者が禁止可。管理者が承認したローカルプロキシ以外は公開アドレスが必要 |
| JMAP session URL is required | JMAPセッションURLが必要です | セッションURLの必須入力。通常のホストと区別 |
| Leave blank to use the email address. | 空欄の場合はメールアドレスを使用します。 | JMAPユーザー名の入力欄 |

### 接続テスト

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Test again | 再テスト | |
| Add anyway / Create anyway / Save anyway | 追加を続行 / 作成を続行 / 保存を続行 | テスト失敗後も追加／作成／保存を行う操作。エラーや警告を越えて進むときは文脈に応じ「続行」 |
| Skip test | 接続テストを省略 | テスト結果を待たずに進む操作。失敗後の続行とは別 |
| Test and save / Test and create | 接続テストと保存 / 接続テストと追加 | 接続ウィザードの工程名。「接続テストと追加」はアカウントの新規作成と既存アカウントへのメール機能追加で共用。確認が必要ならテスト後の保存・追加を自動としない |
| IMAP capability probe succeeded. / SMTP EHLO probe succeeded. | IMAPサーバーの応答を確認しました。 / SMTPサーバーの応答を確認しました。 | 自動検出でのCAPABILITY／EHLO応答。認証や送受信を含むテストの成功と区別 |
| Connection successful / Connection failed | 接続に成功しました / 接続に失敗しました | 接続テストの成功／失敗。自動検出での応答確認とは別 |
| Test could not be completed / No result returned | 接続テストを完了できませんでした / 接続テストの結果を取得できませんでした | 結果全体を取得不能／対象サービスのみ結果なし |
| Could not test the connection. / Testing connection… | 接続テストを実行できませんでした。 / 接続テスト中… | テスト要求失敗／実行中 |
| Gmail API mail access / Microsoft Graph mail | Gmail APIによるメールアクセス / Microsoft Graphによるメールアクセス | 接続確認の対象名。成功通知は別 |
| Gmail API mail access successful | Gmail APIによるメールアクセスに成功しました | Gmail APIでのアクセス確認。実際の送受信とは別 |
| Microsoft Graph mail access successful | Microsoft Graphによるメールアクセスに成功しました | Microsoft Graphでのアクセス確認。実際の送受信とは別 |
| Checking incoming mail access… / Checking outgoing mail delivery… | 受信サーバーへの接続を確認中… / 送信サーバーへの接続を確認中… | IMAP／SMTPの接続・認証確認中。実際の送受信・配送完了とは別 |
| Connection test incomplete / no service result | もう一度試すか、アカウントの認証情報を確認してください / サービスへの接続確認の結果が返ってきません | 結果全体なし／特定サービス結果なし。テスト成功と設定保存成功は別 |
| Test typed / saved settings | 入力した設定で両方のサーバーにサインインします。保存するまでは変更されません。 / 入力した設定でJMAPサーバーを探してサインインします。保存するまでは変更されません。 / このアカウントの接続を確認します。保存するまでは変更されません。 | IMAP・JMAPのパスワード認証は編集中の設定、Gmail・Outlook等は保存済みの接続 |

接続テストが成功しても確認操作が必要なら、追加・作成・保存が自動で実行されるように書かない。

### 送信経路

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Send through | 送信方法 | 差出人情報ごとの送信経路 |
| Another SMTP server | 別のSMTPサーバーを使用 | 差出人情報専用のSMTP。アカウントの送信サーバーと区別 |
| Saved; type to replace | 保存済み。変更する場合は入力してください。 | 保存済みの差出人SMTPパスワード入力欄 |
| enter the SMTP server | SMTPサーバーを指定してください | SMTPホストの空欄・独自SMTPの未指定 |
| server host is required | サーバーのホストを指定してください | 接続・セキュリティで共用する必須検証 |

Gmail／Outlookの標準送信と手動の差出人用SMTPは別。独自SMTPはGmailのみ可。接続設定の説明ではアカウントの標準送信を示す。OAuthのメールアドレス・接続方法の変更には再度のアクセス許可。

独自SMTPでも送信済みへのコピーは別処理。SMTPテストは接続・認証の確認。JMAPのドメイン単位の送信許可はそのドメイン内（I18N-078・015）。

### Outlookの通知

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Not working | 動作異常 | Webhook購読の失敗。初回設定時も含む |
| Working | 正常に動作中 | 必要なWebhook購読が稼働中 |
| Starting | 準備中 | Webhook購読設定の準備待ち |
| Why webhook notifications aren't working | Webhook通知が動作していない理由 | 稼働失敗の理由を示す操作のアクセシブル名 |
| Why webhook notifications are unavailable | Webhook通知を利用できない理由 | 設定利用不可の理由を示す操作のアクセシブル名 |
| Scheduled checks | 定期確認 | OutlookのWebhookを使わない通知方法 |
| Webhook notifications | Webhook通知 | Outlookの通知方法 |

### アカウントの削除

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Starting… | 処理中… | アカウントの削除要求を送信中 |
| Deleting account… / Deleting… / Deleting | アカウントを削除中… / 削除中… / 削除中 | 受付後の非同期削除。通知／処理中／状態表示 |
| Account deleted / Could not delete account | アカウントを削除しました / アカウントを削除できませんでした | 完了確認／削除要求の失敗。受付と完了を区別 |
| Removing {email} / removed from Gofer | {email}を削除中です。このページを離れても削除処理はバックグラウンドで継続します。 / {email}とそのローカルデータをGoferから削除しました。 | 接続アカウントの削除受付後／完了確認後。ユーザー自体・サービス無効化・接続先のデータ削除と区別（I18N-070・071） |
| Account cleanup busy / cleanup failed | アカウントの削除処理が混み合っています。削除を再試行してください / アカウントの削除に伴うクリーンアップに失敗しました：{detail} | 削除処理の同時実行上限／削除中アカウントの後処理失敗。詳細は既知なら翻訳し未知なら原文 |

### メール同期とIDLE

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Sync / synchronization | 同期 / 同期処理 | |
| Sync interval / Sync Frequency | 同期間隔 | 同期・定期確認の間隔表示は「5分間隔」「1時間間隔」など |
| Polling | 定期確認 / 定期的な確認 / 定期的に確認する / ポーリング | 機能名・設定項目名／説明文中の名詞／説明文中の動作／技術診断・技術的な説明 |
| Account Sync Mode | アカウントの同期方式 | アカウント単位の同期方法・対象。同期間隔と区別 |
| Real-time | リアルタイム | IMAP IDLEのフォルダー同期 |
| IMAP IDLE / IDLE folders | IMAP IDLE / IDLE監視対象のフォルダー | IMAPの技術名。一般の待機状態と区別 |
| Polled folders | 定期確認するフォルダー | IDLE監視を除いた定期確認の対象 |
| Sync complete / Mail synced / Mail sync partly finished | 同期が終了しました / メールの同期が完了しました / メールの同期に問題が発生し、終了しました | 総数を持たないモードの終了／正常完了／部分失敗 |
| Mail sync cancellation requested. / Stopping the foreground sync... / Cancelled | メール同期の中止要求を受け付けました。 / 実行中の同期を中止しています… / 中止済み | 中止要求受付／前面処理の停止中／個別状態。受付と完了は別 |
| Skipped / {count} already running. | スキップ済み / {count}アカウントの処理をスキップしました。 | 進捗・通知で理由を限定しないスキップ表示／アカウント数（I18N-030） |
| save idle folders failed / restart idle watchers failed | IDLE監視対象のフォルダー設定を保存できませんでした / 設定は保存されましたが、IDLE監視を再開できませんでした | フォルダー設定の保存失敗／保存後の再開用アカウントの取得失敗。前者でも間隔だけ先に保存され得る |
| Manual sync: mail | すべてのアカウントを手動同期 / 選択したアカウントを手動同期 / {account}を手動同期 / すべてのメールを手動同期 | 一括（サイドバーの全アカウント操作「Force sync, including IDLE folders.」）／個別／アカウント名付き／メール全体。手動同期はIDLE対象も含む。定期同期と区別 |
| Manual sync: address books / calendars | すべてのアドレス帳を手動同期 / すべてのカレンダーを手動同期 / 選択したアカウント内のアドレス帳を手動同期 / 選択したアカウント内のカレンダーを手動同期 | アドレス帳・カレンダーの一括／アカウント単位の個別操作。1アカウントに複数含む場合あり |
| Regular sync | 通常の同期 | 通常のメール同期。Gmailの修復・全再同期と区別 |
| Repair and Full Resync | 修復と全再同期 | Gmailの修復・全再同期。全メールの再取得を断定しない |
| too many accounts | アカウント数の上限を超えています | 同期設定の更新対象が256超の場合など。Gofer全体の登録上限と区別 |
| account saved; synchronization could not be started / restarted | アカウントは保存されましたが、同期を開始できませんでした / アカウントは保存されましたが、同期を再開できませんでした | 設定は保存済み。同期・ワーカーの開始／再開・設定反映の失敗と区別 |
| Cancel / Cancelling mail sync / Cancelling Gmail repair / Cancelling... / Sync cancelled | 中止 / メールの同期を中止しています / Gmailの修復を中止しています / 中止処理中… / 同期を中止しました | メール同期・Gmail修復の中止要求／処理中／中止完了。共用のCancelと区別 |
| Could not cancel sync | 同期の中止要求の結果を確認できませんでした | 通信例外でも要求到達の可能性あり。失敗と結果未確認を区別（I18N-029） |
| Mail sync already running / Mail sync is already running / Another sync is already running. | メールの同期を実行中です / メールの同期を実行中です / 別の同期を実行中です。 | 同期実行中／別同期との競合 |
| Sync finished / Sync finished with issues / Sync cancelled / Sync could not start | 同期が終了しました / 同期に問題が発生し、終了しました / 同期を中止しました / 同期を開始できませんでした | 通常終了／問題を伴う終了／中止／開始失敗。問題付き終了は全成功・利用者による中止と区別 |
| {count} cancelled. / failed. / did not finish. | {count}アカウントの処理が中止されました。 / {count}アカウントの処理に失敗しました。 / {count}アカウントの処理が完了しませんでした。 | 通常のメール同期・Gmail修復／全再同期でアカウント単位。中止・失敗・スキップは完了集計の内訳。未完了は総数との差 |

同期進捗の情報がない場合と、対象アカウントがない場合を区別。メールボックスとアカウントも区別。通常同期とGmail修復で共用する結果通知の追記は両方に通じる表現とし、処理別の本文と区別。

### メールの処理・実行待ち・再試行

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Background mail work | バックグラウンドメール処理 | 保持されているメール処理の見出し |
| Mail operations / Mail operation | メールの処理 | 設定見出し・種別の既定名・通知・エラー・状態取得・一覧で共用。一般の利用者の操作と区別 |
| Regroup / Regroup existing mail | 再構築 / 既存メールのスレッドを再構築 | 設定画面の操作ボタン・見出し。 |
| Mail operation queued / Could not retry mail operation / failed to get mail operation status / Loading mail operations... | メールの処理を実行待ちに登録しました / メールの処理を再試行できませんでした / メールの処理状況を取得できませんでした / メールの処理一覧を読み込み中… | 既存の「メールの処理」方針を通知・エラー・状態取得・一覧に適用する。 |
| Attempt count / Next try | 実行回数 / 次回実行日時 | メールの処理の利用者向け表示。次回は初回実行待ちも含む。失敗後の再試行に限定された日時は「次回再試行日時」 |
| Retry now | 今すぐ再試行 | 失敗した処理を再試行待ちに登録 |
| Reconcile now | 処理結果を確認 | 接続先で結果不明の既存処理を確認し、必要なら保存等を続ける。読み取り専用・通常同期・単純再試行・再送・Gmail修復とは別 |
| Sent copy | 送信済みメールの保存 | 送信後の送信済みフォルダーへの保存。送信とは別 |
| Undo in Gofer | Gofer内で取り消す | Goferに保留中のローカル変更を取り消す。接続先での取り消しは保証しない。取消処理自体を元に戻せない確認文は「この処理は元に戻せません」。表示が変更前に戻るとは限らない場合はその条件を示す |
| Queued (sync target) | 順番待ち | 同期対象の順番待ち |
| Queued (background operation) | 実行待ち | バックグラウンドのメール処理の実行待ち |
| Queued (operation details) | 登録日時 | 処理が登録された時刻。状態表示と区別 |
| Queued (outgoing mail) | 送信待ち | 送信メールの状態表示 |
| Waiting | 待機中 | 処理の文脈に応じた待機状態 |
| Retry / Run again / Resume / Continue | 再試行 / 再実行 / 再開 / 続行 | 失敗した処理をもう一度試みる／ルールや機能を改めて実行／中断・一時停止した処理を途中から続ける／操作手順や処理を先へ進める。英語だけで機械的に決めず、実装・状態・表示用途で判断 |
| Try Again | アカウント設定に戻る | `settings.account.try_again` はアカウント設定に戻る。画面遷移の場合は行き先を示す |
| Gofer is trying them again now. | Goferが再試行を受け付けました。 | 再試行登録とワーカー通知後。接続先での実行開始・成功は未確定。一括再試行見出しも受付・登録（I18N-027） |
| {count} operation(s) currently retained locally | ローカルに保持されている処理一覧：{count}項目 | ローカルに保持するグループ数＋単独処理数。要確認項目・再試行可能な個別処理・対象メールの数と区別（I18N-028） |
| Not scheduled | 日時未設定 | 設定されていない日時の共用表示。再試行時刻に限定しない |
| Updates as work changes | 処理状況に応じて自動更新 | 状態変化に応じた処理一覧の更新 |
| Conversation regroup / Regroup | スレッドの再構築 / 再構築 | 件名で既存のスレッドを統合・分割。再取得や再同期とは別。ボタンの短い「再構築」と対象付きの見出しを使い分け |
| Conversations regrouped / Regrouping stopped / Regrouping conversations… | スレッドを再構築しました / スレッドの再構築が中断されました / スレッドを再構築中… | 完了／中断／進行中。確認件数はメール数で変更数とは限らない |

## インポート・エクスポート・移行

### ユーザー設定・プロフィール

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Profile (personal information) | プロフィール | 個人情報 |
| Profile (Gofer user account) | ユーザーアカウント | Goferへのサインイン用 |
| Profile / Profile file (environment migration) | ユーザー設定 / ユーザー設定ファイル | 環境移行データ。設定・アカウント・署名・メールルール・連絡先を含む。パスワード・サインイン情報・メール本体は対象外。必要に応じて内訳を説明 |
| Profile picture | プロフィール画像 | |
| Preferences | 設定 | 環境移行データ内 |
| Keep both / Replace / Replace settings | 両方を残す / 置き換える / 設定を置き換える | 併存／連絡先の置き換え／アカウント設定の置き換え。「両方を残す」と「スキップ」は連絡先とメールルールの競合時に共用。同一アドレスの連絡先は併存不可。設定置き換え時は認証情報・既存メールの保持条件を確認し、取込完了を認証・接続完了と区別 |
| Skip (import) | スキップ | 取込項目の除外。項目の種類を限定せず、接続テストのスキップとは区別 |
| In Gofer, same email / In Gofer, same name | Gofer内の同一メールアドレス / Gofer内の同じ名前 | 既存の連絡先をメールアドレス／名前で照合 |
| In the profile (contact conflict) | インポート元のデータ | 連絡先比較のインポート側 |
| Already connected / Needs reconnecting | 接続済み / 再接続が必要 | インポート時のアカウント接続状態 |
| Not available here | この環境では利用不可 | このGofer環境で接続先へのサインインが利用不可 |
| Go to Accounts | アカウント設定を開く | 取込後にアカウント設定へ移動 |

プレビューの件数はファイル内の連絡先・署名・メールルール。結果では連絡先の追加・置き換え・スキップと署名の追加を分ける。署名一覧は先頭4件に「ほか{count}件」を連結。

### 取込・移行・エクスポート

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Import / Export | インポート / エクスポート | メール・ルール・環境移行データの操作 |
| Imports / Exports | インポート一覧 / エクスポート一覧 | メールのジョブ一覧見出し。操作名と区別 |
| Start import / Start export | インポートを開始 / エクスポートを開始 | |
| Upload and review / Review import | アップロードして内容を確認 / インポート内容を確認 | アップロード／確認。開始・完了と区別 |
| Into account / Where the messages go | インポート先のアカウント / インポート先フォルダー | 移行先のアカウント／フォルダー。アカウント間移行の移行元・移行先とメールファイルのインポート先を区別 |
| Don't import | インポートしない | 選択したメールのインポート元を除外 |
| Copy or move | コピーまたは移動 | アカウント間でのメール操作・モード |
| Folders and where they go | 移行元と移行先 | コピー／移動先のフォルダー割り当て見出し |
| Transfers (job list) / Could not list transfers | コピー・移動一覧 / コピー・移動の一覧を取得できませんでした | アカウント間移行のジョブ一覧／取得失敗 |
| Transfer (between accounts) | コピー・移動 / 移行 | アカウント間のコピー・移動。メールの「転送」と区別 |
| Move and delete / Move and delete permanently | 移動後に元のメールを完全削除 | アカウント間移動。移動先への保存後、元メールをゴミ箱に残さず削除。通常移動は原則ゴミ箱へ |

コピー・インポート・失敗・重複のメールは「通」。重複は移行先フォルダーのMessage-ID（処理中に保存したIDも含む）で判定し、移動時は保存済みとして元メールを削除する場合がある。一覧「重複メール：{count}通」、通知「移行先に同じメールが{count}通ありました。」。

コピーは元を保持。通常移動は移行先への保存後に元をゴミ箱へ。完全削除付きではゴミ箱に残さない。進捗のフォルダー名は移行元で、対象は「内のメール」。中止時のコピー済み件数は新規分のみ。開始時の対象数と実際の成功数の差はI18N-067参照。

要求中は「中止処理中…」、中止済みは「コピーを中止しました／移動を中止しました」。再開可能なエラーは「メールのコピーを完了できませんでした／メールの移動を完了できませんでした」。

「メールファイル{count}件」は独立したインポート元名・ZIP内フォルダー名の後。「インポート元{count}件」の単位はmbox・eml群・ZIP内フォルダーなど。物理フォルダー数と区別し、`transfer.import.summary` との連結も確認。

一覧取得失敗は「エクスポート一覧を取得できませんでした」、ダウンロード時のジョブ情報は「エクスポート情報を読み込めませんでした」、利用不可は「メールのエクスポートを利用できません」。一覧取得エラーはアカウント一覧でも共用（I18N-036）。

「エクスポート済み：{count}通」「エクスポート失敗：{count}通」は書き出し成功・個別失敗。本文未保存による除外は別。「{count}通」は独立表示と連結に共用。エクスポートの中止後は「中止済み」、エクスポート・インポート・コピー／移動の共用開始状態は「開始中…」、ダイアログの取得中は「読み込み中…」。

## 設定・外観・通知

### 設定と画面配置

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Settings | 設定 | |
| Appearance | 外観 | |
| Regional | 地域設定 | 言語・日時形式・タイムゾーンの設定 |
| Infinite scroll | スクロールで自動読み込み | メール一覧のスクロール方式の一般名。選択肢の短称は「自動読み込み」 |
| Pagination | ページ送り | |
| Reading pane | メール閲覧領域 | |
| No reading pane / Infinite scroll | 分割なし / 自動読み込み | 画面配置／スクロール方式の短い選択肢。一般名称は「メール閲覧領域」「スクロールで自動読み込み」 |
| Translation request is too large | 翻訳リクエストがサイズ制限を超えています | 翻訳要求のサイズ制限。メール本文のサイズと区別 |
| Translate action / translation service | メール本文の表示領域に翻訳ボタンを表示 / GoogleのWeb翻訳サービス | 操作の位置を本文の右横・内部に限定しない。利用者向けの接続先は「サービス」 |

### テーマ・スタイル・配色

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Theme / style | テーマ / スタイル | テーマの配色／画面全体の表示スタイル |
| Visual Style | 表示スタイル | 画面全体のスタイル選択。テーマの配色・カラーモードと区別 |
| Color Mode | カラーモード | ライト／ダーク |
| Text weight | 文字の太さ | 領域ごとの文字の太さ。書体・サイズと区別 |
| Classic (visual style) | クラシック | |
| Custom (visual style) | カスタム | |
| Express (visual style) | エクスプレス | |
| Minimal (visual style) | ミニマル | |
| Base (theme builder) | ベースモード | カスタムテーマ生成時のライト／ダークの土台 |
| Primary color (theme) | メインカラー | テーマ作成・個別色設定で共用 |
| Secondary color (theme) | サブカラー | テーマ作成・個別色設定で共用 |
| Tint (theme) | 色合い | |
| Focus ring | フォーカス枠 | |
| Amber | アンバー | フォルダー・テーマ |
| Blue | 青 | フォルダー・テーマ・メール作成 |
| Green | 緑 | フォルダー・テーマ・メール作成 |
| Orange | オレンジ | フォルダー・テーマ・メール作成 |
| Pink | ピンク | フォルダー・テーマ・メール作成 |
| Red | 赤 | フォルダー・テーマ・メール作成 |
| Slate | スレートグレー | フォルダー・テーマ。Grayと区別 |
| Teal | 青緑 | フォルダー・テーマ・メール作成 |
| Violet | 紫 | フォルダー・テーマ |
| Indigo | インディゴ | テーマ |
| Gray | グレー | メール作成。Slateと区別 |
| Purple | 紫 | メール作成 |
| Yellow | 黄 | メール作成 |
| choose a valid hex color | 有効なカラーコードを指定してください | 16進数形式のカラーコードの検証。 |
| Loading / saving appearance | 外観設定を読み込み中… / 外観設定を保存できませんでした。もう一度お試しください。 | フォルダー・ビュー・タグの外観。既存確定訳の例。「もう一度お試しください。」は最終統合レビューで見直し、新規の操作エラーには原則「再試行してください。」を使う。 |
| Colors changed | 色の変更：{count}項目 | ライト・ダーク両モードの上書き項目数。同じ色設定でも両モードなら2項目 |
| Invalid appearance / folder appearance | 外観設定が無効です。 | フォルダー・ビュー・タグの共用検証。個別の読込・保存失敗では対象名を付ける |
| Express has no dark mode | エクスプレススタイルではダークモードを利用できません | 表示スタイルとカラーモードの区別 |
| Theme base | ここで選択したモードがすべての外観設定のベースになります。 | カスタムテーマの後続設定の土台になるライト／ダーク |
| Heading font weight | タイトルや件名に使用する見出し用フォントの文字の太さ | フォントの種類ではなく文字の太さを調整する。 |

フォルダーのアイコン色、テーマの配色候補、メール作成色で共用。GrayとSlateは区別。VioletとPurpleは現行どちらも「紫」。同じ選択肢に並ぶ場合は再検討。

### 通知・メールリンク

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Browser tab (notification method) | ブラウザーのタブ | 通知方法の選択肢・有効時の表示で共用 |
| New mail (notification fallback) | 新着メール | 差出人名・アドレスがない通知 |
| Web Push / push subscription | Web Push通知 / プッシュ通知の購読情報 | 通知設定の選択肢と有効時の通知方法。通知の有効化と購読情報の保存は別 |
| Test notification sent / failed | テスト通知を送信しました / テスト通知の送信失敗 | 送信／失敗。端末での受信とは別。送信前の設定保存失敗でも失敗見出しを共用（I18N-032） |
| Invalid color / invalid choice | 無効な設定値 / 選択した設定が無効です | 色の検証／通知の選択値。色設定でアカウントID未取得時に到達するかは未確認 |
| Email links | メールリンク | mailtoリンクの処理設定 |
| Use Gofer | Goferで開く | ブラウザーへの登録要求。ブラウザーの承認・リンクを開いた確認とは別。状態には要求主体のGoferを明示 |
| Email-link registration | メールリンクの登録を要求しました / メールリンクの登録を要求できませんでした | ブラウザーへの要求の成否／ブラウザーでの承認／リンクを開いた確認を区別。通知の共用見出し。状態では「Goferで開く」参照 |

### 共用の設定状態

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Failed / Save failed / Saved / Saving / Saving… / Success | 失敗 / 保存に失敗しました / 保存済み / 保存中 / 保存中… / 成功 | 設定・色・署名で共用する状態 |
| Invalid JSON / invalid settings | JSONの形式が不正です / 選択した設定が無効です | JSONの解析／設定値の検証 |

## 認証・セキュリティ

### サインイン・認証手段

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Sign in / sign out | サインイン / サインアウト | Goferへの認証。接続先では実際の画面が「ログイン」の場合に合わせる |
| Password / app password | パスワード / アプリ用パスワード | プロバイダー独自の名称は原表記を維持 |
| Passkey | パスキー | |
| Authenticator app | 認証アプリ / 2段階認証アプリ | 2つ目の認証手段を明示する場合は後者 |
| TOTP | TOTP | 規格の略称。認証アプリの生成コードは「認証コード」 |
| Two-step verification (2SV) | 2段階認証 | 複数の認証段階。利用者向けの設定では「2段階認証アプリ」も可 |
| Two-factor authentication (2FA) | 2要素認証 | 異なる2種類の要素。技術上の区別が必要な場合 |
| Multi-factor authentication (MFA) | 多要素認証 | 複数種類の要素。技術的な方針・要件 |
| Recovery code | リカバリーコード | セキュリティ設定とサインイン |
| Session | セッション | |
| Credential | 認証情報 | ユーザー名／パスワード・トークン・鍵など、実際の種類に応じて判断 |
| Username | ユーザー名 | Goferのサインイン識別子 |
| Local sign-in | ローカルサインイン | GoferのローカルIDとパスワード／パスキー。ローカル認証の説明・見出し（`security.local.title`、`security.local.identifier`、`security.local.description`） |
| Application sign-in | 外部サービスでのサインイン | 外部IDを使うGoferへのサインイン。メールボックスの接続と区別 |
| Finishing Microsoft sign-in | 最終処理中… | 認証完了後、画面遷移前 |
| Two-factor authenticator app | 2段階認証アプリ | Goferのサインイン・設定で2つ目の認証手段を明示 |
| TOTP code | 認証コード | 2段階認証アプリの生成コード |
| Passphrase | パスワード | 通常のパスワード設定。文脈上の区別があれば残す |
| Add a passkey | パスキーの登録 | サインイン手段として登録 |
| Stable user ID | 固定のユーザーID | 永続的な内部識別子 |
| Mandatory authentication | Goferでのサインインを必須にする | Gofer自体への認証要件 |
| Authenticator credential | 2段階認証情報 | 登録済みの認証要素・秘密情報。コードを生成する認証アプリと区別 |
| Webmail user | Goferの一般ユーザー | Gofer一般ユーザー。接続先のメールアカウント・管理者とは別 |
| Request (password reset) | リクエスト | 管理者に再設定トークンの発行を依頼する操作。「申請」は文脈で判断 |
| Automatic sign-in | 自動サインイン | セッションを作成し、本人が別途サインインせず進む場合 |
| Mailbox ownership | メールボックスの所有権 | Goferユーザーが所有するデータ。管理者の権限とは別 |
| Learn what application sign-in authorizes | 外部サービスでのサインインに伴うアクセス権限を確認 | 許可範囲の説明を開くアクセシブル名。サインイン手順と区別 |
| Sign-in identity connected / disconnected | サインインIDを関連付け / サインインIDの関連付けを解除 | Goferへの外部サインイン手段の関連付け・解除。接続先メールとは別。操作・状態は「接続」「接続済み」「接続を解除」も可 |
| Verify with a passkey | パスキーで本人確認 | 機密操作の追加確認。サインインのやり直しと区別 |
| Passkey extra authentication setting | パスキー認証後の追加認証の設定 | パスキーに続いて認証アプリのコードを求める設定。有効化・無効化で共用。サインイン完了後の処理とは別 |
| Passkey registration / creation / saving | パスキーの登録開始 / パスキーの作成 / パスキーの保存 | 登録開始／端末での作成／作成後の保存 |

### セットアップと認証アプリ

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Token | トークン | セットアップ・再設定・招待・アクセスなどの種類を明示 |
| Setup token | セットアップトークン | 初期設定を開く非公開トークン。招待・パスワード再設定とは別 |
| Authenticator setup key | セットアップキー | TOTP登録用の共有秘密。必要なら「2段階認証アプリのセットアップキー」。Goferのセットアップトークンと区別 |
| Manual authenticator setup key | 手動設定用セットアップキー | QRコードを使わない手動登録の一般名。「手動設定用キー」は画面の短称 |
| Manual setup key | 手動設定用キー | 手動入力画面の短称。認証アプリ用。Goferのセットアップトークンとは別 |
| New authenticator manual setup key | 新しい2段階認証アプリの手動設定用キー | 新規登録用のキーのアクセシブル名 |
| Replacement authenticator manual setup key | 再設定用の2段階認証アプリの手動設定用キー | 置き換え用のキーのアクセシブル名 |
| Verify the new / replacement authenticator | 新しい2段階認証アプリを確認 | 新規／置き換えで共用。登録・置き換え・無効化による認証情報・セッション・コードへの影響を区別 |
| Authenticator repair | 2段階認証アプリの再設定 | 新しいアプリを登録し旧認証情報を無効化。新規設定と区別。「修復」「交換用認証アプリ」は使わない |
| 120-bit | 120bit | |
| Private token | 非公開トークン | 本人・管理者に発行または表示する秘密トークン。招待・セットアップ・再設定を区別 |
| Enrollment invitation revoked | 登録用の招待を無効化 | 管理者による無効化。期限切れと区別 |
| Setup access issued / rotated | セットアップトークンを発行 / セットアップトークンを再発行 | 発行・再発行は初期設定完了と別。利用者向けの `security.event.title.setup_verified` は「セットアップトークンを確認」 |
| Setup token verified / Setup verification failed | セットアップトークンを確認 / セットアップトークンの確認に失敗 | 利用者向けセキュリティイベントの成功／失敗。初期設定完了とは別 |

利用者から見た結果を表し、影響がある場合はセッションの無効化範囲とコードの使い切り条件を明示する。

### リカバリーコード

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Recovery code acknowledgement | リカバリーコードの保存確認 | コードを保存したことを本人が確認 |
| Remaining recovery codes | 未使用のリカバリーコード | 未使用のコード。復旧案内では有効かどうかも明示 |
| Generate recovery codes | リカバリーコードを生成 | コード一式の生成 |
| Save recovery codes | リカバリーコードを保存 | 表示したコードのコピー・印刷・保管 |
| Generate and save recovery codes | リカバリーコードを生成・保存 | 生成と保存の両方を案内する場合 |
| Generate a different batch | リカバリーコードを再生成 | 確認前の一式を生成し直す。有効なコードの追加とは別 |
| Generate new recovery codes | 新しいリカバリーコードを生成 | 確認前の新しい一式を生成。既存コードはまだ有効 |
| Replace old recovery codes | リカバリーコードを置き換える | 保存確認後に新しいコードを有効化し、未使用の旧コードを無効化 |
| Revoke recovery codes / Revoke codes | リカバリーコードを無効にする / コードを無効にする | 未使用コードを無効化する操作 |
| Save the new recovery codes | 新しいリカバリーコードを保存 | 置き換えの確認前に表示済みの新しいコードを保存 |
| Registered passkeys / remaining recovery codes | {count}件登録済み / 残り{count}個 | 登録済みパスキーは件、未使用・未無効化のコードは個。管理者一覧はパスキー件数に続け「リカバリーコード：残り{count}個」 |

### セッション・履歴

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Active / Last active (session) | 有効 / 最終利用日時 | 有効なセッション／最終使用日時。現在のセッションに限定しない |
| Signed in (event / time) | サインイン / サインイン日時 | サインインのイベント／日時欄 |
| Signed out / Session signed out | 終了 / セッションを無効化 | 操作以外のセッション終了も含む共用状態・日時／イベント |
| Sign out all other sessions | このセッション以外はすべてサインアウト | 現在のセッションを残し、他の有効なセッションを終了 |
| Show older (session history) | 過去のセッションを表示 | 古いセッション履歴を開く |
| No other active sessions / other active sessions signed out | 無効化の対象となるセッションはありませんでした。 / 他の有効なセッションを無効にしました。 | 対象0件／無効化の結果。現在のセッションを除く。本人の通常サインアウトとは別 |
| Loading older / no older / no session history | 過去のセッションを読み込み中… / これより前のセッションはありません。 / セッションの履歴はありません。 | 過去分の取得中／追加対象なし／履歴全体が空 |
| Authenticator app / Existing sign-in | 認証アプリ / 既存のサインイン | セッション履歴のサインイン方法。後者は旧形式など方法不明の場合 |
| Legacy assurance | 旧形式の認証 | 履歴の旧形式などの認証状態。サインイン方法とは別 |
| Passkey with PIN or biometrics | PINまたは生体認証を使ったパスキー | 履歴の認証状態 |
| With / without authenticator app | 認証アプリ使用 / 認証アプリ不使用 | 履歴のTOTP使用有無。認証要素数・パスキーのPINや生体認証とは別 |
| Unknown browser or device | 不明なブラウザーまたはデバイス | セッションの利用元が不明 |
| Security activity events / View activity | セキュリティの履歴 / セキュリティの履歴を開く | サインイン・セキュリティイベントの履歴／開く操作。管理者操作履歴と共用のページ移動名は「履歴のページ移動」 |
| Security activity / Security activity completed or failed | セキュリティの履歴 / セキュリティに関する処理の完了・失敗 | 履歴画面／個別のセキュリティ処理の成否 |

## 管理・診断

### 管理者と利用者

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Role | 役割 | 管理者・サービスアカウントに割り当てられた権限のまとまり。フォルダーの役割（割り当て・用途）とは区別する。 |
| Super administrator | 最高管理者 | 全管理権限。サービスアカウントへの割り当て不可。 |
| Security administrator | セキュリティ管理者 | セキュリティ・ポリシー・認証管理。 |
| User administrator | ユーザー管理者 | 一般ユーザー・グループ管理。 |
| Help desk | ヘルプデスク | サインインの再設定・セッションとユーザーの状態管理。 |
| Auditor | 監査担当者 | 情報閲覧・管理者操作履歴のエクスポート。 |
| Operator | 運用担当者 | 診断ページの操作・バックグラウンド処理の管理。 |
| Service account | サービスアカウント | 管理API向けのサインイン不可の専用アカウント。接続先メールアカウントと区別。 |
| Administrator / admin panel | 管理者 / 管理画面 | 人・役割／管理画面 |
| User | ユーザー | Goferアカウントの利用者 |
| Owner (initial setup role) | 所有者 | 初期設定で既存・新規データを所有するGoferユーザー。管理者の権限と区別 |
| Management Owner | 管理者 | 初期設定で作る管理専用のID。データの所有者・一般の管理者と区別 |
| Management account | 管理者アカウント | 管理者自身の管理用アカウント。Gofer一般ユーザーとは別 |
| Management administrator | 管理者 | 管理画面の権限 |
| Management user | 管理用ユーザー | 管理画面のユーザー |
| Webmail user | 一般ユーザー | Goferの一般ユーザー。管理用ID・外部のメールアカウントと区別 |
| Webmail account (admin diagnostic scope) | 一般ユーザー | 診断の選択対象はGoferのユーザーID。外部のメールアカウントと区別 |
| People (admin navigation) | ユーザー管理 | 管理ナビでユーザー・グループ・管理者をまとめる分類。メール検索・フィルターは「送受信者」。外観アイコンは現行「人々」 |
| Administrator-only authentication page | 管理者専用認証ページ | 管理者専用の独立ページ・ナビゲーション先 |
| Gofer Admin | Gofer管理者ページ | 管理者専用の独立した認証ページ |
| Sign in to Admin | 管理者ページにサインイン | 管理者専用ページへのサインイン。 |
| Sign in to Gofer Admin | Gofer管理者ページにサインイン | Gofer管理者ページへのサインイン。 |
| Use webmail sign-in | 一般ユーザーのサインインページへ | 一般ユーザー向け独立ページへの移動。 |
| Sign-in / additional identity verification | サインイン / 追加本人確認 | 通常のサインイン／管理者の追加本人確認 |
| Verify and sign in | 本人確認してサインイン | 本人確認後にサインイン |
| Verify administrator session | 管理者の本人確認 | 管理者本人の追加確認 |
| Administrator access lost / Could not verify administrator access | 管理者権限が失われました / 管理者権限を確認できませんでした | 権限の喪失／アクセス確認失敗。追加本人確認の失敗とは別 |
| Verifying… | 本人確認中… | 管理者の追加本人確認中 |

### ユーザー・グループの管理と認証要件

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Require password change | パスワードの変更を要求 | 管理者から別のGoferユーザーに課す要件。パスワード変更完了とは別 |
| Instance policy / Management policy | システム全体のポリシー / 管理者向けポリシー | 適用範囲の異なる認証方針。利用者の個別要件と区別 |
| Pending (user enrollment) | 登録待ち | ユーザー登録の状態。招待トークンの未発行・有効・期限切れ・無効化とは独立。待機中の処理は「実行待ち」 |
| Idle / Waiting / Pending (processing) | 待機中 / 待機中 / 実行待ち | 診断が動いていない通常状態／待機／実行待ち。待機状態を中止・エラーと区別しサーバー・JavaScriptで統一 |
| Sign out / Sign out everywhere (admin action) | セッションを無効化 / すべてのセッションを無効化 | 管理者が他のユーザーの単一／全セッションを無効化。本人の操作は「サインアウト」 |
| Remove from group / Remove selected | グループから外す / 選択したメンバーを外す | グループの所属のみ解除。アカウントの削除と区別 |
| Remove two-factor requirement / Require two-factor | 2要素認証の必須設定を解除 / 2要素認証を必須にする | 管理者が個別または一括で課す要素要件。パスキー単独で充足する場合あり。解除しても認証情報は残り、全体要件も適用され得る |
| Still to set up two-factor | 2段階認証の設定待ち | 必須の認証設定が未完了 |
| Linked sign-in accounts | 関連付け済みのサインインID | 関連付けた外部サインインID。Goferユーザー・接続先のメールアカウントと区別 |
| Application identity and invitation state | サインインIDと招待の状態 | ユーザー一覧。GoferのサインインIDと招待状態を区別 |
| Never used / Signed in (session count) | 未使用 / 有効なセッション数 | 最終使用日時なし／現在有効なセッションの件数。日時欄では「サインイン日時」 |
| Changed / Will change / Left out | 変更済みのユーザー / 変更対象のユーザー / 対象外のユーザー | 一括操作の結果／プレビュー対象／対象外 |
| Change (user bulk actions) | 一括操作 | 選択したユーザーの操作メニュー |
| Individual two-factor requirement / instance-wide two-step policy | 個別認証要件の2要素認証 / 全体認証方針の2段階認証 | 利用者個別の要素要件／全体方針の認証段階。個別ではパスキー単独で充足する場合あり |
| Change two-factor requirement | 2要素認証の必須設定を変更 | 個々の利用者に対する要素要件の変更 |
| Two-factor sign-in | サインイン時の2段階認証 | 全体方針の認証段階 |
| Two-factor / Still to set up two-factor | 2段階認証 / 2段階認証の設定待ち | 複数の要件を扱う共用表示／未充足者フィルター。個別要件と一律に揃えず、再検討は周辺文言・実機確認と合わせて行う（G105・G489） |

グループ削除では所属のみ解除し、アカウント・メール・サインインを維持。Goferユーザーを削除しても接続先のデータは変わらない。履歴なしの主体は「このユーザーによる管理者操作履歴はありません。」。外部ID未設定は「関連付け済みのサインインIDはありません。」。

一覧の空状態は「現在有効なセッションはありません。」、一括無効化の変更不要理由は「有効なセッションがありません」。変更対象・対象外・変更不要を区別し、所属・有効状態・個別2要素認証・パスワード変更要件を明示。最後の有効な管理者を失う場合は「有効な管理者がいなくなるため操作できません」。

セキュリティ履歴は「イベント{count}件」、絞り込み時は「条件に一致するイベント{count}件」。管理者は「管理者{count}人」、メールアカウントは「アカウント{count}件」、ユーザー削除処理中は「{count}人を削除中」。

### ポリシーの設定と割り当て

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Lock / Unlock | ロック / ロック解除 | ユーザー自身による設定変更を禁止／再び許可する。操作名は「{setting}をロック」「{setting}のロックを解除」。 |
| Not set | 未設定 | 名前付きポリシーでその項目を指定しない。優先順位が下のポリシーや既定のポリシーに設定を委ねる。 |
| Enforce | 強制適用 | 既定のポリシーの値を名前付きポリシーより優先する。ユーザー自身の変更可否を示すロックと区別する。 |
| Assign a policy / Remove a policy assignment | ポリシーの割り当て / 割り当て解除 | ユーザーまたはグループとポリシーの関連付け／解除。ポリシー自体の削除と区別する。 |

### 招待・再設定

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Issue / reissue / revoke an invitation token | 招待トークンを発行 / 再発行 / 無効化 | 新規発行／未使用の旧招待を無効化して再発行／無効化のみ |
| Issue and show token | 招待トークンを発行して表示 | 新規発行と表示 |
| Rotate and show token | 招待トークンを再発行して表示 | 未使用の旧招待を無効化して再発行・表示 |
| Invite as | 招待時の役割 | 招待で指定する役割 |
| Password reset / issue a sign-in reset token | パスワード再設定 / サインイン再設定トークンの発行 | パスワード再設定／そのためのトークン発行 |
| Create / Generate reset token | 再設定トークンを発行 | 再設定用トークンの発行 |
| Password-reset token created | パスワード再設定トークンを発行しました | パスワード再設定のトークン発行結果 |
| Sign-in reset token created | サインイン再設定トークンを発行しました | サインイン再設定のトークン発行結果 |

ユーザー名の入力例では使用可能な記号を「 . _ - 」と示す。実際の検証条件と現行案内の差はI18N-039参照。

### 管理者操作履歴

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Actor / Affected account | 操作者 / 対象アカウント | 管理・セキュリティ履歴の操作者／対象のGoferアカウント |
| Latest administrative changes | 最新の管理者操作履歴 | 管理ダッシュボードの履歴。システム・CLIによる操作も含み得る |
| Save retention | 保存 | 履歴の保存設定ダイアログの確定ボタン |
| Security activity settings | セキュリティの履歴設定 | セキュリティ履歴の保存設定 |
| Administrative action / administration history | 管理者操作 / 管理者操作履歴 | 管理機能の操作・記録。管理者、システム、CLIの処理を含み得る。空状態は「管理者操作の履歴はまだありません。」。セキュリティイベントと区別しページ移動名は「履歴のページ移動」 |
| Administration | 管理者操作 | 履歴のタブ。一般ユーザーの操作と区別 |
| Administrative changes | 管理者操作履歴 | 管理者向け管理機能の操作・記録。管理者本人の操作だけに限定せず、Gofer自身を主体とするシステム処理も含まれる場合がある。 |
| Administration record settings | 管理者操作履歴の設定 | 管理者操作履歴の保存設定。 |
| Changes made to them / Changes they made | このユーザーへの管理者操作 / このユーザーによる管理者操作 | 履歴フィルター。操作の対象ユーザー／操作者 |

専用画面・権限不足・管理者セッションの確認失敗を区別。履歴へのアクセス確認失敗と読み込み失敗も別。両履歴の共用文言で、読み込み失敗は保存設定の取得失敗にも使う（I18N-044）。

### メール接続の制限・プロキシ

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Allowlist | 許可リスト | ホスト・ネットワークの方針。メール接続の通知・エラーで対象を明示するときは「許可リスト」と書く |
| Exception | 例外 | 明示的に承認したセキュリティの例外 |
| Plaintext | 平文 | ネットワークの非暗号化通信 |
| Private network | プライベートネットワーク | 技術説明。利用者向けでは正確な場合に「ローカルネットワーク」 |
| Allowed servers / Mail sync off | サーバー許可リスト / メール同期無効 | メールアカウントへの許可リスト適用状態／同期設定。前者はメールセキュリティのタブ名も兼ねる |
| Mailbox address domains / Email domain | メールアドレスのドメイン | メールボックス自身のドメイン制限／HTTP自動検出の例外対象。送信先ドメインと区別 |
| Apply the lists / Don't apply the lists | 許可リストを適用する / 許可リストから除外 | 選択した一般ユーザーに許可リストを再適用／適用除外。リスト自体は保持し、接続のセキュリティの例外による制限は引き続き適用 |
| Allowed / Refused | 許可 / 拒否 | Gmail・Outlookへの接続設定の状態。許可・取り消しの操作と区別 |
| Outbound proxies | 外部接続用プロキシ | Goferから外部への接続用。Goferへのリバースプロキシとは別 |
| Make it for everyone / Limit to chosen people | すべての一般ユーザーに許可 / 選択したユーザーのみ許可 | 管理者が登録したプロキシの利用対象を指定 |
| Use as the default proxy | 既定のプロキシとして使用 | 既定の接続経路として指定。利用対象の指定とは別 |
| HTTP discovery | HTTPによる自動検出 | HTTPSの検出元がすべて失敗した後、指定ドメインでHTTP自動検出を許可。非暗号化通信と別の例外 |
| Plaintext transport / Plaintext mail transport | 暗号化されていない通信 / 暗号化されていないメール通信 | 指定のHTTP・IMAP・SMTP接続先でTLSなしの通信を許可。HTTP自動検出・プライベート接続先とは別 |
| Private target / Private discovery or mail target | プライベート接続先 / 自動検出・メール接続のプライベート接続先 | 非公開の接続先。プライベートIP・ループバック・リンクローカル等。プロキシ接続先も対象 |
| Security exceptions | セキュリティの例外 | 通常は禁止されている通信・接続を管理者が指定条件で許可。HTTP自動検出・非暗号化・プライベート接続先を分ける。revokeは「取り消す」。許可リスト登録・削除、プログラムの例外と区別 |
| Exact host | ホスト（完全一致） | 例外・外部接続用プロキシの共用欄。例外はホストの完全一致 |

「制限なし」と「拒否対象なし」を区別。適用除外ユーザーは拒否一覧の検査対象外（I18N-041）。

プロキシ削除後は「プロキシを削除しました。アカウントの再接続中です。」。再接続処理の呼び出しと接続成功は別（I18N-043）。プロキシなしの直接接続と、パスワード欄を空欄にして保存済みの値を維持する操作を区別。

接続拒否時は例外追加を可能な対応として案内。本人が管理できる場合は設定リンク、できない場合は管理者への依頼を示す。拒否理由と案内の間は実装が空白を挿入（I18N-042・043）。

### 起動時の設定・管理画面のリンク

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Capacity (startup configuration) | 処理上限 | 同期・IDLE監視・同時オープンDBなどの起動時設定グループ。保存容量とは区別。 |
| Features (startup configuration) | 機能 | 画像取得・フォント・Webhook・Web Push等の設定グループ。 |
| Network access | ネットワークアクセス | ネットワーク接続元・信頼するプロキシ・HTTP許可の設定グループ。 |
| Sign-in and mail providers | サインイン・メールプロバイダー | Goferへの外部サインインとメールボックス接続用OAuthの設定グループ。 |
| Troubleshooting | トラブルシューティング | 起動時設定ではpprof・低速クエリ記録等の診断設定。 |
| System health / Open System health | システムの状態 / システムの状態を開く | 管理画面のページ名／起動時設定からのリンク。 |
| Network / Open Network | ネットワーク / ネットワークを開く | 管理画面のページ名／起動時設定からのリンク。 |
| Open Sign-in | サインインを開く | 管理画面のサインインページへのリンク。サインイン実行ボタンとは別。 |
| Environment (startup configuration source) | 環境変数 | 起動時設定値の由来バッジ。実際に採用された値と単なる設定有無は区別。 |
| Any network | すべてのネットワーク | 起動時設定のCIDR未指定表示。認証モード・他のアクセス制限を無条件に解除する意味ではない。 |
| Gofer's own (built-in app) | Gofer標準 | 組み込みOAuthアプリを使用する場合の設定値。 |
| Created by Gofer (key) | Goferで生成 | 環境変数で鍵を指定していない場合の表示。既存の鍵ファイルを再利用する場合もある（I18N-197・198）。 |

### プロフィール画像の診断

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Diagnostics | 診断 | |
| Provider | プロバイダー | 技術名称・診断は「プロバイダー」。利用者向けは「サービス」「接続したサービス」も可。「接続先の連絡先」の語感の重複を避ける |
| Server | サーバー | |
| Timeout | タイムアウト | 最大待ち時間。有効期限と区別 |
| Log Level | ログレベル | |
| Avatar checks | プロフィール画像のチェック | |
| Domain brand fallback / Website icon fallback | ドメインブランドによる代替 / Webサイトのアイコンによる代替 | BIMI／ウェブサイトのアイコンの役割 |
| Primary hash lookup / Open hash fallback | 優先ハッシュ検索 / オープンなハッシュ検索による代替 | Gravatar／Libravatarの役割 |
| Final status / Current run provider activity | 結果 / プロバイダー別の実行結果 | 絞り込み項目／現在または直近の実行結果 |
| All outcomes / All providers / All statuses | すべて | 対象名が別見出しにあるフィルターの全件選択。サーバー・JavaScriptで統一 |
| Found / Missing / Missing avatars | 検出 / 未検出 / 未検出のプロフィール画像 | 検出結果・件数。エラー・スキップ・未確認・未試行と区別 |
| Due check / Full recheck | 定期チェック中 / 全件再チェック中 | 定期は待機・再試行可能・期限切れなど。全件は既知の送信者すべて |
| Avatar source mix / Sender registry | プロフィール画像の取得元の内訳 / 送信者一覧 | 使用中の画像の取得元別内訳／登録済み送信者一覧 |
| Avatar provider / source / destination | プロバイダー / 取得元 / 取得先 | 提供者／画像の由来／URLの接続先。URLの非対応と画像形式の非対応は別 |
| Avatar events / senders / attempt history | イベント / 送信者一覧 / プロフィール画像のチェック履歴 | 取得試行の個別記録／送信者一覧／エラー詳細を含む履歴。履歴は取得元別の集約とは限らない |
| Loading / loading more / no matches / unable to load | 読み込み中 / さらに読み込み中 / 条件に一致する対象なし / 読み込めませんでした | 初回読込／追加読込／絞り込み結果なし／取得失敗。サーバー・JavaScriptで統一 |
| Avatar assignments / lookup outcomes / matching items | 割り当て済み {count}件 / チェック結果の合計 {count}件 / 条件に一致する… {count}件 | 取得元別の使用数合計／各取得元の確認済み＋スキップ／絞り込み後の送信者・イベント全件。読み込み済み数と区別 |
| Avatar visibility / authorization / access expired | 閲覧権限の確認 / アクセス権の確認 / アクセス期限切れ | 閲覧範囲／取得前の権限確認／アクセス期限切れ。期限切れの共用エラーはI18N-045参照 |
| Invalid provider avatar / fetch / read / unsupported image / too large | プロバイダーのプロフィール画像のURLが無効 / 取得できない / 読み取れない / 画像形式非対応 / サイズ超過 | URL解析・要求生成／取得要求／応答本文の読取／応答形式／サイズ |
| Avatar warmup / recheck | プロフィール画像の事前取得 / 再チェック | 事前取得は表示候補を確認しバックグラウンド取得に登録。再チェックは対象をチェックに再登録 |

### 連絡先の診断

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| Contact event history / no activity | 連絡先のイベント履歴 / 連絡先のイベント履歴はまだありません。 | 自動検出・再取得・削除・同期等の履歴／空状態 |
| Last completed backfill / started / finished | 最終再取得日時 / 開始 / 終了 | 最終完了イベントの日時／現在または直近の実行開始・終了日時 |
| Account contacts synced | アカウントの連絡先の同期が完了 | 接続した外部サービスとの同期完了。個々の連絡先のGofer Syncと区別 |
| Diagnostic status retrieval failed | 診断データを取得できませんでした | 状態・集計の取得失敗。連絡先・ラベル等の診断対象を明示 |
| Contact registry | 連絡先の登録状況 | 連絡先数の指標群の見出し |
| Backfill | 再取得 | Goferに保存したメールを走査し送信者・宛先から不足分を作成。接続先からの取得・同期とは別。選択対象はGofer一般ユーザー、全体実行は一般ユーザー全員 |
| Backfill requested / Backfill started | 連絡先の再取得を要求 / 連絡先の再取得を開始 | 要求／開始の履歴イベント。完了は「連絡先の再取得が完了」 |
| Backfill run / Backfilling | 連絡先の再取得状況 / 連絡先を再取得中 | 再取得の見出し／実行中の状態 |
| Contact Sync Queued | 連絡先の同期待ち | 連絡先同期の履歴イベント |

### ラベル・メールの処理の診断

| 英語 | 日本語 | 適用条件 |
|---|---|---|
| History cursor | 同期履歴ID | Gmail APIのhistoryIdによる同期位置 |
| IMAP rows / Known labels | IMAPのメールレコード数 / 把握済みのラベル数 | IMAPのメールレコード数／把握済みラベル数。画面の行数と区別 |
| Gmail API parity / Outlook Graph parity | Gmail APIとIMAPの対応状況 / Outlook GraphとIMAPの対応状況 | 各APIとIMAPのメール・フォルダーの対応状況 |
| Parity delta / Parity status | メール件数の差 / 状態 | API・Graph側とIMAP側のメール件数差／診断状態。Readyは「正常」、Repairは「修復が必要」 |
| Outgoing failed / SMTP failed / Sent-copy failed | 送信失敗 / SMTP処理の失敗 / 送信済みメールの保存失敗 | 送信／SMTP処理／送信成功後のコピー保存の失敗 |
| Completed sends pruned | 送信完了記録の削除数 | 保持期間整理で削除した送信完了記録の数。メール本体と区別 |
| Mutation queue / Queued mutations | ラベル変更キュー / ラベル変更の実行待ち | ラベル変更のキュー／実行待ち件数。変更対象に応じラベル・メール状態を明示 |
| Scanned / Skipped identity | スキャン済み / スキップ数 | 直近同期の走査数／プロバイダー処理のスキップ数。識別子不足以外も含む |
| Not found / Not found remotely | 見つからなかったメール / 接続先で見つからなかったメール | 直近同期／直近プロバイダー処理の集計 |
| Backfillable | プロバイダーIDの補完対象 | Gmail・Graph IDがなく有効なInternet Message-IDがあるメール数。連絡先診断の「再取得」と区別 |
| SMTP ambiguous | SMTP処理の結果不明 | SMTPの結果不明の件数。失敗確定や送信済みコピーの保存と区別 |
| Active | 待機中・処理中 | 待機中と処理中の合計を表示する場合 |
| Oldest pending | 未処理操作の最長経過時間 | 最古の未完了操作の作成からの経過。待機・処理中・失敗・結果不明等を含み、処理できず保留した操作は除く |
| Messages in no folder pruned | フォルダー未所属メールの削除数 | 保持期間整理で削除した所属フォルダーのないメール本体の数。フォルダー・処理記録の削除と区別 |

### サーバー・アカウントの指示対象（H02）

| 英語・指示対象 | 日本語 | 適用条件 |
|---|---|---|
| This server / on the server (Gofer) | Gofer | Gofer自身の設定・処理・保存。ログは「Goferのログ」。 |
| Gofer server (network endpoint) | Goferサーバー | 通信元・通信先・到達条件・アドレスを示す場合。 |
| Mail server | メールサーバー | 接続先のメールサービス。Gofer内の処理や保存データと区別。 |
| Remote server / provider server (including DAV) | 接続先サーバー | アドレス帳・カレンダー等も含む外部接続先。Gofer内のみの削除と区別。 |
| Account (Gofer user) | ユーザーアカウント | Goferへのサインイン用。接続用アカウントと区別。 |
| Account (connected service) | アカウント | メール・アドレス帳・カレンダー等の接続用。必要に応じて種類を明示。設定画面を指すAccountsは「アカウント設定」。 |
| Linked sign-in account | サインインID | 外部認証用に関連付けられたID。関連付け済みでも現在のポリシーで使用できるとは限らない（I18N-119）。 |

画面や文脈で指示対象が明確な既存訳は維持する。機械的な一括置換は行わない。
