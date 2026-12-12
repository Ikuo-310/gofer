# Japanese glossary

These are the standard Japanese terms for Gofer's interface. Keep new messages consistent with them. Check the source key and its use when a term has more than one meaning.

## 共通・日時・表記

### About, build information and shared controls

| English / context | 日本語 | Usage |
|---|---|---|
| About | Goferについて | About settings page. |
| Branch / Commit / Commit date | ブランチ / コミット / コミット日 | Git build metadata; commit date is neither build nor release date. |
| Built with (Go build information) | Goのバージョン | Label for info.GoVersion on About; do not apply mechanically to other languages or build tools. |
| Release / Version / Development build | リリース / バージョン / 開発ビルド | Development build is a non-release source build, not necessarily a beta or release candidate. |
| Release notes / Open-source software | リリースノート / オープンソースソフトウェア | About section headings. |
| Check for updates / Check again (updates) | 更新を確認 / 再確認 | Check for updates, not download or install; judge other uses of Check again separately. |
| See all changes / Updates (About) | すべての変更を表示 / 更新情報 | The former opens the GitHub comparison after the source-build commit count; the latter is a section heading. |
| Gofer on GitHub | GitHubでGoferを見る | Link to the Gofer repository. |
| Choose the month / Choose the year | 月を選択 / 年を選択 | Accessible names in the shared calendar. |
| Clear selection | 選択を解除 | Clear a single or multiple selection in a shared selectbox, not the selected items themselves; consistent with shortcuts and mail rules. |
| Hour / Minute (time picker) | 時 / 分 | Time-of-day selection labels; do not mechanically use for elapsed time or duration. |
| Select a date / Select time | 日付を選択 / 時刻を選択 | Default placeholders in shared date and time pickers. |
| Browser tab (notification method) | ブラウザーのタブ | Use consistently for the notification choice and active method. |
| New mail (notification fallback) | 新着メール | Fallback when a new mail notification has no sender name or address. |
| Tomorrow's meeting (notification preview) | 明日の会議 | Fictional sample email subject. |
| Open Mail operations | メールの処理を開く | Open the existing「メールの処理」screen, not execute or retry an operation. |

Shared calendar, date and time pickers and selectboxes appear in events, scheduled mail, mail search, general settings, contacts, rules and administration; retain wording that fits each use. Web Push is the established English technical name listed below and is used consistently for the notification setting and active method.

### Activity and history

| English / context | 日本語 | Usage |
|---|---|---|
| Activity (recorded history) | 履歴 | Default for a record or history; identify its subject or kind when useful. |
| Last activity / Recent activity (history) | 最新履歴 | Default when referring to history. Date fields such as Last active must be judged by their displayed value and context. |
| View activity / Clear activity | 履歴を表示 / 履歴を消去 | General history actions; use the feature-specific wording when the subject is known. |
| Contact activity | メール履歴 | Mail history associated with a contact. |
| Rule activity / Clear activity (mail rules) | ルールの実行履歴 / 実行履歴を消去 | Rule execution history and its clear action. |
| Security activity / View activity (security) | セキュリティの履歴 / セキュリティの履歴を開く | Security event history and the action to open it. |

Distinguish recorded history from activity, work, actions and state: use「処理」or「活動」for ongoing work and「操作」or「編集」for user actions or compose edits when appropriate. The word「アクティビティ」is not prohibited, but is not the default for recorded history. Judge date labels using the displayed value, sorting behavior and screen context. In contacts,「最新履歴」also covers the date moved to Trash when displayed there; the sort uses last-seen mail time.

### Dates, time, and counts

| English | 日本語 | Usage |
|---|---|---|
| Time of day | 時刻 | Point in time, e.g. 15:04. |
| Duration | 時間 / 所要時間 | Elapsed length. Include「分間」where natural and needed. |
| Elapsed time | 経過時間 | Time since event; relative display uses「5分前」. |
| Validity period | 有効期間 | How long a token/invitation remains valid. |
| Expiration / expires | 有効期限 / 期限切れ | Deadline/state. |
| Retry in | N分後に再試行 | Delay before another attempt. |
| Every N minutes | N分ごと | Repeating cadence, not a clock time. |
| Date / date range | 日付 / 日付範囲 | Calendar dates. |
| Time range | 時刻範囲 | Clock times; distinguish from duration. |
| Count | 件数 / 通 / 人 / 個 | Choose counter by the actual entity being counted. |
| One / other plural forms | Same Japanese wording by default | Keep both catalog keys and test counts and grammar in context. |
| 12-hour / 24-hour clock | 12時間制 / 24時間制 | Honor the saved user setting. Use 午前・午後 naturally for 12-hour display. |
| Relative date | 相対日付 | Today/yesterday and user-local date display. |

### Keep in English

Product, protocol, and standard names: Gofer, Gmail, Outlook, iCloud, IMAP, SMTP, JMAP, CalDAV, CardDAV, OAuth, Web Push, Passkey when used as a branded feature name. Do not translate code, URLs, host names, protocol identifiers, account/provider names, or external setting labels when exact matching is needed. User-facing visual style names use the Japanese terms above; keep internal identifiers, CSS classes, setting values and theme IDs unchanged.

### Updates and shared controls

| English / context | 日本語 | Usage |
|---|---|---|
| Not checked / No releases / Up to date / newer commits | 未確認 / リリースはまだ公開されていません。 / Gofer最新版を利用中です。 / 新しいコミットが{count}件あります。 | 確認前、公開リリースなし、リリース版の更新なし、ソース版の比較結果を区別する。新しいコミット数は比較先の説明に続く。 |
| Search / Select | 検索… / 選択… | 共用選択欄の検索入力と未選択時の既定表示。個別指定があればそちらを優先する。 |
| Request blocked | リクエストがブロックされました | HTTPガードがHTMXリクエストを拒否した通知のタイトル。理由は別の本文で示す。 |

### Manual synchronization and UI notation

| English / context | 日本語 | Usage |
|---|---|---|
| Manual sync: mail | すべてのアカウントを手動同期 / 選択したアカウントを手動同期 / {account}を手動同期 / すべてのメールを手動同期 | 一括・個別・アカウント名付き・メール全体の各表示。IDLE対象を含む手動同期と定期同期の処理上の違いは維持する。 |
| Manual sync: address books / calendars | すべてのアドレス帳を手動同期 / すべてのカレンダーを手動同期 / 選択したアカウント内のアドレス帳を手動同期 / 選択したアカウント内のカレンダーを手動同期 | 同期対象としてのアドレス帳・カレンダー。個別メニューは実装上アカウント単位であり、複数のアドレス帳・カレンダーを含み得る。 |
| UI name / literal input example | 「項目名」 / 『入力例』 | ボタン・メニュー・画面の項目名は「」、入力する文字列・具体例は『』。既存訳は最終品質管理で文脈別に確認する。 |

## メール・フォルダー・ラベル

### Mail

| English | 日本語 | Usage |
|---|---|---|
| Inbox | 受信トレイ | Standard role folder, not an arbitrary folder named “Inbox”. |
| Sent | 送信済み | Standard role folder. |
| Drafts | 下書き | Draft messages and the drafts folder use context-appropriate wording. |
| Spam | 迷惑メール | Standard role folder. Keep “スパム” for technical explanations or provider terminology when needed. |
| Trash | ゴミ箱 | Standard role folder. |
| Archive | アーカイブ | Mail action and destination. |
| Starred / star | スター付き / スターを付ける | Message state/action. Check source wording for unstar. |
| Scheduled | 送信予約 | Messages scheduled to be sent. |
| Folder | フォルダー | Location or mailbox container. |
| Local folders | ローカルフォルダー | Local Gofer storage scope. |
| Unified folders | 統合フォルダー | Cross-account view. |
| Label | ラベル | Provider or Gofer classification attached to messages. |
| Tag | タグ | Gofer rule/category concept where source distinguishes it from labels. Candidate: use「ラベル」throughout mail UI if implementation treats both identically. Confirm per key before merging. |
| Thread / conversation | スレッド | Group of related messages. Candidate「会話」is natural in some screens, but consistent with common Japanese mail UI and search wording needs review. |
| Message | メール / メッセージ | User-facing mail item:「メール」. Technical MIME/server object:「メッセージ」. |
| Mailbox | メールボックス | Account/server mailbox, not the Gofer account profile. |
| On server / On this device（メールボックス容量） | サーバーでの保存容量 / Goferでの保存容量 | アカウントの容量サマリーにおける接続先サーバーの容量とGofer側に保存された容量。後者はブラウザー端末の容量ではなく、使用量詳細でも共用する。`mail.size.where_server` の所在説明とは別。 |
| Compose | 新規メール作成 | For a new message, distinct from replies and forwards. A button may use「作成」when context is clear. |
| Compose window / Compose windows | メール作成画面 | Editor and its display settings shared by new messages, replies and forwards; distinguish Compose as the action for a new message. |
| Reply / Reply all | 返信 / 全員に返信 | Message actions. |
| Forward | 転送 | Message action. |
| Attachment | 添付ファイル | User-facing file. |
| Mark as read / unread | 既読にする / 未読にする | Use「既読にする」for the action label. |
| Move to | 移動 | Dialog/action. Name the destination in context. |
| Move and delete / Move and delete permanently | 移動後に元のメールを完全削除 | Cross-account transfer button and option: after the copy is saved, permanently delete the source email without leaving it in Trash. Distinguish ordinary move, which normally sends the source to Trash. |
| Inline, expanded / Inline, one pane | 一覧を隠して表示 / 一覧と並べて表示 | Compose-view options: describe whether the mail list is hidden or remains alongside the editor. Small screens fall back to a dialog. |
| Message format | メール形式 | Default compose format: HTML or プレーンテキスト; retain HTML as the technical format name. |
| Message style | メール本文の配色 | Reading display setting including text and background colors; distinct from the compose format. |
| Follow theme | テーマに合わせる | In message style, match the message body's colors to the app's light or dark mode. |
| Email links | メールリンク | The mailto-link handling setting. |
| Use Gofer | Goferで開く | In the email-link setting, request browser registration; do not imply registration has succeeded. |
| Has recipient / Min characters | 宛先（To）あり / 最低文字数 | Draft autosave conditions: recipient checks To; the count includes addresses, subject and body with whitespace removed, not just the body. |
| Schedule send | 送信予約 | Delay delivery until selected time. |
| From / To / Cc / Bcc | 差出人 / 宛先 / Cc / Bcc | Use Cc and Bcc for user-facing mail header names even when the English UI says CC or BCC. Do not change actual RFC header names, search syntax, internal identifiers or address values. When the source and translation are both Cc or Bcc, track the key as intentional_english. |
| Subject | 件名 | Mail field. |
| Search | 検索 | Search action and UI. |
| Filter | フィルター | Search condition or active filter; distinguish from a mail rule. |
| Rule / mail rule | ルール / メールルール | Automatic processing conditions/actions. Use「振り分けルール」only when the source specifically means filing. |
| Newsletter | ニュースレター | Message category. |
| Remote images | 外部画像 | Images loaded from outside the message; explain privacy implications in context. |
| Signature | 署名 | Compose signature. |
| Rendered | ビジュアル編集 | Signature editor's normal visual editing mode, opposite HTML source editing; not merely a preview. |
| After / Before quoted content | 引用の後に署名を配置 / 引用の前に署名を配置 | Signature placement relative to quoted content in replies and forwards. |
| Place signature | 署名の配置位置 | Accessible label for choosing signature placement. |
| Signature sections | 署名管理タブ | Accessible label for the Signatures and Accounts tab group, distinct from the saved signatures list. |
| Identity | 差出人情報 | Sender identity used to compose mail; distinguish from authentication identity. Candidate「送信者ID」not preferred without UI context. |
| Use for new messages | 新規メールに使用 | Action that selects the sender identity for new messages; distinguish from its current state and sender selection for replies. |
| Reply-To | Reply-To | Preserve the RFC mail header name in English. |

メールリンクの設定はブラウザーにGoferを処理先として登録するよう要求する。ブラウザーの承認と、リンクを開いて確認済みになる段階は別。既存の通知見出し「メールリンクの登録を要求しました／メールリンクの登録を要求できませんでした」は維持し、詳細な状態表示ではGoferの登録要求と明示する。

下書きの自動保存は選択した文字数・添付ファイル・宛先のいずれかの条件を満たす編集を対象とし、既存の下書きも更新する。メールの作成形式と閲覧時の本文の配色は別設定。「テーマに合わせる」は現在のカラーモードに従い、個々のメールでも表示を切り替えられる。

共通署名はアカウントごとに新規メール・返信・転送への割り当てを設定する。差出人情報に専用署名がある場合はアカウントの設定に優先する。HTMLソースから「ビジュアル編集」へ切り替えるとサニタイズされた内容を表示し、その画面でも編集できる。安全でないタグはプレビュー時と保存時に除去される。

### folder assignments and icon styles

| English / context | 日本語 | Usage |
|---|---|---|
| Folder roles | フォルダーの割り当て | IMAPアカウントで送信済み・下書き・ゴミ箱・迷惑メール・アーカイブ等に使用するフォルダーを指定する設定画面。 |
| Folder role errors / individual role | フォルダーへの割り当て / 用途 | エラーでは「フォルダーへの割り当て」を使い、個々のroleは文脈に応じて「用途」と表現する。 |
| Chosen by you. | 手動で指定済み | 自動検出との対比を示す状態表示。 |
| Always the server's INBOX. | サーバーのINBOXに固定されています。 | IMAPの変更できない受信トレイの設定。 |
| Outlined / Filled | 縁取り / 塗りつぶし | アイコンスタイルの選択肢と関連エラーに適用し、Outlinedに「輪郭線」を使わない。フォルダーおよびビューの外観設定で共用される。 |

フォルダーの割り当てでは、自動検出されたフォルダー名と手動指定を区別する。用途名を挿入する作成・不足案内は「{folder}用のフォルダー」、検出済みの実際の名前は「{folder}を自動検出」とする。設定保存はGofer内の変更で、サーバー上の不足フォルダーの作成とは別。保存・作成後はアカウントを「同期します」と案内し、同期開始や完了を断定しない。Gmailのラベル作成案内は既存操作名「新しいラベル」と揃える。

`internal/views/folder_appearance.templ:58` は `appearance.outlined` と `appearance.filled` を直接参照する。`server.error.choose_an_outlined_or_filled_icon_style_2` にも同じ用語を適用する。

### mail error messages

| English / context | 日本語 | Usage |
|---|---|---|
| message body is empty | メールの本文がありません | 本文翻訳の元になるテキストを取得できない場合にも発生する。画像のみのHTML等では本文データが存在しても発生し得るが、実際の発生は未確認。原文の意味を保持してこの訳を維持する。 |
| message body unavailable | メールの本文を取得できません | 本文の取得・利用ができないエラー。本文がない状態と区別する。 |
| failed to load message | メールを読み込めませんでした | メール情報の取得失敗。使用先を特定の操作に限定しない。 |
| gmail message not found / outlook message not found | Gmailでメールが見つかりません / Outlookでメールが見つかりません | 各プロバイダーでのメール検索結果が空、または結果のIDがない場合等に使う。 |
| missing message / no messages selected | メールが指定されていません / メールが選択されていません | 必要なメール指定の不足と操作対象の未選択を区別し、不存在を推測しない。 |
| missing id | IDが指定されていません | 必須IDの指定不足。共用文言のためIDの種類を限定しない。 |
| store failed / update failed | 保存できませんでした / 更新できませんでした | 保存と更新を区別し、共用文言の対象・失敗原因を特定操作に限定しない。 |

「メールの本文」は今回の利用者向けエラーで採用した表現であり、見出し・設定項目等の既存「メール本文」を一律に変更しない。後続の `server.error.message_html_has_no_translatable_text` はHTMLに翻訳可能なテキストがないことを表し、本文がない／取得できない状態と区別する。既存確定訳への遡及変更は行わない。

## メールルール

