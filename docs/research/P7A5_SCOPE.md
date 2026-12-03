# P7-A5 メール関連：対象・再分類・グループ・作業単位案

## 基準と扱い

基準はv0.26.0、翻訳ブランチ `i18n/japanese` HEAD `6527fec64094ff15f926cfc533f85a34ec8ac069`、調査開始時の `research/ja-localization` HEAD `43b34b16f71591c34328dab59fbd489c38c08860`。両HEADはローカルとリモートで一致し、着手時の両作業ツリーはクリーン。`P6_REMAINING_CLASSIFICATION.json` の「メール関連」、元難易度A、元・現行ともuntranslatedの60キーを対象とする。全60キーの日本語辞書値は英語原文と一致し、P7-A1〜A4元対象との重複は各0。現行進捗はuntranslated 5,141、translated 116、reviewed 2,380、intentional_english 23、context_needed 0、計7,660。英日キー集合の差は0。

分類・グループ・バッチはChatGPT独立レビューPASS、ユーザー承認済み。JSONの調査時点の暫定statusは履歴として維持し、完了状態は進捗JSONと本研究文書から判断する。グループはレビュー単位であり、辞書キーの統合ではない。`P7A5_SCOPE.json` に全候補の原文・用途・分類・延期理由、Aグループとハッシュ検証済み既存訳参照、関連キー、バッチを記録する。調査時点では初回翻訳を行わなかった。

## 集計

| 項目 | 件数 |
| --- | ---: |
| 当初候補 | 60キー |
| A：ラベル・操作・選択肢 | 46キー |
| B：状態・結果 | 11キー |
| C：説明断片・文脈依存 | 3キー |
| D：重要な警告等 | 0キー |
| Aの用途別グループ | 46 |
| Aの異なる英語原文 | 44 |
| 同一原文を異用途で分離 | 2種類 |
| reviewed同一原文の参照候補を持つA | 7キー／7グループ |

Dが0なのは対象キーが操作名や選択肢であり、影響を伝える説明が対象外の別キーにあるため。永久削除を伴う操作の危険性を否定するものではない。Bは開始・キャンセル・中断・登録要求等の状態や結果、Cは組み立て断片、メール件名の代替名、署名名の入力例である。個別理由は下表とJSONに記載。

## 機能領域別

| 領域 | A | B | C | D | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 移動・コピー | 6 | 6 | 0 | 0 | 12 |
| メールリンク | 3 | 2 | 1 | 0 | 6 |
| 予定メール | 0 | 0 | 1 | 0 | 1 |
| 下書き自動保存 | 5 | 1 | 0 | 0 | 6 |
| 作成・表示設定 | 12 | 0 | 0 | 0 | 12 |
| フォルダー役割 | 1 | 0 | 0 | 0 | 1 |
| 署名 | 19 | 2 | 1 | 0 | 22 |
| 合計 | 46 | 11 | 3 | 0 | 60 |

## 実装・用途の確認

### 移動・コピー

`internal/views/mail_to_account.templ`、`mail_transfer.templ`、`internal/handler/mail_transfer.go`、`assets/js/app.js` を確認。選択メールやフォルダーのメールを別アカウントにコピーする。Copyは元を残す。Moveはコピー先に保存されたメールを移動元から削除し通常は元アカウントのごみ箱に移す。元がごみ箱の場合の完全削除にも注意する。Move and delete permanentlyはコピー先への保存後に**移動元**を完全削除し、元のごみ箱にもコピーを残さない。`button_move_delete` はそのモードでの確定ボタンで、同じ文ではないため別グループ。重複と判定されコピー先に既存の場合も保存済み扱いになる実装がある。対象外の `mail.to_account.*_detail`、`transfer.move.*_detail` と整合させる。

`Canceling…` はキャンセル要求中、`*_canceled` は処理停止後の結果、`*_paused` は完了できず再開案内を伴う中断、`starting` は開始中。個別メールの失敗件数は別の複数形文で表示される。中断とキャンセル、個別失敗を同一視しない。Detailsはトーストから `/settings/export-import` の処理一覧へ遷移し、個々のメール本文の詳細ではない。

### 下書きの自動保存

