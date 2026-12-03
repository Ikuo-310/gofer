# P7-A6 メールルール：対象・再分類・グループ・作業単位案

## 基準と対象

基準はv0.26.0、翻訳HEAD `1c51b9baf2c4baeb7e83ee40e0c60a28b2bda323`、調査開始時HEAD `890d3ec581dffddbcc28c1989f7ad8997b724cf2`。両ブランチは調査開始時にローカルとリモートのHEADが一致し、作業ツリーはクリーン。Cc／Bcc表記統一後の翻訳開始基準HEADは `2a894412a65afd29bfd5a21da2ba556f00ed6abb`。`P6_REMAINING_CLASSIFICATION.json` のメールルール・元難易度A・元／現行untranslatedから102キーを抽出し、全件が`rules.*`、日本語辞書値が原文と一致、P7-A1〜A5元対象との重複が各0であることを確認した。

分類・グループ・バッチはChatGPT独立レビューPASS、ユーザー承認済み。JSONの調査時点の暫定statusとCc／Bcc統一後の参照情報は維持し、完了状態は進捗JSONと研究文書から判断する。グループはレビュー単位であり辞書キーを統合しない。JSONの`entries`に全102キーの原文・分類・用途・延期理由、`groups`にA候補と既存訳参照、`proposed_batches`に作業単位を記録する。対象調査時点では初回翻訳に着手していなかった。

## 集計

| 項目 | 件数 |
| --- | ---: |
| 元候補 | 102キー |
| A：ラベル・操作・選択肢 | 74キー |
| B：状態・結果 | 8キー |
| C：文章組み立て・入力例等 | 20キー |
| D：重要な警告等 | 0キー |
| Aの用途別グループ | 74 |
| Aの異なる英語原文 | 73 |
| 同一原文・異用途で分離 | 1種類 |
| reviewed参照候補のあるA | 23キー／23グループ |

Bは適用済み状態や不足・無効など、Cは履歴詳細の連結部品・件数と結合する進捗・文脈依存の入力例。Dが0でも削除にリスクがないという意味ではない。対象のDeleteはルールを削除する操作ラベルであり、確認や影響の説明は別キーにある。延期理由は各キーに記録する。

## 機能領域別内訳

| 領域 | A | B | C | D | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 適用範囲・状態 | 4 | 3 | 0 | 0 | 7 |
| メールへの操作 | 9 | 0 | 1 | 0 | 10 |
| アクティビティ | 6 | 1 | 14 | 0 | 21 |
| ルール管理・一括操作 | 15 | 0 | 1 | 0 | 16 |
| インポート・エクスポート | 6 | 2 | 0 | 0 | 8 |
| カテゴリー | 6 | 0 | 0 | 0 | 6 |
| 比較条件 | 15 | 0 | 1 | 0 | 16 |
| 検索・フィルター | 11 | 2 | 0 | 0 | 13 |
| 手動実行 | 2 | 0 | 3 | 0 | 5 |
| 合計 | 74 | 8 | 20 | 0 | 102 |

## 実装文脈

### 適用範囲・実行順序

`internal/models/mail_rule.go`、`internal/storage/mail_rules_apply.go`、`internal/handler/mail_rule_runs.go`、`internal/views/mail_rules.templ`を確認。Gofer内で同期された新着メールに対して順番にルールを評価し、実際の操作をキューに入れる。プロバイダー側のフィルター自体を作成する設定ではない。All accountsはルールの監視対象を限定しない設定で、Local foldersは受信対象に選べない。Any accountは一覧を絞るフィルターの無指定であり、ルール自身の適用範囲を変更しない。指定済みアカウントが消え、対象が残らない場合にNo accounts to watchと表示する。Activeは自動実行の設定、Inactiveは無効状態。Turned on／offは一覧フィルターの選択肢と適用中ピルである。

無効なルールは新着メールへ自動実行しないが、フォルダーが欠けていなければ手動実行できる。ルールは保存順ではなく`sort_order, created_at, id`順に評価され、ドラッグと一括の上下操作は順序を変更する。Stop hereは**条件に一致したメールに対して**後続ルールを適用しない設定。現在のルール内の各アクションを処理し履歴を記録した後で止め、他のメールや手動実行ジョブ全体を停止するものではない。Stops later rulesはその設定が有効な一覧バッジであり、手動実行のStopとは異なる。