### Mail rules

These terms apply to Gofer's mail rules in the indicated contexts, not to every use of the English word.

| English | 日本語 | Usage |
|---|---|---|
| Active | ルールを有効にする | Enables automatic application to new mail; an inactive rule can still be run by hand. |
| Activity / Clear activity / Rule activity | 実行履歴 / 実行履歴を消去 / ルールの実行履歴 | Mail rule execution history. The clear button and its confirmation use the same wording. |
| Action / Actions | 操作 | A rule action on mail or its action filter; not every use of Action. |
| Change | 一括操作 | Selection menu for enabling, ordering, categories, export and deletion of rules. |
| Add categories / Remove categories | カテゴリを追加 / カテゴリを外す | Categories organize rules, unlike labels on mail. Removing categories removes their association with selected rules, not the categories themselves. |
| Text to compare with / What to test / How to compare | 比較する文字列 / 比較する項目 / 比較方法 | Accessible labels for the comparison value, message field and operator. |
| contains / doesn't contain | 含む / 含まない | Standalone choices for text comparison. |
| starts with / ends with | 先頭が一致する / 末尾が一致する | Standalone choices for prefix and suffix comparison. |
| is / isn't | 一致する / 一致しない | Complete match or non-match of text, and membership or non-membership of a folder. |
| matches pattern | 正規表現に一致する | Go regular-expression matching, not a simple wildcard. |
| In the message's account | メールと同じアカウント | Resolve a role folder in the account containing the message. |
| New rule | ルールの新規作成 | Heading for creating a rule. |
| Progress | 進捗状況 | Accessible label for the manual rule run's progress bar. |
| Stop here | 一致時に後続ルールを適用しない | After the current rule's actions, stop later rules for the matched message; distinct from stopping a manual run. |

Comparison field, operator and value are separate controls in that order. Operator choices stand alone rather than depending on a Japanese sentence fragment. Text comparisons ignore case; a positive comparison holds if any value matches and a negative one holds if none matches. Keep later explanations consistent with this behavior.

In rule management, Turn on / Turn off are「有効にする／無効にする」and the status filter's Turned on / Turned off are「有効／無効」. All accounts sets rule scope; Any account / Any action / Any category leave the corresponding list filter unrestricted. Export applies either to all rules or the selection, with the same「エクスポート」label where context makes the scope clear. Import adds rules after existing ones after preview and confirmation; it does not replace them.

### メールルールの結果と件数

| English / context | 日本語 | 適用条件 |
| --- | --- | --- |
| Accounts / conditions / rules / messages | アカウント・条件・ルールは「件」 / 個々のメールは「通」 | 対象アカウント数、条件数、ルール数と個々のメール数を区別する。 |
| Rule deleted / turned on / turned off | ルールを{count}件削除しました。 / ルールを{count}件有効にしました。 / ルールを{count}件無効にしました。 | 一括操作の対象はルール自体。削除はメールや実行履歴の削除ではない。有効化・無効化も区別する。 |
| Rule imported / skipped | ルールを{count}件インポートしました。 / {count}件のルールをスキップしました。 | インポートされた数とスキップされた数を区別する。 |
| No matching activity / rules | 該当する実行履歴はありません。 / 該当するルールはありません。 | 検索・絞り込み結果が空の場合。メールルール自体の一致条件と混同しない。 |
| New-mail notifications leave the message out. | このメールは新着通知の対象外です。 | ルールの「既読にする」操作による新着通知への効果。 |
| would change so far. | 通のメールが変更対象です（集計途中）。 | G0596は手動実行前に数値と訳文を別々に描画して連結する。集計途中の変更対象数であり、実際の処理数・変更完了数ではない。間隔・折り返し等は実機確認する。 |
| Stopped / Stops later rules | 停止しました。変更はありません。 / 一致時に後続ルールを適用しない | 前者は手動実行を停止し処理済み・変更済み件数がない場合。後者は一致したメールに現在のルールを処理した後、後続ルールを適用しない設定。 |

カテゴリを外す操作は、選択したルールとの関連付けを外すものであり、カテゴリ自体の削除ではない。

## 連絡先・アドレス帳・カレンダー

### Accounts, contacts, calendar

#### contact resolution and card layout

連絡先の編集・保存では、メインの保存場所と追加の同期先、保存後の同期処理とその完了を区別する。移動は移動先への保存を先に行い、成功後に移動元を接続先のコピーも含めて削除する。同期先を編集で外した場合は、その場所のコピー削除が保存後に失敗することがある。複数のプロバイダーのカードの説明では、削除済みを除くカード数とプロバイダー・アカウント・アドレス帳の組合せ数を別に示す。関連見出しの表示条件との不一致はI18N-063参照。

Gofer Syncの候補選択では、メールアドレスと電話番号は選択値をメインとし、他の値も追加項目として残す。名前・組織・役職・メモは選択値を同期先に反映し、他の値はGoferに取得元の履歴として残す。同期設定の確定と各同期先への反映完了を区別する。

候補値の「取得元」は同じ値に紐づく手動・自動検出・同期由来の表示ラベルを重複排除した一覧を指し、件数も表示ラベル数を数える。値の選択が不要な状態は対象項目に複数の異なる値がないことを示し、すべてのコピーの完全一致や同期完了を意味しない。メインの保存場所に対応する有効カードがない場合は「保存未確認」とし、書き込み中と断定しない。英語原文との不一致はI18N-064・066参照。

同期先で削除された連絡先を残すか削除するか選ぶ文脈のKeepは「残す」とする。保存期間など別の文脈の「保持」には一律適用しない。要対応状態の解除と同期対象の変更、同期処理の登録・再開・成功を区別する。連絡先を残した通知は残った同期対象を示し、同期処理の登録や成功を断定しない。I18N-062参照。

カード配置の項目名と説明は共用テンプレートで別々に描画され、間に半角空白が入る。連絡先用の説明は全角コロンで始め、連結後の区切りと意味を確認する。メール用の説明は別キーであり変更しない。

#### contact lists and import results

連絡先一覧の選択では、読み込み済み、現在の一覧全体、上限による先頭部分を区別する。フィルターの取得元とメインの保存場所は「取得元」「保存先」、解除名はフィルター表示全体に「フィルターを解除」を付ける。同期停止時の振り分けを元に戻す操作は、確定前に未振り分けへ戻す。

連絡先インポートの既存判定は指定した保存場所に同じメールアドレスの連絡先があるかで行う。ファイル内件数、新規追加・更新・スキップを区別する。保存段階は連絡先、アカウント書き込み段階は書き込み処理を数える。未完了には初回実行待ちや再試行待ちを含み「バックグラウンドで処理を続けます」とする。失敗・結果未確認・途中中断と部分保存は区別し、部分保存数は「少なくとも」とする。I18N-057〜060を参照。

#### contact sync and choosing a new home

アドレス帳との同期停止時の振り分けは、新しいメインの保存場所の指定であり、確定前の画面操作と停止処理を区別する。未振り分け全体、検索結果、選択中、および各保存先に移動可能な件数は別に扱う。Gofer Localは全対象に選べ、他の場所は有効な同期登録に対応するカードがある場合に選べる。対象のGofer Sync有効状態と英語説明の不一致候補はI18N-049を参照。

アドレス帳一覧の取得失敗は接続前の設定・認証情報の失敗も含み、接続失敗と断定しない。アカウント設定変更の共用エラーは接続テスト・検出以外の操作でも使われるため、操作の再試行を案内する。英語原文との不一致はI18N-055・056を参照。

#### contact sync and DAV accounts

Gofer Syncが有効な連絡先は移動できない。同期先への書き込みが実行待ち・失敗の場合もあるため、移動できない理由は同期対象であることと無効化の必要性を示し、すべての同期先への保存完了を断定しない。英語原文との不整合はI18N-053で管理する。アドレス帳専用・カレンダー専用アカウントはメール接続を後から追加できる。連結文は実装が挿入する固定空白も含めて確認する。

#### contact deletion, restoration and stopping address book sync

アドレス帳の同期停止は「アドレス帳との同期を停止」とし、サーバー上のアドレス帳や連絡先の削除と区別する。メインの保存場所を停止対象とする連絡先は、Gofer Localで保持するか、Goferから削除するかを選ぶ。他の保存場所にもある場合は新しいメインの保存場所を指定する。停止対象がメインでない連絡先はメインを維持する。サーバー上のデータは同期停止では削除されない。

ゴミ箱への移動では接続先のコピーを先に削除し、成功後にGofer内をゴミ箱へ移す。完全削除と復元、接続先への復元書き込みの登録・完了を区別する。ゴミ箱内の日時は完全削除の予定日とし、保存期間の経過後に削除処理が行われることを示す。接続先またはGofer内の処理失敗時にはゴミ箱へ移動できなかったことを示し、接続先のすべてのコピーが残ると断定しない。

同期停止対象以外をメインとする件数と、新しいメインの保存場所を指定する対象総数のGofer Syncに関する説明は、集計条件との不一致候補をI18N-049で管理する。完全削除の部分結果は個別失敗と通信エラーを同じ数値に含む問題をI18N-050で管理し、承認済み訳を維持する。

P7B-07以降は以下を現行方針とし、英語の単数・複数だけでなく機能名称、操作対象、表示文脈、実装上の意味を確認する。「連絡先」を機械的に「アドレス帳」に置換しない。過去の確定訳・下記のバッチ別記録は確定当時の履歴として維持し、新方針と異なる表記が残る。既存確定訳の見直しは最終段階の横断的な用語統一監査で候補を調査し、レビュー・承認後に行う。新規翻訳を旧訳に合わせず、一時的な表記差を許容する。

