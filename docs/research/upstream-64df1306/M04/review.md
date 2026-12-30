# M04 初回対訳表

オンライン会議：Jitsiの会議サーバーを表示名とURLで登録すると、予定作成時に選択できる。Goferはリンクを生成して予定の場所欄に追加するだけで会議サーバーには接続しない（Google Meet／Microsoft Teamsはカレンダー側）。予定タイトルをリンクに含める選択肢は英数字に正規化され、日本語文字だけのタイトルは省かれる。削除や禁止は既存リンクを消さない。

マクロ：作成メールや署名に差出人・宛先・件名・日付等から実際の値を動的挿入。署名ではコードとして保存、メールに挿入すると実値に展開。宛先、差出人、送信日時等の変更にも追随し、未展開のマクロがあれば送信を拒否。

表示設定：プレーンテキスト、未読の背景色、添付ファイル配置。未読の色はテーマのカスタムカラー（未読）を使用。旧確定訳の再レビューはしない。

原文変更1キー（settings.messages.style.description）、追加83キー（ヘッダー名Cc・Reply-Toの意図的英語維持2件を含む）。固定基準 64df13065af1ab2a52bf356ec4a87dd964677e12。辞書・進捗未変更。

### M04-G01　管理者の会議サーバーポリシー（12キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G01-01 | Jitsi meetings | Jitsi会議 | 管理ポリシーの設定名 |
| M04-G01-02 | Turned off, Jitsi is gone from people's settings and from the event form. Links already in events still work. | 無効にするとユーザー設定と予定作成画面にJitsiが表示されなくなります。既存の予定の会議リンクは引き続き使用できます。 | Jitsiの許可解除による影響 |
| M04-G01-03 | Whether people can make Jitsi meetings for their calendar events. | カレンダーの予定にJitsi会議を作成できるかどうかを指定します。 | Jitsi利用ポリシーの説明 |
| M04-G01-04 | None | なし | 管理ポリシーの会議サーバーなしの表示 |
| M04-G01-05 | Remove {server}? People can't choose it for new events any more. Links already in events still work, but Gofer stops showing this name on them. | 「{server}」を削除しますか？新規予定では選択できなくなります。既存の予定のリンクは引き続き使用できますがGoferではこのサーバー名が表示されなくなります。 | 管理者登録サーバーの削除確認 |
| M04-G01-06 | This policy sets the list for the people it's assigned to. Left empty, it gives them no servers. | このポリシーが割り当てられたユーザーに適用する会議サーバーの一覧を設定します。一覧が空の場合は会議サーバーが提供されません。 | 管理者提供サーバーの空リストの意味 |
| M04-G01-07 | Meeting servers | 会議サーバー | 管理者提供サーバーのポリシー名 |
| M04-G01-08 | People see them in Settings, under Online meetings, and can't change or remove them. | ユーザーは「設定」の「オンライン会議」で確認できます。変更や削除はできません。 | 管理者登録サーバーのユーザー側の扱い |
| M04-G01-09 | Servers you give people to hold their online meetings on. | ユーザーにオンライン会議用のサーバーを提供します。 | 管理者が利用者用サーバーを指定する設定 |
| M04-G01-10 | People's own meeting servers | ユーザー自身の会議サーバー | ユーザーによるサーバー追加の許可設定名 |
| M04-G01-11 | Turned off, the servers people added can't be chosen for new events. They stay saved, and links already in events still work. | 無効にするとユーザーが追加した会議サーバーは新規予定で選択できなくなります。サーバーの設定は保存されたままで既存の予定のリンクも引き続き使用できます。 | 個人登録サーバーの利用禁止時の影響 |
| M04-G01-12 | Whether people can add meeting servers of their own. | ユーザーが自分で会議サーバーを追加できるかどうかを指定します。 | 個人登録サーバーの許可設定説明 |