On the mail inは新着メールのトリガー名ではなく、手動実行で既存メールの対象フォルダーを選ぶ欄の前置ラベルでCに延期。手動実行は対象範囲を調べ、一致数を確認した後に処理する。Checking messages…は確認段階、Changing messages…は処理段階で、いずれも別DOMの件数・`rules.run.of`等と連結するためC。Stopは実行ジョブを中断する操作。

### メールへの操作

`internal/storage/mail_rules_apply.go`と`mail_rule_accounts.go`を確認。Archiveはアカウントのアーカイブへ移す。Add labelはメールにラベルを付与し、Move to folderはメールをフォルダーへ移す。Mark as readは既読化、Starは状態名ではなくスターを付ける操作。Move to Trashはゴミ箱への移動で、Mark as spamは迷惑メールへの移動であり、IMAP／JMAPではサーバーの迷惑メールフィルターへの通知も行う。別アカウントへの移動にはコピー後の元削除方法の別設定があり、対象外の`rules.for_good.*`とP7-A5の確定訳も参照する。P6-Bの既読・スター・移動・ラベル等の確定訳を機能と品詞を確認して使う。

### 比較対象・演算子

`internal/views/mail_rules.templ`と`internal/mailrules/mailrules.go`を確認。What to test、How to compare、Text to compare withはそれぞれ対象・演算子・値入力のARIAラベル。Subjectは件名、Ccは受信者のCc、Folderは所属フォルダー、Mailing listはList-IDを比較する。In the message's accountはメールが属するアカウントの役割フォルダーを選ぶ項目である。

7演算子は対象・値と並ぶ独立選択欄で、リスト検索用テキストにも使われるが、表示上の文を単一文字列として連結するコードではないため暫定A。contains／starts with／ends withはそれぞれ部分・先頭・末尾一致、isは全体一致、isn't／doesn't containは否定。フォルダーではis／isn'tのみを使い所属の有無を比較する。文字列比較は小文字化して照合し、matches patternはGoの`regexp`構文の正規表現を`(?i)`付きでコンパイルし、部分一致も可能。複数値は肯定ならいずれか、否定なら全値が肯定条件に該当しないと成立する。差出人や宛先の名前・アドレスは別々の比較値で、空値は飛ばす。翻訳時は選択肢単体の意味に加え、条件行の語順とARIAラベルを確認する。

### アクティビティ・履歴

`internal/mailrules/notes.go`、`internal/storage/mail_rules_apply.go`、`internal/views/mail_rules.go`を確認。Activityはルール履歴を開くボタン、Rule activityはダイアログのタイトル、All rulesは履歴の絞り込み、Ruleはその入力欄のARIAラベル。Run by handは履歴詳細に付く実行由来、Show moreは追加の履歴読み込み、(no subject)は対象メールの件名欠落表示。Clear activityは履歴の消去であり、ルールやメールの削除ではない。P7-A3のアクティビティ表記と、P6-Bの文脈別既存訳を参照する。

候補中の`rules.activity.note.*`は13キーであり、依頼文の14キーという見込みとは1キー異なる。別名前空間の`rules.activity.by_hand`を加えた履歴関連の延期キーは14件。`archive`・`mark_read`・`move`・`spam`・`star`・`trash`は失敗時に対象外の`rules.activity.note.failed`の`{action}`に入る操作断片。`archived`・`marked_read`・`marked_spam`・`moved_trash`・`starred`は処理結果、`already_read`・`already_starred`は既に適用済みの状態。複数noteは`; `で連結し、詳細欄はルール名・差出人・手動実行・詳細を中点で連結する。対象外の`{folder}`・`{label}`・`{error}`、`rules.messages.one/other`なども関係するため、これら13キーと`activity.by_hand`はCに延期する。候補原文にはプレースホルダー・複数形キーはない。

### 管理・カテゴリー・フィルター

一括Changeは有効／無効、上下移動、カテゴリー追加・削除、選択分エクスポート、削除を含むメニューで、単一の設定値変更だけではない。Categoriesはルールを検索・一括管理するためのルール側タグであり、メールに付けるAdd labelとは異なる。Addはカテゴリー追加ダイアログでの確定ボタン、Add categories…はダイアログを開く一括操作、Add categoriesはその見出し。Receipts、Newsletters、Weekly digestはそれぞれメールラベル名・ルール名・比較値の入力例としてCに延期した。