| English | 日本語 | Usage |
|---|---|---|
| Account (mail provider connection) | アカウント | Connected service and credentials. |
| Gofer user account | ユーザーアカウント | Application sign-in account; add「ユーザー」where ambiguous. |
| Profile (personal information) | プロフィール | Personal information. |
| Profile (Gofer user account) | ユーザーアカウント | Gofer application sign-in account. |
| Profile / Profile file (environment migration) | ユーザー設定 / ユーザー設定ファイル | Environment migration data, distinct from personal information and the Gofer user account. |
| Profile picture | プロフィール画像 | A person's profile image. |
| Preferences | 設定 | Preferences within the environment migration data. |
| Contacts（機能名・サービス名・ページ名・ナビゲーション） | アドレス帳 | 氏名・住所・電話番号・メールアドレス等を管理する機能。設定カテゴリ・ページ見出し・アカウントのサービス名にも使用する。Local contactsがローカルの管理機能を指す場合は「ローカルのアドレス帳」。既存確定訳を含むアドレス帳・連絡先の表記は最終段階の横断的な用語統一監査でまとめて調査し、レビュー・承認後に整合させる。 |
| Contact / Contacts（個々の登録データ） | 連絡先 | 個々の人物・組織の登録データ。追加・編集・削除・移動などの操作対象や、自動検出・自動登録禁止の対象にも使用する。 |
| Address book（個別の保存・管理単位） | アドレス帳 | 個別のアドレス帳。機能名称と複数の個別単位を区別する必要がある場合は対象を補足する。 |
| Contact card | 連絡先カード | 個々の連絡先に関するカード。 |
| Contact sync | アドレス帳の同期 / 連絡先の同期 | アドレス帳全体の同期機能と個々の連絡先の同期処理を、実装と表示文脈に応じて区別する。 |
| Main location (contacts) | 保存先 / メインの保存場所 | 個々の連絡先の主たる保存場所。短い既存ラベルは「保存先」を維持し、他の同期場所との区別が必要な説明・確認では「メインの保存場所」を使う。 |
| Interaction (contacts) | 最新履歴 | The last time the contact was seen in mail, or the time it was moved to Trash while there. Do not apply mechanically to unrelated interactions. |
| Local card (contacts) | ローカルカード | Contact data stored by Gofer. |
| Provider card (contacts) | プロバイダーのカード | Contact data in an external account. |
| Sync target (contacts) | 同期先 | A location where changes to the contact are written. |
| Origin (contacts) | 取得元 | How the contact was created, detected, imported, or synced; distinct from its storage location. |
| Alternate (contact field label) | 予備 | Label for an additional email address or phone number. |
| Primary (contact sync setup) | メインの／すべての同期先で使用する | Use「メインの」for primary email addresses and phone numbers; other values remain additional synchronized fields. For name, notes, organization and title, use「すべての同期先で使用する」when selecting the value written to every synchronized location. |
| Resolve (contact deletion during sync) | 処理方法を選択 | Opens the resolver for a contact deleted from one of its synchronized locations. The user chooses whether to keep it, delete it everywhere, or decide later. |
| Avatar (contacts) | プロフィール画像 | Profile image associated with a contact. Keep consistent with Profile picture. |
| Discovery sources (contacts) | 検出元 | Message participant types used for automatic contact discovery, such as senders and recipients. |
| Provider sync (contacts) | プロバイダーとの同期 | Contact synchronization with a connected external account. Distinct from Gofer Sync. |
| Google Contacts | Google コンタクト | Japanese name of the external service. |
| Gofer Sync | Gofer Sync | Gofer's contact synchronization feature; retain the English name. |
| Gofer Local | Gofer Local | Gofer's local storage location for contacts; retain the English name and capitalization. |
| Calendar | カレンダー | Calendar container. |
| Event | 予定 | Calendar item. Prefer「イベント」only in protocol/API or provider terminology. |
| Series / entire series / occurrence / series ends | 繰り返しの予定 / 繰り返しの予定すべて / 繰り返しの中の個々の予定 / 繰り返しの終了 | Seriesは繰り返し条件による一連の予定で、単発の予定を含む一般的なスケジュールではない。短いラベル・機能名称は「繰り返し予定」。個々の予定と全体の操作範囲を区別し、必要に応じて「すべて」を補う。 |
| Guest / organizer | 参加者 / 主催者 | Calendar event roles. |
| Reminder | リマインダー | Calendar alert before an event. |
| Subscription | 購読 | Read-only calendar feed subscription. Distinguish from user account subscription. |
| Visibility (calendar event) | 予定の公開範囲 | Visibility of an event to other users. Distinct from showing or hiding a calendar in the UI. |
| Default visibility (calendar event) | 既定の公開範囲 | Option that uses the default visibility rather than explicitly marking the event private. |
| Calendar view | カレンダーの表示形式 | Selection of the calendar display mode. |
| Day (calendar view) | 1日表示 | Single-day calendar view. |
| 3 days (calendar view) | 3日間表示 | Three-day calendar view. |
| Week (calendar view) | 週間表示 | Weekly calendar view. |
| Work week (calendar view) | 平日表示 | Calendar view displaying Monday through Friday. |
| Month (calendar view) | 月間表示 | Monthly calendar view. |
| Subscriptions (calendar list) | 購読カレンダー | Heading for the list of subscribed calendar feeds. |
| Remove subscription (calendar) | 購読を解除 | Removes the feed subscription from Gofer without deleting the original calendar. |
| Refresh (calendar subscription interval) | 更新間隔 | Automatic retrieval interval of a subscribed calendar feed. Not an immediate refresh action. |
| Calendar address (subscription) | カレンダーのURL | URL input for subscribing to an external calendar feed. |
| Stop syncing (calendar) | カレンダーの同期を停止 | Remove a calendar from the sync selection without deleting it at its provider. |
| Delete calendar / Remove from your list | カレンダーを削除 / カレンダーを一覧から削除 | Deleting the calendar and its events at the provider differs from removing a shared Google calendar from the account's list. |
| Save subscription / Reading the calendar | 購読設定を保存 / カレンダーを読み込んでいます… | Saving subscription settings is distinct from fetching and checking the feed; editing without changing the URL may not fetch it. |
| Calendar source selection | 同期対象のカレンダーの選択 | Select and save the calendars to sync; discovery, saving the selection and actual synchronization are separate operations. |
| Forwarded invitation by email / calendar sync selection error | このアカウントから送信します。 / カレンダーの同期設定を確認してください | 招待メールの送信待ちへの登録と実際の送信を区別する。同期対象の追加では選択保存後の予約失敗や通信エラーもあり、追加失敗と断定しない。I18N-084参照。 |
| Show / hide a calendar | カレンダーを表示 / 非表示 | Display preference only; distinct from selecting or stopping synchronization. |
| Waiting for first refresh / Calendar sync pending | 初回同期待ち / カレンダーの同期待ち | No completed sync information is available; neither label guarantees that preparation or synchronization has started. Initial rendering and JavaScript updates distinguish these from syncing, completed and failed states. |
| Refreshing calendars / Calendar synchronized / Calendar sync needs attention | カレンダーを同期中 / カレンダーの同期が完了しました / カレンダーの同期を確認してください | Calendar event synchronization status, distinct from refreshing the available calendar list. |
| Empty displayed month / week | 表示中の月に予定はありません。 / 表示中の週に予定はありません。 | The displayed period may be in the past or future; keep server and JavaScript wording aligned. |
| Read-only (event details) | 読み取り専用。 | Followed by an editing restriction or reason in the same paragraph; retain the sentence boundary. |
| Refreshing… (shared status) | 更新中… | Shared by calendar-list discovery refresh and the mail operations list; keep neutral for both. |
| Loading actions… (calendar) | 操作メニューを読み込み中… | The event context menu is waiting for available actions. |
| Uses the last day in shorter months | 指定した日付がその月にない場合は、月末に予定が設定されます。 | Monthly and yearly recurring events fall back to the last day when the date is absent. |
| Empty hours condensed | 予定のない時間帯を縮小表示しています。拡大すると元に戻ります。 | The timeline reduces space for empty hours; zoom restores the expanded display. |
| Fit / Zoom level | 全体表示 / 表示倍率・1時間あたり{size}px | 全体表示は予定のない時間帯を縮小する。均等な時間軸の倍率には1日全体が収まる段階も含む。 |
| None of the calendar's events could be read. | カレンダーの予定を1件も読み込めませんでした。 | 購読フィードに予定があるが、読み取れた予定がない場合。予定がない正常なフィードとは区別する。 |
| The calendar's server refused to send it. | カレンダーのサーバーが送信を拒否しました。非公開キーなど、URLに必要な情報がすべて含まれているか確認してください。 | 購読フィードへの認証・アクセス拒否。非公開キーはURLに含まれる場合の例。 |
| Move undone / Move not undone / Guest notifications are being delivered | 予定の移動を元に戻しました / 予定の移動を元に戻せませんでした / 参加者への通知を送信中です。 | Event movement, undo, and guest notification are separate stages; notification is not described as completed. |
| Calendar response / Incoming guest response / Mail reply | 返答 / 回答 / 返信 | Use「返答」for one's own response to an invitation, its intent, sending and state;「回答」for another participant's response, state and incoming processing;「返信」for an ordinary email reply. Judge Answer, Response and Reply by context and direction rather than mapping words mechanically. |
| Awaiting response / Reply / Not answered | 返答待ち / 要返答 / 未返答 | The first two describe the same pending invitation state in full and compact indicators; the last is the person's unanswered response field. |
| Reply queued / Response saved / Response submitted / Response not confirmed | 返答の送信待ち / 返答を保存しました / 返答を送信しました / 返答の結果を確認できませんでした | Distinguish a queued email, confirmed save, submission still being processed by the provider, and an unconfirmed result. |
| Invitation/update / Guest cancellation | 招待・変更通知 / 予定の取消通知 | Distinguish the notification being sent from cancellation of a queued email or a response operation. |
| Delivery queued / sending / sent / failed / uncertain / canceled | 送信待ち / 送信中 / 送信済み / 送信失敗 / 送信結果不明 / 送信中止 | The sending server's acceptance does not establish recipient receipt. An uncertain result is not a confirmed failure; resending may duplicate delivery. |
| Guest reply processing | 参加者の回答の確認・反映・再試行 | Incoming guest responses: distinguish sender authentication, the calendar's RSVP state and retention of the received email. Retry of verification or application does not mean the guest resends. |
| Calendar is busy | カレンダーで別の処理を実行中です。 | A calendar lock is unavailable because another operation is active. |
| Calendar write access could not be verified | このアカウントのカレンダーへの書き込み権限を確認できません。 | 予定作成時のアカウント側の権限確認。認証情報を扱う機能が利用できない場合もあり、読み取り権限の存在を断定しない。 |
| Calendar no longer synced | このカレンダーは現在同期されていません。ページを更新してください。 | 同期対象が見つからない場合のほか、インポート・エクスポート中の状態変更にも共用される。表示条件とのずれはI18N-088参照。 |
| Choose calendars or contacts (DAV service) | カレンダーまたはアドレス帳を選択してください。 | Contacts names the address-book service here, not individual contact records. |
| Import events / Create calendar | 予定をインポート / カレンダーを作成 | Import into an existing calendar or create a new calendar first. Existing events are identified by UID and left unchanged. |
| Preparing / Signing in / Creating / Adding events / Imported | 準備中… / カレンダーにサインインしています… / カレンダーを作成しています… / カレンダーに予定を追加しています… / 予定をインポートしました | Import stages: the sign-in label is shown from request submission until progress starts, which may include file receipt and parsing. Counts use 件 and retain both plural keys. |
| Discover calendars | カレンダーを探す | Discover calendars available in a connected external account. |
| Refresh calendars (event synchronization) | カレンダーを同期 | Synchronizes calendar and event data with connected providers. |
| Refresh calendars (account settings discovery) | カレンダー一覧を更新 | Refreshes the list of calendars available in a connected account. |
| Show as (calendar availability) | 空き状況 | Availability status assigned to a calendar event. Distinct from attendee responses. |
| Busy (calendar availability) | 予定あり | The event occupies time in the availability schedule. |
| Free (calendar availability) | 空き時間 | The event exists but does not block availability. |
| Away (calendar availability) | 不在 | Out-of-office availability status. |
| Tentative (calendar availability) | 仮の予定 | Tentative availability status. Distinct from an attendee's tentative response. |
| Working elsewhere (calendar availability) | 別の場所で勤務 | Availability status indicating work at another location. |
| Accept (invitation response) | 参加 | Accept a calendar invitation. |
| Decline / Reject (invitation response) | 欠席 | Decline a calendar invitation. |
| Maybe (invitation response) | 未定 | Tentative attendance response to a calendar invitation. |
| Optional (calendar attendee) | 参加は任意 | Indicates an attendee whose participation is optional. |
| Reply (pending calendar invitation indicator) | 要返答 | Compact indicator for the person's unanswered calendar invitation; not an ordinary mail reply. |

In the contacts activity filter, use「メール履歴」for Activity,「すべて」for the unfiltered state, and「メール履歴あり／メール履歴なし」for contacts with or without related messages. These meanings do not apply automatically to other features.

### contacts, Trash and import

| English / context | 日本語 | Usage |
|---|---|---|
| Observed contacts / Suppressed contacts | 自動検出した連絡先 / 自動登録を禁止した連絡先 | メール等からの検出・登録と、削除後の自動登録の禁止を区別する。 |
| Clear suppressed contact | 自動登録の禁止を解除 | 禁止記録を解除する操作。連絡先本体の削除や即時復元ではない。 |
| In the Trash | ゴミ箱内 | 連絡先がゴミ箱にある状態。 |
| Deleting contacts…（完全削除） / Moving contacts to the Trash… | 連絡先を完全削除中… / 連絡先をゴミ箱に移動中… | 完全削除とゴミ箱への移動の処理中表示。 |
| Couldn't empty the Trash / Empty the Trash? / Couldn't restore | ゴミ箱を空にできませんでした / ゴミ箱を空にしますか？ / 復元できませんでした | ゴミ箱を空にする失敗・事前確認・復元失敗を区別する。 |
| Choose another place for the contact. | 連絡先を保存する場所を選び直してください。 | 保存場所はGofer Local、接続したサービスのアカウント、アドレス帳を含み、特定の接続先に限定しない。「連絡先の保存先」という語感上の重複を避ける。 |
| Checking the file… / Saving contacts… / Writing to the accounts… / Importing… | ファイルを確認中… / 連絡先を保存中… / アカウントに保存中… / インポート中… | ファイル検証、Goferへの保存、接続先アカウントへの保存、インポート実行中を区別する。 |
| No new contacts to import | 新規インポート対象の連絡先はありません | 既存項目をスキップし、新規追加・更新がない結果。 |
| failed to render vCard | vCardを生成できませんでした | エクスポートするvCardの生成失敗。 |
| Invalid vCard import / invalid vCard import | vCardのインポート要求が不正です | 前者はmultipartフォームの解析失敗。ファイル形式自体の不正とは限らない。後者は別表記として統一し、直接生成元は未確認。 |
| Missing vCard file / missing vCard file | vCardファイルが指定されていません | vCardファイル未指定の別表記。 |
| {count} contacts deleted forever / moved to Trash / restored | 連絡先を{count}件完全に削除しました / 連絡先を{count}件ゴミ箱に移動しました / 連絡先を{count}件復元しました | 件数と操作結果を区別。単数・複数キーとも同じ日本語で{count}を保持する。 |
| {count} contacts imported / updated | 連絡先を{count}件インポートしました / 連絡先を{count}件更新しました | 新規追加と既存連絡先の更新を区別し、単数・複数キーで{count}を保持する。 |

機能名称・見出し・操作名には「自動登録の禁止」を使用する。メール等から連絡先を自動検出・登録する機能で、削除した連絡先が同じアドレスからの後続メールによって再び自動登録されることを防ぐ。自動検出自体を停止する意味ではない。機能説明では「削除した連絡先が再び自動登録されることを防ぐ」と説明し、「自動再登録」は用語として採用しない。後続の settings.contacts.no_recreate_*、settings.contacts.suppressed_*、禁止解除の説明文にも適用する。

ゴミ箱への移動、完全削除、復元と各処理中・成功・失敗を区別する。ゴミ箱移動では接続先のコピーも削除対象となり、復元時は接続先への書き戻しが行われ得る。復元表示をすべての接続先への保存完了と同一視しない。インポートの新規追加・既存連絡先の更新・スキップ・接続先への保存失敗も区別し、インポート件数を全接続先への保存成功と同一視しない。

### contact synchronization and candidates

以下は当時の確定訳の記録。Contactsの機能・サービス名には上記の新方針を適用し、既存辞書の見直しは最終段階の横断監査で行う。

| English / context | 日本語 | Usage |
|---|---|---|
| Multiple values found / No conflicting values found | 複数の候補が見つかりました / 競合する候補は見つかりませんでした | 連絡先の項目について複数の候補がある情報表示／同期設定で選択が必要な相違がない状態。複数候補を必須の競合解決と同一視しない。 |
| Conflict review | 競合する候補の確認 | 選択した連絡先の各項目の候補を比較・選択する画面。連絡先そのものの検索候補とは区別する。一般利用者向けの項目比較・選択では文脈に応じて「候補」を使い、技術的なデータ値を含むすべてのValueに機械的に適用しない。 |
| Sync target / Searching sync locations / Could not search sync locations. | 同期先 / 同期する場所で連絡先を検索中 / 同期する場所で連絡先を検索できませんでした。 | 既存の「同期先」を維持する。「同期先」と「連絡先」の併記で語感上の重複が生じる場合は文脈に応じ「同期する場所」とする。P7B-04・05の重複を避ける判断に従う。 |
| Account search failed | アカウント内の連絡先検索に失敗しました | 同期する場所そのものでなく、そこに登録された連絡先候補の検索失敗。検索対象はアカウント単位・アドレス帳単位を含み、今回の検索ではGofer Localとメイン保存場所を除外する。 |
| Queued / Pending（連絡先同期状態） | 同期の実行待ち | 今回の連絡先同期の状態表示。サーバー描画とJavaScript描画で統一する。 |
| Idle / Syncing / Synced / Sync failed | 待機中 / 同期中 / 同期済み / 同期失敗 | 個々の連絡先の同期処理状態。設定の有効・無効とは区別する。 |
| Sync updated | 同期状態の更新日時 | 最新の同期処理の更新日時であり、最終同期成功日時とは限らない。 |
| Enabled · Paused | 有効・一時停止中 | Gofer Sync設定は有効だが、同期先で削除された連絡先の対応を待っている状態。 |
| Remove from these places? | これらの同期先から連絡先を削除しますか？ | 同期先から外す場所のコピーを保存時に削除する確認。破壊的操作のため、語感上の重複より削除対象の明示を優先する。メイン保存場所は保持され、削除は失敗し得る。 |
| Configure contact sync before enabling Contacts. / Could not load enabled contact | 連絡先機能を有効にする前に同期を設定してください。 / Gofer Syncを有効にした連絡先を読み込めませんでした | アカウントの連絡先機能と個々の連絡先のGofer Sync有効化を区別する。 |
| Gofer Sync enabled / Gofer Sync complete | Gofer Syncを有効にしました / Gofer Syncが完了しました | 設定の有効化と、同期処理の完了は別の段階。 |
| Contact sync queued / running | 同期を実行待ちに登録しました / 同期を処理中です | 登録の受付時点と実際の処理開始・完了を区別する。 |

通常の連絡先同期は接続したサービスとの同期、Gofer Syncは個々の連絡先を選択した複数の場所で同期する機能。アドレス帳の同期停止ではサーバー上の連絡先を削除しない。Gofer Syncの無効化は同期先の選択を保持し、一時停止や同期先からのコピー削除と区別する。CardDAVは技術名称のまま維持する。

### address book setup and contact storage

| English / context | 日本語 | Usage |
|---|---|---|
| CardDAV base URL is required / CardDAV URL is required | CardDAVのベースURLを指定してください / CardDAVのURLを指定してください | 必須項目の入力不足。文脈に応じ利用者が行うべき操作を示す。 |
| Invalid contact sync settings. / Invalid contact sync test. | アドレス帳の同期設定を処理できませんでした。 / アドレス帳の同期テストを実行できませんでした。 | フォーム解析失敗時の表示。設定の無効化や実行後の接続テスト失敗とは区別する。 |
| Contacts already sync / CardDAV connection succeeded. | アドレス帳の同期は設定済み / CardDAVへの接続に成功しました。 | 設定済み、接続テスト成功、同期処理成功を区別する。 |
| Every contact has a new main location. | すべての連絡先の新しいメインの保存場所を指定しました。 | 同期停止前の振り分け画面。件数付きの単数・複数形も「メインの保存場所を指定」とする。他の同期場所、実際の保存・移動・同期停止の完了とは区別し、「連絡先」と「保存先」の語感上の重複を避ける。 |
| Observed from mail / Found in mail / Observed | メールから自動検出 / メールから自動検出 / 自動検出 | メール由来の連絡先カード・項目の取得元と、連絡先の自動検出を示す。 |
| Created / Edited / Updated（連絡先の日時） | 作成日時 / 更新日時 / 更新日時 | 一覧・並べ替え・カード項目で、EditedおよびUpdatedがUpdatedAtを表示・使用する場合に適用する。 |
| Duplicate（連絡先） | 複製 | 同じ情報を持つ独立した連絡先データを別の場所に作る操作。移動や同期とは区別する。 |
| New picture ready / Picture will be removed | 新しい画像を選択済み / 画像は保存時に削除されます | プロフィール画像の選択・準備、保存、削除予定を区別する。 |
| Remote data is being shown（連絡先候補） | 同期または自動検出したデータを表示中 | 手動の値がなく、synced:またはobservedの値があると候補が生成される。表示側には自動検出由来プロフィールの候補を除外する処理があり、実画面の表示範囲は未確定。Remote一般には適用しない。 |

アドレス帳の検出・設定・接続テストの各段階、連絡先の読み込み・検索・複製、および接続したサービス由来・メールから自動検出・Goferに保存されたデータを区別する。

### contact operations and provider checks