### M04-G02　予定のオンライン会議選択（3キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G02-01 | No online meeting | オンライン会議なし | 予定作成時の会議を作らない選択肢 |
| M04-G02-02 | Online meeting | オンライン会議 | 予定フォームの会議サービス選択欄 |
| M04-G02-03 | No online meeting | オンライン会議なし | カレンダー変更時にJSで再生成する選択肢 |

### M04-G03　作成・署名マクロの案内（2キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G03-01 | Insert macro | マクロを挿入 | メール作成・署名の書式ツールバー |
| M04-G03-02 | Macros fill in things like the sender’s name, the recipients or the date in each message. | マクロを使用すると各メールに差出人の名前・宛先・日付などが自動的に入力されます。 | 署名編集でのマクロ機能説明 |

### M04-G04　メール作成用マクロ（8キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G04-01 | Your address | 差出人のメールアドレス | 選択中の差出人アドレスを挿入 |
| M04-G04-02 | Cc | Cc | Ccの名前（なければアドレス）を挿入・ヘッダー名維持 |
| M04-G04-03 | Your name | 差出人の名前 | 選択中の差出人名を挿入 |
| M04-G04-04 | Original sender | 元のメールの差出人 | 返信・転送元の差出人名またはアドレスを挿入 |
| M04-G04-05 | To and Cc | 宛先（To）とCc | ToとCcの名前またはアドレスを重複なく挿入 |
| M04-G04-06 | Reply-To | Reply-To | 返信先のメールアドレスを挿入・ヘッダー名維持 |
| M04-G04-07 | Subject | 件名 | 現在のメールの件名を挿入 |
| M04-G04-08 | To | 宛先 | Toの名前（なければアドレス）を挿入 |

### M04-G05　マクロの日付・時刻書式（10キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G05-01 | Date | 日付 | 標準の日付形式で挿入 |
| M04-G05-02 | Long date | 長い日付形式 | 月名・曜日などを含む長い形式の日付を挿入 |
| M04-G05-03 | Other date format… | その他の日付形式… | 任意の日付書式の入力を開く |
| M04-G05-04 | Date and time | 日時 | 日付と時刻を挿入 |
| M04-G05-05 | %Y is the year, %m the month, %d the day, %H the hour and %M the minute. %B and %A write the month and the weekday in words, and %I with %p is the 12-hour clock. | %Yは年、%mは月、%dは日、%Hは時、%Mは分を表します。%Bと%Aは月名と曜日名を表し、%Iと%pを組み合わせると12時間制で表示されます。 | 書式指定コードの説明（コードは変更しない） |
| M04-G05-06 | Insert | 挿入 | 任意書式を確定してマクロを挿入するボタン |
| M04-G05-07 | Format | 書式 | 任意の日付書式の入力ラベル |
| M04-G05-08 | Right now it shows: {date} | 現在の表示例：{date} | 入力した書式による現在日時のプレビュー |
| M04-G05-09 | Date format | 日付形式 | 任意書式入力ダイアログのタイトル |
| M04-G05-10 | Time | 時刻 | 現在時刻または送信予定時刻を挿入 |

### M04-G06　マクロ展開エラー（4キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G06-01 | “{macro}” is empty because the From you picked has no name. Add a name there, or take “{macro}” out of the message. | 選択した差出人に名前が設定されていないため「{macro}」が空になっています。差出人の名前を設定するかメール本文から「{macro}」を削除してください。 | 選択差出人に名前がない場合の送信拒否 |
| M04-G06-02 | “{macro}” in the message is empty because the “{macro}” field is. Fill it in, or take “{macro}” out of the message. | メール本文の「{macro}」は「{macro}」欄が空のため値がありません。この欄に入力するかメール本文から「{macro}」を削除してください。 | To・Cc・件名未入力による送信拒否（3変数維持） |
| M04-G06-03 | “{macro}” is empty because Gofer knows no original sender for this message. Take “{macro}” out of the message. | 元のメールの差出人が特定できないため「{macro}」が空になっています。メール本文から「{macro}」を削除してください。 | 元メールの差出人が取得できない場合の送信拒否 |
| M04-G06-04 | “{macro}” is empty because nobody is in To or Cc. Add someone there, or take “{macro}” out of the message. | 宛先（To）とCcのどちらにも指定がないため「{macro}」が空になっています。宛先（To）かCcを指定するかメール本文から「{macro}」を削除してください。 | ToとCcが両方空の場合の送信拒否 |