Turned on／offの選択肢はA、適用中フィルターピルは状態としてB。サーバーはピル専用の`rules.filters.on_pill/off_pill`を使う一方、`assets/js/settings.js`の更新は選択肢`status_on/status_off`の表示名を取得する。同じピルにも現れるため、段階を分けても訳を整合させる。Actionはルール編集の単数選択欄、Actionsは一覧を絞る種類の見出し。Star／star／starredとArchive／archive／archivedは操作選択肢、失敗文用の操作断片、結果を区別する。

### インポート・エクスポート

`internal/handler/mail_rules_file.go`、`internal/mailrules/file.go`、`internal/views/mail_rules_import.templ`を確認。通常Exportは全ルール、一括Exportは選択ルールを実行順にGofer固有のJSONファイルで保存する。Import…は選択画面を開き、Rules fileでファイルを指定し、プレビュー後のImportで取り込む。既存ルールは置換せず、その後に追加し、同名時は選択や名前の番号付けを伴う。アカウントはアドレス、フォルダーは当該アカウント内のパスで対応付ける。参照が見つからないルールは無効になり、条件によっては後でフォルダーが見つかると再有効化される。ラベル文字列はルールに含まれ、参照フォルダーと同じ事前解決とは扱わない。Folder not foundは一覧バッジ、Not foundは不明なフォルダーを示す欄内の注記で、両方Bに延期した。

## グループと既存訳

A 74キーを74グループに分ける。同一原文Exportは全ルールと選択ルールで対象が違うため別グループ。後続翻訳で自然な同一訳を妨げない。その他、原文は類似してもAdd／Add categories、Action／Actionsは操作対象や表示箇所が異なる。選択肢とピルの描画上の共用関係は前節とJSONに記録する。

Cc／Bcc表記統一後に全74グループについて全領域のreviewed同一原文を再検索し、現行英語・日本語値のSHA-256を進捗の両ハッシュと照合した。A 23キー／23グループに候補があり、ハッシュ不一致の同一原文候補は0。以下とJSONは参考であり自動採用しない。特にActivityの連絡先「メール履歴」やArchiveの圧縮ファイルなど、対象外の異用途候補を機械的に流用しない。

| グループ | 原文 | reviewed参照候補 |
| --- | --- | --- |
| P7A6-G001 | All accounts | `js.mail.search.scope_all`「すべてのアカウント」、`mail.search.scope.all`「すべてのアカウント」 |
| P7A6-G002 | Archive | `shortcuts.archive`「アーカイブ」、`js.mail.card_field.archiveAction`「アーカイブ」、`js.mail.action.archive`「アーカイブ」、`mail.card_action.archive`「アーカイブ」、`folder.archive`「アーカイブ」、`js.compose.kind.archive`「圧縮ファイル」 |
| P7A6-G003 | Add label | `js.mail.labels.add`「ラベルを付ける」 |
| P7A6-G004 | Mark as read | `js.mail.action.mark_read`「既読にする」、`mail.actions.mark_read`「既読にする」 |
| P7A6-G007 | Star | `shortcuts.star`「スターを付ける」、`js.mail.card_field.starred`「スター」、`js.mail.action.star`「スターを付ける」 |
| P7A6-G008 | Move to Trash | `js.mail.delete_all.spam.confirm`「ゴミ箱に移動」、`contacts.action.trash`「ゴミ箱に移動」 |
| P7A6-G011 | Activity | `contacts.filters.activity`「メール履歴」 |
| P7A6-G013 | Clear activity | `js.settings.rules.clear`「アクティビティを消去」 |
| P7A6-G020 | Clear selection | `shortcuts.clear_selection`「選択を解除」 |
| P7A6-G021 | Delete | `shortcuts.delete`「削除」、`js.mail.card_field.deleteAction`「削除」、`js.mail.action.delete`「削除」、`mail.card_action.delete`「削除」、`calendar.delete`「予定の削除」、`js.settings.address_book.delete_short`「削除」、`settings.account.delete`「削除」 |
| P7A6-G022 | Export | `calendar.export.submit`「エクスポート」 |
| P7A6-G023 | Move down | `settings.account.move_down`「下に移動」 |
| P7A6-G024 | Move up | `settings.account.move_up`「上に移動」 |
| P7A6-G031 | Categories | `settings.categories`「カテゴリ」 |
| P7A6-G032 | Add | `contacts.edit.add`「追加」 |
| P7A6-G037 | Drag to reorder | `settings.account.drag`「ドラッグして順序を変更」 |
| P7A6-G039 | Export | `calendar.export.submit`「エクスポート」 |
| P7A6-G043 | Subject | `js.mail.card_field.subject`「件名」、`js.mail.column.subject`「件名」、`js.mail.sort.subject`「件名」、`mail.column.subject`「件名」、`mail.sort.subject`「件名」、`js.mail.filters.subject`「件名」、`settings.notifications.content.subject`「件名」 |
| P7A6-G044 | Accounts | `settings.section.accounts.title`「アカウント」、`settings.accounts.title`「アカウント」、`settings.signatures.tab_accounts`「アカウント」 |
| P7A6-G046 | Any account | `mail.filters.any_account`「すべてのアカウント」 |
| P7A6-G050 | Status | `js.mail.filters.status`「状態」、`mail.filters.cat.status`「状態」、`settings.theme.group.status`「状態」 |
| P7A6-G051 | Any | `mail.filters.any`「指定なし」 |
| P7A6-G073 | Rules | `settings.section.rules.title`「ルール」 |