`settings.templ`、`settings_labels.go`、`settings-page.js`、`ui-settings.js`、`app.js`、`storage/repository.go` を確認。Enable autosaveはスイッチのラベル。変更済みで有効、送信中・添付アップロード中でないフォームについて、選択条件の**いずれか**が成立すると遅延後に再判定して保存する。添付条件は添付ファイルまたは引用由来でないインライン画像、宛先条件はToの保存値または入力中の値。文字数は同期したTo・Cc・Bcc・件名・本文とTo入力中の文字列を連結し、空白を除いたJavaScriptの文字列長。件名やアドレスも含み、本文だけではない。しきい値は既定30、1〜1000。

条件を全解除するとJSは空文字列を設定し、その場のラベルをNo conditionsに更新する。しかし `GoferSettings.get` と `composeAutosaveSetting` は空値を偽値として既定 `chars,attachment` にフォールバックし、実際の判定では条件なしではなく既定条件が使われる。サーバー設定読込・テンプレートの `uiSettingGet` も空値を既定へ戻す。判定関数自体には条件配列が空なら保存しない分岐があるが、通常の空文字設定は前記フォールバックを通る。この静的確認から「無条件で保存」とは解釈しない。表示と実際の乖離の実機再現・影響は未確認であり、今回コードは変更しない。JS側の同原文 `js.settings.autosave.no_conditions` は対象外。

### 作成・表示設定

`settings.templ`、`settings_labels.go`、`assets/js/app.js` を確認。New messagesとReplies and forwardsは各々、新規メールと返信・転送に対する作成画面の既定表示。Dialogはダイアログ、Inline, one paneはメール一覧に隣接する作成領域、Inline, expandedはインライン領域を拡大した表示。小画面ではコード上ダイアログにフォールバックする。Compose windowsは新規・返信・転送に共通する作成画面の設定であり、新規メール作成操作だけを指さない。

Message formatは作成メールのHTML／Plain text形式で、プレーンテキストのメールへの返信・転送は常にプレーンテキストで開始する説明がある。Message styleは閲覧メール本文の配色であり形式ではない。Follow themeは本文の色をアプリの有効な明暗モードに合わせる選択肢。HTMLは技術形式名の英字維持候補で、最終決定ではない。

### メールリンク

`settings.templ`、`settings.js`、`app.js` を確認。Use Goferは `navigator.registerProtocolHandler` でmailtoハンドラー登録をブラウザーへ要求する。API呼び出し成功は利用者の承認・登録確認を意味しない。Test email linkはトークン付きmailtoを開き、そのリンクでGoferへ戻ったことを確認する経路。HTTPSまたはlocalhostとブラウザー対応が必要。`settings.mailto.description_before` は末尾半角空白を含む `Open `、固定 `mailto:`、先頭空白付き `description_after` を連結する文章の前半でCに延期。後半は対象外で、翻訳時は語順・空白と実際のDOMを一緒に検討する。

### 署名

`settings.templ` の `SignatureManagerTabs` と関連コンポーネントを確認。保存済み署名は利用者の共通ライブラリーで、アカウントごとに新規・返信・転送用の署名を選ぶ。返信・転送の配置は引用本文の前か後ろで、署名なしの場合は配置欄を隠す。Renderedは単なるプレビュー結果ではなくHTMLソース欄に対する通常のビジュアル編集モード。Saved signaturesは署名一覧のARIAラベル、Changes save automaticallyは編集が自動保存される旨の通知で別物。`name_placeholder` は署名名の入力例でC。タブ名・カード／ダイアログ名・タブ集合や入力欄のARIAラベルの役割を分ける。

### その他

`mail.outgoing.calendar.meeting` は `calendarMailSummary` で予定名が空のときの代替名として招待・返信・通知・転送メールの件名等に組み込まれるためC。`settings.folder_roles.automatic` はIMAPアカウントのフォルダー役割の手動指定を外し、次の同期でサーバーが報告する役割に従う選択肢。`folder_field.go`、`handler/folder_roles.go`、`storage/folder_role_choice.go` を参照。

## グループと既存訳

A 46キーを46グループとし、ID・キー・用途はJSONに記載。異なる用途の同一原文はNew messages（作成画面設定／署名割り当て）とSignatures（ライブラリーのタブ／設定カード・ダイアログ見出し）を分離する。用途が違っても自然な同一訳を妨げない。同一原文・同一用途で統合すべき別の元候補はない。サーバー描画とJS更新の対応としてNo conditionsは前記のとおりだが、JSキーは元候補に含まない。