| English / context | 日本語 | Usage |
|---|---|---|
| Gmail contact preflight is unavailable / Outlook contact preflight is unavailable | Gmailに同じメールアドレスの連絡先があるか確認できません / Outlookに同じメールアドレスの連絡先があるか確認できません | 新しく追加する同期先で同じメールアドレスの既存連絡先を検索する処理で、認証情報を扱う機能が利用できず検索を開始できない。確認対象を示し、Preflightを機械的に「事前確認」と訳さない。同じアドレスを必ずしも重複登録とみなさない。 |
| It is being written there now. | 指定した場所への書き込みを処理中です。 | 外部サービスへの複製で書き込み操作がキューに登録された段階でも表示され、実際の書き込み開始・完了は保証しない。Gofer内の保存完了と外部への書き込み完了を区別する。 |
| Contact saved / Could not move the contact | 連絡先を保存しました / 連絡先を移動できませんでした | Gofer内の保存成功／移動失敗。移動では外部への書き込み完了を待ってから元の連絡先を削除する処理へ進む。複製時の書き込み通知とは区別する。 |
| failed to unify contact | 連絡先を統合できませんでした | 連絡先の統合処理で保存に失敗した場合。 |
| {count} selected. | {count}件選択中 | P7B-07と統一し、単数・複数キーで同じ表現を使用する。 |
| Create contacts from message From addresses. | メールの差出人アドレスから連絡先を自動作成します。 | 差出人を検出元とする自動作成の設定。自動検出と自動作成・自動登録の各処理を区別する。 |
| {count} contact(s) kept | 連絡先を{count}件残しました | 同期先で削除された連絡先を、その場所を除いて残した件数。処理方法の選択が必要な連絡先と区別する。 |
| invalid contact avatar / invalid contact avatar action | プロフィール画像のデータが無効です / プロフィール画像の操作指定が無効です | 画像データと、維持・削除・置換の操作指定の検証を区別する。 |

Gmail／Outlookの同期先追加時の検索では、一致なし、条件を満たす1件の既存データとの関連付け、複数件による保存中断を区別する。

### カレンダー予定の作成・変更

| English / concept | 日本語 | 適用条件 |
| --- | --- | --- |
| Checking the selection… | 削除対象を確認しています… | 削除範囲の取得・確認中。 |
| Accepted / declined / tentative / awaiting / delegated | 参加 / 不参加 / 未定 / 未回答 / 代理を指定 | 他の参加者の回答・状態。人数集計では「人」を使用し、Tentativeの空き時間における「仮の予定」と区別する。主催者は参加側に集計される。 |
| Old time / new time notification | 参加者に元の日時が通知されます。 / 参加者に新しい日時が通知されます。 | 予定の移動を元に戻す場合と移動する場合の事前案内。 |
| Event created / updated / deleted / moved | 予定を作成しました / 予定を更新しました / 予定を削除しました / 予定を移動しました | 作成・更新・削除・移動の成功を区別する。繰り返し全体では範囲を明示し、単発作成と繰り返し予定作成を区別する。 |
| Deletion not confirmed / Event not moved | 削除結果を確認できませんでした / 予定の移動 | 結果未確認は明確な失敗と区別する。移動見出しは失敗と結果未確認で共用されるため断定しない。 |
| Meeting saved. Guest notifications are being delivered. | 予定を保存しました。参加者への通知を送信中です。 | 予定の保存と通知送信を別段階として扱い、通知完了を断定しない。 |
| Copy without Teams / Meeting replaced | Teams情報を含まない予定のコピー / 会議の置き換え | Teams情報を除いたコピーを先に作成し、元の予定を削除して置き換える。 |
| Meeting availability | オンライン会議の利用可否 | Google Meet／Microsoft Teamsの対応状況・機能の利用可否を確認する処理。カレンダーや参加者の空き時間確認とは区別する。 |
| Choose a calendar before checking meeting availability. | オンライン会議の利用可否を確認する前に、カレンダーを選択してください。 | handleUserCalendarMeetingOptions、readMeetingCapabilityおよび予定作成画面のオンライン会議設定経路。後続の server.error.invalid_meeting_availability_request と server.error.could_not_show_meeting_availability にも同じ条件で適用する。 |

Series方針変更に伴う固定3キーと別枠11キーの修正により、現行日本語辞書から「予定シリーズ」はなくなった。既存の返答／回答／返信の方向別方針は維持する。

### カレンダーの入力検証と会議設定

| English / concept | 日本語 | 適用条件 |
| --- | --- | --- |
| Repeat frequency / repeat interval | 繰り返し周期 / 繰り返し間隔 | parseCalendarRecurrenceDraftは日・週・月・年の周期と1〜99の数値の間隔を別に管理する。「2週間ごと」では周期は週、間隔は2。既存の同期間隔等の方針は変更しない。 |
| choose a valid repeat frequency | 正しい繰り返し周期を選択してください | 周期値の入力検証。 |
| invalid series confirmation | 繰り返し予定の日付リセットの確認内容が正しくありません | reset_series_datesと確認チェックボックスの値の検証。個別変更した日付のリセットを確認し、日時そのものの検証と区別する。関連確認メッセージ・操作ラベルにも整合させる。 |
| Calendar OAuth is not configured | カレンダーのOAuth認証が設定されていません | Gmail／OutlookのOAuth認証基盤が未設定の場合。CalDAV等を含む一般的なカレンダー認証とは区別し、既存のOAuth関連確定訳は維持する。 |
| Could not load cached calendar events. | キャッシュされた予定を読み込めませんでした。 | 接続先から取得してローカルに保存されたキャッシュの読込失敗。利用者による予定の保存と区別する。 |
| invalid Teams details setting | Teamsの会議情報を削除する設定が正しくありません | 会議置き換え時に元のTeams参加情報を説明文から除くremove_teams_detailsの検証。一般的な会議設定やリンク生成と区別する。 |
| enter valid guest email addresses | 参加者の名前またはメールアドレスを確認してください | 不正なアドレスと表示名の長さ超過で共用。原文と条件の不一致はI18N-026。 |
| Calendar is busy / write access could not be verified | カレンダーで別の処理を実行中です / カレンダーの書き込み権限を確認できませんでした | 処理競合と空き状況、権限確認不能と権限不足を区別する。 |
| Meeting request / draft / setting / link not ready | オンライン会議のリクエスト / 会議の作成途中のデータ / 会議の設定 / リンクの準備ができていません | Meet／Teamsの準備要求を会議招待メールと区別し、作成途中データ・設定値・リンク未準備と失敗を区別する。 |
| Cancelled event / configuration changed | 取り消された予定 / カレンダーの設定が変更されました | 予定の取消と操作のキャンセルを区別。設定変更後は対象に応じて予定の作成画面または予定を開き直す。 |
| Could not show meeting availability. / Invalid meeting availability request. | オンライン会議の利用可否を表示できませんでした。 / オンライン会議の利用可否を確認するリクエストが正しくありません。 | P7B-12の方針をG0718・G0826に適用。Google Meet／Teamsの利用可否で、空き時間確認ではない。 |

P7B-12までのSeries／Occurrenceおよび返答／回答／返信の方向別方針を維持する。

### calendar mail, connection checks and session history

| English / context | 日本語 | Usage |
|---|---|---|
| Microsoft Teams meeting | Microsoft Teams会議 | 予定のオンライン会議の参加先がTeamsの場合の表示名。 |
| Event / Invitation / Invitation response / Cancelled event | 予定 / 招待 / 招待への回答 / 取り消された予定 | メール内の予定カードの種類。Invitation responseはiCalendar METHOD:REPLYに基づく共用種別名で、送受信方向を判定せず通常表示・スレッド表示に使う方向別方針の例外。送信済みメールにも適用され得るが実表示は未確認。管理操作のイベントとは別。 |
| Outgoing invitation response | この招待への回答：参加します。 / この招待への回答：欠席します。 / この招待への回答：未定です。 | 参加者の意思を受信者である主催者へ伝える送信メール本文では「回答」を使う。本人の操作・送信状態に使う「返答」と、他の参加者の状態表示「参加／不参加／未定」を区別し、既存の返答／回答／返信の方向別方針を維持する。 |
| Invitation / cancellation email | 予定への招待：{summary} / 取り消し：{summary} | 件名と本文で共用。取消通知は予定全体の取消と招待対象からの除外の双方を含み得る。 |
| Empty event title in outgoing calendar email | 予定 | 招待・取消・転送・回答のメールに挿入する予定名が空の場合の代替文字列。予定カードの「無題の予定」と用途を区別する。 |
| Add to calendar / Update in calendar / Remove from calendar | カレンダーに追加 / カレンダーの予定を更新 / カレンダーから削除 | 招待メールから対象の予定をカレンダーに追加・更新・削除する操作。削除は取消通知に対応する既存予定に対する操作。 |
| Untitled event | 無題の予定 | 予定カードの件名がない場合の代替名。 |
| Gmail API mail access / Microsoft Graph mail | Gmail APIによるメールアクセス / Microsoft Graphによるメールアクセス | 接続確認の対象名。成功時は別の成功メッセージを表示し、この対象名だけで接続成功を意味しない。 |
| Authenticator app / Existing sign-in | 認証アプリ / 既存のサインイン | セッション履歴のサインイン方法。後者は方法が旧形式など個別に識別されない場合の表示。 |
| Legacy assurance | 旧形式の認証 | セッション履歴の旧形式等の認証状態。サインイン方法の「既存のサインイン」と別の項目。 |
| Passkey with PIN or biometrics | PINまたは生体認証を使ったパスキー | PINまたは生体認証を伴うパスキーによる認証状態。 |
| With / without authenticator app | 認証アプリ使用 / 認証アプリ不使用 | セッション履歴のTOTP使用有無に対応する認証状態。認証要素数一般やパスキーのPIN・生体認証とは区別する。 |
| Unknown browser or device | 不明なブラウザーまたはデバイス | セッションの利用元を示す情報がない場合の代替表示。 |

## 同期・接続・アカウント

### Service setup and network

| English | 日本語 | Usage |
|---|---|---|
| Client ID | クライアントID | OAuth or external service setup field. |
| Client Secret | クライアントシークレット | OAuth client credential. |
| Redirect URI | リダイレクトURI | Exact callback value configured at the external provider. Preserve the URI itself. |
| Access Token | アクセストークン | Credential granting access to an API. |
| Refresh Token | リフレッシュトークン | Credential used to renew an access token. |
| IMAP Host | IMAPホスト | Incoming IMAP server host field. |
| SMTP Host | SMTPホスト | Outgoing mail server host field. |
| Connect through proxy / Connection route | 接続経路 | Selector for the default route, a direct connection, or a registered proxy. |
| Connect through a proxy | プロキシを経由して接続 | Accessible name of the switch that enables a proxy connection. |
| Send through | 送信方法 | Selection of the sending route for a sender identity. |
| Another SMTP server | 別のSMTPサーバーを使用 | Option to use a sender identity's own SMTP server. |
| Encryption | 暗号化方式 | Selection of a transport mode such as TLS, STARTTLS, or unencrypted. |
| Connection test / Test | 接続テスト | Action that checks whether a server or account can connect. |
| Test again | 再テスト | Runs the connection test again. |
| Add anyway / Create anyway / Save anyway | 追加を続行 / 作成を続行 / 保存を続行 | Continue the respective action after a connection test fails. For an action proceeding despite an error or warning, prefer「続行」when appropriate. |
| Skip test | 接続テストを省略 | Proceed without waiting for the connection test result; distinguish this from continuing after failure. |
| Add Email / Add email | メール機能を追加 | Add the mail service to an existing account; distinguish this from adding a message or email address. |
| Incoming Mail / Sending Mail | 受信設定 / 送信設定 | Section headings for IMAP and SMTP connection settings, respectively; apply by context. |
| Test and create | 接続テストの後に追加 | Shared step heading for creating an account and adding mail to an existing account. |
| Test and save | 接続テストの後に保存 | Connection wizard step heading for saving settings. |
| Check the connection | 接続を確認 | Supporting text for a wizard step, not necessarily the action that runs a connection test. |
| Repair and Full Resync | 修復と全再同期 | Gmail repair and full resync; do not imply that every message is fetched again. |
| Retry | 再試行 | Use for directly rerunning an operation. |
| Try Again | アカウント設定に戻る | For `settings.account.try_again`, which returns to account settings; describe the destination when an action navigates rather than retries. |
| STARTTLS | STARTTLS | Protocol command/mode. Preserve capitalization. |
| Reverse Proxy | リバースプロキシ | Proxy in front of Gofer. |
| Rate Limit | レート制限 | Limit on request frequency. |
| Endpoint | エンドポイント | Specific protocol/service address. Preserve URI or host value. |
| Log Level | ログレベル | Logging verbosity setting. |

When a successful connection test still requires the user to confirm adding,
creating, or saving, do not imply that the operation happens automatically.
Apply these terms by function and UI role, not mechanically to every key with
the same English text.
| Local sign-in | ローカルサインイン | Authentication to a Gofer account with its local identifier and credentials. Source keys `security.local.title`, `security.local.identifier`, `security.local.description`. |
| Application sign-in | 外部サービスでのサインイン | External identities used to sign in to Gofer, distinct from connecting a mailbox. |

“Local sign-in” and “Application sign-in” name different authentication paths. The former uses Gofer's local account identifier and password/passkey. The latter uses an external identity provider. Keep the distinction explicit in headings and descriptions.

### Mail synchronization and background work

| English / context | 日本語 | Usage |
|---|---|---|
| Regular sync | 通常の同期 | Ordinary mail synchronization, distinct from Gmail repair and full resync. |
| Background mail work | バックグラウンドメール処理 | Heading for retained background mail work. |
| Mail operations / Mail operation | メールの処理 | 設定見出し・種別の代替名のほか、通知、エラー、状態取得、処理一覧にも適用する。一般的なユーザー操作に一律適用しない。 |
| Mark folder as read / Mark a folder as read | フォルダー内をすべて既読にする | Bulk action on the messages in a folder. |
| Next try | 次回再試行日時 | Next retry time in operation details. |
| Retry now | 今すぐ再試行 | Schedule a failed operation to retry. |
| Reconcile now | 処理結果を確認 | Check an uncertain operation's existing result on the remote server; continue with required work such as saving if needed. Not read-only, ordinary synchronization, a simple retry, resending mail, or Gmail repair. |
| Sent copy | 送信済みメールの保存 | Filing a copy in Sent after sending, distinct from sending the message. |
| Undo in Gofer | Gofer内で取り消す | Undo a parked local change in Gofer, not an action already performed on the remote server. |
| Queued (sync target) | 順番待ち | A sync target awaiting its turn. |
| Queued (background operation) | 実行待ち | Background mail work awaiting execution. |
| Queued (operation details) | 登録日時 | Time the operation was queued; a timestamp field, not its state. |
| Queued (outgoing mail) | 送信待ち | Existing outgoing-message status. |
| Skipped (sync progress) | スキップ済み | 共用状態表示。同期無効や修復実行中など、スキップ理由を限定しない。I18N-030参照。 |
| Waiting | 待機中 | A waiting status; retain the specific operation context. |
| Account Sync Mode | アカウントの同期方式 | Account-level synchronization methods and targets; distinct from Sync interval「同期間隔」. |
| Real-time | リアルタイム | IMAP IDLE folder synchronization area. |
| Unified tags | 統合タグ | Aggregate and manage the display of same-named labels across accounts; does not merge or modify the account-specific labels themselves. |
| Choose a Sent folder | 送信済み用のフォルダーを選択 | Link to choose the account's Sent folder; preserve Folder「フォルダー」. |

### Outlook webhook notification status