ユーザー承認の表記統一後、G040 `rules.field.cc` の採用予定表記は原文と同じ `Cc`。意図的英語維持候補として、最終翻訳承認後にintentional_englishへ確定予定。既存 `mail.field.cc` は「Cc」のintentional_english参照であり、reviewed候補には含めない。両ハッシュと理由はJSONの `intentional_english_references` に記録する。関連キー・文章組み立て・複数形はJSONの`related_keys`に記録し、対象外を固定集合へ加えない。

## 提案バッチ

| 工程 | 対象 | キー | グループ | 依存関係 |
| --- | --- | ---: | ---: | --- |
| P7-A6-1 | 固定A候補全体 | 74 | 74 | 用語集とP6-B・P7-A3・P7-A5確定訳を参照し、一括翻訳・レビュー |

関連機能を一度に確認できるため単一バッチを提案する。分類・集合は独立レビューPASSとユーザー承認により固定済み。

## 全102キーの用途と分類

| キー | 英語原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `rules.accounts.all` | All accounts | A | ルール作成時の全アカウント選択肢と一覧要約 |
| `rules.accounts.none` | No accounts to watch | B | 指定アカウントが残っていないルールの一覧要約 **延期理由：**監視対象が存在しない状態を示す。 |
| `rules.action.archive` | Archive | A | 一致メールをアカウントのアーカイブフォルダーへ移す操作の選択肢・一覧要約 |
| `rules.action.label` | Add label | A | 一致メールにラベルを追加する操作の選択肢 |
| `rules.action.mark_read` | Mark as read | A | 一致メールを既読にする操作の選択肢・一覧要約 |
| `rules.action.move` | Move to folder | A | 一致メールを指定フォルダーに移動する操作の選択肢 |
| `rules.action.spam` | Mark as spam | A | 一致メールを迷惑メールにする操作の選択肢・一覧要約 |
| `rules.action.star` | Star | A | 一致メールにスターを付ける操作の選択肢・一覧要約 |
| `rules.action.trash` | Move to Trash | A | 一致メールをゴミ箱へ移す操作の選択肢・一覧要約 |
| `rules.action_label` | Action | A | ルール編集の操作種類選択欄のARIAラベル |
| `rules.active` | Active | A | ルールの自動実行を有効にするチェックボックスのラベル |
| `rules.activity` | Activity | A | ルールの実行履歴ダイアログを開く操作 |
| `rules.activity.all` | All rules | A | 履歴をルール別に絞る欄で全ルールを選ぶ項目 |
| `rules.activity.by_hand` | Run by hand | C | 手動実行を示す履歴詳細の中点区切り部品 **延期理由：**ルール名や差出人、結果と連結する実行由来の断片。 |
| `rules.activity.clear` | Clear activity | A | ルールの実行履歴を消去するボタン |
| `rules.activity.more` | Show more | A | 履歴の追加項目を読み込む操作 |
| `rules.activity.no_subject` | (no subject) | B | 履歴対象メールの件名が空の場合の代替表示 **延期理由：**対象メールに件名がない状態を表示する。 |
| `rules.activity.note.already_read` | already read | C | 既読のため処理不要だった履歴詳細 **延期理由：**他の処理詳細とセミコロンで結合される既存状態の断片。 |
| `rules.activity.note.already_starred` | already starred | C | スター付きで処理不要だった履歴詳細 **延期理由：**他の処理詳細と結合される既存状態の断片。 |
| `rules.activity.note.archive` | archive | C | アーカイブ失敗時にfailed文へ埋め込む操作名 **延期理由：**失敗文のaction引数となる文脈依存の断片。 |
| `rules.activity.note.archived` | archived | C | アーカイブ完了の履歴詳細 **延期理由：**他の処理詳細とセミコロンで結合される結果断片。 |
| `rules.activity.note.mark_read` | mark as read | C | 既読化失敗時にfailed文へ埋め込む操作名 **延期理由：**失敗文のaction引数となる文脈依存の断片。 |
| `rules.activity.note.marked_read` | marked as read | C | 既読化完了の履歴詳細 **延期理由：**他の処理詳細とセミコロンで結合される結果断片。 |
| `rules.activity.note.marked_spam` | marked as spam | C | 迷惑メール指定完了の履歴詳細 **延期理由：**他の処理詳細とセミコロンで結合される結果断片。 |
| `rules.activity.note.move` | move | C | 移動失敗時にfailed文へ埋め込む操作名 **延期理由：**失敗文のaction引数となる文脈依存の断片。 |
| `rules.activity.note.moved_trash` | moved to Trash | C | ゴミ箱への移動完了の履歴詳細 **延期理由：**他の処理詳細とセミコロンで結合される結果断片。 |
| `rules.activity.note.spam` | mark as spam | C | 迷惑メール指定失敗時にfailed文へ埋め込む操作名 **延期理由：**失敗文のaction引数となる文脈依存の断片。 |
| `rules.activity.note.star` | star | C | スター付与失敗時にfailed文へ埋め込む操作名 **延期理由：**失敗文のaction引数となる文脈依存の断片。 |
| `rules.activity.note.starred` | starred | C | スター付与完了の履歴詳細 **延期理由：**他の処理詳細とセミコロンで結合される結果断片。 |
| `rules.activity.note.trash` | move to Trash | C | ゴミ箱移動失敗時にfailed文へ埋め込む操作名 **延期理由：**失敗文のaction引数となる文脈依存の断片。 |
| `rules.activity.rule` | Rule | A | 履歴のルール絞り込み選択欄のARIAラベル |
| `rules.activity.title` | Rule activity | A | ルール実行履歴ダイアログのタイトル |
| `rules.add` | Add rule | A | ルール新規追加ダイアログを開く操作 |
| `rules.add_action` | Add action | A | 編集中のルールにアクション行を追加する操作 |
| `rules.bulk.change` | Change | A | 選択したルールの有効化・並べ替え・カテゴリー・出力・削除メニュー |
| `rules.bulk.clear` | Clear selection | A | 選択中のルールをすべて選択解除する操作 |
| `rules.bulk.delete` | Delete | A | 選択したルールを削除する一括操作 |
| `rules.bulk.export` | Export | A | 選択ルールだけをJSONファイルとして書き出す一括操作 |
| `rules.bulk.move_down` | Move down | A | 選択ルールの実行順序を下へ移す操作 |
| `rules.bulk.move_up` | Move up | A | 選択ルールの実行順序を上へ移す操作 |
| `rules.bulk.region` | Selected rules | A | 選択ルールの一括操作領域を示すARIAラベル |
| `rules.bulk.select_all_label` | Select all rules shown | A | 現在表示されているルールの一括選択チェックボックスのARIAラベル |
| `rules.bulk.tags_add` | Add categories… | A | 選択ルールへのカテゴリー追加ダイアログを開く操作 |
| `rules.bulk.tags_remove` | Remove categories… | A | 選択ルールからのカテゴリー削除ダイアログを開く操作 |
| `rules.bulk.turn_off` | Turn off | A | 選択ルールの自動実行を無効にする操作 |
| `rules.bulk.turn_on` | Turn on | A | 選択ルールの自動実行を有効にする操作 |
| `rules.categories` | Categories | A | ルール整理用カテゴリーの入力・フィルター・一覧の見出し |
| `rules.categories.add` | Add | A | 選択ルールへのカテゴリー追加ダイアログの確定操作 |
| `rules.categories.add_title` | Add categories | A | 選択ルールへのカテゴリー追加ダイアログのタイトル |
| `rules.categories.remove_title` | Remove categories | A | 選択ルールからカテゴリーを外すダイアログのタイトル |
| `rules.choose_accounts` | Choose accounts | A | ルールの対象アカウントを指定する選択欄 |
| `rules.compare_with` | Text to compare with | A | 条件の比較文字列入力欄のARIAラベル |
| `rules.drag` | Drag to reorder | A | ルールの実行順序をドラッグして変更するハンドルの説明 |
| `rules.edit_title` | Edit rule | A | 既存ルールの編集ダイアログ見出し |
| `rules.export` | Export | A | 全ルールをJSONファイルに書き出す操作 |
| `rules.field.cc` | Cc | A | メールのCcを比較する対象として選ぶ項目 |
| `rules.field.folder` | Folder | A | メールが属するフォルダーを比較対象に選ぶ項目 |
| `rules.field.list_id` | Mailing list | A | メールのList-IDを比較対象として選ぶ項目 |
| `rules.field.subject` | Subject | A | メール件名を比較対象として選ぶ項目 |
| `rules.filters.accounts` | Accounts | A | ルール一覧を対象アカウントで絞る欄の見出し |
| `rules.filters.actions` | Actions | A | ルール一覧を含む操作の種類で絞る欄の見出し |
| `rules.filters.any_account` | Any account | A | 一覧フィルターで対象アカウントを限定しない選択状態 |
| `rules.filters.any_action` | Any action | A | 一覧フィルターで操作の種類を限定しない選択状態 |
| `rules.filters.any_category` | Any category | A | 一覧フィルターでルールカテゴリーを限定しない選択状態 |
| `rules.filters.label` | Filter rules | A | ルール一覧のフィルターを開くボタンのARIAラベル |
| `rules.filters.off_pill` | Turned off | B | 無効ルールのフィルターが適用中であることを示すピル **延期理由：**選択操作ではなく適用済みフィルターの状態表示。 |
| `rules.filters.on_pill` | Turned on | B | 有効ルールのフィルターが適用中であることを示すピル **延期理由：**選択操作ではなく適用済みフィルターの状態表示。 |
| `rules.filters.status` | Status | A | 一覧の有効・無効状態フィルターの見出し |
| `rules.filters.status_any` | Any | A | 有効・無効を問わず一覧を表示する状態フィルター選択肢 |
| `rules.filters.status_off` | Turned off | A | 無効ルールを一覧に表示する状態フィルター選択肢 |
| `rules.filters.status_on` | Turned on | A | 有効ルールを一覧に表示する状態フィルター選択肢 |
| `rules.how_to_compare` | How to compare | A | 条件の比較演算子選択欄のARIAラベル |
| `rules.import` | Import… | A | ルールファイルのインポート画面を開く操作 |
| `rules.import.file` | Rules file | A | インポート用GoferルールJSONファイルの選択欄ラベル |
| `rules.import.submit` | Import | A | プレビュー後に選択したルールを追加する確定操作 |
| `rules.import.title` | Import rules | A | ルールインポートのダイアログ見出し |
| `rules.in_message_account` | In the message's account | A | 役割フォルダーをメールが属する各アカウント内で解決する選択肢 |
| `rules.inactive` | Inactive | B | 無効なルールの一覧バッジ **延期理由：**ルールの現在状態を示し有効化操作ではない。 |
| `rules.label` | Label | A | メールに追加するラベル名の入力欄ARIAラベル |
| `rules.label_placeholder` | Receipts | C | 追加するメールラベル名の入力例Receipts **延期理由：**ラベル名の具体例であり汎用ラベルではない。 |
| `rules.missing.badge` | Folder not found | B | 参照フォルダーが見つからないルールの一覧バッジ **延期理由：**移動先・条件のフォルダー不在を示す状態表示。 |
| `rules.missing.not_found` | Not found | B | 不明なフォルダーの選択欄に付ける補足表示 **延期理由：**フォルダー参照が見つからない状態を示す注記。 |
| `rules.name_placeholder` | Newsletters | C | ルール名入力欄の例Newsletters **延期理由：**ルール名の具体例であり通常の見出しではない。 |
| `rules.new_title` | New rule | A | 新規ルールのダイアログ見出し |
| `rules.op.contains` | contains | A | 比較値を含む条件の演算子選択肢と検索語 |
| `rules.op.ends_with` | ends with | A | 比較値で終わる条件の演算子選択肢と検索語 |
| `rules.op.is` | is | A | 文字列完全一致またはフォルダー所属の演算子選択肢 |
| `rules.op.is_not` | isn't | A | 文字列非一致またはフォルダー非所属の演算子選択肢 |
| `rules.op.matches` | matches pattern | A | Go正規表現に一致する条件の演算子選択肢 |
| `rules.op.not_contains` | doesn't contain | A | 比較値を含まない条件の演算子選択肢と検索語 |
| `rules.op.starts_with` | starts with | A | 比較値で始まる条件の演算子選択肢と検索語 |
| `rules.run.changing` | Changing messages… | C | 一致したメールへの処理進行表示の前半 **延期理由：**処理件数と区切り語を後続DOMに連結する進行表示断片。 |
| `rules.run.checking` | Checking messages… | C | 指定範囲を確認する進行表示の前半 **延期理由：**確認済み件数と総数を後続DOMに連結する進行表示断片。 |
| `rules.run.on_mail_in` | On the mail in | C | 手動実行対象のフォルダー選択欄に前置するラベル **延期理由：**対象範囲の選択値と合わせて意味をなす前置句であり自動実行のトリガー名ではない。 |
| `rules.run.progress` | Progress | A | 手動実行の進捗バーのARIAラベル |
| `rules.run.stop` | Stop | A | 手動実行ジョブの停止操作 |
| `rules.search` | Search rules | A | ルール名・条件・対象等で一覧を検索する欄 |
| `rules.stop_here` | Stop here | A | 一致したメールへの後続ルールを止める設定チェックボックス |
| `rules.stops_later` | Stops later rules | B | 後続ルール停止が設定されたルールの一覧バッジ **延期理由：**設定済みの振る舞いを示す状態文である。 |
| `rules.title` | Rules | A | メールルール設定カードの見出し |
| `rules.value_placeholder` | Weekly digest | C | 件名等の比較文字列入力例Weekly digest **延期理由：**比較する文字列の具体例であり操作名ではない。 |
| `rules.what_to_test` | What to test | A | 比較するメール項目を選ぶ入力欄のARIAラベル |