全領域のreviewedを同一原文で検索し、英語と日本語のUTF-8 SHA-256を進捗の両ハッシュに照合した。候補は以下の7キー／7グループ。不一致の同一原文参照は0。JSONに全参照とハッシュを記録し、原文一致による自動採用はしない。正本 `internal/i18n/GLOSSARY-ja.md` とP6-B・P6-Cの確定訳を優先し、メール／メッセージ、下書き、添付ファイル、作成画面、返信・転送、署名、フォルダー役割の意味を確認する。

| グループ | 原文 | reviewed参照候補 |
| --- | --- | --- |
| P7A5-G001 | Details | `mail.source.details`「詳細」、`settings.appearance.weights.details`「詳細」 |
| P7A5-G005 | Move | `js.mail.move.confirm`「移動」、`mail.move.confirm`「移動」、`js.calendar.move.action`「予定を移動」 |
| P7A5-G021 | Automatic | `settings.regional.language.auto`「自動」 |
| P7A5-G027 | Messages | `contacts.activity.messages`「メール」、`contacts.column.messages`「メール」、`js.contacts.card_field.messages`「メール」、`js.contacts.column.messages`「メール」 |
| P7A5-G028 | Account | `js.mail.card_field.account`「アカウント」、`js.mail.filters.account_id`「アカウント」、`mail.filters.account`「アカウント」 |
| P7A5-G042 | Signature | `js.compose.signature.untitled`「署名」、`identities.signature`「署名」 |
| P7A5-G043 | Accounts | `settings.section.accounts.title`「アカウント」、`settings.accounts.title`「アカウント」 |

60候補にプレースホルダーおよび複数形キーはない。対象外の移動・コピーの説明、結果件数の複数形、署名数と自動保存条件数の複数形、mailto説明の後半、予定メールの件名・本文などをJSONの `related_keys` に記録した。これらは固定対象に加えない。

## 提案バッチ

| 工程 | 対象 | グループ | キー | 依存関係 |
| --- | --- | ---: | ---: | --- |
| P7-A5-1 | 固定A候補すべて | 46 | 46 | 用語集とP6-B・P6-C既存訳を参照し、一括翻訳・レビュー |

明確な機能上の分割理由がないため単一バッチを提案する。具体的な所属はJSONに記載。ChatGPT独立レビューPASSとユーザー承認により固定済み。

## 全60キーの用途と分類

原文の末尾空白は ␠ で可視化。分類および延期理由は独立レビューとユーザー承認済み。