| English / context | 日本語 | Usage |
|---|---|---|
| Not working | 動作異常 | Webhook subscription failure, including initial subscription failure, not only a previously working service stopping. |
| Working | 正常に動作中 | Required webhook subscriptions are working. |
| Starting | 準備中 | Webhook subscription setup is pending. |
| Why webhook notifications aren't working | Webhook通知が動作していない理由 | Accessible name for the failure-reason control. |
| Why webhook notifications are unavailable | Webhook通知を利用できない理由 | Accessible name for the unavailable-configuration reason control. |
| Scheduled checks | 定期確認 | Outlook account's alternative to webhook notifications. |
| Webhook notifications | Webhook通知 | Outlook account notification option. |

Apply Working / Not working wording to webhook or similar system operating states, not indiscriminately to other contexts. Test connection remains「接続テスト」; in Outlook webhook settings it tests Microsoft's reachability to Gofer's notification URL by creating subscriptions.

### account deletion, discovery and connection

| English / context | 日本語 | Usage |
|---|---|---|
| Starting… | 処理中… | 今回のアカウント削除要求の送信中。ほかのStartingに一律適用しない。 |
| Deleting account… / Deleting… / Deleting | アカウントを削除中… / 削除中… / 削除中 | 受付後の非同期削除の通知・処理中表示・状態表示。 |
| Account deleted / Could not delete account | アカウントを削除しました / アカウントを削除できませんでした | 削除完了の確認後／削除要求失敗時の通知。受付と完了を区別する。 |
| Removing {email} / removed from Gofer | {email}を削除中です。このページを離れても削除処理はバックグラウンドで継続します。 / {email}とそのローカルデータをGoferから削除しました。 | 外部接続アカウントの削除受付後と完了確認後を区別する。Goferユーザー自体、個別サービスの無効化、外部サービス側のデータ削除とは別。失敗時の状態と通知の差はI18N-070・071を参照。 |
| Account cleanup busy / cleanup failed | アカウントの削除処理が混み合っています。削除を再試行してください / アカウントの削除に伴うクリーンアップに失敗しました：{detail} | 削除処理の同時実行上限と削除中アカウントのクリーンアップ失敗を区別する。詳細は変換可能なら翻訳され、未知のエラーは原文のまま残る。 |
| IMAP capability probe succeeded. / SMTP EHLO probe succeeded. | IMAPサーバーの応答を確認しました。 / SMTPサーバーの応答を確認しました。 | 自動検出のCAPABILITY／EHLO応答確認。利用者に分かりやすくコマンド名を省略したもので、認証や送受信を含む接続テスト成功とは別。 |
| Connection successful / Connection failed | 接続に成功しました / 接続に失敗しました | 接続テストの成功／失敗。 |
| Test could not be completed / No result returned | 接続テストを完了できませんでした / 接続テストの結果を取得できませんでした | 結果全体を取得できない場合／対象サービスの結果がない場合。 |
| Could not test the connection. / Testing connection… | 接続テストを実行できませんでした。 / 接続テスト中… | テスト要求の失敗／実行中。 |
| Saved; type to replace | 保存済み。変更する場合は入力してください。 | 差出人情報の保存済みSMTPパスワード欄のプレースホルダー。 |
| enter the SMTP server | SMTPサーバーを指定してください | SMTPホストが空の場合と独自SMTPサーバーが未指定の場合。 |
| server host is required | サーバーのホストを指定してください | 複数の接続・セキュリティ処理でのホスト必須検証。 |
| choose a valid hex color | 有効なカラーコードを指定してください | 16進数形式のカラーコードの検証。 |
| invalid form | フォームデータが無効です | 共用フォーム解析エラー。`server.error.invalid_form_data` と統一。 |
| too many accounts | アカウント数の上限を超えています | 同期設定で更新対象が256を超えた場合等。Gofer全体の登録可能数の上限と混同しない。 |
| account saved; synchronization could not be started / restarted | アカウントは保存されましたが、同期を開始できませんでした / アカウントは保存されましたが、同期を再開できませんでした | 設定保存成功と同期開始／再開の失敗を区別する。 |
| mailbox OAuth is not configured / mailbox OAuth is unavailable / unsupported oauth provider | メールアカウントのOAuthが設定されていません / メールアカウントのOAuthを利用できません / 対応していないOAuthプロバイダーです | 未設定、利用不可、非対応を区別し、連絡先・カレンダーを含む共用先でも成立させる。 |
| No further identities yet. / Used for new messages / Uses the account's signature | 追加の差出人情報はありません。 / 新規メールに使用 / アカウントの署名を使用 | 追加差出人の一覧、既定状態、アカウント署名の利用状態。 |
| No proxies are saved yet. / Saved. The account is reconnecting. | 保存済みのプロキシはありません。 / 保存しました。アカウントを再接続しています。 | 接続経路のプロキシ設定。保存後の再接続表示は実際の開始を保証するか後続確認。 |

後続のSTARTTLS関連文言ではTLSハンドシェイクと暗号化後の確認という固有の意味を保持する。既存確定訳には遡及適用しない。

OAuthによるメールアカウント接続では、プロバイダーへのサインイン、アクセス許可、認可情報の保存、アカウント情報の更新、同期開始を区別する。保存失敗と保存後の情報更新失敗はアカウントの再接続を、同期開始失敗は同期の再試行を案内する。直接同じ処理を再実行する場合は「再試行してください」とし、再接続など具体的な再操作を示す場合は再試行の表現を重ねない。アドレス帳サービスへの権限は「アドレス帳へのアクセス」とする。

ユーザー設定からインポートしたアカウントの「!」は、不足する認証情報に対応するウィザードの項目を示す。入力必須の欄は別に設定され、無効な欄や無効化したサービスの扱いは異なる。メール設定では接続テストを省略して保存できるため、テストは必要に応じて行うと案内する。認証情報の保存、同期設定の復帰、実際の同期成功を区別する。原文のテスト案内との差異はI18N-079、再接続成功通知の制約はI18N-080を参照。

Gmail／Outlookのアカウント標準の送信方式と、手動の差出人情報に指定する独自SMTPを区別する。Gmailは独自SMTPを使用できるが、Outlookでは使用できない。接続設定の説明は標準送信を示す。OAuthアカウントのメールアドレスや接続方法を変更するときの案内は、再度のアクセス許可を示す。

差出人情報はメール送信用の名前・アドレス・返信先・署名・送信経路を指し、GoferへのサインインIDとは区別する。既定の差出人は新規メールの初期値で、アカウント自身の差出人名が空欄ならアカウント名を使用する。返信先が未指定の場合は差出人アドレスに返信される。プロバイダーから取得した差出人情報は取得元で名前・アドレスを変更し、Goferでは署名を設定する。

アカウントの送信サーバーと差出人情報ごとの「別のSMTPサーバー」を区別する。JMAPのドメイン単位の送信許可は該当ドメインのアドレスを対象とする。別のSMTPサーバーで送信するときも対象アカウントの送信済みフォルダーへのコピー保存は別処理である。接続テストの成功はSMTPサーバーへの接続と認証の成功であり、メールの送信成功を意味しない。追加不可案内の表示条件はI18N-078、SMTPテスト準備エラーの未翻訳経路はI18N-015を参照。

JMAPの接続テストは、メールアドレスやホストから候補を探す場合と指定されたセッションURLを使う場合を含むため「JMAPサーバーへの接続とサインインを確認します。」とする。検出したURLの入力と設定の保存は別の操作。暗号化されていない接続の例外はプロトコル・ホスト・ポートの組合せで判定する。

自動検出のSTARTTLS確認は暗号化接続の確立と、その後のサーバー応答確認の双方を示す。プロバイダー公開設定に記載されたOAuth2対応、サーバーが応答で通知したOAuth2対応、および実際のOAuth認証成功を区別する。設定の自動検出と、認証を含む接続テストの成功も別である。

### account services and connection tests

以下は当時の確定訳の記録。Contactsの機能・サービス名には上記の新方針を適用し、既存辞書の見直しは最終段階の横断監査で行う。

| English / context | 日本語 | Usage |
|---|---|---|
| Connection successful | 接続に成功しました | 通常の接続テストの成功。P7B-03の自動検出時のサーバー応答確認とは区別する。 |
| Gmail API mail access successful | Gmail APIによるメールアクセスに成功しました | Gmail APIによるメールアクセスの確認成功。 |
| Microsoft Graph mail access successful | Microsoft Graphによるメールアクセスに成功しました | Microsoft Graphによるメールアクセスの確認成功。 |
| Checking incoming mail access… / Checking outgoing mail delivery… | 受信サーバーへの接続を確認中… / 送信サーバーへの接続を確認中… | IMAP／SMTPの接続・認証確認中の表示。 |
| Google auth is not configured / Google OAuth is not configured | Google認証が設定されていません / Google OAuthが設定されていません | 各使用箇所における認証・OAuthの未設定。 |
| Microsoft OAuth is not configured | Microsoft OAuthが設定されていません | Microsoft OAuthの未設定。 |
| Shows events from the selected provider calendars. | 接続したサービスのカレンダーから、選択したカレンダーの予定を表示します。 | Gofer側で選択したカレンダーの予定を表示する。 |
| Syncs provider contacts into Gofer. | 接続したサービスの連絡先をGoferに同期します。 | 接続したサービスからGoferへの同期。 |
| Calendar not configured. / Contacts not configured. | カレンダーは設定されていません。 / 連絡先は設定されていません。 | 各サービスの未設定。 |
| Not used for contacts. | 連絡先には使用していません。 | 連絡先の同期が有効でない状態を未設定と区別する。 |
| Use Edit to enable/disable services. | 「編集」からサービスを有効または無効にできます。 | サービスの編集操作の案内。 |
| Nothing changes until you add the email. | メール機能を追加するまでは変更されません。 | 既存アカウントにメール機能を追加するウィザード。 |
| Account created / Email added | アカウントを追加しました。 / メール機能を追加しました。 | 新規アカウントの追加と既存アカウントへのメール機能追加を区別する。アドレス帳・カレンダーは続けて設定でき、メール設定の変更はメールデータの変更と区別する。 |
| Connection test incomplete / no service result | もう一度試すか、アカウントの認証情報を確認してください / サービスへの接続確認の結果が返ってきません | テスト結果全体が取得できない場合と、特定サービスの結果が欠落した場合の補足。接続テストの成功と設定の保存成功は別。 |
| Test typed / saved settings | 入力した設定で両方のサーバーにサインインします。保存するまでは変更されません。 / 入力した設定でJMAPサーバーを探してサインインします。保存するまでは変更されません。 / このアカウントの接続を確認します。保存するまでは変更されません。 | パスワード認証のIMAP・JMAPは編集中の設定、Gmail・Outlook等は保存済み接続をテストする。 |
| Personal outbound proxies | 自分の外部接続用プロキシ | 自分のアカウントだけが接続に使用できるプロキシ。管理者が個人による追加を禁止でき、管理者がローカルネットワーク上のプロキシを承認した場合を除き公開アドレスが必要。 |
| Gmail repair confirmation | Gmail「{メールアドレス}」のフォルダー一覧を再取得し、メタデータを再確認します。メールボックスが大きい場合は時間がかかることがあります。 | 前半 `Gmail「` と後半 `」のフォルダー一覧を再取得し、メタデータを再確認します。メールボックスが大きい場合は時間がかかることがあります。` の間にstrong要素でメールアドレスを挿入する。英語とは異なりGmailを前半に移し、空文字列・キー統合・実装変更なしで自然に連結する。 |
| JMAP session URL is required | JMAPセッションURLが必要です | JMAPセッションURLの必須入力。通常のホスト指定と区別する。 |
| Leave blank to use the email address. | 空欄の場合はメールアドレスを使用します。 | JMAPユーザー名の入力案内。 |
| webmail account is not available | 一般ユーザーのアカウントを利用できません | Gofer一般ユーザーのアカウントに関する共用エラー。接続先メールアカウントと区別する。 |

Gmail APIのプロフィール取得、Microsoft Graphのメールフォルダー取得、IMAP／SMTPの接続・認証確認は、実際のメール送受信や配送完了を保証しない。Providerは技術名称やプロバイダー別診断では「プロバイダー」を維持し、接続済み外部サービスについての利用者向け説明では文脈に応じて「接続したサービス」を採用する。「接続先の連絡先」のような語感の重複は避ける。既存の「プロバイダー」「接続先」等の確定訳に一律に遡及適用しない。

### メール同期とバックグラウンド処理

| English / context | 日本語 | 適用条件 |
| --- | --- | --- |
| Conversation regroup / Regroup | スレッドの再構築 / 再構築 | 件名によるグループ化設定を既存メールに適用し、スレッドの統合・分割を行う。メールの再取得・再同期ではない。一般的なGroup／Groupingには一律適用しない。後続の関連未翻訳キーにも適用する。 |
| Conversations regrouped / Regrouping stopped / Regrouping conversations… | スレッドを再構築しました / スレッドの再構築が中断されました / スレッドを再構築中… | 処理完了・中断・進行中を区別。確認件数はメール数で変更件数とは限らない。 |
| Regroup / Regroup existing mail | 再構築 / 既存メールのスレッドを再構築 | 設定画面の操作ボタン・見出し。 |
| Mail operation queued / Could not retry mail operation / failed to get mail operation status / Loading mail operations... | メールの処理を実行待ちに登録しました / メールの処理を再試行できませんでした / メールの処理状況を取得できませんでした / メールの処理一覧を読み込み中… | 既存の「メールの処理」方針を通知・エラー・状態取得・一覧に適用する。 |
| Gofer is trying them again now. | Goferが再試行を受け付けました。 | 再試行登録とワーカー通知後の表示。接続先での実行開始・成功を保証しない。後続の一括再試行見出しも受付・登録段階とし、I18N-027を参照。 |
| Cancel / Cancelling mail sync / Cancelling Gmail repair / Cancelling... / Sync cancelled | 中止 / メールの同期を中止しています / Gmailの修復を中止しています / 中止処理中… / 同期を中止しました | 中止要求、終了前の処理中表示、完了を区別する。他領域のCancelには一律適用しない。 |
| Could not cancel sync | 同期の中止要求の結果を確認できませんでした | 通信例外時もサーバーへの要求到達はあり得る。明確な失敗と結果未確認を区別し、I18N-029を参照。 |
| Mail sync already running / Mail sync is already running / Another sync is already running. | メールの同期を実行中です / メールの同期を実行中です / 別の同期を実行中です。 | 実行中と別同期との競合を区別する。 |
| Sync finished / Sync finished with issues / Sync cancelled / Sync could not start | 同期が終了しました / 同期に問題が発生し、終了しました / 同期を中止しました / 同期を開始できませんでした | 通常終了、問題を伴う終了、中止、開始失敗を区別する。問題を伴う終了は全成功やユーザーによる中止を意味しない。 |
| {count} cancelled. / failed. / did not finish. | {count}アカウントの処理が中止されました。 / {count}アカウントの処理に失敗しました。 / {count}アカウントの処理が完了しませんでした。 | 通常のメール同期とGmail修復・全再同期の通常経路でアカウント単位。中止・失敗・スキップはdone／completedに含まれ、not_doneは総数との差で重複しない。user_imap_manual.go、sync.goのsyncAccountsWithOperation、app.jsを確認。従来内部関数への重複ID直接入力は排除が保証されず将来経路へ一般化しない。原文にない単位を補う場合はサーバー側の集計元まで確認する。 |
| {count} operation(s) currently retained locally | ローカルに保持されている処理一覧：{count}項目 | MailOperationsList.Totalはlen(Groups)+len(Operations)。一覧項目数、要確認項目数、個々の再試行可能処理数、対象メール数を区別する。I18N-028参照。 |
| Not scheduled | 日時未設定 | mailOperationTimeLabelのゼロ日時の共用表示。再試行予定時刻に限定せず個別問題番号は付けない。 |
| Updates as work changes | 処理状況に応じて自動更新 | 操作一覧が状態変更に応じて更新される。 |

設定保存とWorkerの再起動・反映失敗を区別する。UndoはGofer内の変更取り消しであり接続先での取り消し完了を意味しない。同期進捗情報がない状態と対象アカウントがない状態、メールボックスとアカウント、同期とGmail修復の共用通知を区別する。