## 検証と未確認事項

対象調査時に元候補の網羅、当時の進捗・英日辞書一致、P7-A1〜A5重複、分類・グループ・バッチ集合、原文、reviewed参照の両ハッシュ、JSON構文と`git diff --check`を静的に検証した。対象調査時には初回翻訳・ブラウザー・実機確認を行っていない。

全アカウント種別・プロバイダー別のサーバー処理結果、特に迷惑メール学習、別アカウント移動・中断と再開、インポート後の不足フォルダー検出、手動実行中の停止、長い文言や条件行の表示・読み上げは実動作未確認。サーバー描画とJS更新のフィルターピルも実画面で未確認。全呼び出し元・失敗経路の網羅監査ではない。

## P7-A6-1 翻訳・レビュー・進捗確定

Cc／Bcc統一後の翻訳開始前 `2a894412a65afd29bfd5a21da2ba556f00ed6abb`、対象調査 `56d1fd52e02f28eba3b6af9f4562571ac88b8303`、表記統一追随・翻訳開始時の調査HEAD `f39b19ae7f1ae2c95f0557d23926054dcbee67f9`、初回翻訳 `958f774b0f27974cc44b594fa5a2d2dc7f1bfb28`、レビュー反映・Codex独立再レビュー・最終翻訳 `74cea0374cd7e6776388da6d7c5dd8293bdb0e1e`。ChatGPT独立翻訳レビューおよびGitHub実差分監査PASS、ユーザー最終承認済み。