| キー | 英語原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `js.mail.transfer.canceling` | Canceling… | B | キャンセル要求後の進行中トースト説明 **延期理由：**要求処理中の状態であり操作名ではない。 |
| `js.mail.transfer.copy_canceled` | Copying canceled | B | コピー中止後の結果トースト見出し **延期理由：**コピーのキャンセル結果を示す。 |
| `js.mail.transfer.copy_paused` | Couldn't finish copying the emails | B | コピーが完了せず中断した際のエラートースト見出し **延期理由：**未完了の処理結果を示し、再開案内と併せて判断する。 |
| `js.mail.transfer.details` | Details | A | 進行中・中断・個別失敗時のトーストから設定のエクスポートとインポートを開く操作 |
| `js.mail.transfer.move_canceled` | Move canceled | B | 移動中止後の結果トースト見出し **延期理由：**移動のキャンセル結果を示す。 |
| `js.mail.transfer.move_paused` | Couldn't finish moving the emails | B | 移動が完了せず中断した際のエラートースト見出し **延期理由：**未完了の処理結果を示し、再開案内と併せて判断する。 |
| `js.mail.transfer.starting` | Starting… | B | 進捗数を得る前の開始中トースト説明 **延期理由：**開始中の状態表示である。 |
| `js.settings.mailto.failed_title` | Could not register Gofer | B | 登録APIの例外時のエラートースト見出し **延期理由：**ブラウザーへの登録要求が失敗した結果を表す。 |
| `js.settings.mailto.requested_title` | Email-link registration requested | B | 登録要求後のトースト見出し **延期理由：**登録成功ではなく要求済みの状態を表す。 |
| `mail.outgoing.calendar.meeting` | Meeting | C | 予定名が空のとき招待メール件名などに埋め込む代替名 **延期理由：**招待・転送の文章や件名に組み込むため周辺文との整合が必要。 |
| `mail.to_account.button_move_delete` | Move and delete | A | 永久削除を伴う移動モード選択時の確定ボタン |
| `mail.to_account.copy` | Copy | A | 選択メールまたはフォルダーのアカウント間コピーの選択肢・確定ボタン |
| `mail.to_account.mode_label` | Move or copy | A | 選択メールの移動かコピーかを選ぶラジオグループのARIAラベル |
| `mail.to_account.move` | Move | A | 選択メールまたはフォルダーのアカウント間移動の選択肢・確定ボタン |
| `mail.to_account.move_delete` | Move and delete permanently | A | 選択メールまたはフォルダーのコピー後、移動元を完全削除する選択肢 |
| `settings.compose.autosave.enable` | Enable autosave | A | 自動保存の有効スイッチのラベル |
| `settings.compose.autosave.has_attachment` | Has attachment | A | 自動保存条件として添付または非引用インライン画像を選ぶ項目 |
| `settings.compose.autosave.has_recipient` | Has recipient | A | 自動保存条件としてTo宛先の有無を選ぶ項目 |
| `settings.compose.autosave.min_chars` | Min characters | A | 自動保存の文字数条件の項目としきい値入力 |
| `settings.compose.autosave.no_conditions` | No conditions | B | サーバー描画時の条件選択表示の条件なし状態 **延期理由：**選択条件がない状態の表示であり操作名ではない。空値フォールバックに注意。 |
| `settings.compose.autosave.title` | Autosave drafts | A | 下書き自動保存設定行の見出し |
| `settings.compose.format.html` | HTML | A | 新規作成時などの既定メール形式のHTML選択肢 |
| `settings.compose.format.plain` | Plain text | A | 新規作成時などの既定メール形式のプレーンテキスト選択肢 |
| `settings.compose.format_title` | Message format | A | 作成するメールの既定形式設定の見出し |
| `settings.compose.new_title` | New messages | A | 新規メールの作成画面形式を選ぶ設定の見出し |
| `settings.compose.reply_title` | Replies and forwards | A | 返信と転送の作成画面形式を選ぶ設定の見出し |
| `settings.compose.title` | Compose windows | A | 新規・返信・転送の作成画面設定カードの見出し |
| `settings.compose.view.dialog` | Dialog | A | 作成画面をダイアログで開く既定選択肢 |
| `settings.compose.view.full` | Inline, expanded | A | 作成画面をインラインで拡大して開く既定選択肢 |
| `settings.compose.view.pane` | Inline, one pane | A | メール一覧に隣接する領域にインラインで作成画面を開く既定選択肢 |
| `settings.folder_roles.automatic` | Automatic | A | IMAPの役割割り当てを手動指定せずサーバーに従う選択肢 |
| `settings.mailto.description_before` | Open␠ | C | mailto:と後続断片の前に置く説明文の先頭。末尾に空白あり **延期理由：**独立文でなく固定のmailto:と後続文を連結する断片である。 |
| `settings.mailto.test` | Test email link | A | テスト用mailtoリンクを開いてハンドラーを確認するボタン |
| `settings.mailto.title` | Email links | A | メールリンクの関連付け設定行の見出し |
| `settings.mailto.use` | Use Gofer | A | ブラウザーへGoferのmailtoハンドラー登録を要求するボタン |
| `settings.messages.style.theme` | Follow theme | A | 閲覧メール本文の配色をアプリのテーマの明暗に従わせる選択肢 |
| `settings.messages.style.title` | Message style | A | 閲覧メール本文の表示色を選ぶ設定の見出し |
| `settings.messages.title` | Messages | A | メール本文の表示設定カードの見出し |
| `settings.signatures.account` | Account | A | 署名を割り当てる対象アカウントの見出し兼選択欄ARIAラベル |
| `settings.signatures.account_title` | Account Signatures | A | 個別アカウントから開く署名管理ダイアログのタイトル |
| `settings.signatures.after` | After quoted content | A | 返信・転送で署名を引用本文の後ろに置く選択肢 |
| `settings.signatures.autosave` | Changes save automatically | B | 署名管理ダイアログの自動保存に関する常時表示通知 **延期理由：**変更が自動保存されるという説明文であり保存済み署名の一覧名ではない。 |
| `settings.signatures.before` | Before quoted content | A | 返信・転送で署名を引用本文の前に置く選択肢 |
| `settings.signatures.choose_account` | Choose account | A | 署名の割り当て先アカウント選択欄のプレースホルダー |
| `settings.signatures.empty` | No signatures yet | B | 保存署名がないときの一覧内の空状態表示 **延期理由：**署名がまだ存在しない状態を示す文言である。 |
| `settings.signatures.forwards` | Forwards | A | アカウントの転送用署名選択行の見出し兼ARIAラベル |
| `settings.signatures.manage` | Manage Signatures | A | 署名ライブラリーとアカウント別設定を開く操作 |
| `settings.signatures.name_placeholder` | Work, Personal, Support… | C | 署名名入力欄に例示される仕事・個人・サポート **延期理由：**入力例の列挙であり通常のラベルではなく例の自然さと省略記号を検討する。 |
| `settings.signatures.new` | New messages | A | アカウントの新規メール用署名選択行の見出し兼ARIAラベル |
| `settings.signatures.new_signature` | New signature | A | 署名ライブラリーで新しい署名の編集を開始する操作 |
| `settings.signatures.none` | No signature | A | アカウントの署名割り当てを無効にする選択肢 |
| `settings.signatures.place` | Place signature | A | 返信・転送の署名配置選択欄ARIAラベル |
| `settings.signatures.rendered` | Rendered | A | HTMLソースと切り替える通常のビジュアル署名編集モード |
| `settings.signatures.replies` | Replies | A | アカウントの返信用署名選択行の見出し兼ARIAラベル |
| `settings.signatures.saved` | Saved signatures | A | 保存された署名の一覧領域のARIAラベル |
| `settings.signatures.signature` | Signature | A | 署名エディターの本文ラベル |
| `settings.signatures.tab_accounts` | Accounts | A | 署名割り当て対象のアカウントを扱うタブ名 |
| `settings.signatures.tab_signatures` | Signatures | A | 署名ライブラリーのタブ名 |
| `settings.signatures.tabs_label` | Signature sections | A | 署名管理ダイアログのタブ集合のARIAラベル |
| `settings.signatures.title` | Signatures | A | 署名設定カードの見出しおよび管理ダイアログのタイトル |