### 同期結果とIDLE設定

| English / context | 日本語 | 適用条件 |
| --- | --- | --- |
| IMAP IDLE / IDLE folders | IMAP IDLE / IDLE監視対象のフォルダー | IDLEはIMAPの技術名称として維持し、一般的な待機状態と区別する。 |
| Force sync, including IDLE folders. | すべてのアカウントを手動同期 | サイドバーの手動同期はIDLE監視対象も含む。定期同期とは対象が異なるため、操作名では技術的補足を省いても処理の違いを維持する。 |
| Polled folders | 定期確認するフォルダー | IDLE監視対象を除外して定期的に確認する対象。 |
| Sync complete / Mail synced / Mail sync partly finished | 同期が終了しました / メールの同期が完了しました / メールの同期に問題が発生し、終了しました | 総数なしのモード終了、正常完了、部分失敗を区別する。 |
| Mail sync cancellation requested. / Stopping the foreground sync... / Cancelled | メール同期の中止要求を受け付けました。 / 実行中の同期を中止しています… / 中止済み | 中止要求受付、処理中、個別状態を区別し、受付を中止完了としない。 |
| Skipped / {count} already running. | スキップ済み / {count}アカウントの処理をスキップしました。 | 同期無効や修復実行中など理由を限定しない。G0541の集計単位はアカウント数。失敗とスキップを併記する通知など関連未翻訳キーにも適用する。I18N-030参照。 |
| save idle folders failed / restart idle watchers failed | IDLE監視対象のフォルダー設定を保存できませんでした / 設定は保存されましたが、IDLE監視を再開できませんでした | フォルダー設定の保存失敗と、保存後の再開に必要なアカウント取得失敗を区別する。前者でも同期間隔は先に保存され得る。 |
| Mail sync started for 1 account. | 1件のアカウントでメール同期を開始しました。 | 1アカウントを対象とする同期開始の応答。 |

## インポート・エクスポート・移行

### Data import, export and migration

| English / context | 日本語 | Usage |
|---|---|---|
| Import / Export | インポート / エクスポート | Actions for mail, rules or environment migration data. |
| Imports / Exports | インポート一覧 / エクスポート一覧 | Mail import and export job list headings. |
| Start import / Start export | インポートを開始 / エクスポートを開始 | Begin the selected operation. |
| Upload and review / Review import | アップロードして内容を確認 / インポート内容を確認 | Distinguish upload, review, start and completion. |
| Into account / Where the messages go | インポート先のアカウント / インポート先フォルダー | Distinguish destination account and folder. |
| Don't import | インポートしない | Exclude a selected mail import source. |
| Copy or move | コピーまたは移動 | Cross-account mail operation or mode. |
| Folders and where they go | 移行元と移行先 | Folder mapping heading for both copy and move. |
| Transfers (job list) / Could not list transfers | コピー・移動一覧 / コピー・移動の一覧を取得できませんでした | Cross-account job list heading and its retrieval error. |
| Transfer (between accounts) | コピー・移動 / 移行 | Choose according to the operation; distinguish mail Forward「転送」. |
| Keep both / Replace / Replace settings | 両方を残す / 置き換える / 設定を置き換える | Distinguish contact replacement from account settings replacement. |
| Skip (import) | スキップ | Exclude an item during import; do not apply mechanically to skipping connection tests. |
| In Gofer, same email / In Gofer, same name | Gofer内の同一メールアドレス / Gofer内の同じ名前 | Existing contact matched by email or name. |
| In the profile (contact conflict) | インポート元のデータ | The import side of a contact comparison only. |
| Already connected / Needs reconnecting | 接続済み / 再接続が必要 | Account connection states. |
| Not available here | この環境では利用不可 | Provider sign-in unavailable in this Gofer environment; not a general translation. |
| Go to Accounts | アカウント設定を開く | Open account settings after import. |

Environment migration data includes preferences, accounts, signatures, mail rules and contacts. It excludes passwords and sign-in information and is distinct from mail content import and export. Explain the included data when「ユーザー設定」alone is insufficient. Profile means personal information「プロフィール」, the Gofer sign-in account「ユーザーアカウント」or environment migration data「ユーザー設定」according to context.

Copy retains source messages. Distinguish ordinary move from moving with permanent source deletion, as specified in the mail terms. Keep both and Skip are shared conflict choices and must not be restricted to one item type. Contacts sharing an email address cannot both be kept. Align account settings replacement descriptions with the conditions for retaining credentials and existing mail. Importing settings does not complete account authentication or connection. Distinguish list headings from action buttons. Mail rule import and export follow the rules section above.

#### profile import and mail migration results

Profile／Profile fileは環境移行データの「ユーザー設定／ユーザー設定ファイル」とし、個人情報の「プロフィール」と区別する。プレビューの連絡先・署名・メールルール件数はファイル内の対象数であり、実行結果では連絡先の追加・置き換え・スキップ、署名の追加を別々に示す。署名名は先頭4件と「ほか{count}件」をリストとして連結する。

コピー・移動の移行元と移行先、メールファイルのインポート先を区別し、Forwardの「転送」と混同しない。コピー済み・インポート済み・失敗・重複は個々のメールを「通」で数える。重複は移行先フォルダーのMessage-IDとの一致で判定し、処理中に保存したIDも対象となる。移動では重複も移行先に保存済みとして元メールの削除対象になり得る。一覧は「重複メール：{count}通」、通知は「移行先に同じメールが{count}通ありました。」とする。

アカウント間のコピーでは元のメールを残し、移動では移行先への保存後に元をゴミ箱へ移す。完全削除を伴う移動は元をゴミ箱に残さない。進行表示のフォルダー名は処理中の移行元であり、フォルダー自体ではなく「内のメール」をコピー・移動する。中止時のコピー済み数は新たにコピーした数で、移行先の重複数を含まない。完了通知に表示する開始時の対象件数と実際の成功数の不一致候補はI18N-067を参照。

中止要求中は「中止処理中…」、中止済みは「コピーを中止しました／移動を中止しました」、エラーによる再開可能な未完了は「メールのコピーを完了できませんでした／メールの移動を完了できませんでした」と区別する。

G0903「メールファイル{count}件」は独立したインポート元名とZIP内フォルダー名に続く名称に用いる。G1093「インポート元{count}件」は物理フォルダー数ではなく `len(data.Sources)` によるmbox、eml群、ZIP内フォルダー等のインポート元単位の数で、英語原文より実際の集計対象を優先する。後続の `transfer.import.summary` 翻訳時はこの句との自然な連結を構成する。

#### mail export and shared counts

メールのエクスポートでは、一覧取得失敗を「エクスポート一覧を取得できませんでした」、ダウンロード時のジョブ情報読み込み失敗を「エクスポート情報を読み込めませんでした」、機能利用不可を「メールのエクスポートを利用できません」とする。対象未選択時は「エクスポートするフォルダーを1つ以上選択してください。」と案内する。一覧取得エラーのアカウント一覧取得失敗との共用はI18N-036を参照。

結果の「エクスポート済み：{count}通」「エクスポート失敗：{count}通」は書き出し成功数と個別失敗数を表し、本文がGoferに未保存のため除外された数とは区別する。共用メール件数「{count}通」は独立表示と進捗・概要・中止結果などの連結文言で使用する。エクスポートの中止済み状態は「中止済み」、エクスポート・インポート・コピー／移動の共用開始状態は「開始中…」、ダイアログ内容の読込中は「読み込み中…」とする。

## 設定・外観・通知

### Settings, security, administration

| English | 日本語 | Usage |
|---|---|---|
| Settings | 設定 | UI section. |
| Appearance | 外観 | Visual theme and layout settings. |
| Regional | 地域設定 | Settings category or section for language, date and time formats, and time zone. |
| Infinite scroll | スクロールで自動読み込み | Automatically loads additional messages when scrolling to the edge of the list. |
| Pagination | ページ送り | Navigation through message pages using previous and next controls. |
| Activity (katakana spelling) | アクティビティ | When transliteration is appropriate, omit the trailing long vowel mark. Recorded history normally uses「履歴」instead. |
| Theme / style | テーマ / スタイル | Theme colors versus the visual style selector; use the user-facing style names below. |
| Visual Style | 表示スタイル | Gofer interface style selection. Distinct from color mode and theme colors. |
| Color Mode | カラーモード | Light or dark appearance mode. |
| Text weight | 文字の太さ | Font weight settings for individual interface areas. Distinct from font family and font size. |
| Classic (visual style) | クラシック | User-facing name of the Classic visual style. |
| Custom (visual style) | カスタム | User-facing name of the Custom visual style. |
| Express (visual style) | エクスプレス | User-facing name of the Express visual style. |
| Minimal (visual style) | ミニマル | User-facing name of the Minimal visual style. |
| Base (theme builder) | ベースモード | Light or dark base selection used to generate a custom theme. |
| Primary color (theme) | メインカラー | Primary color used in the theme builder and individual theme color settings. |
| Secondary color (theme) | サブカラー | Secondary color used in the theme builder and individual theme color settings. |
| Tint (theme) | 色合い | Theme tint setting. |
| Focus ring | フォーカス枠 | Visual focus indicator around interactive controls. |
| Reading pane | メール閲覧領域 | Area used to display and read email messages. |
| Sync / synchronization | 同期 / 同期処理 | Action or process. |
| Sync interval / Sync Frequency | 同期間隔 | Repeat interval and scheduled check frequency, e.g.「5分ごと」. |
| Polling | ポーリング / 定期確認 | Use「ポーリング」in technical diagnostics; use「定期確認」for a user-facing interval label. |
| Sign in / sign out | サインイン / サインアウト | Application authentication. For mail provider flows, use「ログイン」if the actual provider screen says so. |
| Password / app password | パスワード / アプリ用パスワード | Keep provider-specific names verbatim if they differ. |
| Passkey | パスキー | Standard term. |
| Authenticator app | 認証アプリ / 2段階認証アプリ | Use the latter when the second sign-in factor needs to be explicit. |
| TOTP | TOTP | Protocol acronym. Use「認証コード」for a code generated by a two-factor authenticator app. |
| Two-step verification (2SV) | 2段階認証 | Multiple authentication steps; user-facing authenticator-app setup may use「2段階認証アプリ」. |
| Two-factor authentication (2FA) | 2要素認証 | Authentication using two different factor categories; use where the technical distinction matters. |
| Multi-factor authentication (MFA) | 多要素認証 | Authentication using multiple factor categories; use for technical policy and requirements. |
| Recovery code | リカバリーコード | Security setup and sign-in. Candidate「復旧コード」needs product-context review. |
| Session | セッション | Sign-in session. |
| Token | トークン | Preserve token type in surrounding text: setup, reset, invitation, access. |
| Credential | 認証情報 | Username/password, token or key as applicable. |
| Administrator / admin panel | 管理者 / 管理画面 | Person/role and UI. |
| User | ユーザー | Gofer application account holder. |
| Owner (initial setup role) | 所有者 | The Gofer user that owns existing or newly initialized data during initial setup. Keep distinct from「管理者」, which is an administrative role. |
| Setup token | セットアップトークン | Private token used to open initial setup. Keep distinct from invitation and password-reset tokens. |
| Username | ユーザー名 | Identifier used to sign in to a Gofer account. |
| Allowlist | 許可リスト | Host/network policy。メール接続の通知・エラーで操作対象を明示する必要がある場合は「リスト」と省略しない。 |
| Exception | 例外 | Explicitly approved security exception. |
| Plaintext | 平文 | Unencrypted network traffic. |
| Private network | プライベートネットワーク | Technical explanation; user-facing help may say「ローカルネットワーク」when accurate. |
| Diagnostics | 診断 | Troubleshooting/operational information. |
| Provider | プロバイダー | Service implementation, e.g. Google; use「サービス」in general help when clearer. |
| Server | サーバー | Host providing protocol service. |
| Timeout | タイムアウト | Maximum wait; do not translate as expiration. |

### Color names

Use these names consistently for folder icon colors, theme presets and compose colors. Gray and Slate are distinct. Violet and Purple both use「紫」in the current UI; reconsider if they must be distinguished within the same set of choices.

| English | 日本語 | Usage |
|---|---|---|
| Amber | アンバー | Folder icon and theme preset color. |
| Blue | 青 | Folder icon, theme preset and compose color. |
| Green | 緑 | Folder icon, theme preset and compose color. |
| Orange | オレンジ | Folder icon, theme preset and compose color. |
| Pink | ピンク | Folder icon, theme preset and compose color. |
| Red | 赤 | Folder icon, theme preset and compose color. |
| Slate | スレートグレー | Folder icon and theme preset color; distinct from Gray. |
| Teal | 青緑 | Folder icon, theme preset and compose color. |
| Violet | 紫 | Folder icon and theme preset color. |
| Indigo | インディゴ | Theme preset color. |
| Gray | グレー | Compose color; distinct from Slate. |
| Purple | 紫 | Compose color. |
| Yellow | 黄 | Compose color. |

### 中間実機検証後の表示上の確定訳

| English / context | 日本語 | Usage |
|---|---|---|
| Selected calendars | 同期するカレンダー | 同期対象の選択。表示対象との区別を保つ。 |
| Final status / Current run provider activity | 結果 / プロバイダー別の実行結果 | プロフィール画像診断の絞り込み項目／現在または直近の実行結果。 |
| No reading pane / Infinite scroll | 分割なし / 自動読み込み | それぞれ画面配置とスクロール方式の選択肢。Reading pane一般の確定訳は「メール閲覧領域」を維持する。 |
| Test and save / Test and create | 接続テストと保存 / 接続テストと追加 | 接続ウィザードの工程名。 |

### 外観・署名・通知と接続設定

| English / context | 日本語 | 適用条件 |
| --- | --- | --- |
| Loading / saving appearance | 外観設定を読み込み中… / 外観設定を保存できませんでした。もう一度お試しください。 | フォルダー・ビュー・タグの外観設定の読み込みと保存を区別する。 |
| Save assignments / save signature | アカウントへの署名の割り当てを保存 / 署名を保存 | アカウントへの割り当てと署名自体の保存を区別する。削除後は使用中のアカウントで自動挿入されなくなる。 |
| Signature total | 署名：{count}件 | 共用署名一覧の件数を簡潔に表示する。 |
| CardDAV / JMAP address books | CardDAVのアドレス帳 / JMAPのアドレス帳 | 個別のアドレス帳が対象。CardDAVの検出準備・検出失敗とJMAPの検索中を区別する。 |
| Web Push / push subscription | Web Push通知 / プッシュ通知の購読情報 | 通知の有効化と購読情報の保存を区別する。 |
| Test notification sent / failed | テスト通知を送信しました / テスト通知の送信失敗 | 送信と受信を区別する。送信前の設定保存失敗でも失敗見出しが共用される現状はI18N-032参照。 |
| Passkey registration / creation / saving | パスキーの登録開始 / パスキーの作成 / パスキーの保存 | 登録開始、端末での作成、作成後の保存を処理段階に応じて区別する。 |
| Invalid color / invalid choice | 無効な設定値 / 選択した設定が無効です | 前者は色設定の検証表示、後者は通知設定の選択値エラー。前者のアカウントID未取得時の到達は後続確認。 |
| Finishing Microsoft sign-in | 最終処理中… | 認証完了後、リダイレクト前の表示。 |

### 外観と設定の状態表示