固定74キー／74グループ、異なる英語原文73種類。着手時の既存reviewed参照候補23キー／23グループ・49参照、G040はintentional_english参照。初回辞書差分73キー、最終累積辞書差分73キー、対象外差分0。初回からの最終変更11キー／11グループ、維持63キー／63グループ、維持率はキー・グループとも63/74（85.14%）。

| 変更の由来 | キー | グループ |
| --- | ---: | ---: |
| ユーザー直接提案 | 1 | 1 |
| ユーザー指摘に基づくChatGPT提案 | 1 | 1 |
| ChatGPT独立レビュー | 9 | 9 |
| Codex独立翻訳再レビュー | 0 | 0 |
| 合計 | 11 | 11 |

ユーザー直接提案はG069「進捗状況」。ユーザー指摘に基づくChatGPT提案はG010「ルールを有効にする」。ChatGPT独立レビュー提案はG011「実行履歴」、G013「実行履歴を消去」、G016「ルールの実行履歴」、G061「ルールの新規作成」、G063「末尾が一致する」、G064「一致する」、G065「一致しない」、G068「先頭が一致する」、G072「一致時に後続ルールを適用しない」。Codexは74キーの自然さ・機能的整合性を独立再評価し、追加改善0。

Activityは一般的な活動記録では「アクティビティ」、連絡先に関連するメールの履歴では「メール履歴」、メールルールの実行記録では「実行履歴」と使い分ける。ルールの有効化は新着メールへの自動適用を制御し、無効でも手動実行はできる。ルール管理用カテゴリとメールに付けるラベルを区別する。比較演算子は独立選択欄の名称とし、is／isn'tは文字列の完全一致・非一致とフォルダーの所属・非所属に共用、matches patternは正規表現。後続ルール停止は現在のルールのアクション処理後、一致したメールに対して適用する設定で、手動実行ジョブの停止とは別。正本用語集に適用条件を記録した。