## 検証と未確認事項

対象調査時に候補の網羅性、当時の進捗と英日原文、P7-A1〜A4重複、分類・グループ・バッチの集合、reviewed参照の両ハッシュ、JSON構文、`git diff --check` を静的に確認した。対象調査時に初回翻訳、製品コード変更、ブラウザー・実機確認、Goテスト、CI、Dockerビルドは実施していない。

条件全解除直後・再読込後の画面表示と実際の保存、メールリンクのブラウザーごとの承認・テスト、全プロバイダーの移動・ごみ箱・再開、署名の配置、作成画面の各表示、日本語表示幅や読み上げは静的調査のみで実動作未確認。No conditionsの表示と判定の乖離は翻訳時の独立レビューでも扱い、製品修正は今回の対象外。全共用キーのすべての実行経路は網羅監査していない。

## P7-A5-1 翻訳・レビュー・進捗確定

固定46キー／46グループ、異なる英語原文44種類。翻訳開始前 `6527fec64094ff15f926cfc533f85a34ec8ac069`、対象調査 `830f132038f179368b927a64ec1dc7cf9c448665`、初回翻訳 `e02423a5d15880669543d5b28f15a054220983a6`、レビュー反映・Codex独立再レビュー・最終翻訳 `1e59b49ff0a78333d6a875dcf13bb84e4089abd2`。ChatGPT最終独立翻訳レビュー・GitHub実差分監査PASS、ユーザー最終承認済み。初回辞書差分45キー、最終累積辞書差分45キー、対象外差分0。

| 変更の由来 | キー | グループ |
| --- | ---: | ---: |
| ユーザー直接提案 | 1 | 1 |
| ユーザー指摘に基づくChatGPT提案 | 5 | 5 |
| ChatGPT独立レビュー | 5 | 5 |
| Codex独立翻訳再レビュー | 0 | 0 |
| 合計 | 11 | 11 |