| English / context | 日本語 | 適用条件 |
| --- | --- | --- |
| Failed / Save failed / Saved / Saving / Saving… / Success | 失敗 / 保存に失敗しました / 保存済み / 保存中 / 保存中… / 成功 | 複数の設定・色・署名で共用する状態表示。特定機能に限定しない。 |
| Colors changed | 色の変更：{count}項目 | ライト・ダーク両モードの上書き項目数の合計。同一項目でも両モードにあれば2項目。 |
| Invalid appearance / folder appearance | 外観設定が無効です。 | フォルダー・ビュー・タグの共用入力検証。対象別の読み込み・保存失敗には対象名を付ける。 |
| Invalid JSON / invalid settings | JSONの形式が不正です / 選択した設定が無効です | JSON解析と設定値の検証を区別する。 |
| Translation request is too large | 翻訳リクエストがサイズ制限を超えています | 翻訳要求のサイズ制限。翻訳対象のメール本文のサイズとは区別する。 |
| Express has no dark mode | エクスプレススタイルではダークモードを利用できません | 表示スタイルとカラーモードを区別する。 |
| Theme base | ここで選択したモードがすべての外観設定のベースになります。 | カスタムテーマのライト・ダークのベースモードと後続設定の関係。 |
| Heading font weight | タイトルや件名に使用する見出し用フォントの文字の太さ | フォントの種類ではなく文字の太さを調整する。 |
| Translate action / translation service | メール本文の表示領域に翻訳ボタンを表示します。 / GoogleのWeb翻訳サービス | 本文の右横や本文データ内に限定せず、内部接続先は利用者向けにサービスとする。 |
| Email-link registration | メールリンクの登録を要求しました / メールリンクの登録を要求できませんでした | ブラウザーへの要求、ブラウザーでの承認、メールリンク経由の確認を区別する。要求だけでは登録完了を確認できない。 |

## 認証・セキュリティ

### Setup and authentication terminology

| English / concept | 日本語 | Usage |
|---|---|---|
| Two-factor authenticator app | 2段階認証アプリ | User-facing wording for a required second factor in Gofer sign-in and setup. |
| Authenticator setup key | セットアップキー | Shared secret for TOTP enrollment. Specify「2段階認証アプリのセットアップキー」when needed; distinguish from the Gofer setup token. |
| Manual authenticator setup key | 手動設定用セットアップキー | Enrollment without a QR code. |
| TOTP code | 認証コード | Code generated by the two-factor authenticator app. |
| Passphrase | パスワード | Use for ordinary password settings; retain distinctions where context requires them. |
| Add a passkey | パスキーの登録 | Register a passkey as a sign-in method. |
| Recovery code acknowledgement | リカバリーコードの保存確認 | The user confirms they have saved the codes. |
| Stable user ID | 固定のユーザーID | Persistent internal user identifier. |
| Mandatory authentication | Goferでのサインインを必須にする | Requiring authentication to Gofer itself. |
| 120-bit | 120bit | Technical unit for security strength. |
| Authenticator credential | 2段階認証情報 | The enrolled factor/secret, distinct from the authenticator app used to generate codes. |
| Remaining recovery codes | 未使用のリカバリーコード | Codes that have not been used. State whether they remain valid when explaining recovery. |
| Authenticator repair | 2段階認証アプリの再設定 | 新しいアプリの登録により以前の認証情報を無効にする復旧・再設定。新規設定・登録とは区別する。Avoid「修復」and「交換用認証アプリ」. |
| Private token | 非公開トークン | A secret token issued or shown to a user/admin. Keep invitation, setup, and reset tokens distinct. |
| Webmail user | Goferの一般ユーザー | A Gofer account for a webmail user, as distinct from a connected mail-provider account and from an administrator. |
| Request (password reset) | リクエスト | Use for the IT operation of asking an administrator to issue a reset token. Do not mechanically translate it as「申請」. |
| Automatic sign-in | 自動サインイン | Use only when the operation creates a session and proceeds without another user sign-in action. |
| Mailbox ownership | メールボックスの所有権 | Data ownership associated with a Gofer user. Keep distinct from administrator role. |
| Generate recovery codes | リカバリーコードを生成 | The operation that creates a batch. |
| Save recovery codes | リカバリーコードを保存 | Copying/printing and retaining the displayed batch. |
| Generate and save recovery codes | リカバリーコードを生成・保存 | Use when the instruction covers both operations. |

In setup and recovery flows, translate the user-visible result rather than internal implementation terminology when that preserves the same condition. Name session invalidation and one-time code limits explicitly when they affect the user.

### Security history and authentication management

| English / context | 日本語 | Usage |
|---|---|---|
| Security activity events / View activity | セキュリティの履歴 / セキュリティの履歴を開く | Security history; name the kind of recorded history as appropriate in other contexts. |
| Learn what application sign-in authorizes | 外部サービスでのサインインに伴うアクセス権限を確認 | Accessible name for the authorization scope explanation, not sign-in instructions. |
| Sign-in identity connected / disconnected | サインインIDを関連付け / サインインIDの関連付けを解除 | Goferへの外部サインイン手段の関連付け・解除であり、メールアカウント接続解除とは別。Provider controls and states may use「接続」「接続済み」「接続を解除」. |
| Enrollment invitation revoked | 登録用の招待を無効化 | 管理者による意図的な招待の無効化。自然失効とは区別する。 |
| Setup access issued / rotated / verified | セットアップトークンを発行 / セットアップトークンを再発行 / セットアップトークンを検証 | These events identify the token; distinguish issuance, replacement, verification and completion of setup. Do not apply mechanically to every use of setup access. |
| Generate a different batch | リカバリーコードを再生成 | Generate a different pending batch, not additional active codes. |
| Generate new recovery codes | 新しいリカバリーコードを生成 | Generate a pending batch; existing codes remain valid at this stage. |
| Replace old recovery codes | リカバリーコードを置き換える | After the user confirms saving, activate the new batch and revoke unused old codes. |
| Revoke recovery codes / Revoke codes | リカバリーコードを無効にする / コードを無効にする | User-facing actions that revoke unused codes; do not generalize this wording to every use of revoke. |
| Save the new recovery codes | 新しいリカバリーコードを保存 | Save the displayed pending codes before confirming replacement. |
| Active / Last active (session) | 有効 / 最終利用日時 | An active session state and its last-used time, not necessarily the current session. |
| Signed in (event / time) | サインイン / サインイン日時 | Distinguish the event from the session time field. |
| Signed out / Session signed out | 終了 / セッションを無効化 | The shared status and time label covers session endings beyond manual sign-out; the latter is an event. |
| Sign out all other sessions | このセッション以外はすべてサインアウト | Other active sessions end; the current session remains. |
| Show older (session history) | 過去のセッションを表示 | Open older session history. |
| Verify with a passkey | パスキーで本人確認 | Additional verification for sensitive actions, distinct from signing in again. |
| Passkey extra authentication setting | パスキー認証後の追加認証の設定 | パスキー認証に続いて認証アプリのコードを要求する設定。有効化・無効化の双方に使い、Goferへのサインイン完了後の認証とはしない。 |
| Registered passkeys / remaining recovery codes | {count}件登録済み / 残り{count}個 | 前者は登録済みパスキー数、後者は未使用かつ無効化されていないリカバリーコード数。 |
| No other active sessions / other active sessions signed out | 無効化の対象となるセッションはありませんでした。 / 他の有効なセッションを無効にしました。 | 対象0件と実際の無効化を区別する。現在のセッションは対象外。通常の本人によるサインアウトとも区別する。 |
| Loading older / no older / no session history | 過去のセッションを読み込み中… / これより前のセッションはありません。 / セッションの履歴はありません。 | 過去のセッションの取得中、追加取得対象なし、設定画面の履歴全体が空の状態を区別する。 |
| Manual setup key | 手動設定用キー | Authenticator setup key, distinct from the Gofer setup token. The existing general term「セットアップキー」remains valid. |
| New authenticator manual setup key | 新しい2段階認証アプリの手動設定用キー | Accessible name for the new authenticator's key. |
| Replacement authenticator manual setup key | 再設定用の2段階認証アプリの手動設定用キー | Accessible name for the replacement authenticator's key. |
| Verify the new / replacement authenticator | 新しい2段階認証アプリを確認 | The same wording can describe verifying either new or replacement setup. Enrollment, replacement and disabling have different effects on credentials, sessions and recovery codes. |

### Security event and access wording

| English / context | 日本語 | Usage |
|---|---|---|
| Setup token verified / Setup verification failed | セットアップトークンを確認 / セットアップトークンの確認に失敗 | 利用者向けセキュリティイベントの成功・失敗。初期設定の完了とは別。 |
| Administrator access lost / Could not verify administrator access | 管理者権限が失われました / 管理者権限を確認できませんでした | 権限の喪失とアクセス確認の失敗を区別し、追加本人確認そのものの失敗と混同しない。 |
| Security activity / Security activity completed or failed | セキュリティの履歴 / セキュリティに関する処理の完了・失敗 | 履歴画面と、個々のセキュリティ関連処理の成否を区別する。 |

## 管理・診断

### Administration: accounts, history and diagnostics

| English / context | 日本語 | Usage |
|---|---|---|
| Management Owner | 管理者 | The management-only identity created during initial setup. This specific usage does not replace Owner「所有者」for data or mailbox ownership. Explain how it differs from an ordinary administrator when translating the later setup descriptions. |
| Management account | 管理者アカウント | The administrator's own management account. |
| Management administrator | 管理者 | The administrator role in the management console. |
| Management user | 管理用ユーザー | A user of the management console. |
| Webmail user | 一般ユーザー | A Gofer user as distinct from a management identity or an external mail account;「Goferの一般ユーザー」remains appropriate where clarification is needed. |
| Webmail account (admin diagnostic scope) | 一般ユーザー | The selector uses a Gofer user ID. Do not apply this to an external provider's mail account. |
| People (admin navigation) | ユーザー管理 | Navigation category containing users, groups and administrators. For mail search and filters, People is「送受信者」; the established appearance icon label is「人々」and remains subject to later review. |
| Actor / Affected account | 操作者 / 対象アカウント | Columns in administrative and security history; the actor and affected Gofer account are distinct. |
| Avatar checks | プロフィール画像のチェック | Administration's avatar diagnostics. |
| Require password change | パスワードの変更を要求 | An administrator requires another Gofer user to change their password. |
| Instance policy / Management policy | システム全体のポリシー / 管理者向けポリシー | Authentication requirements by scope; distinguish from a user's individual requirement. |
| Pending (user enrollment) | 登録待ち | User enrollment status for both G507 `admin.users.stat.pending` and G516 `admin.value.pending`. It is independent of invitation-token status, which can be unissued, active, expired or revoked. Pending for queued work remains「実行待ち」. |
| Idle / Waiting / Pending (processing) | 待機中 / 待機中 / 実行待ち | A diagnostic run in its normal inactive state, a process waiting, and queued work respectively. Distinguish idle from cancellation and errors; keep server and JS labels consistent. |
| Verifying… | 本人確認中… | Additional administrator identity verification in progress. |
| Latest administrative changes | 最新の管理者操作履歴 | The management overview’s recent administration history, including system and CLI operator activity where applicable. |
| Save retention | 保存 | The confirmation button within a retention-settings dialog; use the established common action name. |
| Security activity settings | セキュリティの履歴設定 | Security-history retention settings. |
| Domain brand fallback / Website icon fallback | ドメインブランドによる代替 / Webサイトのアイコンによる代替 | Avatar provider roles for BIMI and the website icon. |
| Primary hash lookup / Open hash fallback | 優先ハッシュ検索 / オープンなハッシュ検索による代替 | Avatar provider roles for Gravatar and Libravatar respectively. |

### Administration: users, groups and sessions

| English / context | 日本語 | Usage |
|---|---|---|
| Sign out / Sign out everywhere (admin action) | セッションを無効化 / すべてのセッションを無効化 | An administrator ends another user's individual session or all their sessions. A person's voluntary sign-out remains「サインアウト」. |
| Remove from group / Remove selected | グループから外す / 選択したメンバーを外す | Remove group membership, not the user's account. |
| Remove two-factor requirement / Require two-factor | 2要素認証の必須設定を解除 / 2要素認証を必須にする | Change an administrator-imposed requirement; removing the requirement does not delete enrolled credentials. Distinguish two-step verification, two-factor authentication and multi-factor authentication by actual policy and usage. |
| Still to set up two-factor | 2段階認証の設定待ち | A user has not finished required two-factor setup. |
| Allowed servers / Mail sync off | サーバー許可リスト / メール同期無効 | The mail account's allowlist application status and its mail-sync setting respectively. Allowed servers is also the mail security settings tab. |
| Linked sign-in accounts | 関連付け済みのサインインID | External identities linked for sign-in, distinct from Gofer users and connected mail accounts. |
| Application identity and invitation state | サインインIDと招待の状態 | The user-list description distinguishes the Gofer sign-in identity and the invitation state. |
| Never used / Signed in (session count) | 未使用 / 有効なセッション数 | A missing last-used time and a count of currently valid sessions. Signed in as a time field remains「サインイン日時」. |
| Changed / Will change / Left out | 変更済みのユーザー / 変更対象のユーザー / 対象外のユーザー | The bulk-action result, preview target and excluded people respectively. |
| Change (user bulk actions) | 一括操作 | Opens the menu of actions on selected users. |

### 確定用語の補足

| English / context | 日本語 | Usage |
|---|---|---|
| Administrative action / administration history | 管理者操作 / 管理者操作履歴 | 管理者向け管理機能の操作・記録を指す。管理者本人の操作だけに限定せず、Gofer自身を主体とするシステム処理も含まれる場合がある。セキュリティイベントの履歴とは区別する。 |
| Administrator-only authentication page | 管理者専用認証ページ | 管理者だけが利用する独立したナビゲーション先。既存の確定訳と一時的な表記差がある場合は後続候補として記録し、今回遡及変更しない。 |
| Page / screen / dialog / panel / tab | ページ / 画面 / ダイアログ / パネル / タブ | 独立したWebページ・ナビゲーション先はページ、UI全体・表示領域は画面。残りは実装構造に従う。 |
| Issue / reissue / revoke an invitation token | 招待トークンを発行 / 再発行 / 無効化 | 新規発行、既存トークンを置き換えて再発行、利用不能にする操作を区別する。 |
| Password reset / issue a sign-in reset token | パスワード再設定 / サインイン再設定トークンの発行 | パスワード再設定と、そのために使うトークン発行を区別する。 |
| Sign-in / additional identity verification | サインイン / 追加本人確認 | 通常のサインイン過程と、追加で管理者本人を確認する段階を混同しない。 |
| Individual two-factor requirement / instance-wide two-step policy | 個別認証要件の2要素認証 / 全体認証方針の2段階認証 | 利用者個別にパスキー等の要素条件を課す要件と、全体ポリシーで認証段階を求める設定を実際の要件に基づいて使い分ける。 |

既存確定訳との一時的な不整合や個別修正候補は、承認を得るまで保持し、後続修正候補として記録する。

#### 承認済み確定訳の具体例

| 英語原文・用途 | 確定訳 | 用途・適用条件 |
|---|---|---|
| Administration（履歴タブ） | 管理者操作 | 履歴タブ名。一般ユーザーの操作と区別する。 |
| Administrative changes | 管理者操作履歴 | 管理者向け管理機能の操作・記録。管理者本人の操作だけに限定せず、Gofer自身を主体とするシステム処理も含まれる場合がある。 |
| Administration record settings | 管理者操作履歴の設定 | 管理者操作履歴の保存設定。 |
| Gofer Admin（専用認証ページ） | Gofer管理者ページ | 管理者専用の独立した認証ページ。 |
| Sign in to Admin | 管理者ページにサインイン | 管理者専用ページへのサインイン。 |
| Sign in to Gofer Admin | Gofer管理者ページにサインイン | Gofer管理者ページへのサインイン。 |
| Use webmail sign-in | 一般ユーザーのサインインページへ | 一般ユーザー向け独立ページへの移動。 |
| Issue and show token | 招待トークンを発行して表示 | 招待トークンを新たに発行する操作。 |
| Rotate and show token | 招待トークンを再発行して表示 | 既存の招待トークンを置き換えて発行する操作。 |
| Invite as | 招待時の役割 | 招待時に指定する役割。 |
| I saved the invitation | 招待情報を保存しました | 招待情報の保存完了を示す。 |
| Create / Generate reset token | 再設定トークンを発行 | 再設定に使うトークンを発行する操作。 |
| Password-reset token created | パスワード再設定トークンを発行しました | パスワード再設定トークンの発行結果。 |
| Sign-in reset token created | サインイン再設定トークンを発行しました | サインイン再設定トークンの発行結果。 |
| Verify and sign in | 本人確認してサインイン | 本人確認後にサインインする操作。 |
| Verify administrator session | 管理者の本人確認 | 管理者本人を追加確認する操作。 |
| Require two-factor（個別要件） | 2要素認証を必須にする | 個別認証要件。パスキー単独で要件を満たせる場合がある。 |
| Change two-factor requirement（個別要件） | 2要素認証の必須設定を変更 | 個別利用者に対する要素要件の変更。 |
| Two-factor sign-in（全体方針） | サインイン時の2段階認証 | システム全体の認証方針における段階を表す。 |

