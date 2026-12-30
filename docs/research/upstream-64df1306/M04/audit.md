# M04 工程3 独立機能監査

master 64df13065af1ab2a52bf356ec4a87dd964677e12、調査親 a38311e904b7272a92d871508a6b8051152d8a61。scope.json、migration.json、proposal.json、review.md、approved.json（aff70a2eea64764d4884b29964b637b1bb416413）を照合。追加改訳不要。工程4待ち。

## 初回訳維持率

G10-01/02/03/04/06/08 の6件をユーザー承認どおり「会議サーバー」に統一。維持78/84（92.86%）、9/10組（90%）。新規77/83、原文変更1/1。工程3変更なし。G04-02 Cc と G04-06 Reply-To は RFC ヘッダー名のため intentional_english とし、承認JSONの reason を登録した。

## 全84件の判定根拠

Goとtemplのパスは internal/、JSは assets/js/ 基準。

|組|件数|確認結果|
|---|---:|---|
|G01|12|policy/settings.go:247–263、views/admin_policy_lists.templ:108,317–318、handler/admin_meeting_servers.go:25。calendar/meeting_servers.go:175–225 の Known は既存リンク認識用、Offered は新規選択用。Jitsi禁止で新規選択なし、個人追加禁止では管理者提供のみ。個人設定は残る。同一URLでは管理者設定優先。|
|G02|3|views/calendar_create.templ:258–284 と app.js:17291 の初期表示・再構成で「オンライン会議なし」が一致。|
|G03|2|views/compose.templ:548–579、views/settings.templ:3940、settings.js:2264–2283、app.js:22172。署名にはコードを保存し、作成メールに挿入すると展開。|
|G04|8|app.js:21985–22057。選択した差出人の名前・アドレス、Reply-Toは指定した返信先アドレス列、未指定時は差出人アドレス。元の差出人は返信・転送元の名前またはアドレス。To、Cc、両者の合計は確定入力をアドレスで重複排除し、名前優先、なければアドレス。Bccは含まない。件名は空白を整理。|
|G05|10|app.js:22018–22065,22130–22136、i18n.js:206–232。日時は設定タイムゾーンで表示し、書式例は現在日時。%Y %m %d %H %M %B %A %I %p は順序・大小文字・回数を保持。{date} は1回。|
|G06|4|app.js:22239–22283,27057,27312。通常は現在日時、予約は指定日時で再展開し、空のマクロがあれば最初の該当理由を表示して送信処理を中断。名前、欄（To/Cc/件名）、元の差出人、宛先なしの順で {macro} は2/3/2/2回。|
|G07|12|views/settings.templ:289–300,700–720,3062–3064,7851–7867、views/mailview.templ:313,641–643、app.js:29587,30673、assets/css/input.css:2222–2236。未読行はテーマの未読色を薄く合成し、選択中などは別表示。添付は本文の上か下。本文の個別表示と既定設定の text がプレーンテキスト。|
|G08|11|views/settings_meetings.templ:94–140,198–200 と管理画面の共用編集名。{server} は表示名。既存予定の場所にあるURLは書き換えず、登録アドレスとの照合で表示名を解決する。|
|G09|14|views/calendar_create.go:117、views/settings_meetings.templ:50–110、app.js:17354–17377。管理者提供分は本人編集不可。Jitsiはローカルでリンクを生成し予定の場所に追加。Google Meet／Teamsのカレンダー連携と区別。|
|G10|8|handler/meeting_servers.go:40–53,77–80,104–105、calendar/meeting_servers.go:23–24,64–97、calendar/jitsi.go:19–34。表示名は空白整理後にUnicodeコードポイントで最大60、日本語可。登録上限20件。HTTPSアドレス、名前・URL重複、管理者提供済み、削除済み、権限不足を区別。|

## master 固有の製品側候補

G09-02～04 の説明は予定タイトルをそのまま読めるように見える。app.js:17354–17366 は表示名とは別に予定タイトルを NFKD 正規化し、結合記号の一部を除去、小文字化し、ASCII英数字以外の連続部分をハイフンに変換する。先頭40文字に制限し両端のハイフンを除去するため、「定例会議」のような日本語だけのタイトルは省かれ、ランダムな16文字のみになる。混在時も一部しか残らない。原文と実装の差として記録し、旧台帳は変更しない。

## 原文変更と静的検証

G07-12 settings.messages.style.description の旧英語・旧訳・旧進捗と両SHAを migration、scope、旧翻訳 bc793558、旧調査 a85db73f で照合。旧訳全文を先頭に保持し、画像・書式を除くプレーンテキストの説明を追加。context_needed から reviewed へ変更。

validate.cjs、git diff --check 合格。全9,387件の両SHAと引数、固定354件を検証。承認訳84件に逐語一致。親から期待値を再構成し辞書82件・進捗84件、対象外9,303件・全原文SHA・メタデータ不変を確認。reviewed 9,271、intentional_english 47、確定9,318、untranslated 69、context_needed 0、差分285/354。製品テスト・ビルド・CI・実機・外部通信は未実施。

## 規範参照（Blob・全文取得範囲）

- 両 AGENTS.md 6c3f14621caef1de88d7c1c9fe124082034622dc L1–5
- Gofer-upstream/CONTRIBUTING.md 778478856c0c43a16fc557b755366b78d6301630 L1–191
- Gofer-research/CONTRIBUTING.md 909e957c6625f83da9541c0f3df5503f62ef764e L1–187
- docs/research/JA_WORKFLOW.md 8579c686333588c899cab2d207f7925390a205f4 L1–232（現行工程 L7–65）
- docs/research/JA_TRANSLATION_GUIDELINES.md 14e97f7947372003253b7b24bf9bddefa1455933 L1–283（機能・エラー・承認 L83–256）
- Gofer/internal/i18n/GLOSSARY-ja.md 54be2d0fefa1fe93c1cbd7a518492d924d788bcf L1–1036（ヘッダー L117,133、予定 L206–419、表示設定 L649–724）

## 工程4 Dot独立監査 — PASS

2026-12-30、ユーザー承認84訳（G10の6変更）を会話の確定値から再構成し、承認JSON・固定scope・候補辞書へ逐語照合。辞書82キー、進捗84キー、対象外9,303キー、変更ファイル6件、全9,387原文／確定訳文SHAとプレースホルダー、日付書式コード、旧9,033確定訳・旧進捗・C50 stash維持を確認。Cc／Reply-Toの意図的英語維持と承認理由、settings.messages.style.descriptionの保留解除・原文SHA維持を確認。会議サーバー表示名のUnicode文字数判定と予定タイトルのASCII正規化を実装で再照合。validate.cjs・Git差分チェックPASS。reviewed 9,271、intentional_english 47、確定9,318／9,387、差分285/354。全7 worktree clean、旧翻訳・PR専用master無変更。研究ブランチのみ同期する。製品自動テスト・ビルド・Actions・実機確認なし。