ユーザー直接提案はG039「ビジュアル編集」。ユーザー指摘に基づくChatGPT提案はG002・G006「移動後に元のメールを完全削除」、G030「引用の後に署名を配置」、G031「引用の前に署名を配置」、G045「署名管理タブ」。ChatGPT独立レビュー提案はG016「返信・転送」、G024「Goferで開く」、G026「メール本文の配色」、G036「署名を新規作成」、G038「署名の配置位置」。Codexは46キー全体の日本語の自然さと機能的整合性を再評価し、追加改善0。初回翻訳からの最終変更11キー／11グループ、維持35キー／35グループ、維持率はキー・グループとも35/46（76.09%）。

通常移動と、コピー先への保存後に移動元を完全削除する操作を区別する。新規・返信・転送に共通するメール作成画面の表示方式は一覧を隠すか並べるかで表現する。メール形式と閲覧本文の配色を区別し、テーマ連動は明暗モードへの追従を指す。メールリンクの「Goferで開く」はブラウザーへの登録要求であり、成功を保証しない。署名はアカウント単位で新規・返信・転送に割り当て、引用に対する署名の配置、ビジュアル編集、タブ集合と保存済み一覧のARIAラベルを区別する。適用条件は翻訳ブランチの正本用語集に記録する。

固定46キーはreviewed 45、intentional_english 1（G012 `settings.compose.format.html`、メール作成時の技術形式名HTML）、context_needed・保留0として確定。全体進捗はuntranslated 5,095、translated 116、reviewed 2,425、intentional_english 24、context_needed 0、合計7,660。レビュー確定2,449（31.97%）、翻訳着手2,565（33.49%）。

## P7-A5 固定A対象の完了とP7-A暫定進捗

P7-A5当初A候補60キーのうち、固定A 46キー／46グループを単一バッチP7-A5-1で完了。内訳はreviewed 45、intentional_english 1、保留0。延期B 11・C 3・D 0キーは未翻訳として後続に残る。完了は固定A対象に限り、メール関連の全未翻訳文言や延期対象の翻訳完了を意味しない。`P7A5_SCOPE.json` の固定集合・分類・グループ・バッチおよび調査時点の暫定statusは変更しない。完了状態は進捗JSONと研究文書を参照する。

| 工程 | 当初候補 | 固定A対象 | 延期 |
| --- | ---: | ---: | ---: |
| P7-A1 | 366 | 231 | 135 |
| P7-A2 | 316 | 203 | 113 |
| P7-A3 | 321 | 277 | 44 |
| P7-A4 | 155 | 129 | 26 |
| P7-A5 | 60 | 46 | 14 |
| 合計 | 1,218 | 886 | 332 |

P7-A開始時の元候補2,433キーのうち、固定A確定済み886、再分類による延期332、未調査A候補1,215。暫定A対象総数2,101、暫定確定率886/2,101（42.17%）。今後の再分類により暫定分母は変動する。

## P7-A5 後続実機確認

アカウント間コピー・通常移動・完全削除を伴う移動、コピー先への保存と移動元の削除対象、キャンセル・中断・再開と処理詳細への遷移を確認する。下書き自動保存の有効化と宛先・添付・文字数の各条件、条件全解除時の表示と実際の判定も確認する。新規メール・返信・転送ごとのダイアログ、一覧を隠す表示、一覧と並べる表示、小画面でのフォールバック、HTML／プレーンテキストのメール形式、本文の配色とテーマ連動、フォルダー役割の自動設定を確認する。mailtoリンクの登録要求・ブラウザー承認・テスト、保存済み署名の管理とアカウント別割り当て、新規・返信・転送別設定、引用の前後への署名配置、ビジュアル編集とHTMLソース編集の切り替え、署名管理タブと保存済み署名一覧のARIAラベル、長い日本語ラベルの表示幅・折り返し・読み上げを確認する。

潜在的な製品不具合として、条件を全解除すると画面はNo conditionsを示す一方、空文字列の設定値が既定の `chars,attachment` にフォールバックする可能性を静的調査で確認した。実機再現は未確認。今回の翻訳工程では製品コードを変更せず、実機で再現した場合は日本語化とは別の上流Issue候補として扱う。ブラウザー・実機確認は未実施。