### M04-G07　メール本文・添付・一覧・配色設定（12キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G07-01 | Plain text | プレーンテキスト | メール本文の表示切替タブ |
| M04-G07-02 | Show plain text | メール本文をプレーンテキストで表示 | 本文表示切替のアクセシブル名 |
| M04-G07-03 | Give unread messages a light background color in the list. | メール一覧で未読メールの背景に淡い色を付けます。 | 未読一覧の背景色による識別設定 |
| M04-G07-04 | Highlight unread messages | 未読メールを強調表示 | 未読の背景色設定のスイッチ |
| M04-G07-05 | Bottom | 下 | 添付ファイルの表示位置の選択肢 |
| M04-G07-06 | Show attachments above or below the message. | 添付ファイルをメール本文の上または下に表示します。 | 添付ファイル配置設定の説明 |
| M04-G07-07 | Attachment position | 添付ファイルの表示位置 | 設定項目の見出し |
| M04-G07-08 | Top | 上 | 添付ファイルの表示位置の選択肢 |
| M04-G07-09 | Plain text | プレーンテキスト | メール本文の既定表示形式の選択肢 |
| M04-G07-10 | Unread | 未読 | カスタムテーマの未読背景色の項目名 |
| M04-G07-11 | Unread messages in the list | メール一覧の未読メール | 未読背景色の用途ヒント |
| M04-G07-12 | Follow theme matches the color mode. Dark and Light recolor every message; Original shows it as the sender made it. Plain text shows only its words, without images or formatting. | 「テーマに合わせる」は現在のカラーモードに合わせます。「ダーク」と「ライト」はすべてのメールの配色を変更し、「オリジナル」は送信者が作成したとおりに表示します。「プレーンテキスト」は画像や書式を除いてテキストのみを表示します。 | 原文変更：メール本文の既定表示設定にプレーンテキストを追加 |

### M04-G08　会議サーバー登録・変更・削除（11キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G08-01 | More actions for {server} | 「{server}」のその他の操作 | 各会議サーバー行のメニューボタンのアクセシブル名 |
| M04-G08-02 | Add server | サーバーを追加 | 登録済み会議サーバーの追加操作・ダイアログ |
| M04-G08-03 | You choose it by its name when you create an event. | 予定を作成する際にこの名前で選択します。 | 追加時に入力する表示名の用途 |
| M04-G08-04 | Server address | サーバーアドレス | 会議サーバーのURL入力欄 |
| M04-G08-05 | Edit | 編集 | 登録済みサーバー設定の編集 |
| M04-G08-06 | A new name also shows in events you already have. If you change the address, their links stay on the old one, and Gofer stops showing this name on them. | 名前を変更すると既存の予定にも新しい名前が表示されます。アドレスを変更しても既存の予定のリンクは以前のアドレスのままで、Goferではこのサーバー名が表示されなくなります。 | 表示名の変更と接続先URL変更の影響差 |
| M04-G08-07 | Edit {server} | 「{server}」を編集 | 管理者画面の編集ボタンのアクセシブル名 |
| M04-G08-08 | Edit server | サーバーの編集 | 会議サーバー編集ダイアログ |
| M04-G08-09 | Remove | 削除 | 登録済み会議サーバーの削除 |
| M04-G08-10 | You can't choose it for new events any more. Links already in events still work, but Gofer stops showing this name on them. | 新規予定では選択できなくなります。既存の予定のリンクは引き続き使用できますがGoferではこのサーバー名が表示されなくなります。 | 個人登録サーバーの削除確認 |
| M04-G08-11 | Remove {server}? | 「{server}」を削除しますか？ | 削除確認ダイアログ見出し |