管理者操作関連3キーと個別認証要件の一括操作2キーの後続修正は完了した。共通項目G105・G489は実装調査の上、現行訳維持が承認された。個別要件と同じ用語へ機械的に置き換えず、将来の周辺文言・実機確認で包括的表現を再検討できる。

| English / context | 日本語 | Usage |
|---|---|---|
| Changes made to them / Changes they made | このユーザーへの管理者操作 / このユーザーによる管理者操作 | 管理操作履歴の対象ユーザーと操作者による絞り込みを区別。 |
| Require two-factor / Remove two-factor requirement（個別要件・一括操作） | 2要素認証を必須にする / 2要素認証の必須設定を解除 | 一括操作の個別要件。解除は認証情報の削除ではなく、全体要件は残り得る。 |
| Two-factor / Still to set up two-factor（G105・G489） | 2段階認証 / 2段階認証の設定待ち | 複数の認証要件を扱う共通表示と未充足者のフィルター。現行訳維持を承認済み。 |

#### user and group administration

招待トークンの再発行は既存の未使用招待を無効化し、新しいトークンを発行する。G0059は「招待トークンを再発行しますか？」。G0060は使用可能な記号を「 . _ - 」と直接示す。実際のユーザー名は前後の空白を除いて3〜32文字の半角英数字・これらの記号で、先頭と末尾は半角英数字に限る。現行英語原文と承認済み日本語案内は位置条件を記載しないため、製品側の改善候補I18N-039として管理する。

グループ削除はメンバーの所属を外すが、アカウント・メール・サインインを変更しない。メンバー除外とGoferユーザー自体の削除を区別し、ユーザー削除でも接続先プロバイダーのデータは変更されない。管理者本人の変更がない状態は「このユーザーによる管理者操作履歴はありません。」、外部IDがない状態は「関連付け済みのサインインIDはありません。」とし、既存の履歴・ID方針を適用する。

セッション一覧の空状態は「現在有効なセッションはありません。」、一括無効化の変更不要理由は「有効なセッションがありません」。一括操作では変更対象、対象外と変更不要を区別し、操作ごとに所属済み・未所属、無効・有効、個別の2要素認証必須設定、パスワード変更必須設定の状態を示す。最後の有効な管理者を失う場合は「有効な管理者がいなくなるため操作できません」。個別の2要素認証必須設定の解除は認証情報の削除ではなく、全体方針も別に適用され得る。パスワード変更必須は変更完了とは別である。

件数は文脈に応じて「グループ{count}件」「{count}人」（メンバー）、「ユーザー{count}人」「{count}人選択中」「パスキー{count}件」「残り{count}個」（未使用・未無効化のリカバリーコード）、「セッション{count}件を無効化」とする。単数・複数キーではそれぞれの原文の数値・プレースホルダーを維持する。

#### administration settings and history

セキュリティの履歴はサインイン・セキュリティイベントを、管理者操作履歴は管理機能の操作・システム処理の記録を指す。機能名・見出しには「管理者操作履歴」、空状態の説明文には「管理者操作の履歴はまだありません。」を用いる。両履歴画面で共用するページ移動用アクセシブル名は「履歴のページ移動」。英語原文の共用範囲の問題と支援技術による未確認事項はI18N-010を参照。

セキュリティ履歴の件数は「イベント{count}件」、絞り込み時は「条件に一致するイベント{count}件」。管理者数は「管理者{count}人」、メールアカウント数は「アカウント{count}件」、削除処理中のユーザー数は「{count}人を削除中」。管理者一覧ではパスキー件数に続けて「リカバリーコード：残り{count}個」とし、未使用かつ未無効化のコードを数える。

メールアドレスのドメイン制限はメールボックス自身のアドレスに適用し、送信先の制限ではない。許可リストの制限なしと拒否対象なしを区別する。適用除外ユーザーは拒否一覧の検査対象外であり、「すべてのメールボックスが許可リストの範囲内です。」の原文側の表示範囲はI18N-041を参照。メール接続のセキュリティの例外はHTTP自動検出、暗号化されていない通信、プライベート接続先を含み、既存の区別を維持する。

プロキシ削除後の通知は「プロキシを削除しました。アカウントの再接続中です。」。処理の呼び出しと実際の接続成功は別であり、通知の制約はI18N-043を参照。プロキシがない状態の直接接続と、保存済みパスワードを空欄で維持する操作を区別する。

管理者アカウントはGofer一般ユーザーのアカウントと区別する。管理者専用画面、管理者権限が必要なエラー、管理者セッションの確認失敗も区別する。全体方針は「サインイン時の2段階認証」、個別要件は「2要素認証」の既存方針に従う。履歴へのアクセス確認失敗と履歴読込失敗は両履歴画面で共用し、保存設定取得失敗にも後者を使う実装上の制約はI18N-044を参照。

### Administration: mail security

| English / context | 日本語 | Usage |
|---|---|---|
| Mailbox address domains / Email domain | メールアドレスのドメイン | メールボックス自身のアドレスに対する制限またはHTTP自動検出の例外対象。メール送信先のドメインを制限するものではない。 |
| Apply the lists / Don't apply the lists | 許可リストを適用する / 許可リストから除外 | 選択した一般ユーザーへの許可リスト適用を戻す／適用対象から外す操作。登録項目の削除ではない。適用除外後もメール接続のセキュリティの例外による制限は適用される。 |
| Allowed / Refused | 許可 / 拒否 | Gmail・Outlookへの接続に関する設定状態。許可・取り消しの操作名とは区別する。 |
| Outbound proxies | 外部接続用プロキシ | Goferから外部への接続に使用する。Goferへの接続に用いるリバースプロキシとは別。 |
| Make it for everyone / Limit to chosen people | すべての一般ユーザーに許可 / 選択したユーザーのみ許可 | 管理者が登録したプロキシの利用対象を指定する操作。 |
| Use as the default proxy | 既定のプロキシとして使用 | 既定の接続経路の指定。プロキシの利用対象の指定とは別。 |
| HTTP discovery | HTTPによる自動検出 | HTTPSの検出元がすべて失敗した後、指定したメールドメインにHTTP自動検出を許可する例外。暗号化されていないメール通信の例外とは別。 |
| Plaintext transport / Plaintext mail transport | 暗号化されていない通信 / 暗号化されていないメール通信 | 指定されたHTTP・IMAP・SMTP接続先でTLSなしの通信を許可する例外。HTTP自動検出およびプライベート接続先の例外とは別。 |
| Private target / Private discovery or mail target | プライベート接続先 / 自動検出・メール接続のプライベート接続先 | 非公開接続先の例外。プライベートIPのほか、ループバック、リンクローカル、その他の内部アドレス等を含む。プロキシの接続先も指定できる。 |
| Security exceptions | セキュリティの例外 | 通常は禁止されている通信・接続を管理者が指定条件に限って許可する設定で、プログラム上の例外処理とは異なる。HTTP自動検出、暗号化されていない通信、プライベート接続先は別々の例外。承認は許可リストへの登録を意味しない。revokeは「取り消す」とし、許可リストへの登録・削除と区別する。 |
| Exact host | ホスト（完全一致） | 例外と外部接続用プロキシの共用入力欄。例外ではホストの完全一致条件を保持する。 |

接続拒否時の例外追加は、制限解除を要求せず可能な対応として案内する。本人が管理できる場合は追加できることと設定へのリンクを、そうでない場合は管理者へ依頼できることを示す。拒否理由と案内は実装側の空白で連結される。I18N-042の取得エラー共用とI18N-043のプロキシ削除後の再接続通知は別の問題として維持する。

### Administration: avatar and contact diagnostics

| English / context | 日本語 | Usage |
|---|---|---|
| All outcomes / All providers / All statuses | すべて | 対象名が独立した見出しとして表示されるフィルターの全件選択肢。対象が不明瞭になる表示に一律適用しない。同じ機能のサーバー描画とJavaScript更新は統一する。 |
| Found / Missing / Missing avatars | 検出 / 未検出 / 未検出のプロフィール画像 | プロフィール画像の検出結果・件数。エラー、スキップ、未確認、未試行と実装上の状態に応じて区別する。 |
| Due check / Full recheck | 定期チェック中 / 全件再チェック中 | 定期チェックはチェック待ち、再試行可能、有効期限切れ等を対象とする。全件再チェックは既知の全送信者を対象とする。 |
| Avatar source mix / Sender registry | プロフィール画像の取得元の内訳 / 送信者一覧 | 使用中のプロフィール画像の取得元別内訳／登録済み送信者の一覧。 |
| Avatar provider / source / destination | プロバイダー / 取得元 / 取得先 | サービス提供者、画像の由来、URLの接続先を文脈で区別する。取得先URLのスキーム・ホスト等の非対応と画像形式の非対応は別。 |
| Avatar events / senders / attempt history | イベント / 送信者一覧 / プロフィール画像のチェック履歴 | イベントは取得試行の個別記録で、送信者一覧とは別。履歴はエラー詳細を含むが取得元別のグループ表示とは限らない。 |
| Loading / loading more / no matches / unable to load | 読み込み中 / さらに読み込み中 / 条件に一致する対象なし / 読み込めませんでした | プロフィール画像診断で初回・追加読込、絞り込み後の空状態、取得失敗を区別し、GoとJavaScriptの同義文言を揃える。 |
| Avatar assignments / lookup outcomes / matching items | 割り当て済み {count}件 / チェック結果の合計 {count}件 / 条件に一致する… {count}件 | 割り当て済みは取得元別使用数の合計、チェック結果は取得元ごとの確認済みとスキップの合計。一覧の一致件数は絞り込み後の送信者またはイベントの全件数で、読み込み済み件数ではない。 |
| Avatar visibility / authorization / access expired | 閲覧権限の確認 / アクセス権の確認 / アクセス期限切れ | 閲覧可能範囲、取得前のアクセス権確認、アクセス期限切れを区別する。後者の共用エラーと実際の失敗理由の不一致はI18N-045を参照。 |
| Invalid provider avatar / fetch / read / unsupported image / too large | プロバイダーのプロフィール画像のURLが無効 / 取得できない / 読み取れない / 画像形式非対応 / サイズ超過 | URL解析・リクエスト生成、取得要求、応答本文の読み取り、応答形式、サイズの各段階を区別する。 |
| Avatar warmup / recheck | プロフィール画像の事前取得 / 再チェック | 事前取得は表示対象の候補を確認しバックグラウンド取得に登録する。再チェックは対象を改めてチェック処理に登録する。定期チェック・全件再チェックの範囲は上記を参照。 |
| Contact event history / no activity | 連絡先のイベント履歴 / 連絡先のイベント履歴はまだありません。 | 自動検出・再取得・削除だけでなく同期なども含む履歴と空状態。 |
| Last completed backfill / started / finished | 最終再取得日時 / 開始 / 終了 | 最終完了イベントの日時と、現在または直近の実行開始・終了日時を区別する。 |
| Account contacts synced | アカウントの連絡先の同期が完了 | メールアカウントの外部サービスとの連絡先同期完了。個々の連絡先のGofer Syncとは区別する。 |
| Diagnostic status retrieval failed | 診断データを取得できませんでした | 連絡先・ラベル等の診断対象を付け、状態・集計データの取得失敗を示す。 |
| Contact registry | 連絡先の登録状況 | 連絡先数の指標群の見出し。 |
| Backfill（連絡先診断） | 再取得 | Goferに保存済みのメールを走査し、送信者・受信者から不足する連絡先を作成する。外部プロバイダーからの連絡先取得・同期とは別。G113のselected accountはGofer一般ユーザー、G129のinstance backfillは全Gofer一般ユーザーを対象とする。 |
| Backfill requested / Backfill started | 連絡先の再取得を要求 / 連絡先の再取得を開始 | 再取得の要求・開始を示す履歴イベント。完了は「連絡先の再取得が完了」。要求の表現は既存確定訳との整合を優先する。 |
| Backfill run / Backfilling | 連絡先の再取得状況 / 連絡先を再取得中 | 再取得の実行状況の見出しと実行中の状態。 |
| Contact Sync Queued | 連絡先の同期待ち | 連絡先同期の履歴イベント。他のQueued関連の既存確定訳には一律適用しない。 |
| Observed contacts / Suppressed contacts | 自動検出した連絡先 / 自動登録を禁止した連絡先 | メール等から自動検出した連絡先と、削除後の自動登録を禁止した連絡先の数。 |

### Administration: label and mail operation diagnostics

| English / context | 日本語 | Usage |
|---|---|---|
| History cursor（Gmail同期） | 同期履歴ID | Gmail APIのhistoryIdを使用した同期位置。 |
| IMAP rows / Known labels | IMAPのメールレコード数 / 把握済みのラベル数 | IMAP由来のメールレコード数と把握済みラベル数。画面上の行数ではない。 |
| Gmail API parity / Outlook Graph parity | Gmail APIとIMAPの対応状況 / Outlook GraphとIMAPの対応状況 | 各APIとIMAPのメール・フォルダーの対応状況。 |
| Parity delta / Parity status | メール件数の差 / 状態 | APIまたはGraph側とIMAP側のメール件数の差、および診断対象の状態。Readyは「正常」、Repairは「修復が必要」。 |
| Outgoing failed / SMTP failed / Sent-copy failed | 送信失敗 / SMTP処理の失敗 / 送信済みメールの保存失敗 | 送信、SMTP処理、送信成功後のコピー保存の各失敗を区別する。 |
| Completed sends pruned | 送信完了記録の削除数 | 保持期間整理で削除された送信完了の処理記録。メール本体の削除数とは別。 |
| Mutation queue / Queued mutations | ラベル変更キュー / ラベル変更の実行待ち | ラベル変更のキューと実行待ち件数。Mutationはラベルやメール状態を変更する処理で、対象に応じて訳す。 |
| Scanned / Skipped identity | スキャン済み / スキップ数 | 直近同期の走査数／プロバイダー処理のスキップ数。後者は識別子不足以外のスキップも集計する。 |
| Not found / Not found remotely | 見つからなかったメール / 接続先で見つからなかったメール | 直近同期／直近プロバイダー処理の集計に応じて使い分ける。 |
| Backfillable（ラベル診断） | プロバイダーIDの補完対象 | Gmail／Graph IDが欠ける一方、有効なInternet Message-IDを持つメールの候補数。保存済みメールから連絡先を作成する連絡先診断のBackfill「再取得」とは別。 |
| SMTP ambiguous | SMTP処理の結果不明 | SMTP処理の結果が不明な件数。失敗とは断定しない。送信と送信済みメールの保存も別の処理として区別する。 |
| Active（メール処理） | 待機中・処理中 | 両状態の合計を示す場合は処理中だけを表す訳にしない。 |
| Oldest pending | 未処理操作の最長経過時間 | 対象となる未完了操作の最古のcreated_atからの経過。待機だけでなく処理中・失敗・結果不明等も含み、処理できず保留された操作は除外する。 |
| Messages in no folder pruned | フォルダー未所属メールの削除数 | どのフォルダーにも所属しないメール自体の削除数。フォルダーや処理記録の削除ではない。Prunedは保持期間整理における削除対象を明確にする。 |