固定74キーはreviewed 73、intentional_english 1（G040 `rules.field.cc`、承認済みのCc表記）、context_needed・保留0。全体進捗はuntranslated 5,021、translated 116、reviewed 2,497、intentional_english 26、context_needed 0、合計7,660。レビュー確定2,523（32.94%）、翻訳着手2,639（34.45%）。

## P7-A6 固定A対象の完了とP7-A暫定進捗

P7-A6当初A候補102キーのうち、固定A 74キー／74グループを単一バッチP7-A6-1で完了。reviewed 73、intentional_english 1、保留0。延期B 8・C 20・D 0キーは未翻訳のまま後続工程に残る。完了は固定A対象に限り、メールルールの未翻訳文言全体や延期対象の翻訳完了を意味しない。`P7A6_SCOPE.json`の固定集合・分類・グループ・バッチ、調査時点の暫定status、Cc／Bcc表記統一後の参照情報は変更しない。完了状態は進捗JSONと研究文書から判断する。

| 工程 | 当初候補 | 固定A対象 | 延期 |
| --- | ---: | ---: | ---: |
| P7-A1 | 366 | 231 | 135 |
| P7-A2 | 316 | 203 | 113 |
| P7-A3 | 321 | 277 | 44 |
| P7-A4 | 155 | 129 | 26 |
| P7-A5 | 60 | 46 | 14 |
| P7-A6 | 102 | 74 | 28 |
| 合計 | 1,320 | 960 | 360 |