### M04-G09　会議サーバーの選択・設定（14キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G09-01 | Services that make a meeting link for your calendar events. Google Meet and Microsoft Teams come with their own calendars and need no setup. | カレンダーの予定に会議リンクを作成するサービスを設定します。Google MeetとMicrosoft Teamsはそれぞれのカレンダーで利用できるため設定は不要です。 | オンライン会議設定全体の説明 |
| M04-G09-02 | Event title in room names | 会議室名に予定のタイトルを使用 | 会議リンクの会議室名にタイトルを含めるスイッチ |
| M04-G09-03 | Start the room's name with the event's title. | 会議室名の先頭に予定のタイトルを付けます。 | 会議室名の生成規則 |
| M04-G09-04 | Anyone who sees the link can read the title in it. Room names always end in random letters and digits, so nobody can guess them. | リンクを見た人はリンク内の予定のタイトルを読むことができます。会議室名の末尾には常にランダムな英数字が付くため推測できません。 | 予定のタイトルがリンクに露出する注意 |
| M04-G09-05 | Name | 名前 | 会議サービスの表示名入力欄 |
| M04-G09-06 | Work | 仕事用 | サーバー表示名の入力例 |
| M04-G09-07 | No servers yet. | 会議サーバーはまだありません。 | サーバー一覧が空の表示 |
| M04-G09-08 | From your administrator | 管理者から提供 | 管理者設定の変更不可サーバーのバッジ |
| M04-G09-09 | Your servers | 会議サーバー | 会議サーバー一覧の見出し（管理者提供も含む） |
| M04-G09-10 | Each one is a choice under Online meeting when you create an event. | 予定を作成する際に「オンライン会議」で各サーバーを選択できます。 | 利用者が会議サーバーを選ぶ場所 |
| M04-G09-11 | Gofer makes the link itself and never contacts the server. | Goferは会議リンクを生成するだけで会議サーバーとの通信は行いません。 | Jitsiリンクの生成方式（外部APIに接続しない） |
| M04-G09-12 | Your administrator chooses them. Each one is a choice under Online meeting when you create an event. | 管理者がサーバーを指定します。予定を作成する際に「オンライン会議」で各サーバーを選択できます。 | 管理者提供サーバーのみ利用可能な場合の説明 |
| M04-G09-13 | Online meetings | オンライン会議 | 設定セクションの見出し |
| M04-G09-14 | Type | 種類 | Jitsi等の会議サービスの種類選択欄 |

### M04-G10　会議サーバーの入力エラー（8キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M04-G10-01 | Enter the server's web address, such as https://meet.example.com. | 『https://meet.example.com』のようにサーバーのWebアドレスを入力してください。 | JitsiサーバーURLの入力検証 |
| M04-G10-02 | Another server has this address. | このアドレスはすでに別のサーバーで使用されています。 | サーバーURL重複による登録拒否 |
| M04-G10-03 | You can have up to {count} servers. | サーバーは{count}件まで登録できます。 | 登録可能サーバー数の上限 |
| M04-G10-04 | This server was removed in the meantime. You can add it again. | このサーバーはすでに削除されています。再度追加できます。 | 編集対象が他の操作で削除された場合 |
| M04-G10-05 | Enter a name of up to {count} characters. | {count}文字以内の名前を入力してください。 | 表示名の長さ・入力検証 |
| M04-G10-06 | Another server has this name. | この名前はすでに別のサーバーで使用されています。 | 表示名の重複拒否 |
| M04-G10-07 | Your administrator doesn't let you add meeting servers. | 管理者の設定により会議サーバーの追加は許可されていません。 | 本人による会議サーバー追加禁止 |
| M04-G10-08 | Your administrator already gives you this server. | このサーバーはすでに管理者から提供されています。 | 管理者提供済みURLと個人設定の重複拒否 |