P7-A開始時の元候補2,433キーのうち固定A確定960、再分類による延期360、未調査A候補1,113。暫定A対象総数2,073、暫定確定率960/2,073（46.31%）。今後の再分類で暫定分母は変動する。

## P7-A6 後続実機確認・文言整合性

全アカウント・指定アカウントへの適用、有効／無効による新着メールの自動適用、無効なルールの手動実行、実行順序とドラッグ・上下移動、一致時の後続ルール停止と現在のルール内アクションの違いを確認する。アーカイブ・既読化・スター・ラベル付与、フォルダー移動・迷惑メール指定・ゴミ箱移動、プロバイダー別の迷惑メール処理、別アカウント移動を確認する。7種類の比較演算子と正規表現、大小文字を区別しない比較、複数値の肯定・否定、フォルダー所属・非所属、対象・演算子・値の画面配置を確認する。カテゴリの追加・関連付け解除、一括操作、検索・フィルター、全件・選択分のエクスポート、既存ルールとの関係と不足参照による無効化を含むインポート、手動実行の確認・処理段階とジョブ停止、実行履歴の表示・消去・追加読み込み、長い日本語ラベルの表示幅・折り返し・読み上げも確認する。

- `js.settings.rules.clear`は確定訳「アクティビティを消去」、今回の`rules.activity.clear`は「実行履歴を消去」。同じメールルールの履歴に関係するため後続の整合性確認で統一し、今回は変更しない。
- `rules.filters.on_pill/off_pill`は`rules.filters.status_on/status_off`の「有効／無効」と整合させる。同じピルにサーバー描画とJavaScript更新で別キーを使うため、延期B工程で対応する。
- `rules.active_note`は無効時に新着メールへ自動適用せず手動実行は可能な違い、`rules.stop_here_note`は一致メールへの後続ルール適用停止を明示する。
- `rules.activity.note.*`と`rules.activity.by_hand`は実行履歴の連結文、処理結果、失敗時の操作名、プレースホルダー・複数形との整合性を確認する。
- `internal/views/maillist.templ`の固定CC／BCCは独立したi18n適用漏れ候補として維持し、今回の翻訳工程では製品コードを変更しない。

ブラウザー・実機確認は未実施。表示幅等を理由にCSS・レイアウトを独断で変更しない。
