> **現行作業規則の正本**：新規セッションでは [JA_WORKFLOW.md](JA_WORKFLOW.md)、翻訳ガイドライン、翻訳ブランチの正本用語集を全文参照する。本書は研究・判断・作業履歴として保持し、必要な箇所を参照する。今後の作業規則の追加・変更は正本に記録する。

# Gofer 日本語ローカライズ事前調査

対象は v0.26.0、コミット `e7c193c3a5cb9b0c00a00d638c3e520c235a4491`、ブランチ `research/ja-localization`。2026年12月1日にローカルの HEAD とタグが一致し、着手時の作業ツリーがクリーンであることを確認した。開発は Windows 11、運用は QNAP NAS 上の Linux Docker を想定する。以下ではソースと実行結果を確認済みの事実として記載し、将来の変更や確認項目は「提案」と明示する。コードパスはリポジトリルート基準。

## 大容量データの参照・処理方針

この方針はCodex・ChatGPT双方の恒久的な標準作業方針とし、既存および今後の作業指示とチャット間の引継ぎ手順にも適用する。不要な全文展開と冗長な出力を抑える一方、翻訳品質と独立監査の品質を優先し、必要な情報の参照を制限しない。

- 大容量JSONや長大な研究文書は、原則として全文をモデルコンテキストに展開しない。集合比較、件数集計、差分抽出、構造検証、ハッシュ検証は、必要な全件を対象として可能な限りプログラム内部で処理する。
- モデルに渡す情報は対象バッチ、判断に必要な実装文脈、集計結果、不一致箇所、変更差分を基本とする。ソースコードは対象キーの参照先と関連処理を調査し、研究文書は必要な章・項目を検索して参照する。検証に異常がない場合は全件の出力を避け、件数と判定結果を報告する。
- 正本用語集、翻訳ガイドライン、現行の作業規則など品質に直接関係する規範文書は、新規セッション開始時に全文を参照する。検索・抽出結果だけで全文参照を代替しない。研究文書は関連する翻訳履歴、過去の判断根拠、実機検証で合意した後続翻訳方針まで確認する。関連する既存訳、実装文脈、共用キー、過去の判断根拠の調査を、コンテキスト消費の削減を理由に省略しない。情報量削減と翻訳・監査の品質が相反する場合は品質を優先し、AI利用枠の削減を理由に品質低下を許容しない。

### 同一セッション内の再参照

原則2バッチ単位のセッション運用を前提とする。新規セッション開始時には現行の作業規則、翻訳ガイドライン、正本用語集を全文参照し、必要な研究文書を参照する。同一セッション内で参照済みの文書は、内容が変わらず必要な情報がコンテキストに保持されていれば、工程ごとの機械的な全文再参照を要求しない。バッチ間・工程間の文書更新は、原則として更新箇所と関連箇所を参照する。

コンテキスト圧縮等で以前の内容の保持が不確実な場合、翻訳判断や用語の適用条件に疑義がある場合、翻訳方針・作業規則・用語集が更新された場合、ChatGPT等の別担当者の変更が反映された場合、および品質・監査のために必要な場合は、必要な文書または該当箇所を再参照する。規範文書の全体の保持が不確実な場合は全文を再参照する。今後の作業指示では、参照済みで変更されていない文書の不要な全文再参照を繰り返し指示せず、再参照の必要性は作業担当者が判断する。

辞書、進捗、登録済みハッシュ、対象集合、HEAD、作業ツリー、リモートとの同期状態など、最新状態に依存する確認・検証は必要な時点で従来どおり実施する。チャット間の引継ぎでは、リポジトリ内の正本文書と重複する転記を避け、必要な参照先を示す。既存の翻訳品質管理・独立監査・承認・作業継続条件と終了条件は維持する。

### 翻訳品質の継続評価と参照方式の復帰

方針の適用後は、初回翻訳維持率（キー単位・グループ単位）、正本用語集・翻訳ガイドラインへの準拠、確定済み訳文との一貫性、実装文脈の理解不足および参照漏れに起因する修正件数、機能的整合性監査での指摘事項を継続的に評価する。P7-Bの初回翻訳維持率80.26%（キー）／79.59%（グループ）は参考基準とし、工程間の翻訳難易度の違いを考慮して維持率だけで品質低下を判定しない。

参照方法の変更に起因する明確な翻訳品質の低下が認められた場合は、ユーザーとChatGPTの判断により、従来の参照方式へ部分的または全面的に復帰する。

P7C-01では確定用語「取得元」「同期の実行待ち」の適用漏れ、同期関連の重複表現、ChatGPT独立レビューにおける実機検証時の合意済み訳G0002の見落としが発生した。限定読み込みとの因果関係は確定していないが、ユーザーとChatGPTの判断により規範文書の全文参照方式へ復帰する。大容量JSONのプログラム内部処理、必要な研究文書の章・項目参照、保持が確実で変更されていない文書の不要な再参照の省略は継続する。利用枠節約は翻訳判断の情報削減ではなく、機械的処理と担当工程の分担を優先する。

## Codex・ChatGPTの標準作業分担（P7C-01試験後の履歴）

以下は当時の履歴。P7C-11以降の現行規則は [JA_WORKFLOW.md](JA_WORKFLOW.md#codexchatgptの標準作業分担) を参照する。

P7C-02のレビューを踏まえ、複数の機能・保存場所・同期関係・状態遷移が複雑に関係し、対訳表だけでは判断しにくい場合は、初回翻訳時に機能の全体像を調査し、表の前に具体例と操作前後の状態を実装根拠に基づき簡潔に説明する。詳細説明の要否はバッチごとに判断する。全文参照方式と現行の作業分担・固定バッチ構成は維持する。P7C-02のG0037集計値とG0064失敗時状態の誤認は初回翻訳時の実装調査不足であり、当該バッチの維持率だけで全文参照方式の有効性を判断しない。確定記録は[P7C_SCOPE.md](P7C_SCOPE.md)を参照。

P7C-01でのChatGPTによる直接辞書更新とCodexによる同期・機能的整合性監査の成功報告を受け、以降の翻訳工程は以下を標準とする。承認・独立監査・品質基準・正規検証は維持する。

1. Codex：実装文脈調査、初回翻訳、辞書反映、所定の検証、Commit／Push。固定全グループを「グループ・原文・訳文・用途」の4列で報告し停止する。
2. ユーザー：初回訳のレビュー。ChatGPT：ユーザー指摘の検討、独立翻訳品質レビュー。ユーザーとChatGPTで最終候補を協議し、ユーザーの承認を得る。
3. ChatGPT：承認済み修正のみを日本語辞書へ直接反映しCommit。承認済み訳文との逐語照合を担当し、書き込み前後の訳文・変更範囲・コミット差分、対象HEAD、Blob SHA、固定対象、全キー集合、プレースホルダー等を検証する。更新後のリモートHEAD・Blob・差分も再取得して確認する。ユーザー承認済みの翻訳方針・翻訳ガイドラインの変更も、原則としてChatGPTがこの工程で調査ブランチに直接反映・Commitし、変更範囲とリモートHEADを確認する。
4. ユーザー承認済み辞書・必要なガイドライン変更の反映後、Codexへの監査と最終確定は原則として条件付きで一括指示する。引継ぎは基準・修正後のコミットSHA、変更対象、機能監査上の注意事項を基本とし、承認済み訳文全文の転記は原則不要。疑義・不一致があれば必要に応じて承認済み訳文を参照する。
5. Codexは同期状態、変更範囲、固定対象全体の機能的整合性、正規スクリプトを検証する。修正候補・問題管理候補・ユーザー判断が必要な事項を発見しても固定対象全体の監査を継続し、根拠とともにまとめて報告する。未承認の修正候補や判断事項が残る場合は無断反映・最終確定を行わない。HEAD不一致や競合など実際に継続困難な場合は停止する。問題や未承認事項がなければ正本用語集、必要な研究文書・問題管理台帳、進捗、SHA-256を更新し、正規validate・reportと登録済みハッシュ全件検証を実施して最終確定・Commit／Pushする。
6. 追加修正はユーザー承認後に原則ChatGPTが辞書へ反映し、再監査と最終確定も条件付きで一括指示できる。承認済み訳文を無断変更しない。ChatGPTの最終独立監査は維持する。これは監査・検証の省略ではなく、問題がない場合の中間報告と再承認の往復を削減する変更である。
7. 単純な運用文書の更新はユーザー承認のもとChatGPTも担当できる。承認済み翻訳ガイドラインの変更は原則ChatGPTが担当し、Codexは既反映の内容を確認する。機能監査で新たな方針変更が必要になった場合は報告し、ユーザー承認を待つ。担当交代時は変更のあった両ブランチを同期する。進捗・確定ハッシュを伴う更新や最終確定はCodexに担当させる。同一ブランチの同時編集は禁止し、担当交代時に同期とHEAD確認を行う。直接書き込み・検証に失敗した場合は変更状態を確認して停止し、必要に応じ従来のCodexによる辞書反映へ戻す。

P7C-01の最初の修正コミットは `4eb439d9a5fe2d03eee849d2ca19d14be76683d6`（14キー／14グループ）、機能監査後の追加修正コミットは `83e957acabcd4dfe63606e730eb561d10014a7fa`（既修正対象の3キー／3グループ）。先行14キーの承認訳との逐語照合はChatGPTが実施済みとユーザーが報告し、Codexによる逐語照合は未実施。追加3キーはCodexが逐語照合した。

## 1. 開発規約

- [AGENTS.md](../../AGENTS.md) は作業前に [CONTRIBUTING.md](../../CONTRIBUTING.md) を読むよう求める。同文書の「Text and translations」では、利用者向けエラーやアクセシビリティ文言を含め、Go／templ は `i18n.T`、JS は `goferT` を経由し、追加キーを全辞書に入れる。列挙は4言語だが、このタグにはドイツ語を含む5辞書がある。テストも実際に読み込んだ全辞書を比較する。
- 用語は `internal/i18n/GLOSSARY-*.md` に従い、平易な表現を使う。設定説明はアカウント種別をまたいで正確にする。UI を変更する場合は既存の templUI コンポーネントを使用し、Classic／Minimal／Express、ライト／ダーク、スマートフォン幅を対象とする。
- `.templ` を変更したら `go.mod` と同じ templ で `*_templ.go` を生成し、LF で一緒に提出する。Windows では `git config core.autocrlf input` が規約上の事前設定。既に CRLF になったファイルは設定だけでは直らないため、生成差分と `git ls-files --eol` を確認する。今回の設定変更は行っていない。
- JS の挙動変更には `scripts/test-*.cjs`、不具合修正には修正前に失敗するテストを用いる。テストデータは架空のものとし、実メールサーバーへの接続や実送信はしない。本家への還元時は、バグ修正を超える変更を先に Issue で相談し、1 PR 1変更、英語で説明し、テスト結果と UI 変更時の前後画像（Express とスマートフォンを含む）を添える。

## 2. 開発・ビルド環境

### 確認済み

| 用途 | 基準リポジトリの指定 |
| --- | --- |
| Go | `go.mod` は 1.27.1。Docker ビルダーは `golang:1.27.1-alpine3.24` |
| templ | `go.mod` と `Dockerfile` は v0.3.1001 |
| Tailwind CSS CLI | v4 系。Docker は standalone v4.2.4 を固定しチェックサムを検証 |
| esbuild | v0.28.2。生成タスクと Docker で `go run` から使用 |
| Task | `Taskfile.yml` はスキーマ v3。実行ファイルのパッチ版指定なし |
| Node.js | JS テスト用。版の指定なし |
| Docker | BuildKit を使う Dockerfile。CI の対象は `linux/amd64,linux/arm64` |

この Windows 環境では Go 1.27.2 (windows/amd64)、Node v24.19.0、Docker CLI 29.8.2 を確認した。Task、templ、tailwindcss は PATH 上で検出されなかった。Docker デーモンの稼働は未確認。

- `task dev` は Tailwind と templ を並列監視する。アプリは 8090、templ のプロキシは `http://localhost:9090`。templ は `--open-browser=false`。辞書は Go バイナリに埋め込まれるため、変更後は Go プロセスの再ビルド・再起動を確認する。
- `task generate` は templ、Tailwind の `assets/css/output.css`、esbuild の `assets/min/js/` を生成。`task build` は通常ビルド、`task release` は `embedded_assets` 付き。生成 CSS／min JS は Git 管理外で、`assets/embed.go` の埋め込みには生成物が必要。`scripts/release-build.sh` に Windows amd64 のビルド対象がある。
- Windows の PowerShell では `Taskfile.yml` の `$(ls … | grep …)`、`2>/dev/null`、`mkdir -p`、リリース用 Bash スクリプトをそのまま貼り付けて実行できない。Task 経由で動くかは導入後に確認する。CRLF が既存 Node テストに影響する実例は §6。カレンダーの IANA タイムゾーンも実環境で確認する。Docker ランタイムには `tzdata` が入る。

### 旧案としての Windows ネイティブ手順（参考情報）

リポジトリルートで、必要なツールを用意した後の手順。コミット済みの `*_templ.go` を使う辞書変更のみなら最初の生成コマンドは省略できる。

```powershell
go run github.com/a-h/templ/cmd/templ@v0.3.1001 generate --ignore-pattern '(^|/)dist(/|$)'
tailwindcss -i ./assets/css/input.css -o ./assets/css/output.css --minify
New-Item -ItemType Directory -Force ./dist | Out-Null
go build -o ./dist/gofer.exe .
$env:GOFER_ADDR = '127.0.0.1:8090'
$env:GOFER_BASE_URL = 'http://local.localhost:8090'
$env:GOFER_AUTH_MODE = 'personal'
$env:GOFER_DB_PATH = './dist/gofer-ja-test.db'
./dist/gofer.exe
```

初回は端末に出るセットアップトークンを使用する（[設定ガイド](../setup.md)、`.env.example`、`main.go`）。直接起動の閲覧先は `GOFER_BASE_URL`。監視を手動で分ける場合は別端末で Tailwind の `--watch` を動かし、上記の templ コマンドを `generate --watch --ignore-pattern '(^|/)dist(/|$)|(^|/).*_templ\.go$' --proxy=http://localhost:8090 -proxyport 9090 --cmd='go run .' --open-browser=false` に置き換える。設定保存・リダイレクトもプロキシ経由で試す場合は、閲覧するオリジンに `GOFER_BASE_URL` を合わせて動作を確認する。

PowerShell で埋め込み版を作る場合は上記の CSS 生成に続けて、`$jsFiles = @(Get-ChildItem assets/js -File -Filter '*.js' | Where-Object { $_.Name -notlike '*.min.js' -and $_.Name -ne 'sw.js' } | ForEach-Object { $_.FullName })` で対象を列挙し、`go run github.com/evanw/esbuild/cmd/esbuild@v0.28.2 @jsFiles --minify --outdir=assets/min/js --log-level=warning`、`go build -tags embedded_assets -trimpath -o ./dist/gofer.exe .` を実行する。

### 提案する QNAP 向けビルド手順

NAS の実機アーキテクチャを確認し、次の `linux/amd64` を必要に応じて `linux/arm64` に差し替える。タグは調査時点の例。

```powershell
$goferCommit = (git rev-parse HEAD).Trim()
docker buildx build --platform linux/amd64 --load --build-arg VERSION=v0.26.0 --build-arg "COMMIT=$goferCommit" -t gofer:ja-v0.26.0 .
```

`Dockerfile` はビルド機側でアセットを生成し、`CGO_ENABLED=0`、`GOOS=$TARGETOS`、`GOARCH=$TARGETARCH` でクロスコンパイルする。イメージは UID/GID 1000、データは `/data`、ポートは 8090。NAS 側の Compose では作成したイメージを指定し、既存の本番ボリュームと別の検証ボリュームを使う。実際の HTTPS アクセス先を `GOFER_BASE_URL` に設定し、リバースプロキシ経由のポート公開と信頼 CIDR、バインドマウント時の書き込み権限を確認する。Windows ビルド・起動、Docker ビルド、NAS 実機運用は今回実施していない。

## 3. i18n アーキテクチャ

### 辞書とキー数

`internal/i18n/locales/{en,de,es,pt-br,zh-cn}.json` は平坦な JSON の文字列マップ。Node で各辞書をパースし、キー集合、空白のみの値、プレースホルダー、ソース上の定義行数を照合した。**有効なユニークキーは各辞書 7,660 件**。英語との過不足、空値、英語にない名前付き引数は全辞書で 0 件。英語・スペイン語・ブラジルポルトガル語・簡体字中国語は各 7,661 定義行で、`contacts.avatar.title` が重複し後勝ち。pt-br の先の値は `Foto do perfil`、有効値は `Foto de perfil`。ドイツ語は 7,660 定義行。日本語用の作業一覧には JSON パース後の有効キーを使う。

英語の最初のドットより前を機能分類として集計した。複数形の各形式も1キーとして計上する。

| 接頭辞 | 件数 | 接頭辞 | 件数 | 接頭辞 | 件数 |
| --- | ---: | --- | ---: | --- | ---: |
| about | 35 | account | 1 | account_proxy | 20 |
| admin | 1,142 | app | 2 | appearance | 42 |
| auth | 183 | calendar | 339 | common | 18 |
| components | 8 | compose | 94 | contacts | 349 |
| date | 57 | dav | 36 | discovery | 13 |
| folder | 8 | folders | 3 | httpguard | 2 |
| identities | 54 | jobs | 12 | js | 1,599 |
| language | 16 | mail | 382 | nav | 1 |
| number | 3 | own_proxies | 4 | page | 1 |
| push | 3 | rules | 271 | security | 206 |
| server | 1,333 | settings | 958 | setup | 121 |
| shortcuts | 20 | signin | 134 | sync | 22 |
| transfer | 168 | **合計** | **7,660** | | |

`js.` の内訳は accounts 31、admin 64、app 11、appearance 11、calendar 259、common 14、compose 152、contacts 268、conversation_regroup 7、folders 42、labels 18、mail 343、mobile 3、notify 35、operations 18、outgoing 24、page 2、request_blocked 1、selectbox 2、settings 191、signin 7、sync 96。配信対象は `js.`、`date.`、`number.`、`language.name.` の計 **1,674件**。接頭辞は配信・整理単位で、`js.compose.retry_in.*` のように Go でも使うキーがある。

### 登録・選択と実行時の流れ

- `internal/i18n/i18n.go` の `init` が `//go:embed locales/*.json` から辞書を登録し、英語を先頭、残りをコード順に並べて `golang.org/x/text/language` の matcher を構成する。`Parse` は空白除去・小文字化後の完全一致。`Match` はブラウザーの優先リストを解釈し、地域付き辞書または基底言語に対応させ、英語を既定とする。
- `internal/handler/locale.go` の `LocaleMiddleware` はログイン済みの明示設定 `language`、有効な `gofer_lang` cookie、`Accept-Language` の順で選択する。設定が空・`auto`・未定義なら cookie／ブラウザー側に委ねる。ログイン前の明示選択は `assets/js/public-language.js` の cookie と `savePickedLanguage` の処理でログイン後に保存する。`public_corners.templ` と `settings.templ` は `i18n.Locales()` と `NativeName` から選択肢を作る。HTML の言語属性は `internal/views/i18n.go` の `pageLang`。
- Go／templ はリクエストコンテキストから `T`／`N`、明示ロケールの処理から `Translate`／`TranslateCount`。バックグラウンド通知等は `internal/i18n/user.go` の `RememberUser`／`ForUser` で直近表示時の設定や保存設定を参照する。既知のサーバー由来の英語は `internal/handler/server_text.go` の `serverText` が完全一致、正規表現、接頭辞、認証文言の順に変換し、対応表にない文言は原文のまま返す。`internal/i18n/stored.go` の `Stored` も既知の保存済み文言を表示時に変換する。
- `internal/i18n/script.go` の `Script` は英語に非空の対象訳を重ね、`window.GOFER_I18N` を出力する。`ScriptURL` は内容ハッシュを含む。ハンドラ `serveLocaleScript` が `/assets/i18n/<locale>.js` を配信し、`internal/views/i18n.templ` が `assets/js/i18n.js` より先にロードする。JS は `goferT`／`goferTn`、`goferDates`、`goferNumber` を利用する。
- Go はロケール側に値がないか空なら同じキーの英語、英語にもなければキー名を表示。JS の英語補完は配信時で、実行側は値がなければキー名を使う。翻訳漏れは英語に隠れる場合も、画面にキー名として露出する場合もある。
- 名前付き引数は `{count}` や `{account}`。Go の `format` は名前・値の対を `fmt.Sprint` で文字列化して置換する。JS の `fill` は `[a-zA-Z_]+` の名前をオブジェクトから `String` で補う。未指定の引数は残り、訳文側で引数の順序を変えられる。フォーマッタは HTML エスケープ担当ではないため、表示側の既存エスケープ経路も維持する。
- Go／JS とも現在の複数形選択はロケール非依存の `count == 1` → `.one`、それ以外 → `.other`。英語辞書では接尾辞の件数が `.one` 310、`.other` 315。その差の5件は `admin.avatars.metric.other`、`contacts.label.other`、`contacts.setup.choose_primary.other`、`js.mail.missing_folder.other`、`settings.operations.type.other` で、接尾辞だけでは呼び出し方式を判定できない。Go の `N` は既定では素の整数、明示した `count` が優先。JS の `goferTn` は `Intl.NumberFormat` を試み、指定した `params.count` が優先。

### 日本語追加の提案

まず `internal/i18n/locales/ja.json` と `internal/i18n/GLOSSARY-ja.md` を用意する。`language.native_name` と既存キー `language.name.ja` を日本語に揃え、`ja`・`ja-JP` のブラウザー検出、保存値 `ja`、言語ピッカー、HTML の `lang`、辞書 URL をテストする。登録表追加や DB マイグレーションは現行の自動登録・文字列設定の経路からは不要と見込む。`.one` と `.other` は共に維持し、日本語の同一表現を基本とする。日付と文脈差の実装は次節に従い、キーを追加する場合は基準リリースの全辞書に反映する。

## 4. 文脈に依存する訳文と書式

### 確認済みの呼び出しと訳し分けの提案

| 文脈 | キーと呼び出し箇所 | 日本語案・確認事項 |
| --- | --- | --- |
| 壁時計・時刻軸 | `date.pattern.time_12h`、`date.pattern.hour_12h`、`date.am/pm`。Go の `DateFormatter` と JS の `clockTime`／`hourLabel` | 「午後3:04」「午後3時」。24時間制はコードが `HH:mm`／`HH:00` を生成する |
| リマインダーの時間量 | `internal/views/calendar_create.go` の `CalendarReminderSpan` が `calendar.duration.{days,hours,minutes}.{one,other}` を選択。`CalendarReminderLabel` が `calendar.reminder.before` の `{span}` に挿入 | 「2時間前」「5分前」。同じ span は `internal/handler/calendar_reminders.go` の `push.reminder.in` でも使われるため、通知では「5分後」と組み立てられる形にする。単独の期間を表示する別用途があれば「5分間」と分ける。0 は `calendar.reminder.at_start`、60・1440 は時間・日に換算 |
| メールの同期間隔 | `internal/views/settings.templ` の `settings.sync.minutes.*`／`minutes_short`／`polling`。動的見出しは `assets/js/settings-page.js` の `syncPollingIntervalDisplay` と `js.settings.sync.polling_title` | 選択値は「5分」、見出しは「ポーリング（5分ごと）」など。初期描画と変更後を揃える。保存値 `sync_interval_minutes` は分単位の整数 |
| カレンダー購読 | `internal/views/calendar.go` の `calendarSubscriptionRefreshLabel` と `calendar.subscription.every_minutes.*`、`every_hours.*`、`every_day`。件数を `i18n.Number` で渡す | 「1時間ごと」「毎日」。英語の `every_hours.one` に `{count}` はないため固定の「1」を使える |
| 経過時間・相対日時 | `internal/handler/handler.go` の `formatSyncTime` と `sync.time.just_now`、`minutes_ago.*`、`hours_ago.*`、24時間以上で `ShortDate`。管理側 `adminMailPendingAge` と `admin.age.{minutes,hours,days}` は日数や未来も扱う | 「たった今」「5分前」「2時間前」。メール日付用の `DateFormatter.Relative`／`goferDates.relative` は暦日で当日＝時刻、昨日＝`date.yesterday`、同年＝年なし、それ以前等＝年あり |
| 有効期間と絶対期限 | `admin.invite.note` は招待の24時間、`admin.invite.expires` は `admin_users.templ`、`admin_administrators.templ`、`admin_user_page.templ` が日付を渡す。認証解除の10分は `admin.verify.description` 等 | 「有効期間は24時間」と「有効期限：11月2日 15:04」を区別 |
| 遅延・再試行・タイムアウト | `autosaveDebounceLabel`／`autoMarkReadLabel`（`settings_labels.go`）、`settings.compose.autosave.seconds.*`／`settings.list.mark_read.after.*`。再試行は `js.compose.retry_in.*` を Go／JS で共用。CardDAV は `js.settings.address_book.timeout` と `server.pattern.carddav_discover_timeout` | 「5秒後」「5分後に再試行」「検索がタイムアウトしました」。有効期限切れと通信待ちを区別 |
| 認証アプリの周期 | `setup.templ` の `setup.mfa.parameters`、`password_security.templ` の `security.totp.parameters` が `{algorithm}`、`{digits}`、`{period}` を渡す | 「6桁、30秒ごと」。更新周期と時刻を区別し技術情報を保つ |

### 日付・曜日・数値と組み立て

- `internal/i18n/dates.go` の `NewDateFormatter`／`Dates` と `assets/js/i18n.js` が対応する。自動順序と時制は `date.default_order`／`date.default_clock`。月と曜日は `date.month.*`、`date.month_short.*`、`date.weekday.*`、`date.weekday_short.*`。年月日、曜日付き、期間、12時間制の位置は `date.pattern.*`。週の開始は別設定 `week_start`、既定は月曜。固定の日付形式・12h/24h は自動設定より優先する。JS は IANA ゾーン指定時に `Intl.DateTimeFormat` で時刻の構成要素を得る。Go のフォーマッタは渡された `time.Time` のタイムゾーンに従うため、呼び出し側も追う。
- 提案する初期値は `ymd`、`24h`。全月・略月、曜日・略曜日、年あり／なし、午前・午後、日付と時刻の接続を訳す。固定の `d-mmm-yyyy`／`mmm-d-yyyy` の語順、12時間制の `{time}` に渡るコロン付き完成文字列はコードで組み立てる。日付形式の選択値を尊重し、例えば「午後3時04分」が必要になれば時・分を別の引数として渡す変更を Go／JS 両方で検討する。
- **文脈をまたぐキー**。`date.pattern.day_range` は Go の `DateRange` と JS の `dateRange` で日範囲、JS の `hourRange` では時刻軸の範囲を作る。「日」をここに足すと時刻軸にも出る。`date.pattern.hour_12h` も単一の時間ラベルと同一午前・午後内の時間範囲で共用される。日本語は共通の中立的な区切りを第一候補とし、単位の位置を変える必要があれば用途別のキーを追加する。
- **連結と固定書式**。`adminSMTPProfileDuration`（`admin_diagnostics_operations.templ`）は数値に `" ms"`／`" s"` を連結する。小数点は `number.decimal`、整数は `i18n.Number`。技術画面で SI 単位を保つのは妥当だが、空白・単位位置を変えるなら全体を書式キーにする。`serverTextPatterns` のインポート件数付きパスはパス＋括弧＋訳文の順で固定。再試行通知も `settings.templ`、`settings-page.js`、`app.js` で状態文と再試行文を半角空白で連結する。全体の語順や句読点が必要なら状態文・値をプレースホルダーとして渡す。既存の `settings.list_comma`／`settings.list_and` と JS の `js.common.list_comma` は「A、B」の組み立てに流用できる。
- **辞書外の利用者向け文言**。`assets/js/sw.js` の push にペイロードの本文がない場合の `New notification` は直接記述。`components/breadcrumb/breadcrumb.templ` の `Breadcrumb`、`components/carousel/carousel.templ` の前後スライド、`components/slider/slider.templ` の `Minimum`／`Maximum` も固定の ARIA 文言。共有コンポーネントは現行画面からの到達性を確認して修正対象を決める。 `assets/js/app.js` の `date.toLocaleString()` はブラウザー標準ロケールに依存するフォールバックで、アプリの選択ロケールと異なる可能性がある。これらは静的に確認した例で、残存英語の全件数は未確定。ログ、利用者の入力、メール本文、プロバイダー原文、プロトコル名は出所を確認して扱う。

## 5. 簡体字中国語からの流用

- ローカル履歴で `d750fb92`（Add Simplified Chinese #95）を確認した。辞書と用語集、`README.zh-CN.md`、`docs/setup.zh-CN.md` に加え、Go／JS の年先頭の日付と日付範囲、午前・午後の前置き、読点によるリスト連結、件名処理、テストを追加した。`aaa0adbf` でショートカット用語を後から調整しており、実際の UI に合わせる反復の先例になる。`427a0b34`（ドイツ語追加）は辞書・用語集・テストの3ファイルで登録の自動化も裏付ける。
- 中国語の `ymd`、年・月・日のパターン、`settingsJoinComma`／`settingsJoinAnd`、返信引用の `js.compose.quote.wrote_on`／`wrote`、定番フォルダー表示の `internal/i18n/folders.go` は日本語でも使える。中国語の単複同文も参考になる。語彙は中国語を転用せず、メールは「受信トレイ」「送信済み」「下書き」、認証は「パスキー」「認証アプリ」などの候補を用語集に記録し、同じ機能の見出し・操作・通知で揃える。半角空白、読点、曜日略記、技術略語、助数詞は日本語用に決める。
- `internal/mail/message/threading.go` の `BaseSubject`／`IsReplyOrForwardSubject` は `cutChineseSubjectPrefix` で中国語の「回复」「答复」「转发」と半角・全角コロンを認識する。日本語 UI 追加だけで件名規則を変える必要はない。実メールで具体例を得た場合、相互運用と誤スレッド化を別途評価する。`Re:`／`Fwd:`、任意のフォルダー名や件名、認証用の識別子は UI 訳文と区別する。
- `internal/views/helpers.go`、`internal/handler/translation.go`、`assets/js/app.js` のメール本文翻訳用言語一覧は UI の対応ロケールとは別経路。既存 `language.name.ja` があっても日本語版の登録済みを意味しない。

## 6. テスト・検証

### 既存テストの対象

| 場所 | 確認する仕様 |
| --- | --- |
| `internal/i18n/i18n_test.go` | `TestCatalogsMatchEnglish` は過不足・空値・英語にない引数・`.one` に対応する `.other` を検証。英語の引数を訳文で省くことは許容。 `TestNativeNamesNameTheirOwnLanguage` は自称、`TestUsedKeysExist` は文字列リテラルの参照と JS 配信範囲を検証 |
| 同上 | `TestMatchPicksTheBestCatalog`、`TestFromRequestPrefersTheCookie`、`TestTranslateFallsBackAndFillsPlaceholders`、`TestScriptHasOnlyBrowserMessagesWithEnglishFilledIn`、`TestForUserPrefersTheLastPageThenTheSavedChoice` |
| `internal/i18n/dates_test.go`、`folders_test.go`、`stored_test.go` | Go の日付書式、簡体字中国語、週開始、桁区切り、定番フォルダー、保存済み文言 |
| `internal/handler/locale_test.go`、`internal/views/i18n_test.go` | 保存言語の優先、キャッシュ更新、ログイン前選択の引き継ぎ、辞書ルート、地域設定とページ言語、リスト表記 |
| `scripts/test-i18n-dates.cjs`、`test-compose-quote-language.cjs`、`test-reconnect-note-language.cjs` | JS の日付書式、返信・転送引用、再接続通知のリスト |

`TestUsedKeysExist` は動的キー、一般のハードコード文言、引数実値や意味上必須な引数の脱落を検出しない。Go の通常の JSON デコードと辞書比較では重複定義も検出しない。

### 今回の実行結果

- Node で全5辞書の有効キー集合・空値・英語にない引数を照合した結果は §3 のとおり。定義行照合で4辞書に同一キーの重複を確認した。
- `node scripts/test-i18n-dates.cjs` と `node scripts/test-reconnect-note-language.cjs` は成功。
- `node scripts/test-compose-quote-language.cjs` は Windows 作業ツリーで `ReferenceError: composeRecipientAddress is not defined`。テストは抽出境界に LF の `\n}\n` を要求し、`assets/js/app.js` はインデックスが LF、作業ツリーが CRLF。読み込む JS の改行だけをメモリ上で正規化して再実行すると成功した。ファイルの改行は変更していない。
- `go test ./internal/i18n ./internal/views ./internal/handler -run …` は既定モジュールキャッシュを作成する権限がなく開始できなかった。一時ディレクトリにキャッシュを移して再試行したが、`proxy.golang.org` を名前解決できず依存取得で停止した。Go のアサーションは未実行。ブラウザー操作、Windows アプリ起動、Docker ビルド、QNAP 実機確認は未実施。

### 日本語追加時の検証提案

1. 全辞書の過不足、重複、空値、未知の引数を機械検査する。英語の引数を省いた場合は差分一覧をレビューし、期限・値・対象・失敗理由など必須値を代表ケースで検証する。動的キーは候補列挙と描画テストで補う。
2. Go と JS の両方に `ja` の期待値を追加する。年／月またぎ、同月範囲、曜日と週開始、12h／24h、正午・深夜、JST の日付境界、明示日付形式、数値と0・1・2の件数を検証する。言語検出・保存、未ログインからの引き継ぎ、辞書配信、通知のバックグラウンド言語もテストする。
3. 手動では隔離したデータで、初期セットアップ・ログイン、メール一覧／作成／返信／検索／ルール、連絡先、カレンダー、設定、管理、エラー、通知を辿る。初期表示と htmx／JS 更新後を比較し、英語残留、キー名、未展開の `{placeholder}`、助数詞、折り返し、読み上げ、入力確定を確認する。全3スタイル、ライト／ダーク、スマートフォン幅を確認し、プロバイダー固有の設定は IMAP/SMTP、Gmail、Outlook、JMAP、CalDAV/CardDAV、ローカルフォルダーの表示差を確認する。ブラウザーによる動的確認は指示を受けて実施する。
4. QNAP では検証用コンテナで初期化、ヘルスチェック、言語切替と再起動後の保存、タイムゾーン、日本語フォントの表示、永続化を確認する。既存運用に切り替える前に本番データのバックアップを確認する。

## 7. v0.26.0からの翻訳開始と正式版追随工程

1. **基準を確定する。** 翻訳開始基準はv0.26.0とし、新しい正式版の公開後はそのタグのコミットを記録し、`git diff v0.26.0 <次期タグ> -- internal/i18n assets/js internal/views internal/handler components scripts` で対象を確認する。`en.json` をパースして追加・削除・値変更・引数変更を抽出し、接頭辞集計と重複確認をやり直す。名前変更は参照先の差分から判断する。P5-A開始前のv0.26.0には5言語辞書が含まれていた。次期タグでは辞書一覧と有効キー集合を再確定する。
2. **辞書外の差分を確定する。** `i18n.go`、`dates.go`、`script.go`、`user.go`、`locale.go`、`server_text.go`、`assets/js/i18n.js`、`public-language.js`、`settings-page.js`、`app.js`、`sw.js`、地域設定・カレンダー・管理のテンプレート、共有コンポーネント、件名処理と関連テストを確認する。キーの原文が同じでも使用箇所の追加、引数の意味の変更、単位や書式の共用を確認する。
3. **開発・運用手順を更新する。** `AGENTS.md`、`CONTRIBUTING.md`、`go.mod`、`Taskfile.yml`、`Dockerfile`、`compose.yaml`、`.env.example`、`assets/embed.go`、`.github/workflows/docker.yml`、`scripts/release-build.sh`、設定ガイドをタグ間で比較する。Windowsネイティブビルドは参考情報のみとし、GitHub ActionsとPortainerを実開発・検証環境とする。新正式版ではCIビルドも確認する。
4. **訳語を定め、機能単位で実装する。** 用語集と日付・数値・文体の例を最初に作り、セットアップ／サインインと主要メール操作を先に通す。設定・カレンダー・連絡先、管理・認証・障害文言の順に広げ、最終的には全キーを揃える。同じ英語でも画面上の操作・状態・期間で意味が変わるものは呼び出し元を確認する。辞書だけで表せない組み立ては必要な箇所を小さく変更し、他言語の既存表示をテストする。
5. **個人運用で品質を確認する。** v0.26.0を基準に翻訳を開始する。自動検証と手動確認の結果を記録し、実運用で見つかった語句・レイアウト・通知の問題を用語集と翻訳へ反映する。新しい正式版の公開後は差分調査を行い、既存翻訳を維持して追随する。上流へのIssue提出は翻訳完成を前提とせず、v0.26.0後の正式リリースと既報Issueの対応状況を確認して検討する。最新の提出方針と上流の調査結果は [上流提出方針](JA_UPSTREAM_SUBMISSION.md) を参照。

## 8. 確定した開発・ビルド方針（P1-B）

Windows はソース編集と静的検証に使う。Go／JavaScript テストと Docker ビルドは GitHub Actions、実行とブラウザ確認は QNAP TS-664 上の Portainer で行う。§2 の Windows ネイティブ手順は参考情報として保持する。

| ブランチ | 用途 |
| --- | --- |
| `master` | 本家追随専用 |
| `ci/ja-build` | Fork 独自のビルド Workflow。Forkの既定ブランチとして設定済み |
| `research/ja-localization` | 調査・開発資料。初回ビルド検証にも使用可能 |
| `i18n/japanese` | v0.26.0（`e7c193c3`）から作成する翻訳ブランチ |

本家向け PR は本家の指定ベースから分岐し、翻訳用コミットを取り込む。`ci/ja-build` をマージすると Workflow が混入するため、提出前に `git diff --name-status <本家ベース>...HEAD` で変更範囲を確認する。

### GitHub Actions・GHCR・Portainer の運用

1. `ci/ja-build` はForkの既定ブランチとして設定済み。Actions を有効にし、Workflow が使用するアクションの利用を許可する。`Gofer Japanese development image` は `ci/ja-build` 上の手動実行専用。既存のリリース Workflow は従来のトリガーを保持する。
2. 初回は `source_commit=7b6c361a60f5f02c5992ebed4ba7aead0ddfab49` と `base_version=v0.26.0` を指定できる。将来は `i18n/japanese` のコミットとその基準タグを指定する。resolve ジョブがGofer本家から正式タグを直接取得し、ソースの第1親にある最も近い本家タグと一致するか検証する。Fork側へのタグPushは不要。テストとビルドは解決済みの完全 SHA を共有する。
3. Go・JS テスト成功後、既存 Dockerfile で `linux/amd64` をビルドし、`GITHUB_TOKEN` で `ghcr.io/ikuo-310/gofer-ja` に公開する。実行サマリーで基準版、完全 SHA、固定タグ、digest、実行 URL を確認する。固定タグは `<基準バージョン>-ja.<SHA先頭12桁>`。同じ固定タグは対応する完全 SHA と版を確認して再利用する。`ja-dev` の昇格は公開を直列化し、現在の OCI イメージインデックスに記録された Workflow 実行番号より今回の番号が大きい場合に行う。固定タグを再利用する場合も同じ昇格条件を適用する。
4. GHCRパッケージがPublicであることを確認済み。既存パッケージへの公開が権限エラーになる場合は、パッケージの Manage Actions access で Fork の書き込み権限を確認する。公開後の Portainer は匿名取得を使える。Private の間に取得する場合は、パッケージを読めるユーザーの classic PAT（`read:packages`）を Portainer のレジストリに登録する。
5. Portainer では検証用スタックの `image:` にサマリーの digest 付き参照を指定する。実際の HTTPS URL を `GOFER_BASE_URL` に設定し、専用ボリュームを `/data` に割り当ててデプロイする。次版への更新は digest を変更して再デプロイする。`ja-dev` で追随するときはイメージの再取得を有効にする。起動後はヘルスチェック、About の版とコミット、言語選択と設定の保持をブラウザで確認する。


### 日本語版のビルド基準とWorkflow起動

翻訳基準はGofer v0.26.0（`e7c193c3a5cb9b0c00a00d638c3e520c235a4491`）に固定する。`ci/ja-build` はWorkflow実行元であり、製品ソースの統合先ではない。`i18n/japanese` の承認済みコミットを `source_commit` に指定し、Workflow内で直接チェックアウトする。CIブランチへの翻訳コミットのマージや辞書コピーは不要。CIブランチ自体の製品コードが翻訳基準より新しくても、テスト・ビルド対象は指定コミットである。次期正式版への翻訳追随は別工程とし、中間ビルド時に基準版を変更しない。Windows側にはGo環境がなく、GoテストはGitHub Actions上で実施する。

Workflowは `.github/workflows/gofer-ja.yml` の **Gofer Japanese development image**。GitHub Web画面から `ci/ja-build` を選んで手動実行できる。ユーザー承認後はCodexからGitHub REST APIの `workflow_dispatch` でも起動できる。Pushごとの自動ビルドにはしない。起動前に既存手順と現行Workflowを確認し、基準版やブランチ構成を推測して変更しない。今回、CI実行元と製品ソースを混同してCIブランチへの翻訳統合を検討したため、この区別を起動前に確認する。

2026-12-04にCodexが実際に使ったのは、Git Credential Managerからそのプロセス内で認証情報を取得し、PowerShellの `Invoke-RestMethod` でdispatchする方法。次は同じ入力での再現例であり、**実行には事前のユーザー承認が必要**。認証情報を表示・ファイル保存しない。将来は承認されたコミットと基準版を指定する。

```powershell
$buildCredentialLines = "protocol=https`nhost=github.com`n`n" | git credential fill
$buildCredential = @{}
foreach ($line in $buildCredentialLines) {
    if ($line -match '^([^=]+)=(.*)$') { $buildCredential[$matches[1]] = $matches[2] }
}
if (-not $buildCredential.password) { throw 'GitHub credential unavailable' }
$buildHeaders = @{
    Authorization = "Bearer $($buildCredential.password)"
    Accept = 'application/vnd.github+json'
    'X-GitHub-Api-Version' = '2022-11-28'
    'User-Agent' = 'Gofer-JA-CI'
}
$buildBody = @{
    ref = 'ci/ja-build'
    inputs = @{
        source_commit = 'c68ee6979ef3692a8e7ded8d8373bd6504746313'
        base_version = 'v0.26.0'
    }
} | ConvertTo-Json -Compress
Invoke-RestMethod -Method Post -Headers $buildHeaders -ContentType 'application/json' -Uri 'https://api.github.com/repos/Ikuo-310/gofer/actions/workflows/gofer-ja.yml/dispatches' -Body $buildBody
```

dispatch受付だけでは成功と判断しない。Codexは同じ認証ヘッダーでworkflow_dispatchのrun一覧を照会し、受付と実行番号・run ID・URLを特定して終了する。AI利用枠の節約のためCodexは完了までポーリングしない。ユーザーがActionsを監視し、テスト・GHCR公開・Portainer更新・実機検証を確認する。ChatGPTは結果分析、修正方針の検討と独立監査を担当する。Workflow実行元のHEADとテスト対象のSHAは別である。

### ビルド・公開・デプロイの標準工程

1. 翻訳対象コミットを確定し、ユーザーのWorkflow起動承認を得る。
2. 英日辞書、進捗、確定済みハッシュを静的に照合する。
3. 既存Workflowを `ci/ja-build` から手動起動する。
4. resolveで本家の基準リリースと指定コミットSHAを検証する。
5. 指定コミットをチェックアウトし、GoとJavaScriptの既存テストを実行する。
6. 成功後、既存Dockerfileで `linux/amd64` イメージをビルドする。
7. GHCRに固定タグを公開する。
8. Workflowの実行番号による昇格条件を満たす場合に `ja-dev` を更新する。
9. Codexはdispatch受付とrun ID・実行番号・URLを確認し、完了を待たず結果未確認として報告する。
10. ユーザーがActionsの進行・テスト・公開結果を監視し、GHCR固定タグ・digest・ja-devを確認する。
11. ユーザーがPortainerでイメージを再取得して更新し、About画面の版・コミットと実機動作を確認する。
12. ChatGPTが結果を分析し、修正方針を検討して独立監査する。起動確認と実機検証は区別する。

## 9. P1-C 修正と P2 初回デプロイの実績

### P1-C 本家リリースタグ検証の修正

初回の GitHub Actions 実行では resolve ジョブが `git describe --first-parent --tags` で正式版を探し、`fatal: No names found, cannot describe anything.` により Exit code 128 で失敗した。Fork の checkout に本家リリースタグがない場合が原因で、ローカルに upstream タグが取得済みでも Actions の実行環境には引き継がれなかった。

修正コミットは `507a2cfb9803930a807a9d7be7de60fc5a41fbf6`。resolve ジョブから Gofer 本家の Git リポジトリを直接 fetch し、`refs/gofer-upstream/tags` という独立した名前空間に `v*` タグを取得する。Fork 側タグを正式版と誤認せず、ビルド対象の第1親履歴上で最も近い本家の安定版タグと入力された基準バージョンを照合する。タグ取得失敗、指定タグ欠落、履歴内に本家タグがない場合、基準版不一致は個別のエラーを出す。

### P2 初回 CI と Portainer 検証

Actions 実行 [46571126714](https://github.com/Ikuo-310/gofer/actions/runs/46571126714) で全4ジョブが成功した。全体の実行時間は12分11秒、Docker ビルドは2分46秒だった。GHCRパッケージがPublicであること、バージョン固定タグと `ja-dev` タグが生成されることを確認した。QNAP TS-664 上の Portainer でイメージをデプロイし、コンテナの起動に成功した。既存設定が引き継がれることはユーザーが確認した。

個別のメール送受信を含む各機能の動作確認は未実施。Windows ネイティブビルド環境は不要と確定し、編集・静的確認には Windows、テストとビルドには GitHub Actions、実行・画面検証には Portainer を使う。


## 10. 翻訳開始基準の変更（P3）

次期正式リリースを待たず、v0.26.0を日本語翻訳の開始基準とし、翻訳用ブランチ `i18n/japanese` は同タグから作成済み。翻訳実装に先立つ表記規則と用語集は [日本語翻訳ガイドライン](JA_TRANSLATION_GUIDELINES.md) と [日本語用語集（当時の履歴）](https://github.com/Ikuo-310/gofer/blob/96b212789d6ae375726912302ab23d36ee9c4c4b/docs/research/GLOSSARY-ja.md) に記載する。

新しい正式版が公開された場合は、その英語辞書、キーの使用箇所、i18n処理の差分を確認する。既存の日本語翻訳資産は維持し、キー追加・削除・意味変更を分類して追随する。

## 11. 実際のworktree構成と文書参照（P4）

標準のローカル配置は次のとおり。`master` は本家追随専用とする。

| パス | ブランチ | 役割 |
| --- | --- | --- |
| `I:\code\Gofer` | `i18n/japanese` | 本家 v0.26.0（e7c193c3）から作成済みの翻訳開発worktree |
| `I:\code\Gofer-research` | `research/ja-localization` | 調査・開発文書の正本 |
| `I:\code\Gofer-ci` | `ci/ja-build` | Fork専用CI Workflow。ForkのGitHub既定ブランチとして設定済み |

翻訳ブランチで日本語用語集の正本は `internal/i18n/GLOSSARY-ja.md`。調査用 `docs/research/GLOSSARY-ja.md` は策定当時の履歴資料とし、翻訳開始後の変更は正本に反映する。研究文書は翻訳ブランチに複製しない。

翻訳実装の各作業で必読資料を必ず参照する。

- `I:\code\Gofer\AGENTS.md` と `I:\code\Gofer\CONTRIBUTING.md`
- 用語集正本 `I:\code\Gofer\internal\i18n\GLOSSARY-ja.md`
- 調査文書正本 `I:\code\Gofer-research\docs\research\JA_LOCALIZATION.md` と `I:\code\Gofer-research\docs\research\JA_TRANSLATION_GUIDELINES.md`

`AGENTS.md` と `CONTRIBUTING.md` は本家チェックアウトで参照し、用語集は翻訳ブランチの正本、研究文書は調査worktreeの絶対パスから参照する。研究文書は翻訳ブランチに複製しない。通常は機能単位で実装・検証・Commit／Pushを同じ工程で完了し、その後ChatGPTによるGitHub上のレビューを受ける。指摘があれば修正と検証を行い再度Commit／Pushする。

本家向けPRは本家の適切なベースから分岐し、翻訳に必要な変更だけを選ぶ。`.github/workflows/` の独自Workflow、`docs/research/` の調査文書、ローカル固有設定をPR差分に含めず、`git diff --name-status <本家ベース>...HEAD` で確認する。

過去の「次期正式リリースから翻訳を始める」「Windowsネイティブビルドを実行する」「Fork側に本家タグを用意する」「GHCRをPublicにする予定」という記述は旧方針・未確認時点の記録であり、現行方針は本文書のP3・P4とP2実績を適用する。

## 12. P5-A 日本語ロケールと翻訳進捗管理

### 実装内容とロケール登録

翻訳開始基準はv0.26.0、英語辞書の基準コミットは `e7c193c3a5cb9b0c00a00d638c3e520c235a4491`。翻訳worktreeの `internal/i18n/locales/ja.json` を英語辞書から初期化し、`language.native_name` と `language.name.ja` のみを「日本語」にした。その他は初期状態を明確にするため英語原文のままであり、翻訳済み・意図的な英語維持とは扱わない。英語辞書の実効キー数は7,660。重複する `contacts.avatar.title` は英語辞書内で同じ有効値「Profile picture」であることを確認し、日本語辞書では1件にした。`.one`／`.other` のキーはそのまま保持した。

`internal/i18n/i18n.go` の `//go:embed locales/*.json` と `init()` が各JSONを自動登録し、ファイル名から `ja` ロケールを得る。したがって製品ロジックの変更は不要。`Locales()` による言語選択肢、`Parse()`、`language.NewMatcher` を用いる `Match()`、Cookieを先に見る `FromRequest()`、ユーザー保存値を扱う `FromSetting()`／`ForUser()`、`Lang()` のHTML `lang` 値、`Script()` のブラウザー辞書配信が同じカタログ登録を使う。Goの `T`／`N` とJavaScriptの `goferT` は翻訳値を各実行環境で参照する。欠落キーは英語辞書へフォールバックする。`ja-JP` を含むAccept-Languageは `ja` カタログに照合される。

ロケールテストでは `internal/i18n/i18n_test.go` の一覧・Parse・Match・Cookie・保存設定・言語名を拡張した。`internal/handler/locale_test.go` では、サインイン前に選んだ `ja` がサインイン後にユーザー設定へ保存され、選択Cookieが消去される契約を追加検証する。既存5言語のテスト期待値は維持し、言語数の下限のみ6へ更新した。

### 翻訳進捗データとコマンド

進捗管理の正本は調査worktree内の `docs/research/translation-progress.json`、集計・検証ツールは `scripts/translation-progress.cjs`。状態は `untranslated`（未翻訳）、`translated`（翻訳済み）、`reviewed`（レビュー済み）、`intentional_english`（意図的に英語維持）、`context_needed`（文脈確認待ち）。全キーの初期状態を `default_status` として一度だけ指定し、例外だけ `entries` に記録するためキーごとの冗長な記載がない。`intentional_english` には `reason` を必須とする。英語と日本語の値の一致から状態を推定しない。

スクリプトは既定で兄弟worktree `I:\code\Gofer` の英語・日本語辞書を読み込む。別配置では `--repo <Goferのworktree>` を指定する。

```powershell
node scripts/translation-progress.cjs validate
node scripts/translation-progress.cjs report
node scripts/translation-progress.cjs list untranslated
node scripts/translation-progress.cjs list context_needed
node scripts/translation-progress.cjs migrate
node scripts/translation-progress.cjs set-source v0.26.0 e7c193c3a5cb9b0c00a00d638c3e520c235a4491
node scripts/translation-progress.cjs set <key> translated
node scripts/translation-progress.cjs set <key> intentional_english --reason "理由"
node scripts/translation-progress.cjs set-many translated --keys-file <1行1キーのファイル>
```

P5-Aの `schema_version: 1` は `migrate` を明示実行してv2へ移行する。`validate` はJSON構文、日本語辞書の重複キー、辞書間のキー集合、空値、プレースホルダー、言語名、進捗エントリーの余剰・状態値、意図的英語維持の理由を検証する。英語辞書の重複は `contacts.avatar.title` の同一値重複が2回ある場合だけ許容し、その他は値が同じでもエラーにする。領域別集計はキーの最初のドット区切り（例 `settings`, `calendar`, `js`）でまとめる。正式版を追随するときは `set-source <tag> <full-commit>` を実行し、タグの指すコミットとその英語辞書が現在の英語辞書に一致することを検証する。削除キーの状態記録は取り除き、追加キーは既定の未翻訳に入る。

### 初期集計・検証結果

初期状態は7,660キー中、未翻訳7,658、翻訳済み2、レビュー済み0、意図的に英語維持0、文脈確認待ち0。例外の2件は日本語ロケールの自称名と日本語名。全体の翻訳完了率はこの状態では約0.03%であり、英語コピーを翻訳済みとは数えていない。

Windowsで `node scripts/translation-progress.cjs validate` を実行し、7,660キー、重複なし（日本語辞書）、空値なし、キー集合一致、プレースホルダー不整合なし、進捗エントリー不整合なしを確認した。`report` は未翻訳7,658、翻訳済み2、レビュー済み0、意図的に英語維持0、文脈確認待ち0を出力した。`node --check scripts/translation-progress.cjs` とja.jsonのJSON構文確認も成功した。

既存Nodeテスト70件を実行し、62件成功、8件失敗した。失敗したのは `test-calendar-description.cjs`、`test-calendar-zoom-slider.cjs`、`test-compose-quote-language.cjs`、`test-folder-visibility.cjs`、`test-mail-operation-actions.cjs`、`test-mail-operation-details.cjs`、`test-mail-operations-attention.cjs`、`test-mail-operations-live.cjs`。いずれも現行の `assets/js/app.js` から関数やコード区間を抽出する検査が失敗した。`git ls-files --eol assets/js/app.js` はインデックスがLF、作業ツリーがCRLFを示し、P0で記録したWindows改行差の問題と整合する。製品JSは変更していない。

`go test ./internal/i18n ./internal/handler` はWindowsの既定Go module cache（`C:\Users\iku19\go`）作成がアクセス拒否となり、テスト開始前に停止した。Go環境の構築・依存導入は行わず、Goの実行テストはP5-CのGitHub Actionsへ引き継ぐ。これらのGoテスト自体は日本語の登録、検出、設定保存、辞書配信、全カタログ契約を検証するよう追加・拡張した。ブラウザー画面での実動作は未確認。

### P5-A時点の未確認事項（P5-Bで更新）

- 日本語文面の画面内表示、折返し、テーマ・ダークモード・スマートフォン幅での実見は未確認。実装・検証はP1で定めたGitHub ActionsとQNAP Portainer環境を使い、ブラウザーで実際に確認する。
- ja.jsonの英語値は翻訳保留の初期値。機能領域ごとに文脈を調べて翻訳し、その都度進捗状態と用語集を更新する。
- `i18n/japanese` の `internal/i18n/GLOSSARY-ja.md` が用語集の正本。翻訳時に同文書と本家 `AGENTS.md`／`CONTRIBUTING.md`、本調査文書、`JA_TRANSLATION_GUIDELINES.md` を参照する。
- 本格的な画面翻訳、日付・時刻・数値の日本語書式、辞書外ハードコード文言、メール件名・スレッド処理はP5-Aの対象外だった。日付・時刻・数値の日本語書式はP5-Bで実装し、残る画面翻訳と辞書外ハードコード文言、メール件名・スレッド処理は後続作業で扱う。
- 新しい正式版への追随では、英語キー追加・削除・原文変更、翻訳呼出元、ロケール登録・マッチング、日付処理、クライアント辞書配信、テストの差分を確認する。

## 13. P5-B 日本語書式と進捗レビュー指摘の対応

この節はP5-A記録に対する後続の実装・検証結果であり、同節と記載が異なる場合は本節を現行状態として扱う。

### P5-Aレビュー指摘

- 進捗データの `schema_version` を1から2へ移行した。`migrate` は旧データと辞書・基準コミットの整合性を先に検査し、成功時だけv2データを書き込む。完了状態 `translated`／`reviewed`／`intentional_english` は、確定時点の英語原文と日本語訳文をデコード後のUTF-8文字列としてSHA-256に記録する。JSONの順序、空白、改行はハッシュに含めない。
- `validate` と `report` は読み取り専用。原文変更は文脈再確認、訳文変更は訳文状態の再確定を求める不整合として報告し、特に `reviewed` の訳文が変わればレビュー状態は有効と判定しない。状態更新は明示的な `set`／`set-many` が担当し、完了状態に更新した時点の両ハッシュを記録する。意図的な英語維持は理由必須、英語と日本語が同じ値でも状態から完了を推定しない。
- `set-many` はキー一覧を全件検証してから同じディレクトリ内の一時ファイルを原子的に置換する。未知キー、重複キー、理由不足等で失敗した場合は進捗ファイルを更新しない。`set-source <tag> <full-commit>` は正式タグの解決先と、そのコミットから取得した英語辞書が現在の `en.json` と一致することを確かめて基準情報を更新する。既存キーの個別スナップショットは維持し、原文変更を検出する。
- 重複キー検出はJSON文字列・オブジェクト・配列を走査するため行配置や改行に依存しない。英語辞書で許すのは `contacts.avatar.title` の同一値による既知の2重定義のみ。日本語辞書・進捗JSONは重複を許さない。他の英語重複も同一値を含めエラーにする。プレースホルダーは既存Go／JSと同じ `{[a-zA-Z_]+}` を複数回の出現数も含めて照合する。
- 進捗テストは `scripts/test-translation-progress.cjs`。一時Gitリポジトリと一時データを用い、v1移行、タグとコミットの照合、原文・訳文の変更、レビュー状態の陳腐化、キー追加・削除、重複・空値・非文字列・プレースホルダー、英語維持の理由、原子的な一括更新、整形・改行・キー順序だけの変更を検証する。実データを書き換えず再実行できる。

### 日本語書式の仕様と文脈確認

`ja.json` の `date.default_order=ymd`、`date.default_clock=24h` を設定し、月・短縮月を `1月`〜`12月`、曜日を `月曜日`〜`日曜日`、短縮曜日を `月`〜`日` とした。`number.group` はカンマ、`number.decimal` はピリオド、`number.min_grouping_digits` は英語辞書と同じ1。ユーザーが明示した日付形式、12／24時間制、タイムゾーン、週の開始曜日は既存処理に委ね、地域設定の保存値やロジックは変更していない。

| 表示 | 日本語例 | 対応 |
| --- | --- | --- |
| 年月日／年月日なし | `2026年11月2日`／`11月2日` | `date.pattern.year_month_day`／`month_day` |
| 曜日付き | `2026年11月2日（月）`／`2026年11月2日（月曜日）` | `weekday_date` は短縮曜日、長い日付は全曜日名 |
| 24時間制／12時間制 | `15:04`／`午後3:04` | 自動は24時間制、利用者設定の12時間制は午前・午後を時刻の前に置く |
| 同月の日付範囲 | `2026年11月2〜9日` | 年と月を共有し、日単位を範囲全体の末尾に置く |
| 月・年をまたぐ日付範囲 | `2026年11月30日〜12月6日`／`2026年12月31日〜2027年1月2日` | 既存の省略条件と年境界を維持 |
| 時刻範囲／時刻軸 | `15:04〜16:30`／`03〜07` | 日付と共用する区切りに単位を入れない |
| 12時間制の時間軸 | `午前3〜7時`／`午前11時〜午後1時` | 同じ午前／午後内は末尾に「時」、またぐ場合は各時刻に午前・午後 |
| 数値 | `1,234`／`1,234.56` | Goの整数桁区切りとJS `Intl.NumberFormat` の表示 |

`date.pattern.day_range` は `internal/i18n/dates.go` の `DateFormatter.DateRange` と `assets/js/i18n.js` の `dateRange` で日付の日範囲、JSの `hourRange` で時刻軸を作る共用キー。ここに「日」を付けると時刻軸へ混入するため「{start}〜{end}」だけにした。日付側は `date.pattern.year_month_day` が範囲末尾に「日」を足す。`date.pattern.hour_12h` は単一時刻と同一午前・午後の時間帯範囲で共有されるため「{marker}{hour}時」とし、12時間の時刻ラベルと時間帯範囲の両方で自然な位置になることを確認した。専用キーやGo／JSロジック変更は不要だった。

時間量は単独値を `5分`／`2時間`／`1日` とし、文脈のラベルで意味を組み立てる。`calendar.reminder.before` が「{span}前」、`push.reminder.in` が「{span}後」。同期周期は「5分ごと」「1時間ごと」「1日1回」、経過時間は「5分前」「2時間前」、再試行は「5分後に再試行」。有効期間（招待の24時間）と有効期限の時点表示、期限切れ、タイムアウトを分けた。Go／JSの文言を連結する変更はなく、名前付きプレースホルダーは維持した。設定内のリスト連結は「A、B、C」とし、プロトコル値や機械処理文字列には適用していない。用語集正本にもポーリングのユーザー向け表現「定期確認」を追記した。

### 翻訳進捗と検証結果

全7,660キーのうち、未翻訳7,536、翻訳済み122、レビュー済み2、意図的に英語維持0、文脈確認待ち0。レビュー済み2キーはP5-Aで翻訳したロケール名であり、本P5-Bの日本語文面はレビュー前の翻訳済み状態。英語と同一値の数値書式キー3件も、記号・閾値として意図的に選定して翻訳済みに記録した。

`node scripts/test-translation-progress.cjs` と `node scripts/translation-progress.cjs validate` は成功。辞書の有効キー7,660、重複（既知の英語重複を除く）・欠落・余剰・空値・非文字列・プレースホルダー不整合・進捗ハッシュ不整合はなし。`node scripts/test-i18n-dates.cjs` は成功し、英語・スペイン語・ドイツ語・ブラジルポルトガル語・簡体字中国語への回帰と日本語の日付、時刻、範囲、明示設定、JST境界、数値表示を確認した。Goテスト用の実行環境は構築せず、追加したGoテストはP5-Cで実行する。

翻訳ブランチでは `internal/i18n/locales/ja.json` と日時・数値・ロケール配信・リスト連結テストのみを変更し、製品ロジック、`dates.go`、`assets/js/i18n.js` は変更していない。P5-Aで既知のWindows CRLF依存Nodeテスト8件は今回再実行していない。ブラウザーによる画面確認、CI、Docker、Portainerは未実施。

### 残存課題

- 現行の進捗管理ツールは基準タグの英語辞書との完全一致を要求する。将来、日本語対応に必要な新規キーを全言語辞書へ追加する場合は、承認済み追加キーを記録・検証できるように検査契約を拡張する必要がある。現段階では検査を緩和しない。
- `admin.age.future` の「未来」は、管理画面の実際の表示文脈を後続工程で確認する。

### P5-C CI検証結果

- 基準版はv0.26.0。翻訳対象コミットは `42e3197a23802ef41465f03286d1ff59fdf6a099`。
- [GitHub Actions実行](https://github.com/Ikuo-310/gofer/actions/runs/46620096412)は全ジョブ成功。全体13分55秒、resolve 11秒、Goテスト11分15秒、JavaScriptテスト14秒、publish 2分31秒。Dockerビルド実時間は1分54秒。
- GoテストとJavaScriptテストは成功し、GHCRへの公開と `ja-dev` タグの更新も成功した。P5-B時点でWindowsの改行差により失敗していたNodeテストを含め、Linux CIでは全テストが成功した。

### CI失敗と修正

- 初回Goテストでは `TestJapaneseLanguagePickedBeforeSignInIsSavedOnce` がfixtureに登録されていない `locale-ja-user` を使用し、SQLiteの外部キー制約違反となった。
- コミット `42e3197a23802ef41465f03286d1ff59fdf6a099` で、`MergeUISettings`、`forgetSavedRegional`、`auth.User`、`GetUISettings` のユーザーIDをfixture既存の `locale-user` に統一して解消した。
- 失敗したRunを旧コミットで再実行した際にも同じエラーが発生した。修正後は新しいsource commitを指定した新規「Run workflow」を実行し、resolveジョブで対象コミットを確認する。

### Portainer実機検証

ユーザーがQNAP TS-664上のPortainerで以下を確認した。

- イメージ更新後の正常起動、既存アカウントと設定の保持
- 日本語ロケールの選択と、Automaticによる日本語の自動選択
- 日付・曜日・時刻の日本語表示（例：`2026年12月1日（火）18:25`）と地域設定の反映
- 言語設定の永続化と英語への切り戻し
- 基本的なメール送受信

### P5工程判定

- P5-A：PASS
- P5-B：PASS
- P5-C：PASS
- P5全体：PASS

翻訳進捗は7,660キー中、未翻訳7,536、翻訳済み122、レビュー済み2。P6では機能領域単位の翻訳実装へ移行する。


### P6-A：共通UI・ナビゲーション・サインインの日本語化

> 以下の初回実装記録は当時の状態を示す。現在の訳語・書式・進捗は末尾の「P6-A最終結果」を参照する。

#### 対象の選定と範囲

v0.26.0（`e7c193c3a5cb9b0c00a00d638c3e520c235a4491`）を基準に、辞書の接頭辞だけではなく表示箇所と呼び出し元を確認して対象を選んだ。共通UIは `internal/views/sidebar.templ`、`internal/views/layout.templ`、`assets/js/app.js`、`assets/js/navigation.js`、`assets/js/actions.js`、`assets/js/copybutton.js` の共通操作・状態・ページタイトルを確認した。ナビゲーションはサイドバーのアプリ切替、設定入口、ショートカットのヘルプとキー表示を確認した。言語選択は `assets/js/app.js` の `language.name.` 動的参照と、`internal/views/settings.templ` の `settings.regional.language.*` 3キーを対象にした。

サインイン関連は `internal/views/login.templ`、`setup.templ`、`personal_setup.templ`、`enrollment_redemption.templ`、`password_reset_request.templ`、`required_password_change.templ` と、対応する `internal/handler/` のログイン、初期設定、招待、パスワードリセット、追加認証処理を照合した。認証エラーは画面に渡される `auth.*` と `server.*` のキーに限定した。Goferユーザーの招待・初期セットアップは今回に含めた。一方、メールサービスのMicrosoftデバイス認証（`signin.device.*`）はメールアカウント接続に当たるため後続のアカウント設定領域に残し、アカウント内の認証・セキュリティ設定全体もP6-Fに残した。

| 機能領域 | 対象キー数 | 翻訳済み | レビュー済み | 意図的な英語維持 | 未翻訳／文脈確認待ち |
| --- | ---: | ---: | ---: | ---: | ---: |
| 共通UI・処理状態・ページタイトル | 49 | 47 | 0 | 2 | 0 |
| ナビゲーション・言語名・ショートカット | 38 | 36 | 1 | 1 | 0 |
| 言語設定 | 3 | 3 | 0 | 0 | 0 |
| サインイン・招待・復旧画面（`signin.*`, `js.signin.*`） | 132 | 132 | 0 | 0 | 0 |
| 初期セットアップ画面（`setup.*`） | 101 | 101 | 0 | 0 | 0 |
| 認証・サーバー応答（対象の `auth.*`, `server.*`） | 75 | 75 | 0 | 0 | 0 |
| **合計** | **398** | **394** | **1** | **3** | **0** |

「未翻訳」はまだ着手していないキー、「レビュー済み」はP5から維持した `language.name.ja` のみであり、新規翻訳をレビュー済みにはしていない。`shortcuts.key.delete` はキーボードのDelキーを示す表示名で、物理キーを識別する表記を維持する理由を進捗データに記録した。`common.ok` と `js.common.ok` は日本語UIでも標準的な確認ラベル「OK」として使用されるため、英語維持の理由を個別状態に記録した。`language.native_name` はP5でレビュー済みのため今回の対象外・状態維持とした。

#### 翻訳判断と用語集

共通操作は `Save` →「保存」、`Cancel` →「キャンセル」、`Close` →「閉じる」、`Loading content...` →「読み込み中…」、`Sign in`／`Sign out` →「サインイン」／「サインアウト」、`Automatic` →「自動」とした。ページタイトルの `Gofer - {page}` は「Gofer：{page}」として日本語の区切りにし、`{page}` は保持した。`Contacts`、`Calendar`、`Mail` はナビゲーション上でそれぞれ「連絡先」「カレンダー」「メール」とし、Gofer、Google、Microsoft、TOTP、RFC 6238、Argon2id などの製品名・規格名は維持した。

認証用語は既存用語集どおり「認証アプリ」「パスキー」「リカバリーコード」「セッション」「トークン」を使用した。`internal/i18n/GLOSSARY-ja.md` に「所有者（初期セットアップのロール）」「セットアップトークン」「ユーザー名」を追加した。「所有者」と「管理者」は異なる役割として区別し、招待・セットアップ・リセットの各トークンも混同しない方針を明記した。既存用語集の「サインイン」「サインアウト」「認証アプリ」「パスキー」「リカバリーコード」は変更せず、その表記にそろえた。

説明文では原文の条件やセキュリティ上の制約を保持した。例として、招待画面のGoogleサインインはGoferへのサインインにのみ使われ、Gmailメールボックスやメール・連絡先・カレンダーへのアクセスを許可しないことを明記する文を維持した。セットアップレビューでは所有者・既存ユーザー・セッション・メールボックスデータに対する変更範囲と、失敗時に変更が保存されない条件を落とさず翻訳した。プレースホルダー、`.one`／`.other` のキー構成、コマンド・URL・規格識別子は変更していない。

#### 進捗と検証

対象キーの状態は、翻訳済み394、レビュー済み1、意図的な英語維持3、未翻訳0、文脈確認待ち0。今回新たに翻訳したのは391キーで、対象に重なるP5既訳3キーは翻訳済み状態を維持してハッシュを更新した。全体進捗は7,660キー中、未翻訳7,142、翻訳済み513、レビュー済み2、意図的な英語維持3、文脈確認待ち0。

- `node scripts/translation-progress.cjs validate --repo I:\code\Gofer` 成功。英語カタログの基準タグ・コミット、7,660キー、重複・空値・キー集合・プレースホルダー・完了状態ハッシュに不整合なし。
- `node scripts/test-i18n-dates.cjs` 成功。P5の日付・時刻・数値書式は変更していない。
- `node scripts/test-client-navigation.cjs` 成功。ナビゲーション契約の既存検証を確認した。
- `internal/views/login_test.go`、`setup_test.go` などの英語文言アサーションは、`context.Background()` 相当の既定英語ロケールで描画する原文側の契約であることを確認した。日本語の暫定英語値を固定するテストではないため更新していない。Goテスト自体はWindowsでは未実行。
- 辞書更新時に全対象キーの存在、空値、名前付きプレースホルダー集合を検査し、対象外の辞書値を変更していない。
- `git diff --check` 成功。

WindowsでGoテストは実行しておらず、GitHub Actionsも依頼範囲に従って実行していない。ブラウザーによる実画面確認も未実施である。

#### 残存課題とP6-Bへの引き継ぎ

対象テンプレートの静的確認では辞書化が必要な未翻訳の文章は見つけず、Goferの製品名、`gofer auth users list` コマンド、実際のキー名など意味を保つ必要がある文字列は原文表記のままとした。`setup.owner.repair_before`／`setup.owner.repair_after`、`setup.review.update_user_before`／`setup.review.update_user_after`、`setup.review.claim_legacy_before`／`setup.review.claim_legacy_after` は、テンプレートが翻訳キーをコードまたはIDの前後に連結するため、実画面で日本語の文として自然につながるか確認する。`js.common.*` や認証エラーの一部は複数画面で共用されている。今回の使用文脈では意味を保てる訳にしたが、短いボタン・通知・エラーの各表示位置を確認する。

Portainer上の実画面では、初回セットアップ全段階、追加認証・パスキー、招待承認、パスワード変更・リセット、ショートカットヘルプ、サイドバー、言語選択とAutomaticを確認する。長いセキュリティ説明の折返し、エラー・確認状態、ページタイトル、ARIAラベルも確認対象とする。メール一覧・閲覧・検索・フォルダー操作はP6-B、作成・返信等はP6-C、Microsoft等のメールアカウント認証はアカウント設定領域、アカウント内セキュリティ設定はP6-Fに引き継ぐ。


#### P6-A最終結果（R1〜R7）

- R1・R2：既存修正とガイドラインを確認し、分割キー3組6件をコマンドまたはIDを含む連結文として確認した。
- R3：共通UI・ナビゲーション・言語設定の90キーを再確認した。
- R4：サインイン・招待・復旧の132キーを再確認した。
- R5：ユーザーレビューを反映し、初期セットアップ101キーを再確認した。ガイドラインと正本用語集を改訂した。
- R6：認証・サーバー関連75キーを再確認し、意味と日本語品質を監査した。R6-Dでは承認済み文言、辞書整合性、変更範囲、日時テストを検証した。
- R1〜R6-DとChatGPTによるGitHub上の独立レビューはPASS。確定した翻訳コミットは `206942c67a929a478fc8d6adc46a3f346a045a7e`。R7で進捗を更新してP6-Aを完了する。

対象398キーの最終状態は、レビュー済み395、意図的な英語維持3、翻訳済み・未翻訳・文脈確認待ちは各0。全体7,660キーの状態は、未翻訳7,142、翻訳済み119、レビュー済み396、意図的な英語維持3、文脈確認待ち0。翻訳済み・レビュー済み・意図的な英語維持の合計518キーは全体の約6.76%、レビュー済みと意図的な英語維持の合計399キーは約5.21%。

ページタイトルは原文の `Gofer - {page}` 形式を維持する。2段階認証、2要素認証、多要素認証を区別し、利用者向け画面では2段階認証アプリ、認証コード、セットアップキーを文脈に応じて使用する。Goferの一般ユーザーと外部メールアカウント、セッションの無効化とサインインを区別する。標準訳語の正本は翻訳worktreeの `internal/i18n/GLOSSARY-ja.md` とする。

分割キー6件はテンプレートに挿入されるコマンドやIDを含めて連結文を確認した。実画面での折返しと表示位置は引き続き確認する。

翻訳は現行ガイドラインの4工程（原文・仕様から情報抽出、日本語UI文言の構成、意味の監査、日本語品質の独立監査）で進める。必要に応じて翻訳と独立監査を別タスクに分け、独立レビューを挟む工程の終了時にCommit／Pushする。ChatGPTはPush済み辞書をGitHub上で独立確認し、指摘への対応後に再検証してCommit／Pushする。

P6-Bではメール一覧・閲覧・フォルダー操作・検索を扱う。サーバー、テンプレート、JavaScriptのキーを接頭辞だけで分けず、機能と表示文脈に基づいて選ぶ。既存の類似訳を参考にしつつ、機械的な一括置換を行わない。

P6-AのGoテスト、統合CI、Dockerビルド、Portainerでの実画面確認は未実施であり、P6-A〜P6-Cの統合検証に引き継ぐ。上記P5-CのCIと実機確認はP5時点の結果である。


### P6-A完了後の個別改善：本人確認通知

P6-A完了後の実機確認で見つかった、本人確認後の追加認証猶予を説明する通知を個別に改善した。対象キーは `server.msg.security_verification_complete_sensitive_actions_are_available`。翻訳コミットは `1ba010db80095e6c5096a3de857017f8297c19b3`。

- 修正前：「本人確認が完了しました。重要な操作は10分間実行できます。」
- 修正後（ユーザー確定訳）：「本人確認が完了しました。確認後10分間は追加認証なしで重要な操作を行えます。」
- 本人確認の有効期間は確認時点を起点とする10分間である。通知を再表示した時点から新たに10分間が保証されるわけではない。通知の再表示に関する製品実装は変更していない。
- ユーザーが確定訳を承認し、ChatGPTによるGitHub上の独立レビューはPASS。追加の辞書修正は不要と判定された。
- 翻訳コミット時に実施した検証：JSON構文、英日辞書の有効キー数とキー集合、重複・欠落・空値、全キーのプレースホルダー、対象外の辞書値に変更がないことを確認。`node scripts/test-i18n-dates.cjs` と `node scripts/test-client-navigation.cjs`、`git diff --check` は成功した。
- 今回はGoテスト、GitHub Actions、Dockerビルド、Portainerでの再実機確認を行っていない。
- 進捗管理は正規スクリプトで対象キーを `translated` から `reviewed` に更新し、訳文ハッシュを更新した。最新の全体進捗は7,660キー中、未翻訳7,142、翻訳済み118、レビュー済み397、意図的な英語維持3、文脈確認待ち0。P6-A対象398キーの集合・完了実績・PASS判定は変更していない。


### P6-B1a：メール一覧の表示項目

P6-Bの対象は813キー、作業単位は8単位として確定した。固定キー集合と工程分割は `P6B_SCOPE.json` を正本とする。P6-B1aはメール一覧・カードレイアウト・並べ替え・ページネーションの96キーを対象とした。

初回翻訳では95キーを変更し、`js.mail.card_field.cc` は正本用語集に従い、メールの宛先項目名として標準的な `CC` を維持した。独立監査では96キーを確認し、3キーを修正した。翻訳コミットは `c2d83d9a2e19376d1d7c9ec0c60774cc3ee92035`、独立監査コミットは `54c8a3af722e174433e9ecc2e414afae1a735265`。ChatGPTによるGitHub上の独立レビューは最終PASS。`mail.card_layout.sample_account` の「仕事用アカウント」はカードレイアウトのサンプル表示用と確認し、ユーザー判断で現行訳を維持した。

翻訳・独立監査時はJSON構文、英日辞書の有効キー数各7,660とキー集合、日本語辞書の重複・欠落・空値、全キーのプレースホルダー、複数形キー構造、対象外の辞書値が不変であることを確認した。`node scripts/test-i18n-dates.cjs`、`node scripts/test-client-navigation.cjs`、`git diff --check` は成功。Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザでの動作・表示確認は実施していない。

P6-B1aの状態はレビュー済み95、意図的な英語維持1、文脈確認待ち0。全体7,660キーの最新進捗は、未翻訳7,046、翻訳済み118、レビュー済み492、意図的な英語維持4、文脈確認待ち0。


### P6-B1b：メール選択・一括操作

固定集合 `P6B_SCOPE.json` のP6-B1bは135キー。初回翻訳で135キーを変更し、ユーザー指定による修正3キー、Codexの日本語品質独立監査による追加修正4キー、ChatGPT独立レビュー指摘による追加修正1キーを反映した。最後の1キーは独立監査で修正したキーと重なるため、初回翻訳後の修正対象は重複を除き7キー、初回翻訳から変更不要は128キー。意図的な英語維持と文脈確認待ちは各0キー。完全削除のユーザー指定3キーは確認ダイアログ等の使用箇所と実装仕様を照合し、矛盾がないことを確認して確定訳を反映した。

初回翻訳コミットは `e9f2b8afc5d58afd268d41cd54265dc22f7f62b0`、独立監査コミットは `27ecb30930d6cdb710f47086ebb96e9a54a1bb22`、ChatGPT独立レビュー指摘対応コミットは `4539ad1a84439d6a73e5a3f9652897da35be74e2`。ChatGPTによるGitHub上の最終独立レビューはPASS。

翻訳・監査・指摘対応ではJSON構文、英日辞書の有効キー各7,660とキー集合、日本語辞書の重複・欠落・空値、全キーのプレースホルダー、複数形キー構造、対象外の辞書値が不変であることを確認した。`node scripts/test-i18n-dates.cjs`、`node scripts/test-client-navigation.cjs`、`node scripts/test-mail-open-selection.cjs`、`git diff --check` は成功。Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は実施していない。

対象135キーはすべて `reviewed`。全体7,660キーの最新進捗は、未翻訳6,911、翻訳済み118、レビュー済み627、意図的な英語維持4、文脈確認待ち0。

#### Windows環境のメール操作テストにおける改行コード依存

`test-mail-operation-actions.cjs`、`test-mail-operations-attention.cjs`、`test-mail-operation-details.cjs` は、関数の終了位置をLF専用の `\n}\n` で検索する。Windowsの `core.autocrlf=true` により対象JSがCRLFになると関数抽出に失敗する。翻訳前コミット `54c8a3af722e174433e9ecc2e414afae1a735265` と翻訳後コミット `e9f2b8afc5d58afd268d41cd54265dc22f7f62b0` のCRLF形式スナップショットで同じ失敗を再現し、翻訳後のLF形式スナップショットでは3件とも成功した。CRLF環境での失敗を成功扱いにはせず、今回の辞書変更による回帰ではないと判断した。

テストコードは本家由来であり、ChatGPTもGitHub上のテストコードを直接確認して原因説明の妥当性を確認した。製品実装・テストコード・CI設定は変更していない。今後同様の改行コード依存の失敗が発生した場合は、必要に応じてLF形式の一時スナップショットで比較検証する。


### P6-B1c：メール同期・処理状態・再取得

固定集合 `P6B_SCOPE.json` のP6-B1cは39キー。初回翻訳で39キーを変更した。独立監査ではユーザー指摘に起因する修正6キー、ChatGPTの関連指摘に起因する修正4キーを反映し、Codex独自の追加修正は0キー。重複を除いた修正総数は10キー、初回翻訳から変更不要は29キー。意図的な英語維持と文脈確認待ちは各0キー。初回翻訳コミットは `4437cd0e92bb280684af65e80c6d29f9f529e6c7`、独立監査コミットは `cdf40d158540ae99380e08bafb0e38c43d4765b3`。ChatGPTによるGitHub上の最終独立レビューはPASS。

`js.mail.changes_pending` はユーザー判断により監査後の「一部のアカウントに変更内容をまだ反映できません。」を維持した。`mail.sync.dialog.title` は同期完了・中止・失敗時にも結果を表示するため「メールの同期状況」を維持した。IDLE関連4キーは「IDLE監視対象のフォルダー」に統一し、operation／actionは使用文脈に応じて操作・処理・操作情報・操作内容に訳し分けた。

翻訳・独立監査ではJSON構文、英日辞書の有効キー各7,660とキー集合、日本語辞書の重複・欠落・空値、全キーのプレースホルダー、複数形キー構造、対象外の辞書値が不変であることを確認した。`node scripts/test-i18n-dates.cjs`、`node scripts/test-client-navigation.cjs`、`git diff --check` は成功。対象39キーはすべて `reviewed`。全体7,660キーの最新進捗は、未翻訳6,872、翻訳済み118、レビュー済み666、意図的な英語維持4、文脈確認待ち0。

### P6-B1完了

P6-B1全270キーの翻訳・レビューが完了した。P6-B1aは96キー中レビュー済み95・意図的な英語維持1、P6-B1bは135キーすべてレビュー済み、P6-B1cは39キーすべてレビュー済み。合計はレビュー済み269・意図的な英語維持1であり、P6-B全体の固定対象813キー中270キーが完了した。

P6-B1のGoテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は未実施であり、P6-C完了後の統合検証へ引き継ぐ。


### P6-B2a：メール検索・フィルター

固定集合 `P6B_SCOPE.json` の `phases.P6B2a.keys` は111キー。初回翻訳で111キーを変更し、ユーザー指定による修正5キー、Codex独立監査による追加修正4キー、最終レビュー指摘対応1キーを反映した。最終対応の1キーは独立監査で修正済みのキーと重複するため、重複を除く修正総数は9キー、初回翻訳から変更不要は102キー。意図的な英語維持・文脈確認待ちは各0キー。初回翻訳コミットは `56238db6655ba30b83cd9ae6fa4c626e914673f3`、独立監査コミットは `bf6ba73ff2f150ffe778351db862703381713673`、最終レビュー指摘対応コミットは `d761235c4fa8a1f6b64f5889c1474974f7aeb48f`。ChatGPTによるGitHub上の最終独立レビューはPASS。

After／Beforeは指定日を含む比較条件であり、ユーザー判断により括弧書きの補足を削除して「開始日」「終了日」に統一した。メールサイズ条件は添付ファイル単体ではなくメール全体の `messages.size_bytes` を、最小値以上・最大値以下で比較する。最大値条件ではサイズ未測定のメールを除外する。Gmail APIでは `SizeEstimate` をメールサイズとして使用する。ChatGPTもGitHub上の `internal/handler/handler.go`、`internal/storage/repository.go`、`internal/mail/gmail_api.go` を直接確認した。`mail.filters.files_help` の確定訳は、添付ファイル情報による検索と、添付ファイルを含むメール全体のサイズによる検索の両方を明示する。

`mail.filters.contact_help` は指定したメールアドレスを差出人または宛先と照合する条件であり、ユーザー指摘を踏まえ最終レビュー指摘対応で「指定したメールアドレスから送信されたメール、またはそのアドレス宛てのメールを、すべてのメールから検索します。」に確定した。Archivesはtar形式も対象となるため「アーカイブファイル」を維持し、適用中のフィルターの表現を統一、既読・未読とスレッドの有無に関する表現を改善した。

翻訳・監査・最終対応ではJSON構文、英日辞書の有効キー各7,660とキー集合、日本語辞書の重複・欠落・空値、全キーのプレースホルダー、対象外の辞書値が不変であることを確認した。`node scripts/test-i18n-dates.cjs`、`node scripts/test-client-navigation.cjs`、`node scripts/test-mail-filters.cjs`、`git diff --check` は成功。Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は未実施で、従来どおりP6-C完了後の統合検証へ引き継ぐ。

P6-B2aの111キーはすべて `reviewed`。全体7,660キーの最新進捗は、未翻訳6,761、翻訳済み118、レビュー済み777、意図的な英語維持4、文脈確認待ち0。

P6-Bの完了済みはP6-B1aが95キー `reviewed`・1キー `intentional_english`、P6-B1bが135キー `reviewed`、P6-B1cが39キー `reviewed`、P6-B2aが111キー `reviewed`。合計は381キー（`reviewed` 380、`intentional_english` 1）で、P6-B全体の固定対象813キー中381キーが完了した。


### P6-B2b 検索構文・検索範囲の翻訳完了

P6-B2bの固定対象76キーを初回翻訳し、独立監査とChatGPTによる最終独立レビューを完了した。ユーザー指定で3キー、Codex独立監査で追加2キーを修正し、ChatGPT最終レビューによる追加修正は0キー。重複を除く修正は5キー、初回翻訳から変更不要は71キー、意図的な英語維持と文脈確認待ちは各0キーである。初回翻訳コミットは `94b2cd9e1515a778ac880c00c4c26a4e8acc72a0`、独立監査コミットは `485e080186d84e50cba31aab9a24dc8ef0301870`。ChatGPTによる最終独立レビューはPASS。

- フォルダー変更の `{folders}` にはフォルダー数を含む文字列全体が渡される。ユーザー判断でテンプレート側とJavaScript側を「{folders}を変更」に統一した。展開例は「3個のフォルダーを変更」「3個のフォルダーとサブフォルダーを変更」。ChatGPTも `assets/js/mail-search.js` と `internal/views/mail_search.templ` を直接確認した。明示的に選択できる上限は200フォルダーで、サブフォルダーを含める指定は別に扱われる。
- Goferに同期済みのメールのみを検索する仕様と、ローカルフォルダーを検索対象に含める仕様を区別した。無効化されたローカルフォルダーに保存済みのメールも、フォルダーを有効化せず検索対象に含められる。情報アイコンのaria-labelに使う `mail.search.scope.local_about` はユーザー指定により「ローカルフォルダーの検索について」に確定した。独立監査では `mail.search.scope.local_help` を明確化し、`mail.search.folders.help` を自然な案内文に改善した。
- 検索構文の入力値 `pdf, image, document, spreadsheet, presentation, archive, audio, video` は英語のまま維持した。これらは翻訳済み説明文内の技術的な入力値であり、キー全体をintentional_englishとはしない。サイズ検索はKB・MB・GBを受け付け、単位省略時はMBとして扱う。
- `js.mail.scoped.failed` は検索結果内の選択メールに対する操作の失敗を示し、検索範囲の変更失敗ではないため現行訳を維持した。

翻訳・独立監査では辞書のJSON構文、キー集合・重複・空値、プレースホルダー、複数形、対象外不変、検索構文の入力値を確認し、`test-i18n-dates.cjs`、`test-client-navigation.cjs`、`test-mail-filters.cjs`、`test-mail-search.cjs`、`git diff --check` を実施した。Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は未実施で、P6-C完了後の統合検証へ引き継ぐ。

P6-B2はP6-B2a 111キーとP6-B2b 76キーの全187キーがreviewedとなり、翻訳・レビューを完了した。P6-B全813キーのうち、P6-B1a 96キー（reviewed 95、intentional_english 1）、P6-B1b 135キー、P6-B1c 39キー、P6-B2a 111キー、P6-B2b 76キーの合計457キー（reviewed 456、intentional_english 1）が完了した。

全体進捗はuntranslated 6,685、translated 118、reviewed 853、intentional_english 4、context_needed 0の合計7,660キー。


### P6-B3 メール閲覧・スレッド・受信メール情報

P6-B3の固定対象133キーを初回翻訳し、独立監査とChatGPTによる最終独立レビューを完了した。ユーザー指定5キー、Codex独立監査による追加5キーを修正し、ChatGPT最終レビューによる追加修正は0キー。重複を除いた修正総数は10キー、初回翻訳から変更不要は123キー、文脈確認待ちは0キー。初回翻訳コミットは `b2b7c82cf072caa818509653b7e3aad4e05f9422`、独立監査コミットは `c1270fc8b92d1a4baddfc94fd6208143d66253e7`。ChatGPTによる最終独立レビューはPASS。

正本用語集に従い、メールヘッダー項目の標準的な英字略称として `mail.field.cc` はCC、`mail.field.bcc` はBCCを使用する。原文のCc／Bccから大文字表記へ変更しており、原文と辞書値が異なるため、両キーともreviewedとして登録した。P6-B3はreviewed 133キー、intentional_english 0キー、context_needed 0キーである。

- メール本文のダーク、ライト、オリジナルの状態文言は現在の表示状態を示すツールチップやアクセシビリティラベルに使用される。ユーザー指定と独立監査により文末を「表示しています。」に統一し、選択肢に合わせ「オリジナルスタイル」とした。
- `js.mail.body.no_response` はブラウザーに依存しない「拡張機能」を維持し、「ブラウザーの拡張機能」に変更した。
- `js.mail.translate.selected_language` は `languageLabel()` における言語名の代替文字列であり、操作ラベルではない。ChatGPTも `assets/js/app.js` を直接確認した。他の文言と組み合わせるため、ユーザー判断で「選択した言語」を維持した。
- ユーザー指定により `mail.source.raw` と `mail.source.truncated` を「RAWデータ」で統一した。ChatGPTも `internal/views/mail_source.templ` を直接確認し、RAW表示ボタンがメールソース全体を別タブで開く操作であることを確認した。
- リモートコンテンツの一度だけの表示、個別メールへの継続許可、差出人への継続許可を区別した。`mail.remote.always_email` の対象はメールアドレスではなく個別のメールであり、`mail.remote.always_sender` は独立監査により「この差出人のメールでは常に表示」に改善した。
- `mail.thread.cc` の先頭の読点を全角スペースに変更し、CCのみの場合の不要な読点を解消した。ChatGPTも `internal/views/mailview.templ` の宛先・CC連結処理と確定辞書値を直接確認した。展開例は「宛先：佐藤、他2人　CC：鈴木、他1人」。
- `mail.source.warning.envelope_domain` の `{envelope}` と `{from}` はメールアドレス全体ではなくドメイン名であるため、独立監査で両方をドメインと明示した。ChatGPTも `internal/mail/message/source_report.go` を直接確認した。DKIM署名ドメインの不一致、認証結果の未記録、認証チェック失敗を区別し、Gofer自身が署名を検証せず受信サーバーの認証結果を読み取るという制約を維持した。

#### 辞書翻訳だけでは解決できないi18n実装上の課題

以下は辞書翻訳の未完了とは別の、後工程で扱うi18n実装上の未対応箇所である。ChatGPTもGitHub上の `internal/handler/user_mail_body_error.go` の実装を直接確認した。今回は製品実装を変更していない。

- 恒久的なOAuthエラー時、`writeEmailBodyError()` は `server.msg.this_account_needs_to_be_reconnected_before` から再接続通知を取得するが、Gmail／Outlookのアカウント情報を取得できた場合はメールアドレス入りの動的な英語文で上書きする。既存の固定文照合によるローカライズ機構では動的な英文を適切に翻訳できず、辞書翻訳だけでは解決できない。
- `messageTooLargeFailure()` は、大きなメールを自動ダウンロードしない場合にメールサイズまたは制限値を埋め込んだ動的な英語の説明を生成する。固定の辞書訳だけでは解決できない。
- 同じ `messageTooLargeFailure()` は、Goferのメール表示上限を超える場合にもメールサイズや表示上限値を含む動的な英語を生成する。固定の辞書訳だけでは解決できない。

翻訳・監査時に辞書構文、キー集合、重複・空値、プレースホルダー、複数形、組み立て表示、対象外の不変、`test-i18n-dates.cjs`、`test-client-navigation.cjs`、`git diff --check` を確認した。Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は未実施であり、P6-C完了後の統合検証へ引き継ぐ。

進捗登録はP6-B1a 96キー（reviewed 95、intentional_english 1）、P6-B1b 135、P6-B1c 39、P6-B2a 111、P6-B2b 76、P6-B3 133で、P6-B全813キー中590キー（reviewed 589、intentional_english 1）が完了した。全体進捗はuntranslated 6,552、translated 118、reviewed 986、intentional_english 4、context_needed 0の合計7,660キー。


### P6-B4a フォルダー・ラベル管理の翻訳完了

P6-B4aの固定対象139キーを初回翻訳し、独立監査とChatGPTによる最終独立レビューを完了した。ユーザー指定7キー、Codex独立監査による追加8キーを修正し、ChatGPT最終レビューによる追加修正は0キー。重複を除いた修正総数は15キー、初回翻訳から変更不要は124キー、意図的な英語維持と文脈確認待ちは各0キーである。初回翻訳コミットは `71e70e1306b059c663a9a45f9595de1297af01e4`、独立監査コミットは `906f114759d16ee2e88f6968635887100dd8709d`。ChatGPTによる最終独立レビューはPASS。

- フォルダーの削除では、ユーザー指定により `js.folders.delete_in_trash`、`js.folders.delete_no_trash`、`js.folders.delete_refused` に「完全に削除」を明示した。独立監査では `js.folders.deleted_in_trash` と `server.text.couldnt_delete_the_folders_in_trash` も完全削除の表現に統一し、P6-B1bの削除関連の確定訳と整合させた。ChatGPTも `assets/js/app.js` と `internal/handler/folder_manage.go` を直接確認した。
- `js.folders.delete_to_trash` はユーザー指定により「復元が可能です。」とした。実際の処理はアカウントの最上位へ移動し、元の階層への復元は保証しないため、関連する操作名・完了通知・エラー通知は「ゴミ箱から取り出す」を維持した。ChatGPTも `internal/handler/folder_manage.go` の `handleRestoreFolder()` を直接確認した。
- 数量表現は「{count}個のフォルダー」「{count}個のサブフォルダー」「{count}個のラベル」に確定し、単数・複数形のキー構造を維持してP6-B2bの表現と整合させた。組み立て例は「仕事」を3通と2個のサブフォルダーとともにゴミ箱に移動します。復元が可能です。／ラベル「仕事」を、配下の2個のラベルとともにGmailから削除します。メールはラベルが外された状態でGmailに残ります。／「仕事」を作成。
- Gmailラベルの削除ではメール自体は削除されず、階層ラベルの削除・名前変更では配下のラベルも対象となり得ることを維持した。Gmailラベル、IMAPフォルダー、Gofer上のタグを区別した。
- サイドバーでの非表示と削除を区別し、非表示後の同期・検索・ルール・ラベル付与状態をそれぞれ原文と実装に従った。独立監査で `mail.folder_menu.hide_from_sidebar` は「サイドバーに表示しない」、`settings.folders.hidden` は「サイドバーに表示していません」とした。
- `settings.account.folder_roles` はIMAPアカウントの実フォルダーを送信済み、下書き、ゴミ箱などの役割に割り当てる機能で、メールの振り分けルールとは異なる。ChatGPTも `internal/views/folder_roles.templ` を直接確認し、ユーザー判断で「フォルダーの割り当て」に確定した。

#### 後続工程への引き継ぎ

- 確定済みの誘導文 `js.folders.hidden_unified_tag_where` にある「同期と統合フォルダー・タグ」「統合フォルダー」「統合タグ」は、未翻訳の `settings.section.sync.title`、`settings.sidebar.sync`、`settings.sync.tabs_label`、`settings.unified.title`、`settings.unified.tags_title` の翻訳時に実際の設定画面名と整合させる。
- `settings.account.folder_roles` の確定訳「フォルダーの割り当て」と、未翻訳の `settings.folder_roles.*` のダイアログ説明、状態・エラー通知、誘導文を整合させる。特に `settings.folder_roles.missing_one` と `settings.folder_roles.missing_many` の設定項目名を確認する。ChatGPTの最終レビューでも、関連する設定キーは未翻訳のまま変更されていないことを確認済み。

#### WindowsのCRLF依存テスト問題

`test-folder-visibility.cjs` は初回翻訳前後のCRLF形式スナップショットで同じ関数抽出失敗が発生し、独立監査後もCRLF環境で失敗を再現した。LF形式の一時スナップショットではPASSしたが、CRLF環境での実行は失敗でありPASSとは扱わない。今回の辞書変更による回帰ではなく、テストコード、製品コード、検証条件は変更していない。ChatGPTもテストのソースコードを直接確認し、LFを前提とした関数抽出処理の存在を確認した。既存のCRLF依存問題と同様に、将来のテスト環境整備や上流への報告に備える。

翻訳・監査では辞書のJSON構文、英日キー集合、重複・欠落・空値、プレースホルダー、複数形、組み立て表示、対象外不変、`test-i18n-dates.cjs`、`test-client-navigation.cjs`、`test-folder-picker.cjs`、`git diff --check` を確認した。`test-folder-visibility.cjs` は上記のとおりCRLF環境で失敗、LFスナップショットでPASS。Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は未実施で、P6-C完了後の統合検証へ引き継ぐ。

P6-BはP6-B1a 96キー（reviewed 95、intentional_english 1）、P6-B1b 135、P6-B1c 39、P6-B2a 111、P6-B2b 76、P6-B3 133、P6-B4a 139の合計729キー（reviewed 728、intentional_english 1）が完了した。P6-B固定対象813キー中、残るP6-B4bは84キー。全体進捗はuntranslated 6,413、translated 118、reviewed 1,125、intentional_english 4、context_needed 0の合計7,660キー。


### P6-B4b メール移動・ラベル適用・メールボックス容量

P6-B4bの固定対象84キーを初回翻訳し、独立監査とChatGPTによる最終独立レビューを完了した。ユーザー承認済みの指定訳4キーとCodex独立監査の追加1キーで監査時点の変更は5キー。そのうち1キーをChatGPT最終レビュー指摘により初回翻訳へ戻した。最終的に初回翻訳から変更したのは4キー、初回翻訳を維持したのは80キー。意図的な英語維持と文脈確認待ちは各0キー。初回翻訳コミットは `3ffae603602fb40b08891a46122325b1a630084e`、独立監査コミットは `a29a820a287a12c980a506bb226eede808f0ff28`、最終レビュー指摘対応コミットは `7324b12a0619e7a2d8984c1f8de15a9ac588e544`。ChatGPTによる最終独立レビューはPASS。

- Gmailのラベルそのものの作成・削除とメールへの付与・解除を区別し、付与は「ラベルを付ける」、解除は「ラベルを外す」とした。新規ラベルは対象メールに付くがメールは元の場所に残り、Goferの「タグ」に表示され、`/` で階層化できる。`js.mail.labels.open_failed` はラベル選択ダイアログの読み込み失敗を示し、「ラベル一覧を表示できませんでした」に確定した。ChatGPTも `assets/js/app.js` を直接確認した。
- `js.mail.labels.some_failed` はメールへのラベル付与・解除の失敗を集約する通知である。初回翻訳「一部のラベルを変更できませんでした」を独立監査で「一部のラベルを付け外しできませんでした」にしたが、包括的な「変更」の方が日本語UIのエラー通知として自然であるとユーザーおよびChatGPTが判断し、独立監査の修正を無条件に採用せず初回翻訳に戻して確定した。
- メール操作に必要な役割のフォルダーがアカウントで使用できない場合の通知と、フォルダーの割り当て設定を開く操作を区別した。P6-B4aの「フォルダーの割り当て」と標準フォルダー名の確定訳を維持した。
- 個別・複数のメール、個別・複数のスレッド、フォルダー自体の移動を区別した。移動先選択ダイアログに自然な表現を用い、表示例は「メール3通の移動先」「選択したスレッドの移動先」「スレッド2件を仕事に移動しました」。フォルダー作成完了とメール移動完了を区別した。`mail.move.local_only` は接続先メールサーバーではなくGoferのローカルフォルダーに付く注記のため「Goferの保存領域のみ」とした。
- メールサーバーが報告するメールサイズとGofer側に保存したメール本文・添付ファイル・画像の容量を区別した。On this deviceはWebブラウザーを操作する端末ではなくGofer側の保存容量を指す。`mail.size.on_device` は「Goferの保存容量」、`mail.size.on_server` は「メールサーバー上」、`mail.size.locally` は「Goferに{size}保存」。ChatGPTも `internal/views/mailbox_size.templ` を直接確認し、単独ラベルと数値に続く組み立て表示の両方で使用されることを確認した。表示例は「2.4 GB メールサーバー上 · 1.5 GB Goferの保存容量」。同じメールが複数フォルダーに属する場合の重複計上は実データの重複保存を意味しない。`mail.size.unmeasured.one` と `mail.size.unmeasured.other` は未計測なのがメールのデータサイズであることを明示した。

#### 辞書翻訳だけでは解決できない潜在的な課題

`assets/js/app.js` の `showMissingFolderToast()` は既知のフォルダー役割以外について、サーバーから渡された役割識別子を `js.mail.missing_folder.other` と `js.mail.missing_folder.choose_other` の `{role}` にそのまま渡す。辞書翻訳を完了しても識別子自体は日本語化されない。ChatGPTもGitHub上の関連実装を直接確認した。現在の通常運用で未知の役割識別子が実際に渡されることまでは確認されていないため、潜在的なi18n実装上の課題として扱う。今回は製品実装を変更していない。

#### P6-B4a個別修正の完了

ユーザー指摘により `js.folders.moved_into` を「「{name}」を{folder}の中に移動しました」から「「{name}」を{folder}に移動しました」へ修正した。変更後は `js.folders.moved_to` と日本語訳が一致する。個別修正コミットは `9e341c8af6f6bff1b8517166d621fff8c6ad2ce1`。ChatGPTによるGitHub上の最終独立レビューはPASS。

英語原文はintoとtoで異なるが、日本語では「に移動しました」で操作内容が十分伝わる。ChatGPTは `assets/js/app.js` の使用箇所を確認し、`js.folders.moved_to` はフォルダーをゴミ箱へ移動した完了通知、`js.folders.moved_into` はフォルダー自体の移動完了通知であることを確認した。`moveMailFolder()` は別フォルダーの内部だけでなくアカウントの最上位階層への移動にも対応するため、「の中に」を省いた表現は自然で仕様にも適合する。

進捗状態 `reviewed` を維持して正規スクリプトで訳文ハッシュを更新した。原文ハッシュは不変で、`js.folders.moved_to` と訳文ハッシュが一致する。辞書の指定値・キー集合・プレースホルダー・差分対象を確認し、`git diff --check` を実施した。Nodeテスト、Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は今回実施していない。P6-B4aの個別修正予定は解消済みであり、813キーすべての進捗登録とハッシュ整合を確認したためP6-B工程を完了とする。

翻訳・監査時に辞書のJSON構文、英日キー集合、重複・欠落・空値、プレースホルダー、複数形、組み立て表示、対象外不変、`test-i18n-dates.cjs`、`test-client-navigation.cjs`、`test-folder-picker.cjs`、`git diff --check` を確認した。最終レビュー指摘対応では指定訳・対象1キー・辞書整合・プレースホルダー・`git diff --check` を検証し、Nodeテストの再実行は行っていない。Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は未実施で、P6-C完了後の統合検証へ引き継ぐ。

P6-B全813キーはP6-B1a 96（reviewed 95、intentional_english 1）、P6-B1b 135、P6-B1c 39、P6-B2a 111、P6-B2b 76、P6-B3 133、P6-B4a 139、P6-B4b 84の合計で、reviewed 812、intentional_english 1。全体進捗はuntranslated 6,329、translated 118、reviewed 1,209、intentional_english 4、context_needed 0の合計7,660キー。

### P6-B全体完了

P6-Bの固定対象813キーすべてについて、日本語翻訳、独立監査、ChatGPTによる最終レビュー、進捗登録および個別修正を完了した。個別修正は上記の `js.folders.moved_into` であり、進捗状態 `reviewed` を維持して訳文ハッシュを更新した。

| 作業単位 | 対象 | reviewed | intentional_english |
| --- | ---: | ---: | ---: |
| P6-B1a | 96 | 95 | 1 |
| P6-B1b | 135 | 135 | 0 |
| P6-B1c | 39 | 39 | 0 |
| P6-B2a | 111 | 111 | 0 |
| P6-B2b | 76 | 76 | 0 |
| P6-B3 | 133 | 133 | 0 |
| P6-B4a | 139 | 139 | 0 |
| P6-B4b | 84 | 84 | 0 |
| **合計** | **813** | **812** | **1** |

P6-B4aは独立監査時点では15キーを修正した記録を維持する。後続の個別修正で `js.folders.moved_into` が初回翻訳から変更されたため、最終的な初回翻訳からの変更は16キーとなった。各作業単位の最終変更数と初回翻訳維持数は以下のとおり。

| 作業単位 | 対象 | 初回翻訳からの最終変更 | 初回翻訳維持 |
| --- | ---: | ---: | ---: |
| P6-B1a | 96 | 3 | 93 |
| P6-B1b | 135 | 7 | 128 |
| P6-B1c | 39 | 10 | 29 |
| P6-B2a | 111 | 9 | 102 |
| P6-B2b | 76 | 5 | 71 |
| P6-B3 | 133 | 10 | 123 |
| P6-B4a | 139 | 16 | 123 |
| P6-B4b | 84 | 4 | 80 |
| **合計** | **813** | **64** | **749** |

P6-B全体の初回翻訳維持率は749 / 813 = **92.13%**。

全体7,660キーの進捗状態件数は untranslated 6,329、translated 118、reviewed 1,209、intentional_english 4、context_needed 0。翻訳完了は1,331キー（17.38%）、レビュー完了は1,213キー（15.84%）。今回の作業は既存reviewedキーの訳文ハッシュ更新のみで、状態件数は変化していない。

### P6-Bからの後続工程への引き継ぎ

P6-Bの辞書翻訳工程は完了したが、製品全体の実機検証およびi18n実装上の課題が解決したことを意味しない。以下は後続工程に引き継ぐ。

- 辞書翻訳だけでは解決できない動的な英語文言や役割識別子などのi18n実装上の課題。
- 未翻訳の設定画面と確定済みの誘導文に関する用語・項目名の整合性確認。
- `settings.folder_roles.*` と「フォルダーの割り当て」の設定・通知文言の整合性確認。
- Windows環境のCRLFに依存するNodeテストの関数抽出失敗。CRLFの失敗を成功扱いせず、必要に応じてLF形式の一時スナップショットで比較する。
- Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認。これらはP6-C完了後の統合検証に引き継ぐ。

P6-B全体の完了にあたり、`translation-progress.cjs validate`、`report`、`test-translation-progress.cjs`、P6-B固定813キーの重複・欠落、全件の状態と辞書ハッシュ、intentional_english 4キー、対象外エントリーとメタデータの不変、`git diff --check` を確認した。Goテスト、CI、Dockerビルド、Portainer実機検証、ブラウザ確認は未実施である。

### P6-C1：作成画面・宛先・差出人・下書きの翻訳完了

固定対象は `P6C_SCOPE.json` のP6-C1全104キー。初回翻訳、ユーザー対訳確認、日本語品質の独立監査、ChatGPTによる最終独立レビューを完了し、最終レビューはPASS。進捗状態は全104キーがreviewed、文脈確認待ちは0キー。初回翻訳コミットは `00949dab916c043eb59d7a7a7b1fa7148790136c`、最終確定コミットは `feb2028c0d80cc95336d5bae0f454c4610204bea`。

初回翻訳からの変更は6キーで、すべてユーザー確定修正。独立監査による追加修正は0キー。初回翻訳を維持したのは98キーで、維持率は98 / 104 = **94.23%**。この値は変更履歴を示すものであり、翻訳の絶対的な正答率ではない。新規i18n実装課題は見つかっていない。

主な確定修正は、Gmail側の「名前」設定であることとGmailによる差出人変更の明示、メール作成画面の「最大化」「元のサイズに戻す」、Queueの直訳「待ち行列」を避けた下書き同期・削除処理の登録失敗である。

翻訳・監査時に辞書のJSON構文、英日キー集合、重複・空値、プレースホルダー、複数形、組み立て表示、対象外不変を確認した。`test-i18n-dates.cjs`、`test-client-navigation.cjs`、`test-compose-one-time-from.cjs`、`test-compose-menus.cjs`、`git diff --check` は成功。ビルド、CI、実機・ブラウザ検証は未実施であり、P6-C完了後の統合検証に引き継ぐ。

P6-C1登録後の全体7,660キーはuntranslated 6,225、translated 118、reviewed 1,313、intentional_english 4、context_needed 0。翻訳完了1,435キー（18.73%）、レビュー完了1,317キー（17.19%）。進捗・文書のChatGPT最終レビューがPASSするまでP6-C2初回翻訳は開始しない。

### P6-C2：本文・書式・返信／転送の引用の翻訳完了

固定対象は `P6C_SCOPE.json` のP6-C2全90キー。初回翻訳、ユーザー対訳確認、日本語品質の独立監査、ChatGPTによる最終独立レビューを完了し、最終レビューはPASS。進捗状態はreviewed 82キー、intentional_english 8キー、文脈確認待ち0キー。初回翻訳コミットは `a9939d168742f7590d2703f5feb858680e378b6c`、最終確定コミットは `10c0b9af3d4e84fe083f23e0d0808a62906e92a8`。

日本語翻訳対象82キーのうち初回翻訳からの変更は4キーで、すべてユーザー確定修正。独立監査による追加修正は0キー。初回翻訳を維持したのは78キーで、維持率は78 / 82 = **95.12%**。英語維持8キーは母数に含めない。この値は変更履歴を示すもので、翻訳の絶対的な正答率ではない。新規i18n実装課題は見つかっていない。

主な確定修正は、Highlightを「文字の背景色」とし、外部画像が単に非表示なのではなく作成中のメールに含まれていないことを明確化したこと、Inline imageを「インライン画像」、リンク編集ダイアログのText to showを「表示テキスト」としたことである。

返信時の引用ヘッダーと転送ヘッダーはGoferの操作UIではなく、送信メール本文として受信者も目にする。メールの国際的な利用を考慮したユーザー判断により、`js.compose.quote.wrote`、`js.compose.quote.wrote_on`、`js.compose.forward.title`、`js.compose.forward.from`、`js.compose.forward.date`、`js.compose.forward.subject`、`js.compose.forward.to`、`js.compose.forward.cc` の8キーは英語原文を維持し、intentional_englishに理由を記録した。日付書式と製品実装は変更していない。

翻訳・監査時の `test-i18n-dates.cjs`、`test-client-navigation.cjs`、`test-compose-menus.cjs`、`git diff --check` はPASS。`test-compose-quote-language.cjs` は通常実行ではCRLF依存の関数抽出エラーとなり、読み込み時にLF正規化した環境ではPASS。この問題は未解消でありP6-C完了後の統合検証に引き継ぐ。ビルド、ブラウザー、実機検証は未実施。

P6-C2登録後の全体7,660キーはuntranslated 6,135、translated 118、reviewed 1,395、intentional_english 12、context_needed 0。翻訳完了1,525キー（19.91%）、レビュー完了1,407キー（18.37%）。進捗・文書のChatGPT最終レビューがPASSするまでP6-C3初回翻訳は開始しない。

### P6-C3：送信添付・アップロードの翻訳完了

固定対象は `P6C_SCOPE.json` のP6-C3全58キー。初回翻訳、ユーザー対訳確認、日本語品質の独立監査、ChatGPTによる最終独立レビューを完了し、最終レビューはPASS。進捗状態は全58キーがreviewed、文脈確認待ちは0キー。初回翻訳コミットは `28a6e7c289d14d5cfff3a47a58cda768cc95f01f`、最終確定コミットは `5d00ffa705b0ed3dbaf3bfabc517e6c1f30fa5c7`。

初回翻訳からの変更は5キーで、すべてユーザー確定修正。独立監査による追加修正は0キー。初回翻訳を維持したのは53キーで、維持率は53 / 58 = **91.38%**。この値は変更履歴を示すもので、翻訳の絶対的な正答率ではない。新規i18n実装課題は見つかっていない。

添付ファイル数は「{count}件の添付ファイル」、アップロード中件数は「{count}件アップロード中」とし、それぞれ単数形・複数形を同じ日本語表現にした。サイズ超過理由はエラー通知へ組み込まれるため、重複する主語を省いて「1ファイルあたりの上限{limit}を超えています。」とした。P6-C1の `js.compose.message_too_large` と `server.pattern.send_too_large` の確定訳は完全一致している。

翻訳・監査時の `test-i18n-dates.cjs`、`test-client-navigation.cjs`、`test-compose-menus.cjs`、`git diff --check` はPASS。ビルド、ブラウザー、実機検証は未実施。既知の `composeUploadErrorMessage()` における英語正規表現依存は未解消であり、翻訳済みサーバー理由が英語判定に一致しない場合の処理分岐・通知表示への影響をP6-C完了後の統合検証へ引き継ぐ。固定キー集合および翻訳ガイドラインは変更していない。

P6-C3登録後の全体7,660キーはuntranslated 6,077、translated 118、reviewed 1,453、intentional_english 12、context_needed 0。翻訳完了1,583キー（20.67%）、レビュー完了1,465キー（19.13%）。進捗・文書のChatGPT最終レビューがPASSするまでP6-C4初回翻訳は開始しない。


### P6-C4：送信・予約送信・再試行の翻訳完了

固定対象は `P6C_SCOPE.json` のP6-C4全98キー。新規翻訳96キー、既存翻訳維持2キーで、全98キーをreviewedとした。初回翻訳、ユーザー対訳確認、日本語品質の独立監査、ChatGPTによる最終独立レビューはPASS。文脈確認待ちは0キー、新規i18n実装課題はなし。初回翻訳コミットは `672dd091d3b6e88b3fa0abefee20667deb32c071`、監査コミットは `ad5df675160f1c4a1273167b97a64133f6e7fc0f`、その後のユーザー指定の1キー訂正を含む最終確定コミットは `9bb5b747c207311709c6a5020af1d92780c1cf7e`。

新規翻訳96キーについて初回翻訳からの変更は8キー（ユーザー確定修正7キー、独立監査による追加修正1キー）。初回翻訳維持は88キー、維持率は88 / 96 = **91.67%**。既存翻訳2キーを母数から除く。この維持率は変更履歴を示すものであり、翻訳の絶対的な正答率ではない。

再試行理由は後続の再試行通知を考慮して「まだ」を省略し、既存の再試行通知2キーは維持した。送信予約の用語を統一し、クライアント・サーバー双方の予約失敗3キーを同一訳とした。通常送信と予約送信のアップロード待ち通知も文型を統一し、通常送信側は「アップロードが完了するまでメールの送信はお待ちください」とした。独立監査で `js.outgoing.status.copy_ambiguous` を「送信済みメールの保存状況は要確認」とした後、ユーザー指定により最終訳を「送信済みメールの保存状況を要確認」に訂正した。

翻訳・監査時の `test-i18n-dates.cjs`、`test-client-navigation.cjs`、`git diff --check` はPASS。送信・予約送信・再試行に直接対応する既存Nodeテストは確認できず未実施。再試行通知、予約日時、タイムゾーンの組み立ては静的に確認した。ビルド・ブラウザー・実機検証は未実施。既知の `outgoingSendSummaryResponseFrom()` のLastError／SentCopyLastErrorに関する英語残存経路は未解消であり、統合検証に引き継ぐ。

### P6-C：辞書翻訳・レビュー工程の完了

| 工程 | 固定対象 | 新規翻訳 | 英語維持 | 既存翻訳 | ユーザー修正 | 監査修正 | 初回翻訳維持 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| P6-C1 | 104 | 104 | 0 | 0 | 6 | 0 | 98 |
| P6-C2 | 90 | 82 | 8 | 0 | 4 | 0 | 78 |
| P6-C3 | 58 | 58 | 0 | 0 | 5 | 0 | 53 |
| P6-C4 | 98 | 96 | 0 | 2 | 7 | 1 | 88 |
| 合計 | 350 | 340 | 8 | 2 | 22 | 1 | 317 |

固定対象350キーの最終状態はreviewed 342、intentional_english 8、context_needed 0。新規翻訳340キーのうち初回翻訳からの変更は23、維持は317で、維持率は317 / 340 = **93.24%**。英語維持8キーと既存翻訳2キーは母数から除く。この値は変更履歴を示すものであり、翻訳の絶対的な正答率ではない。辞書翻訳・レビュー工程は完了したが、統合検証・実機検証は未完了。

統合検証には、添付アップロードの `composeUploadErrorMessage()` における英語正規表現依存、送信状態APIのLastError／SentCopyLastErrorの英語残存経路、`test-compose-quote-language.cjs` のCRLF依存問題、P6-Bから引き継いだ既知のi18n実装課題（既存のP6-B調査記録を参照）を引き継ぐ。Dockerビルド・ブラウザー・実機検証も未実施。

P6-C4登録後の全体7,660キーはuntranslated 5,981、translated 116、reviewed 1,551、intentional_english 12、context_needed 0。翻訳完了1,679キー（21.92%）、レビュー完了1,563キー（20.40%）。進捗・文書のChatGPT最終レビューがPASSするまでP6-C全体の統合検証、製品実装修正、Dockerビルド、実機検証には着手しない。


### P6-C：統合検証完了と実機検証への引き継ぎ

翻訳HEAD `9bb5b747c207311709c6a5020af1d92780c1cf7e`、調査HEAD `200ac803f1bd3758824637c88cfbd5db19ef9e2d` を基準に統合検証を実施し、ChatGPTの最終レビューは実機検証への移行を目的とした条件付きPASS。辞書・進捗整合性と主要NodeテストはPASS。`test-compose-quote-language.cjs` は通常実行FAIL、読み込み時のLF正規化ではPASS。組み立て表示は個別工程の結果を含め静的確認・関数単位で確認した。実機検証前の必須製品修正はなし。Dockerビルド・ブラウザー・実機検証は未実施であり、条件付きPASSは実動作確認の完了を意味しない。

#### 未解消課題と優先度

A（実機前の必須修正）は0件。B（実機確認後に修正要否を判断）は1件、C（後続対応可能な表示問題）は4件、D（検証環境）は1件。以下の発生頻度はいずれも不明。

- **B：添付アップロードの英語正規表現依存。** サーバーが日本語化して返すサイズ超過・保存失敗などの理由は英語判定に一致せず、受信文言がそのまま通知に入るため、分類や案内が変わり得る。キャンセル・通信失敗・プレビュー不可の比較用日本語入力は人工的なもので、通常経路ではJavaScriptが固定英語を生成する。ユーザーキャンセルには通知関数を通らない経路もある。英語の保存失敗が通信失敗に分類されるのは既存挙動。確認した範囲では分類が添付・送信自体の成否を変える根拠はなく、実表示を確認して対応要否を判断する。
- **C：送信状態APIのLastError／SentCopyLastError。** 送信や送信済みコピーの失敗・中断時、内部の定型英語やプロバイダー等の自由文が保存され、APIから翻訳を通さずツールチップ・通知に渡り得る。状態や操作可否は別の状態値で決まる。表示上の英語残存として後続へ延期可能。
- **C：`writeEmailBodyError()`。** 恒久OAuthエラーでGmail／Outlookのアカウント情報を取得できる場合、再接続案内がアドレス入りの動的英語に上書きされる。再接続状態の判定自体は変わらず、表示の課題として延期可能。
- **C：`messageTooLargeFailure()`。** 自動ダウンロード上限またはGoferの表示上限を超えるメールで、サイズ入りの動的英語が表示される。サイズ判定は変わらず、表示の課題として延期可能。
- **C：`showMissingFolderToast()`。** 未知のフォルダー役割が渡される場合、その内部識別子が通知に表示される可能性がある。通常運用での発生は未確認で、設定画面を開く操作は維持されるため後続へ延期可能。
- **D：引用ヘッダーテストのCRLF依存。** Windowsの通常実行で関数抽出に失敗する既知のテスト環境問題。LF正規化読み込みでPASSしたが、通常実行の失敗は未解消。

#### 実機検証計画

通常操作では新規作成・返信・全員返信・転送、差出人選択、下書き、書式・インライン画像・添付、通常送信、予約送信・キャンセル、送信済み保存を確認する。Gmail APIと外部SMTP、既存の一覧・閲覧・フォルダー操作との整合、3スタイル、ライト／ダーク、スマートフォン表示を確認する。

異常条件では可能な範囲でサイズ超過、アップロードのキャンセル・通信失敗、送信済みフォルダー未設定、送信失敗・再試行を確認する。特殊な条件を無理に発生させず、送信結果不明・再送の確認では実際の重複送信を避ける。再現困難な添付保存失敗、送信後の接続断・保存結果不明、未知の役割IDは静的確認や関数単位の検証を代替とし、実機未確認として記録する。

### P7-A1-1：翻訳レビューPASSと進捗確定

連絡先・アドレス帳の固定133キー／90グループを対象に、初回対訳86行、ユーザー確定修正22キー、機能監査追加修正3キーを経て最終独立レビューPASS。初回翻訳 `cca1f40ba7eda47ac575f710fd4cada3bdaa7856`、修正 `67731862ccd720e1a4a55be7f3b8ec7aeb134a62`。初回翻訳維持は108/133キー（81.20%）、76/90グループ（84.44%）、最終辞書差分は基準HEAD比129キー。

正規進捗スクリプトでreviewed 129キー、intentional_english 4キーを登録し、P7-A1-1の進捗を確定した。`contacts.import.gofer_local` はGofer Localの英語表記を維持しつつ原文 `Gofer local` の大文字・小文字を正規化したためreviewedとする。原文と完全一致するintentional_englishの契約は変更しない。全体はuntranslated 5,848、translated 116、reviewed 1,680、intentional_english 16、context_needed 0。詳細は [P7-A1対象調査](P7A1_SCOPE.md) に記録する。P7-A1-1確定時点ではP7-A1-2の98キーは未着手であり、延期先B 78／C 54／D 3キーは後続工程で対象抽出に反映する。

G067の空同期先フォールバック、Interactionの通常・ゴミ箱表示、Activityフィルター、保存先・同期先の表示は、連絡先画面の翻訳が揃った段階で実機確認する。今回ブラウザ・実機確認は未実施。

### P7-A1-2とP7-A1全体の完了

P7-A1-2は98キー／90グループ、初回対訳85行。初回翻訳 `49976f685e06d2f151f88193179f5365db2d1eea` からユーザー確定13キーと機能監査3キーの計16キー／16グループを修正。維持率は82/98キー（83.67%）、74/90グループ（82.22%）、翻訳基準HEADからの最終辞書差分は94キー。修正 `dcdd4301c8cddfd5c4f3eb87ed01d9e9a9c44660` のChatGPT最終独立レビューはPASS。正規スクリプトでreviewed 94、intentional_english 4を登録し、保留はない。

P7-A1-1は133キー（reviewed 129、intentional_english 4）、P7-A1-2は98キー（reviewed 94、intentional_english 4）。固定231キー（reviewed 223、intentional_english 8）の翻訳・レビュー・進捗確定は完了した。連絡先・アドレス帳領域全体の完了ではなく、延期したB 78／C 54／D 3キーを後続工程の対象抽出に反映する。P7-A1確定時点ではP7-A2の対象調査は未着手だった。全体進捗はuntranslated 5,750、translated 116、reviewed 1,774、intentional_english 20、context_needed 0、合計7,660。

実機確認には保存先・同期先、最新アクティビティの通常・ゴミ箱表示、メール履歴フィルター、G067の空同期先フォールバック、Gofer Syncの値選択と長い見出し、同期先で削除された連絡先の処理方法選択、サイドバーメニュー、CardDAV／CalDAV接続とURL入力、プロフィール画像の選択・変更を引き継ぐ。ブラウザ・実機確認は未実施。詳細は [P7-A1対象調査](P7A1_SCOPE.md) を参照。

### P7-A2-1：予定の単語・ラベルの翻訳レビューと進捗確定

固定対象102キー／95グループ、初回対訳93行。初回翻訳 `b059957237c9698a33793fed18a976f8d0269a7e` の後、ユーザー直接提案4グループ／5キー、ChatGPT提案・ユーザー承認済み6グループ／6キーを反映し、Codex機能監査追加修正は0キー。初回翻訳維持率は91/102キー（89.22%）、85/95グループ（89.47%）、翻訳基準HEADからの最終辞書差分は102キー。最終翻訳 `4bdcacbd056a782b02390dfd64bd8c326b863fd6` のChatGPT最終独立レビューはPASS。正規進捗スクリプトで全102キーをreviewedに登録し、intentional_english・context_needed・保留は0キー。

静的監査ではGoogle CalendarとCalDAVは基本的にBusy／Free、Outlook由来の既存予定はAway／Tentative／Working elsewhereも保持し、Goferの通常選択肢はBusy／Freeで既存の他の状態も表示されることを確認。G086の送信再試行は送信結果不明時の再送と別操作、G091とG093は同じ欠席回答、メール作成画面と共通する書式11項目の訳文は一致した。プロバイダーとの実動作確認は未実施。

全体進捗はuntranslated 5,648、translated 116、reviewed 1,876、intentional_english 20、context_needed 0、計7,660。P7-A2-1確定時点ではP7-A2-2の101キーは未着手で、P7-A2全体は未完了だった。延期したB 83／C 25／D 5キーと `P7A2_SCOPE.json` の固定集合・バッチは維持する。

後続の実機確認では新しい予定の作成・編集、終日と時刻指定、空き状況とOutlook由来の追加状態、繰り返し頻度・終了条件、個々の予定と予定シリーズの操作範囲、任意参加者・主催者、招待の出欠回答と未回答の「要回答」、回答のキャンセル・送信再試行、メール作成画面との書式用語、日本語見出し・ボタンの表示幅を確認する。ブラウザ・実機確認は未実施。詳細は [P7-A2対象調査](P7A2_SCOPE.md) を参照。

### P7-A2-2とP7-A2全体の完了

P7-A2-2の固定対象は101キー／当初98グループ、初回対訳94行。初回翻訳 `bb401e8fb52eec523ae22ff91deb2c7d81d609be` からユーザー直接提案16キー、ChatGPT提案・ユーザー承認9キー、G189・G190の機能確認に基づく承認済み訳3キーの計28キー／27グループを修正し、Codex機能監査追加修正は0。維持率は73/101キー（72.28%）、71/当初98グループ（72.45%）、基準HEADからの辞書差分101キー。最終翻訳 `9c94bbb9df35c679dd07cd61b79a8d9cc45e6006` のChatGPT最終独立レビューはPASS。

旧G190は予定データ同期のG194とカレンダー一覧再検出のG195へ分割し、旧定義をJSONの履歴に保持した。固定キー集合とP7-A2-1は不変で、P7-A2-2は101キー／有効99グループ、P7-A2全体は203キー／有効194グループ、ユニーク原文188。グループ維持率の分母は当初98のままとする。

P7-A2-1は102キー、P7-A2-2は101キーをそれぞれreviewedとし、固定203キーの翻訳・レビュー・進捗確定を完了。intentional_englishは0。全体の初回翻訳維持は164/203キー（80.79%）。カレンダー領域全体の完了ではなく、延期113キー（B 83、C 25、D 5）を後続工程へ引き継ぐ。P7-A2確定時の全体進捗はuntranslated 5,547、translated 116、reviewed 1,977、intentional_english 20、context_needed 0、合計7,660。当時P7-A3の対象調査は未着手だった。

P7-A2-1の実機確認事項を維持し、表示形式と時間軸、公開範囲、カレンダーの表示・非表示、作成・名前変更・色、インポート・エクスポート、購読・解除・更新間隔とURL、同期と一覧更新、予定の編集・移動・削除、アクセス権限を引き継ぐ。長い見出し・操作名、コンテキストメニュー、モバイル・狭幅表示も確認する。G122〜G124はアクセシビリティ用ラベル。ブラウザ・実機および外部サービスとの実動作確認は未実施。詳細は [P7-A2対象調査](P7A2_SCOPE.md) を参照。

### P7-A3-1：外観・色・テーマ見本の翻訳と進捗確定

対象調査コミット `1990f79b871bb716167a42d54dd51ae2368b79be` の分類・グループ・バッチはChatGPT独立レビューで承認済み。P7-A3-1の固定対象は82キー／81グループ。初回翻訳 `18a57741d114c7571d1ccf1bfde05d3a97517a0f` は辞書差分78キーと英語維持候補4キー。ユーザー直接提案11キー／11グループ、ChatGPT提案・ユーザー承認3キー／3グループ、Codex追加修正0を経た最終翻訳 `fa048a9b6f2ded488fc7f36b20a359801313ccd2` のChatGPT最終独立レビューはPASS。初回からの変更は14キー／14グループ、維持は68/82キー（82.93%）・67/81グループ（82.72%）。基準HEADからの最終辞書差分82キー、対象外変更0。

82キーをreviewedとして進捗確定し、intentional_english・context_needed・保留は各0。全体進捗はuntranslated 5,465、translated 116、reviewed 2,059、intentional_english 20、context_needed 0、計7,660。正本用語集には表示スタイル、カラーモード、文字の太さ、外観スタイル名と色名を追加した。ユーザー向けスタイル名4種類はクラシック／カスタム／エクスプレス／ミニマルとし、旧英語維持規定との競合を解消した。内部識別子等は変更しない。フォルダー・テーマ・メール作成画面の同じ色名を統一し、GrayとSlateは区別する。

テーマ見本は日本語のフォント・文字の太さ・視認性・グリフのフォールバック・表示幅の確認用に日本語化し、G107のThuを「木曜日」とした。対象外の見本文言は後続工程へ引き継ぐ。外観の既定値への復元は選択を既定に戻してプレビューし、保存時に反映することを静的に確認した。ブラウザ・実機確認は未実施。後続確認項目はスタイル4種類とライト／ダーク、フォルダー・タグのアイコン、色と塗りつぶし・輪郭線、フォントと太さの適用範囲、フォールバック、見本の日本語・木曜日・カタカナ色名の幅、文字切れ・折り返し、既定値への復元・プレビュー・保存後の反映。詳細は [P7-A3対象調査](P7A3_SCOPE.md) を参照。

P7-A3-1確定時にはP7-A3-2（94キー／93グループ）とP7-A3-3（101キー／101グループ）は未着手だった。延期B 13・C 31キーを維持し、`P7A3_SCOPE.json` の固定キー集合・グループ・バッチ定義は変更しない。

### P7-A3-2：テーマ編集の翻訳と進捗確定

固定94キー／93グループ。翻訳開始前 `18357b64e3150d4507003d19240a9c5b7c0ab201`、初回翻訳 `bb8d4a37b5a96f8166a475af067a1f845236ab87`、レビュー反映・Codex独立再レビュー `8620c660f75e3d4402c0098eb7de5f0d668f7109`、最終翻訳 `aa203093ce05d1abbeb00aab6d668aea78d9f378`。ユーザーとChatGPTの最終翻訳レビューはPASS。初回辞書差分94キー。ユーザー直接提案2キー／2グループ、ユーザー指摘に基づくChatGPT提案4キー／4グループ、ChatGPT独立レビュー提案6キー／6グループ、Codex独立再レビュー追加改善3キー／3グループを反映した。G089はさらに「Goferの色」から「Goferアイコンの色」に最終修正したが、変更キーは重複計上しない。初回からの最終変更15キー／15グループ、維持79/94キー（84.04%）・78/93グループ（83.87%）。最終辞書差分94キー、対象外変更・英語維持0。

テーマ編集ではメインカラー／サブカラーを統一し、Squareは「四角」、Split complementaryは「分割補色」、Secondary textは「補助文字」。Darker／Lighter than the panesはペインを避け「他の表示領域より暗く／明るく」とした。InkはCSS変数 `--ink` の使用箇所を確認して「強調文字・線」、G134とG159は「アクセント色上の文字」の表現を統一した。Codex再レビューの3キーはG065「ベースモード」、G091「新しいテーマを作成」、G159「サイドバーのアクセント色上の文字」。正本用語集にはベースモード、メインカラー／サブカラー、色合い、フォーカス枠、メール閲覧領域を登録した。

94キーはreviewed、intentional_english・context_needed・保留は各0。全体進捗はuntranslated 5,371、translated 116、reviewed 2,153、intentional_english 20、context_needed 0、計7,660。P7-A3全体の確定対象は176/277キーであり、P7-A3-3の101キー／101グループは未着手。延期B 13・C 31キーを維持し、全体は未完了。

P7-A3-1の実機確認事項に加え、テーマ作成・編集・複製・削除、ライト／ダークのベースモード、メインカラー・サブカラーと配色候補、Goferアイコンの色、角とボタン・表示面の立体感、サイドバーの明暗、色合いの強さ、個別色の名称と適用箇所、長いラベルの幅、プレビュー・保存・リセット・破棄、対象外の連番付き既定テーマ名を後続確認に引き継ぐ。ブラウザ・実機確認は未実施。詳細は [P7-A3対象調査](P7A3_SCOPE.md) を参照。

## P7-A3-3 翻訳・レビュー・進捗確定

固定101キー／101グループ。翻訳開始前 `16dd3152896bee74487219b365b134c68b290463`、初回翻訳 `e80c1561dc12ea579ca2166fa2d511134bc7b1a1`、レビュー反映・Codex独立再レビュー `3935accce45db71dc650e7a2b4e5f5b892ad9609`、最終翻訳 `057f7c6c134f2f40379bd0aa08aab844f919976d`。ユーザーとChatGPTの最終翻訳レビューはPASS。初回辞書差分99キー。初回レビュー反映はユーザー直接提案6、ユーザー指摘に基づくChatGPT提案1、ChatGPT独立レビュー提案5、Codex独立再レビュー改善2キー。最終レビューでG179・G181・G253を修正し、G179だけが初回翻訳からの新たな変更となった。G181はCodex独立再レビュー後にユーザーが最終修正し、G253も変更済みのため重複計上しない。初回翻訳からの最終変更は15キー／15グループ、維持は86/101キー・グループ（85.15%）。翻訳開始前からの辞書差分99キー、対象外変更・保留0。

G179は「スクロールで自動読み込み」、G181は「一覧のスクロール方法」。G222・G272は「地域設定」、G233は「メール本文の翻訳ボタン」、G234は「Google Web翻訳(Basic)」。G243は作成ボタンではなく名前入力欄のため「新しいアドレス帳の名前」。G249はメールアドレスのドメインから一般的なホスト名候補を生成し、プロトコル・TLSの接続確認を行う検出元であり「一般的なホスト名から検出」とした。認証成功は保証しない。G253は「アクティビティを消去」とし既存の「最新アクティビティ」と表記を統一。G258は「ポインターを合わせたときにメールを先読み」とし、キーボードフォーカスでも動作する点は後続の説明文翻訳で伝える。

正本用語集に地域設定、スクロールで自動読み込み、ページ送り、アクティビティの表記方針を追加した。アクティビティは適切な場合に末尾の長音符を付けず、連絡先の「メール履歴」など文脈に応じた訳は維持する。固定101キーはreviewed 99、intentional_english 2として確定。Web Pushは規格名、Goferは製品名として英語を維持。context_needed・保留は0。全体進捗はuntranslated 5,270、translated 116、reviewed 2,252、intentional_english 22、context_needed 0、合計7,660。レビュー確定は2,274キー（29.69%）、翻訳着手率31.20%。

## P7-A3 固定A対象の完了

| 工程 | 固定対象 | 初回翻訳からの変更 | 初回翻訳維持 |
|---|---:|---:|---:|
| P7-A3-1 | 82キー／81グループ | 14キー | 68キー |
| P7-A3-2 | 94キー／93グループ | 15キー | 79キー |
| P7-A3-3 | 101キー／101グループ | 15キー | 86キー |
| 合計 | 277キー／275グループ | 44キー | 233キー |

初回翻訳維持率は233/277キー（84.12%）、231/275グループ（84.00%）。固定277キーの内訳はreviewed 275、intentional_english 2、context_needed・保留0。当初候補321キーの延期B 13キー・C 31キーは後続工程に残る。設定関連文言全体またはP7全体の完了を意味しない。

P7-A3-1・P7-A3-2の既存実機確認事項を維持し、メール一覧の自動読み込み・ページ送り、スレッドのグループ化条件・再グループ化・表示順、自動既読、通知の配送方式・タイトル・本文・アイコン・表示例、メール・連絡先・カレンダーの配置、地域設定・日時・週開始曜日・タイムゾーン、メール本文の翻訳サービス、アドレス帳の作成・名前変更・削除確認、接続設定の検出元、ルールのアクティビティ消去、ポインターとキーボードフォーカスによる先読み、長い日本語ラベルの文字切れ・折り返しを追加する。ブラウザー・実機確認は未実施。表示幅の問題が見つかってもCSS・レイアウトを独断で変更しない。

## P7-A4-1 アカウント接続・差出人の翻訳と進捗確定

対象調査 `96f12fef5895b939003f3d514122a0239993fdf8` の分類・グループ・バッチはChatGPT独立レビューPASS、ユーザー承認済み。固定65キー／65グループについて、翻訳開始前 `849d53bb728442befb6ac180fd5b712fb455f1e5`、初回翻訳 `f2187594ae27da91c78ae0640f641580476d7e43`、レビュー反映・Codex独立再レビュー・最終翻訳 `84885de59466e399f4c7a14d754a2879b79ea923`。ChatGPT最終独立レビューPASS、ユーザー承認済み。初回辞書差分64キー。ユーザー指摘に基づくChatGPT提案5キー／5グループ、ChatGPT独立レビュー提案3キー／3グループ、Codex独立翻訳再レビュー改善1キー／1グループ。初回からの最終変更9キー／9グループ、維持56キー／56グループ（いずれも56/65、86.15%）。翻訳開始前からの累積辞書差分64キー、対象外差分0。

G004 `Connect through proxy` は、既定・直接接続を含む選択欄として初回訳「プロキシを経由して接続」から「接続経路」に改善。G008はプロキシ接続を有効にするスイッチのARIAラベルとして「プロキシを経由して接続」を維持。G015は「暗号化方式」、G018は「別のSMTPサーバーを使用」、G027・G064は「接続テスト」、G065は「再テスト」、G066は「アカウントの接続テスト」、G057は「修復と全再同期」、G067は遷移先を示す「アカウント設定に戻る」。G058の直接再実行は「再試行」。G021 `Reply-To` はRFCメールヘッダー名として英語を維持し、正本用語集にこれらの適用条件を記録した。

固定対象はreviewed 64、intentional_english 1、context_needed・保留0。全体進捗はuntranslated 5,205、translated 116、reviewed 2,316、intentional_english 23、context_needed 0、合計7,660。レビュー確定2,339（30.54%）、翻訳着手2,455（32.05%）。P7-A4当初候補155キー、固定A 129キー／125グループのうちP7-A4-1を確定。P7-A4-2の64キー／60グループは未着手、延期B 21・C 5・D 0キーを維持し、P7-A4全体は未完了。[対象調査と固定スコープ](P7A4_SCOPE.md)を参照。

後続実機確認には、アカウントのプロキシ設定と直接接続・既定経路の選択、プロキシ接続スイッチと接続経路選択欄の表示、差出人情報の追加・編集、新規メール用の差出人情報設定、アカウント既定の送信方法と別SMTPサーバーの選択、Reply-To・署名・差出人名、SMTP接続テストと暗号化方式、無暗号接続に対する管理者の例外承認、アカウント単位の接続テスト・再テスト、テスト結果からの再試行、エラー画面からアカウント設定へ戻る操作、Gmailの修復・全再同期、再接続・認証情報入力、アカウント削除とローカルデータへの影響、長い日本語ラベルの文字切れ・折り返しを追加する。ブラウザー・実機検証は未実施。

## P7-A4-2 アカウント追加・接続ウィザードの翻訳と進捗確定

固定64キー／60グループ。翻訳開始前 `9c3c8ca206f4122afe412e9293e80380cff53891`、初回翻訳 `5cea22fd9f13870f96c9f1d79e6c7aa2c92010ca`、レビュー反映・Codex独立再レビュー・最終翻訳 `b14719cfb6ec586bbdb5fc8a8e6c4cef802dd788`。ChatGPT最終独立レビューPASS、ユーザー承認済み。初回辞書差分64キー。ユーザー指摘に基づくChatGPT提案5キー／5グループ、ChatGPT独立レビュー提案9キー／7グループ、Codex独立翻訳再レビューによる追加改善0キー。全64キーの日本語の自然さと機能的整合性を再評価した。初回からの最終変更14キー／12グループ、維持50キー／48グループ（キー50/64、78.13%；グループ48/60、80.00%）。翻訳開始前からの累積辞書差分64キー、対象外差分0。reviewed 64、intentional_english・context_needed・保留0。

ユーザー指摘に基づくChatGPT提案はG032「追加を続行」、G033「作成を続行」、G034「保存を続行」、G121「接続テストの後に追加」、G122「接続テストの後に保存」。ChatGPT独立レビュー提案はG036「接続テストを省略してメール機能を追加」、G037「接続テストを省略して作成」（2キー）、G038「接続テストを省略して保存」（2キー）、G083・G084「メール機能を追加」、G101「受信設定」、G110「送信設定」。テスト失敗後の続行、結果を待たない省略、テスト成功後の利用者による確定操作を区別する。G092は手順の補足として「接続を確認」を維持。正本用語集には関連する適用条件とIMAPホストを追加した。

## P7-A4 固定A対象の完了

| 工程 | 固定キー | グループ | 初回からの変更キー | 変更グループ | 維持キー | 維持グループ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| P7-A4-1 | 65 | 65 | 9 | 9 | 56 | 56 |
| P7-A4-2 | 64 | 60 | 14 | 12 | 50 | 48 |
| 合計 | 129 | 125 | 23 | 21 | 106 | 104 |

初回翻訳維持率はキー106/129（82.17%）、グループ104/125（83.20%）。変更の由来はユーザー指摘に基づくChatGPT提案10キー／10グループ、ChatGPT独立レビュー提案12キー／10グループ、Codex独立翻訳再レビュー改善1キー／1グループ。固定129キーはreviewed 128、intentional_english 1（`identities.reply_to`）、context_needed・保留0。翻訳開始前 `849d53bb728442befb6ac180fd5b712fb455f1e5` からの累積辞書差分128キー、対象外差分0。

全体進捗はuntranslated 5,141、translated 116、reviewed 2,380、intentional_english 23、context_needed 0、計7,660。レビュー確定2,403（31.37%）、翻訳着手2,519（32.89%）。完了は固定A対象に限り、当初候補155キーの延期B 21・C 5・D 0キーは後続に残る。アカウント接続・差出人文言全体、延期対象またはP7-A全体の完了を意味しない。固定集合・分類・グループ・バッチとJSONの調査時メタデータは維持する。詳細は [P7-A4対象調査](P7A4_SCOPE.md) を参照。

P7-A4-1の実機確認事項を維持し、Gmail・Outlookの接続ウィザードと認可、iCloud・JMAP・一般IMAP／SMTPの設定、既存アカウントへのメール機能追加、追加・編集画面見出し、設定の自動検出、IMAP受信・SMTP送信設定、ログイン情報・認証方式・暗号化方式、アプリ用パスワード・APIトークン入力、テスト中・成功・失敗時の表示切替、テスト省略、失敗後の追加・作成・保存の続行、成功後の追加・作成・保存操作、再テストと変更保存、サーバー描画とJavaScript更新の整合性、無暗号接続の警告、手順見出し・補足文言の表示幅、長いボタンの文字切れ・折り返しを追加する。特にG036〜G038・G121・G122の表示幅と状態ごとの文言切替を確認する。ブラウザー・実機検証は未実施。CSS・レイアウトを独断で変更しない。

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

## Cc／Bcc表記統一・既存確定訳の更新

ユーザー承認により、利用者向けメールヘッダー名称をFrom＝差出人、To＝宛先、Cc＝Cc、Bcc＝Bccに統一する方針へ変更した。英語UIがCC／BCCの場合も日本語UIではCc／Bccとし、実際のRFCヘッダー名、検索構文、内部識別子、アドレス値は変更しない。原文と訳文が同じCc／Bccはintentional_englishとして管理する。P6-B3当時のCC／BCC採用・進捗・維持率の記録は履歴として保持する。

| キー | 修正前 | 修正後 | 進捗の変更 |
| --- | --- | --- | --- |
| `js.mail.card_field.cc` | CC | Cc | intentional_english → reviewed |
| `mail.field.bcc` | BCC | Bcc | reviewed → intentional_english |
| `mail.field.cc` | CC | Cc | reviewed → intentional_english |
| `mail.search.cmd.bcc` | BCCの宛先 | Bccの宛先 | reviewedを維持 |
| `mail.search.cmd.cc` | CCの宛先 | Ccの宛先 | reviewedを維持 |
| `mail.thread.cc` | 全角空白＋CC：{name} | 全角空白＋Cc：{name} | reviewedを維持 |

翻訳開始前 `1c51b9baf2c4baeb7e83ee40e0c60a28b2bda323`、調査開始前 `56d1fd52e02f28eba3b6af9f4562571ac88b8303`、辞書・正本用語集の表記統一コミット `2a894412a65afd29bfd5a21da2ba556f00ed6abb`。この研究記録と進捗・P7-A6追随は別の調査ブランチコミットとする。正規進捗スクリプトで6キーを更新し、原文ハッシュを維持して訳文ハッシュを更新した。全体進捗はuntranslated 5,095、translated 116、reviewed 2,424、intentional_english 25、context_needed 0、計7,660。レビュー確定2,449、翻訳着手2,565は不変。

P7-A6の固定対象・分類・ID・バッチは維持し、全74グループのreviewed参照と両ハッシュを再照合した。G040 `rules.field.cc` は採用予定Cc、最終承認後にintentional_englishとして確定予定。既存 `mail.field.cc` はintentional_english参照へ移し、reviewed参照候補から除外。A候補のreviewed参照は23キー／23グループ、49参照。調査時基準HEADと表記統一後の翻訳開始基準HEADを区別した。

辞書差分6キー、進捗対象外とメタデータの不変、英日キー集合・JSON・重複・空値・プレースホルダー・空白、正規validate・report、進捗スクリプトテスト、P7-A6参照・固定集合・ハッシュ、`git diff --check` を確認した。Goテスト、JS統合テスト、CI、Dockerビルド、ブラウザー・実機確認は未実施。`internal/views/maillist.templ` の詳細検索の宛先種別選択肢には利用者向けの固定文字列CC／BCCが残る。製品コードは今回変更せず、後続で対応判断が必要。研究ブランチの旧用語集は過去の調査記録と明示し、現行の正本は翻訳ブランチとする。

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


## P7-A7-1 最終翻訳・進捗確定

翻訳開始前 8b1245251284a26bb11f26285a8058a759fac9ee、対象調査 df78ef35212613988d1870eb609d655c6761fd6a、初回翻訳 f028578cf91a599b10e1d58d39f6b96f21052610、最終翻訳 68b3d0f99dd913026500f71acd92ffb661aa4f42。ChatGPTによる対象調査の独立監査・最終翻訳レビュー・GitHub実差分監査はPASS、ユーザー最終承認済み。調査途中に名前解決エラーが発生したが、調査完了時に実リモートを確認しPush成功した。

元A候補105キーから固定A 73キー／73グループ／英語原文69種類を確定し、73キーすべてreviewed、intentional_english 0。延期はB 31・C 1・D 0。初回辞書差分73、最終累積差分73、対象外差分0。初回からの変更8キー／8グループ、維持65キー／65グループ（89.04%）。対象調査時点のP7A7_SCOPE.jsonは変更せず、確定状態は本記録と進捗JSONで管理する。

| 由来 | キー | グループ |
| --- | ---: | ---: |
| ユーザー直接提案 | 2 | 2 |
| ユーザー指摘に基づくChatGPT提案 | 1 | 1 |
| ChatGPT独立レビュー | 5 | 5 |
| Codex独立翻訳再レビュー | 0 | 0 |
| 合計 | 8 | 8 |

| ID | 英語原文 | 初回訳 | 最終確定訳 | 由来・理由 |
| --- | --- | --- | --- | --- |
| G016 | Mark folder as read | フォルダーを既読にする | フォルダー内をすべて既読にする | ChatGPT独立レビュー：メールの一括既読化を明示 |
| G025 | Background mail work | バックグラウンドのメール処理 | バックグラウンドメール処理 | ChatGPT独立レビュー：簡潔な見出し |
| G034 | Next try | 次回の試行日時 | 次回再試行日時 | ChatGPT独立レビュー：日時欄と再試行の用語を明示 |
| G038 | Mark a folder as read | フォルダーを既読にする | フォルダー内をすべて既読にする | ChatGPT独立レビュー：一括既読化の対象を明示 |
| G039 | Reconcile now | 処理結果を照合 | 処理結果を確認 | ChatGPT独立レビュー：利用者向けの表現 |
| G053 | Not working | 機能していない | 動作異常 | ユーザー指摘に基づくChatGPT提案：初回購読失敗も含む |
| G058 | Why webhook notifications aren't working | Webhook通知が機能していない理由 | Webhook通知が動作していない理由 | ユーザー直接提案：システム動作の表現 |
| G060 | Working | 正常に機能中 | 正常に動作中 | ユーザー直接提案：システム動作の表現 |

正規進捗スクリプトで登録し、原文・最終訳文のSHA-256、対象集合と対象外進捗、既存メタデータ、辞書・スコープJSON不変を照合した。validate・reportと進捗スクリプト関連テスト、対象範囲とgit diff --checkは成功。全体進捗はuntranslated 4,948、translated 116、reviewed 2,570、intentional_english 26、context_needed 0、計7,660。レビュー確定2,596（33.89%）、翻訳着手2,712（35.40%）。

## P7-A累積進捗

| 工程 | 元候補 | 固定A確定 | 延期 |
| --- | ---: | ---: | ---: |
| P7-A1 | 366 | 231 | 135 |
| P7-A2 | 316 | 203 | 113 |
| P7-A3 | 321 | 277 | 44 |
| P7-A4 | 155 | 129 | 26 |
| P7-A5 | 60 | 46 | 14 |
| P7-A6 | 102 | 74 | 28 |
| P7-A7 | 105 | 73 | 32 |
| 合計 | 1,425 | 1,033 | 392 |

元候補2,433のうち固定A確定1,033、延期392、未調査1,008。暫定A対象総数2,041、暫定確定率1,033／2,041（50.61%）。初回翻訳品質の累積は対象1,033キー、維持856、変更177、維持率82.87%。P7-A8はセキュリティ・認証の元A候補88キーで未着手。

## P7-A7 後続確認事項

- Needs reconciliationは「処理結果の確認が必要」をレビュー前候補とし、Reconcile now「処理結果を確認」と整合させる。確認後に必要な保存等も実行することを周辺説明で明確にする。
- 同期の開始・完了・中断・部分完了・キャンセル要求中と完了、および通常同期とGmail修復・全再同期を区別する。
- Queuedの同期順番待ち、背景処理実行待ち、登録日時、送信待ちを区別する。
- Outlook Webhookの準備中・正常・異常・利用不可を区別し、settings.outlook_push.why_service等の関連文言と「動作」を整合させる。設定案内の連結文言は前後のHTML構造とともに翻訳する。
- サーバー描画とJS更新の同期設定関連キー、統合タグとアカウント固有ラベル、操作来歴の連結文言やフォルダー名・件数を含む見出しを照合する。
- mailOperationTargetLabelの内部operation値がローカライズされず表示される可能性を調査する。
- 画面幅、長い日本語ラベル、読み上げ、JS更新後の表示、全プロバイダーの異常経路と外部サーバー上の実処理結果を確認する。

Goテスト、JS製品統合テスト、Dockerビルド、ブラウザー・実機確認は未実施。進捗スクリプトのvalidate・reportと関連テスト、変更範囲・差分チェックの結果は確定作業の完了報告に記録する。

## P7-A8-1 最終翻訳・進捗確定

翻訳開始前 `0dacd47ecd24e8df317c79c2eb4ca69cd07498d6`、対象調査 `a87d1537a1f2dfb306bc69c4f6bd466d1f04c733`、初回翻訳 `559a366cd5d2372088a3981676f902f87139493c`、最終翻訳 `da6bc8a807de47a1e109f6d35d43e5f1579dcb09`。ChatGPT最終独立監査PASS、追加修正要求0、ユーザー最終承認済み。元候補88キーから固定A 86キー／86グループ／英語原文84種類を確定、reviewed 86、intentional_english 0。B延期2、C・D延期0。初回および最終累積の対象外辞書差分0。固定スコープJSONは調査時点の記録として保持する。

初回翻訳からの変更18キー／18グループ、維持68キー／68グループ（79.07%）。内訳はユーザー直接提案3、ユーザー指摘に基づくChatGPT提案4、ChatGPT独立レビュー10、Codex独立翻訳再レビュー1。

| ID | 英語原文 | 初回訳 | 最終確定訳 | 由来・理由 |
| --- | --- | --- | --- | --- |
| G001 | Security activity events | セキュリティアクティビティのイベント | セキュリティの履歴 | ユーザー直接提案：履歴一覧の名称 |
| G002 | View activity | アクティビティを表示 | セキュリティの履歴を開く | ユーザー直接提案：履歴を開く操作 |
| G007 | Learn what application sign-in authorizes | 外部サービスでのサインインで許可される内容を確認 | 外部サービスでのサインインに伴うアクセス権限を確認 | ユーザー指摘に基づくChatGPT提案：認可範囲を明示 |
| G018 | Sign-in identity connected | サインインIDを接続 | サインインIDを関連付け | ユーザー指摘に基づくChatGPT提案：外部IDの関連付けイベント |
| G019 | Sign-in identity disconnected | サインインIDの接続を解除 | サインインIDの関連付けを解除 | ユーザー指摘に基づくChatGPT提案：外部IDの関連付け解除イベント |
| G021 | Enrollment invitation revoked | 登録用の招待を失効 | 登録用の招待を無効化 | Codex独立翻訳再レビュー：意図的な招待の無効化を自然に表現。ChatGPT最終レビューとユーザーが承認 |
| G027 | Setup access issued | セットアップアクセスを発行 | セットアップトークンを発行 | ChatGPT独立レビュー：対象のトークンを明示 |
| G028 | Setup access rotated | セットアップアクセスを更新 | セットアップトークンを再発行 | ChatGPT独立レビュー：トークンを再発行 |
| G029 | Setup access verified | セットアップアクセスを確認 | セットアップトークンを検証 | ChatGPT独立レビュー：トークンの検証 |
| G050 | Generate a different batch | 別のリカバリーコードを生成 | リカバリーコードを再生成 | ユーザー直接提案：未確定コードの再生成 |
| G053 | Replace old recovery codes | 以前のリカバリーコードを置き換える | リカバリーコードを置き換える | ChatGPT独立レビュー：文脈上明らかな補足を省略 |
| G054 | Revoke recovery codes | リカバリーコードを失効 | リカバリーコードを無効にする | ChatGPT独立レビュー：コード失効の利用者向け操作 |
| G055 | Revoke codes | コードを失効 | コードを無効にする | ChatGPT独立レビュー：コード失効の確認操作 |
| G062 | Sign out all other sessions | 他のすべてのセッションからサインアウト | このセッション以外はすべてサインアウト | ユーザー指摘に基づくChatGPT提案：現在のセッションを除く |
| G071 | Manual setup key | 手動設定用セットアップキー | 手動設定用キー | ChatGPT独立レビュー：手動設定用キーの重複を解消 |
| G072 | New authenticator manual setup key | 新しい2段階認証アプリの手動設定用セットアップキー | 新しい2段階認証アプリの手動設定用キー | ChatGPT独立レビュー：新規の手動設定用キー |
| G073 | Replacement authenticator manual setup key | 再設定する2段階認証アプリの手動設定用セットアップキー | 再設定用の2段階認証アプリの手動設定用キー | ChatGPT独立レビュー：再設定用の手動設定用キー |
| G078 | Verify the replacement authenticator | 再設定する2段階認証アプリを確認 | 新しい2段階認証アプリを確認 | ChatGPT独立レビュー：既存確定訳と統一 |

G021は意図的な招待の無効化を表すイベントであり、「登録用の招待を無効化」はChatGPT最終レビューとユーザーの承認を得た。

正規進捗スクリプトで固定86キーをreviewedに登録し、原文・最終訳文のSHA-256を記録する。対象外進捗、既存メタデータ、辞書と固定スコープは変更しない。P7-A8の初回対象調査は作業量等への懸念による終了判断で途中終了した。チェックリスト導入後の初回翻訳と修正工程では途中終了しなかったが、これだけで再発防止策の有効性が確立したとはいえない。P7-A7の途中終了について同じ原因とは断定しない。

## P7-A累積実績と暫定進捗（P7-A8確定後）

| 工程 | 固定対象 | 初回翻訳維持率 |
| --- | ---: | ---: |
| P7-A1 | 231 | 82.25% |
| P7-A2 | 203 | 80.79% |
| P7-A3 | 277 | 84.12% |
| P7-A4 | 129 | 82.17% |
| P7-A5 | 46 | 76.09% |
| P7-A6 | 74 | 85.14% |
| P7-A7 | 73 | 89.04% |
| P7-A8 | 86 | 79.07% |

累積固定1,119キー、初回維持924、変更195、維持率82.57%。元候補2,433のうち固定A確定1,119、累積延期394、未調査920。暫定A対象2,039、確定率54.88%。後続の再分類で分母は変わる。

| 次工程 | 領域 | 元A候補 |
| --- | --- | ---: |
| P7-A9 | データ移行 | 51 |
| P7-A10 | その他・共有 | 41 |
| P7-A11 | 管理機能 | 620 |
| P7-A12 | 診断・共有サーバー文言 | 208 |
| 合計 | | 920 |

P7-A8の固定A対象は完了、P7-A9は未着手。全体進捗はuntranslated 4,862、translated 116、reviewed 2,656、intentional_english 26、context_needed 0、計7,660。レビュー確定2,682（35.01%）、翻訳着手2,798（36.53%）。

## P7-A8 後続確認事項

- 外部サービスでのGoferサインインとメールアカウント接続、外部IDの関連付け・解除と認可範囲の画面上の区別。
- セキュリティイベント名と結果・詳細・日時、成功・失敗・開始・完了・無効化・有効期限切れの整合性。セットアップトークンの発行・再発行・検証とセットアップ完了も区別する。
- リカバリーコードの仮生成・再生成・保存確認・置き換え・失効の各段階。
- 現在と他のセッション、およびSigned out「終了」の状態バッジと日時項目の読み上げ。
- TOTP新規設定・再設定・無効化による認証情報、リカバリーコード、セッションへの影響。手動設定用キーと既存セットアップキーの文言、本人確認の猶予時間と追加認証表示。
- B延期の認証アプリ再設定操作とMicrosoftデバイス認証手順。ブラウザーでの表示幅・折り返し・アクセシブル名・読み上げ・異常経路。

これらは今回の確定を妨げない。ブラウザー・実機確認は未実施。

## Activity関連の独立した用語統一（P7-A8確定後）

P7-A8確定後、P7-A9着手前に、ユーザー提案により記録・履歴を意味するActivityの基本訳を「履歴」に変更した。ChatGPT独立抽出とCodex独立調査は144キー（reviewed 20、untranslated 124）で一致し、ChatGPTによる調査レビューPASS、ユーザー承認済み。既存確定訳7キーを変更し、残るreviewed 13キーは維持した。未翻訳124キーは変更していない。

| キー | 英語原文 | 修正前 | 修正後 | 機能・用途 |
| --- | --- | --- | --- | --- |
| `contacts.activity.recent` | Recent activity | 最近の履歴 | 最新履歴 | 連絡先詳細の最近のメール一覧見出し |
| `contacts.column.date` | Interaction | 最新アクティビティ | 最新履歴 | サーバー描画の連絡先一覧列 |
| `contacts.sort.last_interaction` | Interaction | 最新アクティビティ | 最新履歴 | サーバー描画の並べ替え項目 |
| `js.contacts.card_field.date` | Interaction | 最新アクティビティ | 最新履歴 | カードレイアウト設定項目 |
| `js.contacts.column.date` | Interaction | 最新アクティビティ | 最新履歴 | JS再描画の一覧列 |
| `js.contacts.sort.last_interaction` | Interaction | 最新アクティビティ | 最新履歴 | JS更新の並べ替え項目 |
| `js.settings.rules.clear` | Clear activity | アクティビティを消去 | 実行履歴を消去 | ルール実行履歴を消去する確認ボタン |

P7-A6で後続確認として残した、ルール履歴の消去ボタンと確認ボタンの不一致は解消した。連絡先の通常表示は最後にメールで確認された日時、ゴミ箱表示はゴミ箱への移動日時であり、並べ替えは最後にメールで確認された日時を使用する。ユーザーはゴミ箱への移動日時を「最新履歴」とすることを許容した。通常・ゴミ箱表示と並べ替えの実機確認は維持し、今回は実施していない。

未翻訳文言では、記録・履歴には原則「履歴」を使い、実行中の処理、利用者の操作、編集、状態、日時は実際の機能に即して訳し分ける。7キーのreviewed状態と原文ハッシュは維持し、変更後の訳文ハッシュを正規進捗スクリプトで更新した。今回の変更は独立した既存確定訳の統一であり、新規翻訳実績には加算せず、過去の翻訳維持率や変更由来の集計は遡及変更しない。

## P7-A9 確定実績と累積進捗

P7-A9-1は対象調査 `4adac02161a5390f7598ede4bc5eefaa63ce9aa3`、初回翻訳 `c920b86ec496a45e150bbf5b8892ede6b27153f2`、最終翻訳 `6f0196e3dc5cebd2ce71b0c4beb135a78144e27c`。対象調査・最終翻訳のChatGPT独立監査はともにPASS、追加修正要求0、ユーザー最終承認済み。元候補51キーのうち固定A 47キー／47グループをreviewed、B 3・C 0・D 1を延期。原文・最終訳文ハッシュを登録し、対象外辞書・進捗差分0。固定A対象のみ完了し、P7-A10は未着手。詳細と変更12グループは [P7-A9対象調査](P7A9_SCOPE.md) を参照。

| 工程 | 元候補 | 固定A確定 | 延期 | 初回翻訳維持率 |
| --- | ---: | ---: | ---: | ---: |
| P7-A1 | 366 | 231 | 135 | 82.25% |
| P7-A2 | 316 | 203 | 113 | 80.79% |
| P7-A3 | 321 | 277 | 44 | 84.12% |
| P7-A4 | 155 | 129 | 26 | 82.17% |
| P7-A5 | 60 | 46 | 14 | 76.09% |
| P7-A6 | 102 | 74 | 28 | 85.14% |
| P7-A7 | 105 | 73 | 32 | 89.04% |
| P7-A8 | 88 | 86 | 2 | 79.07% |
| P7-A9 | 51 | 47 | 4 | 74.47% |
| 合計 | 1,564 | 1,166 | 398 | 82.25% |

P7-A9は初回維持35、変更12（ユーザー直接0、ユーザー指摘に基づくChatGPT提案7、ChatGPT独立5、Codex独立0）。旧Profile方針を維持した場合の参考値41／47（87.23%）は正式実績に用いない。累積固定1,166、初回維持959、変更207、維持率82.25%、延期398。元候補2,433のうち未調査869、暫定A対象2,035、暫定確定率57.30%。Activityの独立した用語統一7キーは新規翻訳実績に加算しない。

全体進捗はuntranslated 4,815、translated 116、reviewed 2,703、intentional_english 26、context_needed 0、計7,660。レビュー確定2,729（35.63%）、翻訳着手2,845（37.14%）。

| 残りの工程 | 領域 | 元A候補 |
| --- | --- | ---: |
| P7-A10 | その他・共有 | 41 |
| P7-A11 | 管理機能 | 620 |
| P7-A12 | 診断・共有サーバー文言 | 208 |
| 合計 | | 869 |

環境移行用Profileは「ユーザー設定」、個人情報は「プロフィール」、Gofer利用者アカウントは「ユーザーアカウント」と区別する。ユーザー設定に含まれる設定・署名・アカウント・メールルール・連絡先、認証情報の不包含、メール本体との区別を後続説明文で確認する。詳細な後続確認事項は [P7-A9対象調査](P7A9_SCOPE.md) に記録した。ブラウザー・実機確認は未実施。

## P7-A10 確定実績と累積進捗

P7-A10-1の翻訳開始前 `4db7f2f56ea801f991247b6a7af9947f2f6eb640`、対象調査 `75dd847240dd23de9739659ef74c8c481eda4b00`、初回翻訳 `ce60459ead69f51b85eeedc2600bcad124711b0a`、最終翻訳 `9a7ef4cb2017cca04160f9522ce1ec9ec3cc50a6`。ChatGPTの対象調査・最終翻訳独立監査はともにPASS、追加修正要求0、ユーザー最終承認済み。元候補41キーのうち固定A 26キー／26グループを確定（reviewed 25、intentional_english 1）、B 13・C 2・D 0を延期。Web Pushは既存の通知方式名と技術名称に合わせて英語維持。原文・最終訳文ハッシュ登録、対象外辞書・進捗差分0。詳細と変更3グループは [P7-A10対象調査](P7A10_SCOPE.md) を参照。

| 工程 | 元候補 | 固定A確定 | 延期 | 初回翻訳維持率 |
| --- | ---: | ---: | ---: | ---: |
| P7-A1 | 366 | 231 | 135 | 82.25% |
| P7-A2 | 316 | 203 | 113 | 80.79% |
| P7-A3 | 321 | 277 | 44 | 84.12% |
| P7-A4 | 155 | 129 | 26 | 82.17% |
| P7-A5 | 60 | 46 | 14 | 76.09% |
| P7-A6 | 102 | 74 | 28 | 85.14% |
| P7-A7 | 105 | 73 | 32 | 89.04% |
| P7-A8 | 88 | 86 | 2 | 79.07% |
| P7-A9 | 51 | 47 | 4 | 74.47% |
| P7-A10 | 41 | 26 | 15 | 88.46% |
| 合計 | 1,605 | 1,192 | 413 | 82.38% |

P7-A10は初回維持23／26（88.46%）、変更3。日本語訳のみの参考維持率は22／25（88.00%）。変更由来はユーザー直接提案1、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立2、Codex独立0。累積固定1,192、初回維持982、変更210、維持率82.38%、延期413。元候補2,433のうち未調査828、暫定A対象2,020、暫定確定率59.01%。Activityの独立した用語統一7キーは新規翻訳実績に加算しない。

全体進捗はuntranslated 4,789、translated 116、reviewed 2,728、intentional_english 27、context_needed 0、計7,660。レビュー確定2,755（35.97%）、翻訳着手2,871（37.48%）。

P7-A1〜A10の固定A対象が完了し、一般利用者向け・共用UIを中心とする元候補の調査と固定A翻訳は一段落した。延期413キーやその他の未翻訳文言が残り、一般利用者向けUI全体の翻訳完了を意味しない。P7-A11・A12は未着手で、P7-A11の固定対象・再分類・バッチ構成は次工程の調査で決める。

| 残りの工程 | 領域 | 元A候補 |
| --- | --- | ---: |
| P7-A11 | 管理機能 | 620 |
| P7-A12 | 診断・共有サーバー文言 | 208 |
| 合計 | | 828 |

About表示と更新結果、共用部品のアクセシブル名・読み上げ、通知・メール処理の状態や連結文言等の後続確認は [P7-A10対象調査](P7A10_SCOPE.md) に記録した。ブラウザー・実機確認は未実施。

## P7-A11-1 最終翻訳・進捗確定

翻訳開始前 `77aa77b0fdecdffee867c701b712d6cb7d34569e`、対象調査 `585d4581b58866a393002ba0539cc7407fbf0163`、初回翻訳 `5b2345cbf2f979f3451b20eb16178824a1971b7b`、最終翻訳 `ebbcf0d9be1269f949f16408c8f38ba79a58a6ee`。ChatGPT最終独立監査PASS、追加修正要求0、ユーザー最終承認済み。

固定104キー／101グループを正規進捗スクリプトでreviewedに登録し、英語原文・最終日本語訳のSHA-256を照合。intentional_english・context_neededは各0。翻訳開始前からの累積辞書差分104キー、対象外差分0。初回翻訳からの変更27キー／26グループ、維持77キー／75グループ。維持率はキー単位74.04%、グループ単位74.26%。変更由来はユーザー直接提案4キー／4グループ、ユーザー指摘に基づくChatGPT提案3／3、ChatGPT独立レビュー20／19、Codex独立翻訳再レビュー0／0。G256 Peopleはユーザー指摘後に用途を照合し「ユーザー管理」を維持し、変更件数に含めない。

| ID | 英語原文 | 初回訳 | 最終訳 | 変更由来・理由 |
| --- | --- | --- | --- | --- |
| G001 | Management account | 管理用アカウント | 管理者アカウント | ChatGPT独立レビュー：管理者本人のアカウント |
| G099 | Actor | 操作主体 | 操作者 | ユーザー指摘に基づくChatGPT提案：履歴の列名 |
| G226 | Last import | 前回のインポート件数 | 最新のインポート件数 | ChatGPT独立レビュー：同期の直近インポート件数 |
| G227 | Latest error | 直近のエラー | 最新のエラー | ChatGPT独立レビュー：診断の最新エラー |
| G253 | Avatar checks | プロフィール画像の確認 | プロフィール画像のチェック | ChatGPT独立レビュー：プロフィール画像の診断名称 |
| G306 | Needs attention | 要確認 | 要対応 | ChatGPT独立レビュー：管理画面の要対応事項 |
| G307 | Latest administrative changes | 最近の管理操作 | 最新の管理操作履歴 | ChatGPT独立レビュー：管理操作の記録・履歴 |
| G308 | Owner setup needs local repair | 所有者の設定にはローカルでの復旧が必要です | 管理者の初期設定にはローカルでの復旧が必要です | ユーザー指摘に基づくChatGPT提案：管理専用IDの初期設定 |
| G309 | Gofer - Create Management Owner | Gofer - 管理用の所有者を作成 | Gofer - 管理者の作成 | ユーザー直接提案：初回セットアップで作成する管理専用ID |
| G310 | Management owner profile ready | 管理用の所有者情報の準備ができました | 管理者情報の準備ができました | ユーザー直接提案：管理専用IDの情報 |
| G311 | Save management owner and continue | 管理用の所有者情報を保存して続行 | 管理者情報を保存して続行 | ユーザー直接提案：管理専用IDの情報保存 |
| G312 | Create the management owner | 管理用の所有者を作成 | 管理者の作成 | ユーザー直接提案：管理専用IDの作成見出し |
| G319 | Domain brand fallback | 代替（ドメインブランド） | ドメインブランドによる代替 | ChatGPT独立レビュー：アバターの代替ソース |
| G321 | Website icon fallback | 代替（Webサイトのアイコン） | Webサイトのアイコンによる代替 | ChatGPT独立レビュー：アバターの代替ソース |
| G322 | Primary hash lookup | 優先（ハッシュ検索） | 優先ハッシュ検索 | ChatGPT独立レビュー：アバターの優先検索 |
| G323 | Open hash fallback | 代替（オープンなハッシュ検索） | オープンなハッシュ検索による代替 | ChatGPT独立レビュー：アバターの代替検索 |
| G345 | Raw JSON | JSONデータ | 未加工のJSONデータ | ChatGPT独立レビュー：診断の未加工データ |
| G346 | Require password change | パスワードの変更を必須にする | パスワードの変更を要求 | ChatGPT独立レビュー：他ユーザーへのパスワード変更要求 |
| G360 | Save retention | 保存期間を保存 | 保存 | ユーザー指摘に基づくChatGPT提案：保存期間設定の共通操作名 |
| G361 | Security activity settings | セキュリティ履歴の設定 | セキュリティの履歴設定 | ChatGPT独立レビュー：セキュリティ履歴の設定 |
| G400 | Idle | 待機中 | 停止中 | ChatGPT独立レビュー：稼働していない診断処理。サーバーとJSを統一 |
| G510 | Instance policy | 全体のポリシー | システム全体のポリシー | ChatGPT独立レビュー：システム全体の認証方針 |
| G512 | Management administrator | 管理用アカウントの管理者 | 管理者 | ChatGPT独立レビュー：管理コンソールの管理者役割 |
| G513 | Management policy | 管理者のポリシー | 管理者向けポリシー | ChatGPT独立レビュー：管理者向けの認証方針 |
| G516 | Pending | 招待待ち | 招待承認待ち | ChatGPT独立レビュー：登録未完了のユーザー状態 |
| G538 | Verifying… | 確認中… | 本人確認中… | ChatGPT独立レビュー：管理者の追加本人確認 |


## P7-A11-1 後続確認事項

- Management Ownerと通常のAdministratorの機能上の違いを後続説明文で確認する。データ・メールボックスのOwner「所有者」と区別する。
- Peopleは管理ナビ「ユーザー管理」、メール検索・フィルター「送受信者」、外観アイコン「人々」を用途別に維持し、外観アイコンの改善余地は別途検討する。
- 管理者、管理用ユーザー、一般ユーザー、外部メールアカウントを後続バッチでも区別する。
- Idle「停止中」、Waiting「待機中」、キューのPending「実行待ち」を用途別に維持する。
- アバタープロバイダーの役割名をP7-A11-5で照合する。
- 実機表示、画面幅、ARIAラベル、診断状態の切り替えは後続の実機確認へ引き継ぐ。今回はブラウザー・実機確認を実施していない。

## P7-A11-1 確定後の累積進捗

P7-A11固定Aは560キー／538グループ。P7-A11-1確定104キー／101グループ、残り456キー／437グループ、固定A確定率18.57%。初回翻訳維持77、変更27、維持率74.04%。P7-A11全体は未完了で、P7-A11-2以降には着手していない。

全体進捗：untranslated 4,685、translated 116、reviewed 2,832、intentional_english 27、context_needed 0、合計7,660。レビュー確定2,859（37.32%）、翻訳着手2,975（38.84%）。

P7-A全体：元候補2,433、調査済み2,225、固定A確定1,296、累積延期473、調査済み固定A未確定456、未調査208、暫定A対象1,960。暫定確定率66.12%、元候補調査完了率91.45%。累積初回翻訳維持1,059、変更237、維持率81.71%。P7-A11-1以外の固定Aは未確定であり、P7-A12は未調査。詳細と後続確認は [P7-A11対象調査](P7A11_SCOPE.md) を参照する。

## P7-A11-2 最終翻訳・進捗確定

翻訳開始前 `a81a35ec2dbaa29a4cd57ac121240e89147b0f7f`、初回翻訳 `062f4daefde51eda5c00a578d695ffd4a539328d`、最終翻訳 `ad75901932cc9f9cad92474a33cdcd8e648b85e0`。ChatGPT最終独立監査PASS、追加修正要求0、ユーザー最終承認済み。

固定127キー／122グループを正規進捗スクリプトでreviewedに登録し、英語原文・最終日本語訳のSHA-256を照合。intentional_english・context_neededは各0。翻訳開始前からの累積辞書差分127キー、対象外差分0。初回翻訳からの変更12キー／12グループ、維持115キー／110グループ。維持率はキー単位90.55%、グループ単位90.16%。変更由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立レビュー12キー／12グループ、Codex独立翻訳再レビュー0。G507の候補「登録待ち」はCodexが初回翻訳報告で提示し、ChatGPTが独立検証して採用した。変更由来の集計はChatGPT独立レビューとする。

| ID | 英語原文 | 初回訳 | 最終訳 | 変更由来・理由 |
| --- | --- | --- | --- | --- |
| G419 | Allowed servers | 許可サーバー | サーバー許可リスト | ChatGPT独立レビュー：メール接続制限の適用状態 |
| G423 | Mail sync off | メールの同期はオフ | メール同期無効 | ChatGPT独立レビュー：メール同期の設定状態 |
| G430 | Never used | 利用履歴なし | 未使用 | ChatGPT独立レビュー：最終利用日時のない状態 |
| G440 | Linked sign-in accounts | 関連付けたサインインアカウント | 関連付け済みのサインインID | ChatGPT独立レビュー：外部サインインIDとメールアカウントを区別 |
| G448 | Signed in | サインイン中 | 有効なセッション数 | ChatGPT独立レビュー：有効なセッションの件数 |
| G456 | Remove two-factor requirement | 2段階認証の必須条件を解除 | 2段階認証の必須設定を解除 | ChatGPT独立レビュー：必須要件の解除と認証情報の削除を区別 |
| G464 | Changed | 変更したユーザー | 変更済みのユーザー | ChatGPT独立レビュー：一括操作の実行後 |
| G473 | Too many people | ユーザー数が上限を超えています | 一括操作の人数上限を超えています | ChatGPT独立レビュー：一括操作の人数制限 |
| G474 | Will change | 変更するユーザー | 変更対象のユーザー | ChatGPT独立レビュー：一括操作の実行前 |
| G489 | Still to set up two-factor | 2段階認証が未設定 | 2段階認証の設定待ち | ChatGPT独立レビュー：必須の認証設定が未完了 |
| G493 | Application identity and invitation state | ユーザーアカウントと招待の状態 | サインインIDと招待の状態 | ChatGPT独立レビュー：GoferサインインIDと招待状態 |
| G507 | Pending | 招待承認待ち | 登録待ち | ChatGPT独立レビュー：登録状態と招待トークンの状態を区別 |


## P7-A11-2 確定後の累積進捗

P7-A11固定Aは560キー／538グループ。A11-1・A11-2確定231キー／223グループ、残り329キー／315グループ、固定A確定率41.25%。初回維持192キー／185グループ、変更39キー／38グループ、維持率はキー単位83.12%、グループ単位82.96%。P7-A11全体は未完了で、A11-3以降には着手していない。

全体進捗：untranslated 4,558、translated 116、reviewed 2,959、intentional_english 27、context_needed 0、合計7,660。レビュー確定2,986（38.98%）、翻訳着手3,102（40.50%）。

P7-A全体：元候補2,433、調査済み2,225、固定A確定1,423、累積延期473、調査済み固定A未確定329、未調査208、暫定A対象1,960。暫定確定率72.60%、元候補調査完了率91.45%。累積初回翻訳維持1,174、変更249、維持率82.50%。

## P7-A11-2 後続確認事項

- G516 `admin.value.pending` はreviewedの「招待承認待ち」を維持。A11-2確定後の独立した個別修正工程で、承認済みの「登録待ち」に変更し、reviewed状態と原文SHA-256を維持して正規スクリプトで訳文ハッシュを更新する。用語集の移行状態を解消し、本資料に修正履歴を追記する。G516はA11-1初回から既に変更済みのため、その維持数・変更数・維持率は変わらない。今回の工程では実施しない。
- A11-3ではユーザー登録状態と招待トークン状態、管理者・一般ユーザー・外部サインインID・メールアカウント、認証要件の解除と認証情報の削除を区別する。
- 2段階認証、2要素認証、多要素認証の技術的意味を確認する。ユーザーID入力は識別であり認証要素ではない。利用者確認を伴うパスキーは1段階で2要素認証を成立させ得る。パスキーだけで要件を満たす方針と追加TOTP入力を求める方針を区別し、認証方式と認証段階数を混同しない。
- 既存確定訳の改善が必要な場合は別途ユーザー承認を得る。
- ユーザー・グループ一覧の表示幅、一括操作の確認・結果、セッション無効化の確認、登録・招待状態の組合せ、アクセシブル名、認証設定と実際のサインインフローは後続実機確認に引き継ぐ。今回はブラウザー・実機確認を実施していない。

## P7-A11 G516 登録状態の個別修正

P7-A11-1 G516 `admin.value.pending` の原文 Pending を、既存確定訳「招待承認待ち」から「登録待ち」へ個別修正した。ユーザーの登録状態は招待トークンの有効性と独立し、未発行・有効・期限切れ・失効を含み得る。P7-A11-2の初回翻訳報告でCodexが改善候補を提示し、ChatGPTが実装を独立照合して採用、ユーザーがレビュー時に承認した。P7-A11-2後続確認事項の個別修正を今回完了した。

reviewed状態と原文SHA-256 `331551b0de4157c9abc7b72b61b96a2a928fd6db3cdf029c1fc44b08ad633aa6` を維持。訳文SHA-256は `95bc0013d49b9c6ee1ad9596966d7ee4221c591415b10aea9221eb947b420ba4` から `c77350d76b44e54d6fdb70de1119a6d222196e11c6d6e2ed011dc2a64e9baf35` に正規進捗スクリプトで更新した。P7-A11-2 G507 `admin.users.stat.pending` と訳文・原文ハッシュ・訳文ハッシュはいずれも一致し、G507の進捗は不変。正本用語集のPending移行状態を解消し、処理キューの「実行待ち」は維持した。

既存reviewedキーの独立した訳文改善であり、新規確定数に加算しない。G516はA11-1の初回翻訳から既に変更済みのため、初回翻訳維持数・変更数・維持率および当時の変更由来別実績は変化しない。全体進捗はuntranslated 4,558、translated 116、reviewed 2,959、intentional_english 27、context_needed 0、合計7,660。レビュー確定2,986（38.98%）、翻訳着手3,102（40.50%）。

P7-A11は固定A 560キー／538グループ、確定231／223、残り329／315、確定率41.25%。初回維持192キー／185グループ、変更39／38、維持率83.12%／82.96%。P7-Aは固定A確定1,423、暫定A 1,960、確定率72.60%、初回維持1,174、変更249、維持率82.50%。

後続のP7-A11-3では、ユーザー登録状態と招待トークンの状態、管理者・一般ユーザー・外部サインインID・メールアカウントを区別する。認証段階と認証要素、パスキーと追加TOTPの要件も確認する。画面幅・アクセシブル名・実際の認証フローは後続実機確認に引き継ぎ、今回は実施していない。

## P7-A11-3 最終翻訳・進捗確定

ChatGPT独立監査PASS後、ユーザー最終承認を受け、固定104キー／104グループの確定を記録した。reviewed 103キー、intentional_english 1キー（G057 `admin.audit.system`）を正規進捗スクリプトに登録した。G057は製品名Goferであり、管理者操作履歴におけるシステム主体を表す固有名称のため英語を維持する。原文・最終訳文のSHA-256全208件が一致し、対象外進捗とメタデータは不変。validate/report成功。

初回翻訳維持76キー／76グループ、変更28キー／28グループ、維持率73.08%。変更由来はユーザー直接9、ユーザー指摘に基づくChatGPT提案2、ChatGPT独立17、Codex独立0。変更した28グループの履歴・変更理由・変更由来は、P7-A11-3の最終翻訳記録に従い本節に保持する。

### 後続確認と修正候補

- 既存確定訳に個別修正候補があるが、本工程では変更せず、後続の承認済み個別修正に回す。
- G489 `admin.users.filter.mfa_setup` は複数の認証要件を扱うため、現行訳「2段階認証の設定待ち」を実装用途に基づき後続確認する。
- G105 `admin.col.mfa` は現行訳「2段階認証」。個別認証要件とシステム全体の認証要件を扱う共通列であり、管理者専用認証ページではない。一律に「2要素認証」へ変更せず、実装用途に基づき後続レビューする。
- `admin.audit.verify` はreviewedではなくtranslated。現行訳「管理操作の履歴を表示するには、パスキーまたは認証アプリで本人確認してください。確認後10分間表示できます。」の「管理操作の履歴」を「管理者操作履歴」に調整する候補として、通常の後続レビューで扱う。
- ページ表記の既存確定訳に対する横断的修正は最終段階まで延期する。
- 後続実機確認：認証フロー、画面幅・折り返し、招待と登録状態の組合せ、アクセシブル名。今回のブラウザー実機確認は未実施。

### 全体・累積進捗

全体はuntranslated 4,454、translated 116、reviewed 3,062、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,090／40.34%、翻訳着手3,206／41.85%。

P7-A11固定Aは560キー／538グループ。確定335キー／327グループ、残り225キー／211グループ、確定率59.82%。初回維持268キー／261グループ、変更67キー／66グループ、維持率80.00%／79.82%。

P7-A固定A確定1,527キー、暫定A対象1,960キー、暫定確定率77.91%。初回維持1,250、変更277、維持率81.86%。

### 変更した28グループの履歴・理由・由来

| 由来 | ID | 英語原文 | 初回訳 | 最終訳 | 変更理由 |
|---|---|---|---|---|---|
| ユーザー直接提案 | G016 | Administration | 管理操作 | 管理者操作 | 一般ユーザーの操作と区別された管理者向け機能を明示 |
| ユーザー直接提案 | G053 | Administrative changes | 管理操作履歴 | 管理者操作履歴 | 管理者向け操作履歴として名称を統一 |
| ユーザー直接提案 | G056 | Administration record settings | 管理操作履歴の設定 | 管理者操作履歴の設定 | 履歴名称との整合性 |
| ユーザー直接提案 | G174 | Issue and show token | トークンを発行して表示 | 招待トークンを発行して表示 | 発行するトークンの種類を明示 |
| ユーザー直接提案 | G180 | Rotate and show token | トークンを再発行して表示 | 招待トークンを再発行して表示 | 再発行するトークンの種類を明示 |
| ユーザー直接提案 | G230 | Sign in to Admin | 管理画面にサインイン | 管理者ページにサインイン | 管理者専用のサインイン先を明示 |
| ユーザー直接提案 | G231 | Sign in to Gofer Admin | Gofer管理画面にサインイン | Gofer管理者ページにサインイン | 管理者専用ページの名称を明示 |
| ユーザー直接提案 | G232 | Use webmail sign-in | 一般ユーザーのサインイン画面へ | 一般ユーザーのサインインページへ | 独立したWebページへの移動を明示 |
| ユーザー直接提案 | G237 | Gofer Admin - Verify | Gofer管理画面 - 本人確認 | Gofer管理者ページ - 本人確認 | 管理者専用認証ページの名称を統一 |
| ユーザー指摘に基づくChatGPT提案 | G229 | Gofer Admin - Sign In | Gofer管理画面 - サインイン | Gofer管理者ページ - サインイン | ユーザー提案の管理者専用ページ表記と整合 |
| ユーザー指摘に基づくChatGPT提案 | G520 | Go to administrator sign-in | 管理者のサインイン画面へ | 管理者のサインインページへ | サインイン先のページ表記を統一 |
| ChatGPT独立レビュー | G011 | Filter administrator security activity | 管理者のセキュリティ履歴を絞り込む | 管理者のセキュリティの履歴を絞り込む | 既存確定訳「セキュリティの履歴」と整合 |
| ChatGPT独立レビュー | G012 | next security activity page | セキュリティ履歴の次のページ | セキュリティの履歴の次のページ | 既存確定訳と整合 |
| ChatGPT独立レビュー | G013 | previous security activity page | セキュリティ履歴の前のページ | セキュリティの履歴の前のページ | 既存確定訳と整合 |
| ChatGPT独立レビュー | G018 | Instance security activity events | システムのセキュリティ履歴 | システムのセキュリティの履歴 | 既存確定訳と整合 |
| ChatGPT独立レビュー | G054 | Newest changes | 最新の変更 | 最新の履歴 | 変更操作ではなく履歴のページ移動を示す |
| ChatGPT独立レビュー | G055 | Older changes | 過去の変更 | 過去の履歴 | 変更操作ではなく履歴のページ移動を示す |
| ChatGPT独立レビュー | G143 | Retry permanent deletion | 完全削除を再試行 | 完全な削除を再試行 | 完全削除の再試行を自然な日本語で表現 |
| ChatGPT独立レビュー | G177 | Invite as | 招待する役割 | 招待時の役割 | 招待時に指定する役割であることを明確化 |
| ChatGPT独立レビュー | G183 | I saved the invitation | 招待を保存しました | 招待情報を保存しました | 実際に保存する対象を明示 |
| ChatGPT独立レビュー | G240 | Verify and sign in | 確認してサインイン | 本人確認してサインイン | 認証コードによる本人確認を明示 |
| ChatGPT独立レビュー | G348 | Password-reset token created | パスワード再設定トークンを作成しました | パスワード再設定トークンを発行しました | 利用者へ渡すトークンの発行結果として表現 |
| ChatGPT独立レビュー | G354 | Sign-in reset token created | サインイン再設定トークンを作成しました | サインイン再設定トークンを発行しました | 利用者へ渡すトークンの発行結果として表現 |
| ChatGPT独立レビュー | G358 | Create reset token | 再設定トークンを作成 | 再設定トークンを発行 | トークン取得操作の用語を統一 |
| ChatGPT独立レビュー | G391 | Two-factor sign-in | 2段階認証でのサインイン | サインイン時の2段階認証 | サインイン時の認証要件を設定する見出しとして自然な表現 |
| ChatGPT独立レビュー | G394 | Required of | 必須の対象 | 必須設定の対象 | 認証の必須設定が適用される対象を明示 |
| ChatGPT独立レビュー | G522 | Recent administrator verification required | 管理者の本人確認が必要です | 管理者の本人確認が改めて必要です | 最近の本人確認を再度要求する状態を明示 |
| ChatGPT独立レビュー | G524 | Verify administrator session | 管理者セッションの本人確認 | 管理者の本人確認 | セッションを使用する管理者本人の確認という操作目的を明示 |

変更由来別集計：ユーザー直接提案9キー／9グループ、ユーザー指摘に基づくChatGPT提案2／2、ChatGPT独立レビュー17／17、Codex独立翻訳再レビュー0／0、合計28／28。承認済み28キー以外の追加変更はない。

### 監査指摘による後続レビュー候補

現行状態を維持し、今回は候補の記録のみとする。

| キー | 状態 | 現行訳 | 改善候補 | 理由 |
|---|---|---|---|---|
| `admin.overview.recent` | reviewed | 最新の管理操作履歴 | 最新の管理者操作履歴 | 管理者操作関連用語との整合。 |
| `admin.user.changes` | reviewed | このユーザーへの管理操作 | このユーザーへの管理者操作 | 管理者操作関連用語との整合。 |
| `admin.user.changes_made` | reviewed | このユーザーによる管理操作 | このユーザーによる管理者操作 | 管理者操作関連用語との整合。 |
| `admin.users.bulk.action.clear-mfa` | reviewed | 2段階認証の必須設定を解除 | 2要素認証の必須設定を解除 | パスキー単独を許可し得る個別認証要件を正確に表す候補。 |
| `admin.users.bulk.action.require-mfa` | reviewed | 2段階認証を必須にする | 2要素認証を必須にする | パスキー単独を許可し得る個別認証要件を正確に表す候補。 |
| `admin.audit.verify` | translated | 管理操作の履歴を表示するには、パスキーまたは認証アプリで本人確認してください。確認後10分間表示できます。 | 「管理操作の履歴」を「管理者操作履歴」に調整する候補 | translated状態のため通常の後続レビューで扱う。 |

G105 `admin.col.mfa` は現行訳「2段階認証」。個別認証要件とシステム全体の認証要件の双方を扱う共通列であり、管理者専用認証ページではない。一律に「2要素認証」へ変更せず、実装用途に基づく後続レビューが必要。G489 `admin.users.filter.mfa_setup` も複数の認証要件を扱うため、後続確認する。

## P7-A11-3後の限定5キー修正・7キー調査確定

固定7キーの実装用途をCodexが調査し推奨訳を提示、ChatGPTが独立に実装を確認し、ユーザーが5キーの修正とG105・G489の現行訳維持を最終承認した。下記の過去の後続候補5キーは今回対応済み。既存の候補表・各工程の確定履歴は当時の記録として保持する。

| ID・キー | 原文 | 旧確定訳 | 新確定訳 | 変更理由 |
|---|---|---|---|---|
| G307 `admin.overview.recent` | Latest administrative changes | 最新の管理操作履歴 | 最新の管理者操作履歴 | 管理者操作履歴の最新記録。G016・G053・G056との整合。 |
| G413 `admin.user.changes` | Changes made to them | このユーザーへの管理操作 | このユーザーへの管理者操作 | 対象ユーザーIDによる管理者操作履歴。 |
| G414 `admin.user.changes_made` | Changes they made | このユーザーによる管理操作 | このユーザーによる管理者操作 | 操作主体IDによる履歴で、管理者の場合に表示。 |
| G456 `admin.users.bulk.action.clear-mfa` | Remove two-factor requirement | 2段階認証の必須設定を解除 | 2要素認証の必須設定を解除 | 個別認証要件の解除。登録済み認証情報は削除せず全体要件は残り得る。 |
| G460 `admin.users.bulk.action.require-mfa` | Require two-factor | 2段階認証を必須にする | 2要素認証を必須にする | 個別要件の一括設定はパスキー単独を認める既定値を使用し、G238・G241と整合。 |

管理者操作履歴の閲覧にはActivityRead権限が必要で、主体には管理者・CLIオペレーター・Gofer自身のシステム処理が含まれ得る。一括操作は個別操作と同じSetMFARequirementを使用する。

G105 `admin.col.mfa`「2段階認証」は一覧と個別ページの共通項目で、個別・管理者・全体要件と任意状態を表示する。G489 `admin.users.filter.mfa_setup`「2段階認証の設定待ち」は有効かつ削除処理中でなく、必須要件を満たす認証情報が未登録の人を抽出する。有効なTOTPまたは条件付きで許可されたパスキーを考慮し、認証アプリ未設定者だけには限定されない。両者は調査済み・現行訳維持承認済みであり、未判断の候補ではない。今後の認証関連説明文・周辺文言・実機確認でより適切な包括表現が見つかれば再検討する。

5キーはreviewedと原文SHA-256を維持し、正規進捗スクリプトで訳文SHA-256のみを更新した。G105・G489および対象外進捗・メタデータは不変。7キーの原文・訳文ハッシュ全14件一致。全体進捗はuntranslated 4,454、translated 116、reviewed 3,062、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,090／40.34%、翻訳着手3,206／41.85%。P7-A11固定A確定335／560、59.82%。P7-A暫定確定率77.91%。

初回翻訳コミットはP7-A11-1 `5b2345cbf2f979f3451b20eb16178824a1971b7b`、P7-A11-2 `062f4daefde51eda5c00a578d695ffd4a539328d`。G307・G456は初回訳との不一致が継続し、G413・G414・G460は一致から不一致になった。過去の確定時点の維持率・変更数・変更由来は変更しない。

| P7-A11累積指標 | 確定時点 | 限定修正後の現行辞書基準 |
|---|---:|---:|
| 確定キー数 | 335 | 335 |
| 初回維持キー／変更キー | 268／67 | 265／70 |
| キー単位維持率 | 80.00% | 79.10% |
| 初回維持グループ／変更グループ | 261／66 | 258／69 |
| グループ単位維持率 | 79.82% | 78.90% |

P7-Aの歴史的累積実績は確定1,527、初回維持1,250、変更277、維持率81.86%のまま。今回の修正は新規確定に加算しない。`admin.audit.verify` はtranslatedのまま通常の後続レビューへ引き継ぐ。ページ表記の横断修正は最終段階まで延期する。実機確認は未実施。

## P7-A11-4 メールセキュリティの最終確定

固定58キー／58グループを最終確定した。初回翻訳 `9e76dd440751537f736d9b304ee2e8c0296e076c`、最終翻訳 `eecedeb487536e9712e0631cbae126f23052cdad`。ユーザー最終承認済み、ChatGPTによるGitHub上の実差分監査PASS。Codex独立翻訳再レビューは58キー／58グループを対象とし、追加修正は0件。初回からの変更は5キー／5グループ、維持は53キー／53グループ（ともに91.38%）。

| ID | 英語原文 | 初回訳 | 最終訳 | 由来・変更理由 |
|---|---|---|---|---|
| G030 | Don't apply the lists | 許可リストを適用しない | 許可リストから除外 | ユーザー直接提案。一般ユーザーを適用対象から外す操作を簡潔に表現。 |
| G330 | Limit to chosen people | 選択したユーザーに限定 | 選択したユーザーのみ許可 | ユーザー直接提案。全一般ユーザーへの許可と対にする。 |
| G029 | Mailbox address domains | メールボックスのアドレスのドメイン | メールアドレスのドメイン | ChatGPT独立レビュー。簡潔にし、同一概念のG368と揃える。 |
| G026 | Allowed | 許可中 | 許可 | ChatGPT独立レビュー。設定状態を表し「拒否」と対にする。 |
| G383 | Private discovery or mail target | 自動検出またはメールのプライベート接続先 | 自動検出・メール接続のプライベート接続先 | ChatGPT独立レビュー。自動検出とメール接続の双方を自然に示す。 |

正規進捗スクリプトで58キーをreviewedに登録し、原文・訳文SHA-256全116件が現行辞書と一致。intentional_english・context_neededは各0。対象外の進捗・ハッシュ・理由・メタデータ、日本語辞書および対象外ファイルは不変。JSON・重複キー・空訳・キー集合・プレースホルダー、validate／report、両worktreeの差分チェックを確認した。実機確認は未実施。

| P7-A11累積指標 | 歴史的確定時点基準 | 現行辞書基準 |
|---|---:|---:|
| 確定キー数 | 393 | 393 |
| 初回維持／変更キー | 321／72 | 318／75 |
| キー単位維持率 | 81.68% | 80.92% |
| 確定グループ数 | 385 | 385 |
| 初回維持／変更グループ | 314／71 | 311／74 |
| グループ単位維持率 | 81.56% | 80.78% |

P7-A11固定Aは393／560キー（70.18%）確定。P7-A歴史的累積は確定1,585、初回維持1,303、変更282、維持率82.21%。P7-A固定Aの暫定対象1,960キーに対する確定率は1,585／1,960＝80.87%。過去の確定時点の実績と変更由来は遡及変更しない。

全体進捗はuntranslated 4,396、translated 116、reviewed 3,120、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,148（41.10%）、翻訳着手3,264（42.61%）。

後続では、許可リストの適用除外操作が周辺の説明・確認文と合わせて明確か実機確認する。プロキシの利用対象・既定指定・削除後の接続経路やセキュリティ例外の説明・警告・同意文は今回の用語と整合させる。長めのセキュリティ関連ラベルは統合実機確認時に文字切れ、折り返し、スマートフォン幅を確認する。新たな文脈確認待ち・既存確定訳の修正候補はない。次工程P7-A11-5は93キー／79グループであり、今回は未着手。

## P7-A11-5 アバター・連絡先診断の最終確定とレビュー工程の変更

固定93キー／79グループを最終確定。初回翻訳 `606d5128d4c824654a8153c0e9185377e6492b81`、最終翻訳 `d4d21d63a741ea35a7e76915422cf993886ccce2`。ユーザー最終承認済み、ChatGPTによるGitHub上の独立差分監査PASS、最終レビュー追加修正なし。Codexの機能的整合性監査は93キー／79グループを対象とし追加指摘なし。Codex独立翻訳再レビューは試行的に未実施。

| ID | 英語原文 | 初回訳 | 最終訳 | 変更由来・理由 |
|---|---|---|---|---|
| G058 | All outcomes | すべての結果 | すべて | ユーザー直接提案。独立した項目名のあるフィルターを簡潔化。 |
| G059 | All providers | すべてのプロバイダー | すべて | ユーザー直接提案。同上。サーバー描画・JS更新を統一。 |
| G060 | All statuses | すべての状態 | すべて | ユーザー直接提案。独立した項目名のあるフィルターを簡潔化。 |
| G113 | Backfill selected account | 選択したユーザーの連絡先を再収集 | 選択したユーザーの連絡先を再取得 | ユーザー直接提案。Gofer一般ユーザーを対象とするBackfillの訳語を統一。 |
| G116 | Backfill requested | 連絡先の再収集を要求 | 連絡先の再取得を要求 | ユーザー直接提案。Backfillの訳語を統一。 |
| G117 | Backfill started | 連絡先の再収集を開始 | 連絡先の再取得を開始 | ユーザー直接提案。Backfillの訳語を統一。 |
| G119 | Contact Sync Queued | 連絡先の同期が実行待ち | 連絡先の同期待ち | ユーザー直接提案。同期履歴のイベント名を簡潔化。 |
| G129 | Force instance backfill | 全ユーザーの連絡先を再収集 | 全ユーザーの連絡先を再取得 | ユーザー直接提案。全一般ユーザーを対象とするBackfillの訳語を統一。 |
| G138 | Backfill run | 連絡先の再収集状況 | 連絡先の再取得状況 | ユーザー直接提案。Backfillの訳語を統一。 |
| G076 | Missing avatars | 見つからなかったプロフィール画像 | 未検出のプロフィール画像 | ChatGPT独立レビュー。他の未検出表示と統一。 |
| G093 | Due check | 再チェック対象を確認中 | 定期チェック中 | ChatGPT独立レビュー。定期チェックと全件再チェックを区別。 |
| G139 | Backfilling | 連絡先を再収集中 | 連絡先を再取得中 | ユーザー指摘に基づくChatGPT提案。Backfillの訳語を統一。 |

ユーザー直接提案12キー／9グループ、ChatGPT独立レビュー3キー／2グループ、ユーザー指摘に基づくChatGPT提案2キー／1グループ。承認済み修正17キー／12グループは完全一致。初回維持76キー／67グループ（81.72%／84.81%）、変更17キー／12グループ。正規進捗スクリプトで93キーをreviewedに登録し、原文・訳文SHA-256全186件が一致。intentional_english・context_needed各0、対象外進捗・ハッシュ・理由・メタデータと日本語辞書は不変。静的整合性検証PASS、実機確認未実施。

| P7-A11累積指標 | 歴史的確定時点基準 | 現行辞書基準 |
|---|---:|---:|
| 確定キー数 | 486 | 486 |
| 初回維持／変更キー | 397／89 | 394／92 |
| キー単位維持率 | 81.69% | 81.07% |
| 確定グループ数 | 464 | 464 |
| 初回維持／変更グループ | 381／83 | 378／86 |
| グループ単位維持率 | 82.11% | 81.47% |

P7-A11固定Aは486／560キー（86.79%）確定。P7-A歴史的累積は確定1,678、初回維持1,379、変更299、維持率82.18%。暫定対象1,960キーに対する確定率85.61%。全体進捗はuntranslated 4,303、translated 116、reviewed 3,213、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,241（42.31%）、翻訳着手3,357（43.83%）。過去の確定時点実績・変更由来は遡及変更しない。

試行では独立翻訳再レビューを実施せず、承認済み修正の反映、機能的整合性監査、静的検証、ChatGPT最終レビュー・差分監査を維持し、問題は発見されなかった。ユーザーは作業時間の短縮を体感したが、定量的な時間計測は未実施。独立再レビューで追加改善が見つかった可能性は未検証であり、品質が完全に同等とは断定しない。以上を判断材料とし、ユーザー・ChatGPTの合意によりCodex独立翻訳再レビューを標準工程から廃止した。初回品質確認、実装調査、機能監査、静的検証、ユーザー・ChatGPTレビューと最終承認は維持し、P7-A11-6以降に新手順を適用する。

後続ではフィルターの「すべて」と対象名、定期・全件チェックのサーバー初期描画とJS更新の整合、長い診断ラベルの文字切れ・折り返し・スマートフォン幅を実機確認する。Backfillの後続説明・完了通知・エラー文は「再取得」を継承し、保存済みメールから不足連絡先を作る処理と明確にし、外部プロバイダーの連絡先同期と区別する。新たな文脈確認待ち・既存確定訳の修正候補なし。次工程P7-A11-6は74キー／74グループで、新標準手順を適用する。今回は未着手。

## P7-A11-6 最終確定・P7-A11固定A完了

固定74キー／74グループを最終確定。初回翻訳 `658740bce490ce2aa1202773568608f05f67be94`、最終翻訳 `661e7974e9914832cc878a38a1273dfdae39af0f`。ユーザー最終承認済み、ChatGPTによるGitHub上の独立差分監査PASS。固定対象全体の機能的整合性監査による追加指摘・修正は0件。Codex独立翻訳再レビューは新標準手順に従い未実施であり、P7-A11-5の試行とは異なる、新標準手順の最初の正式適用工程である。

| ID | 英語原文 | 初回訳 | 最終訳 | 変更由来・理由 |
|---|---|---|---|---|
| G219 | Queued mutations | 実行待ちのラベル変更 | ラベル変更の実行待ち | ユーザー直接提案。ラベル変更の待機数。 |
| G220 | Scanned | 走査済み | スキャン済み | ユーザー直接提案。同期で確認されたメール数。 |
| G196 | History cursor | 履歴カーソル | 同期履歴ID | ユーザー指摘に基づくChatGPT提案。Gmail historyIdによる同期位置。 |
| G291 | Oldest pending | 最も長い待機時間 | 未処理操作の最長経過時間 | ユーザー指摘に基づくChatGPT提案。処理中・失敗・結果不明等も含む最古の作成時刻からの経過。 |
| G197 | IMAP rows | IMAPのメール行数 | IMAPのメールレコード数 | ChatGPT独立レビュー。表示行でなくメールレコードを示す。 |
| G198 | Known labels | 既知のラベル数 | 把握済みのラベル数 | ChatGPT独立レビュー。把握済みラベル数。 |
| G209 | Not found | 検出されなかったメール | 見つからなかったメール | ChatGPT独立レビュー。直近同期で未検出のメール。 |
| G210 | Not found remotely | 接続先で未検出 | 接続先で見つからなかったメール | ChatGPT独立レビュー。接続先で未検出のメールを明示。 |
| G279 | SMTP ambiguous | SMTPの結果不明 | SMTP処理の結果不明 | ChatGPT独立レビュー。SMTP処理の結果不明を明示。 |
| G298 | Messages in no folder pruned | 削除されたフォルダーに属さないメール | フォルダー未所属メールの削除数 | ChatGPT独立レビュー。フォルダーではなく未所属メール自体の削除数を明示。 |

G221「スキップ数」は、識別子不足以外のスキップも含む実際の集計に合わせて初回訳を維持し、変更実績には加算しない。ユーザー直接提案2、ユーザー指摘に基づくChatGPT提案2、ChatGPT独立レビュー6キー。初回変更10キー／10グループ、維持64キー／64グループ（ともに86.49%）。正規進捗スクリプトで74キーをreviewedに登録し、原文・訳文SHA-256全148件が一致。intentional_english・context_needed各0。対象外進捗・ハッシュ・理由・メタデータ、日本語辞書・翻訳ガイドラインは不変。静的整合性検証PASS、実機確認未実施。

| 工程 | 確定キー | 確定グループ |
|---|---:|---:|
| P7-A11-1 | 104 | 101 |
| P7-A11-2 | 127 | 122 |
| P7-A11-3 | 104 | 104 |
| P7-A11-4 | 58 | 58 |
| P7-A11-5 | 93 | 79 |
| P7-A11-6 | 74 | 74 |
| 合計 | 560 | 538 |

| P7-A11累積指標 | 歴史的確定時点基準 | 現行辞書基準 |
|---|---:|---:|
| 確定キー | 560 | 560 |
| 初回維持／変更キー | 461／99 | 458／102 |
| キー単位維持率 | 82.32% | 81.79% |
| 確定グループ | 538 | 538 |
| 初回維持／変更グループ | 445／93 | 442／96 |
| グループ単位維持率 | 82.71% | 82.16% |

P7-A11固定Aの560キー／538グループはすべて確定、560／560キー（100%）。これはB・C等の延期対象や管理画面全体の日本語化完了を意味しない。限定5キー修正前後の歴史的確定時点基準と現行辞書基準を区別し、過去の実績・変更由来は遡及変更しない。

P7-A歴史的累積は確定1,752、初回維持1,443、変更309、維持率82.36%。暫定固定対象1,960キーに対する確定率89.39%。1,960は現時点の暫定対象数であり、後続調査で変動し得る。全体進捗はuntranslated 4,229、translated 116、reviewed 3,287、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,315（43.28%）、翻訳着手3,431（44.79%）。

### P7-A完了後の中間統合検証・実機確認方針

ユーザーの意向により、P7-A全体の固定A対象完了後、後続翻訳工程に移る前に中間統合検証・実機確認を行う。予定項目は辞書全体・確定進捗と原文訳文ハッシュの静的整合性、Goテスト、JS統合テスト、既存 `ci/ja-build` と手動Workflowによる統合ビルド、GHCRへのDockerイメージ公開、Portainerでのユーザー環境更新・動作確認、PC・スマートフォンの日本語UI表示、文字切れ・折り返し・幅、サーバー初期描画とJS更新の整合、メール操作・同期・送信・外部SMTP・認証・管理機能等の翻訳起因の機能回帰、および各工程からの引き継ぎ事項である。

実機で発見した訳文問題は対象キー・表示箇所・原文・現行訳・修正案・理由を整理し、通常の合意・承認後に修正する。訳文で解決できる表示問題と製品実装・CSS等の修正が必要な問題を区別し、翻訳ブランチに実装・CSS修正を混在させない。未翻訳文言が残る前提であり、完全日本語化や上流提出の完了とは扱わない。具体的な統合ビルド・検証計画はP7-A完了時に別途策定する。今回は方針の記録のみで、CI統合、Dockerビルド、実機デプロイは未実施。

### 後続確認

P7-A11-1〜6の既存後続事項を維持する。G291の「未処理操作の最長経過時間」と「○分前」等の組み合わせ、長い診断ラベルの文字切れ・折り返し・スマートフォン幅を実機確認する。Gmail API・Outlook Graph・IMAPの対応状況と後続説明の整合を確認し、Backfillableと連絡先診断のBackfillを区別する。未完了操作、結果不明、保持期間整理の説明文には今回の確定訳を継承する。B・C等へ延期した対象は後続工程で扱う。新たな文脈確認待ち・対象外確定訳の修正候補はない。P7-A12には未着手。

## P7-A12 対象確定・作業単位

P6の「診断・共有サーバー文言／A／untranslated」208キーを調査し、固定A 17キー／17グループ、B延期187、C延期4、D延期0に分類した。機能領域は予定・招待9キー／9グループ、接続確認2キー／2グループ、セッション・認証6キー／6グループ。旧P7-A12-1〜3はP7-A12の1バッチに一本化する。各グループは1キーで、同一原文でも用途が異なる場合は統合しない。調査時点で英日辞書欠落0、208キーはすべて英日同値・untranslated。ChatGPTによるGitHub上の独立レビューとユーザー承認により対象を確定した。翻訳の最終確定を意味しない。[対象・用途・延期理由・参照箇所の一覧](P7A12_SCOPE.md)を参照する。

サーバーの英語エラーは `serverTextKeys` により動的にキーへ変換され、同じキーが複数の機能やHTTP・JSON応答で使われる。入力検証・エラー・処理結果は関連画面とまとめてBで扱う。予定通知は種別と送信状態からキーを動的生成し、説明文と併せてBに延期した。パスキーの同期済み／同期可能はデバイス種別に連結されるためC。予定取込の理由断片と、単独表示またはプラットフォーム名と合成されるGo HTTP clientもC。送信サーバー受理と実際の配送、通知の取消と予定の取消、結果不明と失敗確定を区別する。

P7-A元候補2,433キーは、P7-A1〜A11の2,225キーとP7-A12の208キーに重複・漏れなく分かれる。A1〜A11の固定A確定1,752キー、延期473キー（B 296、C 168、D 9）は既存進捗と整合。今回の確定対象を含む固定A総数は1,769キー、確定1,752、未確定17、確定率99.04%。累積延期664キー（B 483、C 172、D 9）、未調査0、元候補の調査完了率100%。1,960は過去の暫定値であり、今回の分母には用いない。P7-Aの初回翻訳に関する歴史的実績は変更しない。

既存確定訳の同一原文参照は用途と合わせて対象調査文書に記載した。今回、具体的な既存確定訳の修正候補は確認していない。正規進捗のvalidate／reportでは7,660キー、untranslated 4,229、translated 116、reviewed 3,287、intentional_english 28、context_needed 0で、原文・訳文ハッシュを含む検証が成功した。ブラウザー・実機確認は未実施。

次工程は承認済み17キーの一括初回翻訳とユーザー・ChatGPTによるレビュー。P7-A全固定対象の翻訳完了後に予定する中間統合検証・実機確認方針は従来どおり維持する。

## P7-A12 最終確定・P7-A固定対象完了

ChatGPTによるGitHub上の独立差分監査PASSとユーザー最終承認を受け、固定17キー／17グループをすべて `reviewed` に確定した。intentional_english・context_neededは各0。初回翻訳コミット `d831bb4ffaf38652d9ea7bb13c0ed4570ef52a73`、最終翻訳コミット `4fe895a993cbd3ceceb6313bbba5d8b374cc5055`。正規進捗スクリプトで登録し、原文・最終訳文のSHA-256全34件を現行辞書と照合。対象外の進捗状態・ハッシュ・理由・メタデータは不変、validate／report成功。日本語辞書・英語辞書は今回変更していない。

初回翻訳から変更1キー／1グループ、維持16キー／16グループ、維持率94.12%。変更由来はユーザー直接提案1、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立レビュー0、機能的整合性監査による追加修正0。Codex独立翻訳再レビューは現行標準手順に従い未実施。ブラウザー・実機確認は未実施。

| グループ・キー | 初回訳 | 最終訳 | 変更理由・由来 |
| --- | --- | --- | --- |
| P7A12-G016 `server.session.single_factor` | 認証アプリを使用せず | 認証アプリ不使用 | 認証状態ラベルを簡潔にし、英語UIの使用有無を維持。ユーザー直接提案。 |

P7-A1〜A12の固定対象を集合照合し、元候補2,433、固定A確定1,769、延期B 483・C 172・D 9（計664）、未調査0、固定A未確定0。分類の重複・漏れ0、元候補調査完了率・固定A確定率はいずれも100%。P7-A歴史的確定時点基準の累積は確定1,769、初回維持1,459、変更310、維持率82.48%。P7-A11の限定修正後の現行辞書基準とは区別し、過去の確定時点実績・変更由来は遡及しない。P7-Aの完了は固定A対象の完了であり、延期対象や元候補全件、一般利用者向けUI全体の翻訳完了、完全日本語化を意味しない。

正規進捗の全体集計はuntranslated 4,212、translated 116、reviewed 3,304、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,332（43.50%）、翻訳着手3,448（45.01%）。

### 中間統合検証への引継ぎ

次工程は中間統合検証。具体的な計画は別工程で策定し、既存の中間統合検証方針を維持する。各工程からの実機確認事項は [P7-A1](P7A1_SCOPE.md)、[A2](P7A2_SCOPE.md)、[A3](P7A3_SCOPE.md)、[A4](P7A4_SCOPE.md)、[A5](P7A5_SCOPE.md)、[A6](P7A6_SCOPE.md)、[A7](P7A7_SCOPE.md)、[A8](P7A8_SCOPE.md)、[A9](P7A9_SCOPE.md)、[A10](P7A10_SCOPE.md)、[A11](P7A11_SCOPE.md)、[A12](P7A12_SCOPE.md) および本書の各工程の後続事項を保持して参照する。

P7-A12からはメール内予定カードの種類と追加・更新・削除、Gmail API・Microsoft Graph接続確認の成功・失敗、セッション履歴のサインイン方法と認証状態、長い認証状態ラベルの文字切れ・折り返し・スマートフォン幅、サーバー初期描画とJS更新後の表示整合性を引き継ぐ。`server.session.two_factor` は後続翻訳時に「認証アプリ不使用」と対になる表現を検討する。今回はCI統合、Dockerビルド、GHCR公開、Portainer更新、後続翻訳には着手していない。

## P7-A完了版の中間ビルド・デプロイ実績

2026-12-04、Gofer v0.26.0基準のP7-A完了版を既存Workflowでビルドした。Workflow実行元は `ci/ja-build` の `507a2cfb9803930a807a9d7be7de60fc5a41fbf6`、テスト・ビルド対象は `i18n/japanese` の `c68ee6979ef3692a8e7ded8d8373bd6504746313`。[GitHub Actions実行 47261154367](https://github.com/Ikuo-310/gofer/actions/runs/47261154367) のresolve、Goテスト `go test ./...`、JavaScriptテスト `scripts/test-*.cjs`、linux/amd64 Dockerビルド、GHCR公開はいずれも成功。ジョブログで指定コミットのcheckoutを確認し、ChatGPTによる独立CI監査はPASS。`ja-dev` 更新も成功した。

固定イメージは `ghcr.io/ikuo-310/gofer-ja:v0.26.0-ja.c68ee6979ef3`、固定タグのdigestは `sha256:e9672b73056242e974369ad72fd6b7a893cb56eadc647f37203f96c257a150ee`。ビルド時の進捗はP7-A固定対象1,769／1,769キー確定、全体レビュー確定3,332／7,660キー（43.50%）。

ユーザーがPortainerでイメージを再取得・更新後、Goferの正常起動と日本語UIの反映を確認した。About画面のリリースは `v0.26.0-ja.c68ee6979ef3`、コミットは `c68ee69`、Goバージョンは `go1.27.1`。ここで確認済みなのは起動・ビルド情報・日本語UIの反映であり、PC・スマートフォンでの網羅的な表示確認、各機能の回帰検証、P7-A1〜A12等の各翻訳工程からの実機確認事項は未完了。従来の各工程の引継ぎを維持する。

## P7-A完了後の中間実機検証と翻訳修正

稼働版 `v0.26.0-ja.c68ee6979ef3` はP7-A全1,769キー確定、全体レビュー確定3,332／7,660キー（43.50%）時点。通常利用環境の主要UIを実機確認し、確認範囲内で重大な誤訳や翻訳起因の機能的回帰は発見されなかった。Outlook、未使用プロトコル、管理者専用機能等の網羅的検証は未実施。

F001のプロフィール画像未取得は `GOFER_AVATAR_PROVIDERS=none` という設定によるもので、設定変更後に取得を確認した。翻訳起因ではない。全プロバイダー有効時は1,853送信者中1,181件を検出（Gravatar 3、Libravatar 0、BIMI 278、ドメインアイコン900）。運用方針はBIMIとドメインアイコンのみを有効とする。実画像の取得・表示確認を踏まえ、002「プロフィール画像」は維持する。

| ID | 判断・理由 |
|---|---|
| 001 | 同期対象の選択を「同期するカレンダー」に変更し、表示対象と区別。 |
| 003 | 最終結果を「結果」とし、イベント履歴の絞り込みと統一。 |
| 004 | Go・JS双方のIdleを「待機中」とし、正常な非稼働状態を中止・エラーと区別。 |
| 005 | 現在または直近の実行を対象とするため「プロバイダー別の実行結果」とした。 |
| 006 | Gmail APIとOutlook Graphの診断状態を「状態」「正常」とし、「修復が必要」は維持。 |
| 007 | 画面配置の選択肢を「分割なし」とし、幅を改善。Reading pane一般の用語は維持。 |
| 008 | スクロール方式が文脈で明らかなため選択肢を「自動読み込み」とした。 |
| 009 | 差出人情報の名前欄は連絡先共用 `contacts.field.name` を参照。専用 `identities.sender_name_label` への参照変更で改善できる製品側候補として記録し、辞書・テンプレートは維持。 |
| 010 | ウィザードの工程名を「接続テストと保存」「接続テストと追加」とした。 |
| 011 | 変更保留。通知はセキュリティ設定の `verified=1` で表示され、認証は10分間有効だが、同じセッションの追加認証はユーザー招待・グループ管理・履歴出力など管理操作にも適用される（`internal/authz/authz.go`）。「セキュリティ操作」に限定すると対象が狭くなるため、承認済み候補を採用せず既存訳を維持。 |

11キーのreviewed状態と原文ハッシュを維持し、正規進捗スクリプトで訳文ハッシュのみ更新。011は状態・両ハッシュとも維持。新規翻訳は行わず、過去の確定実績も遡及変更しない。

### No.011の再協議・最終承認

当初案の「セキュリティ操作」は、同一セッションの本人確認がユーザー招待・グループ管理などにも使われるため対象を狭く表し、保留した。その後の再協議で、ユーザーは「本人確認が完了しました。今後10分間は追加認証なしで操作を行えます。」を承認した。

この通知キーの直接参照はセキュリティ設定の `verified=1` にあり、認証アプリまたはパスキーによる本人確認後の成功通知として画面上部に表示される。画面には確認後に利用できる操作が示されるため、操作対象を文脈で理解できる。管理画面への `return_to` は元の画面に戻る経路であり、この通知の直接表示とは区別する。有効期間は10分、認証状態や権限の条件は引き続き適用される。

011のreviewed状態と原文ハッシュを維持し、正規スクリプトで訳文ハッシュを更新した。中間実機検証後の累積辞書修正は12キー。新規レビュー確定数には加算せず、過去の初回翻訳実績は変更しない。

残存Go監査としてWindows上で権限を確保し `go test ./...` を実行したが失敗。`internal/authoperator` ではUnixソケットの長いパスが失敗し、短い一時パスでの再実行でもディレクトリ権限と接続拒否の期待値が一致しなかった。`internal/mailauth`・`internal/storage` ではWindowsパスを含むSQLite URI等の失敗、`internal/store` ではパーミッションとシンボリックリンク権限の失敗が確認された。大量の出力は実行環境で一部切り詰められ、全失敗の詳細は取得できていない。全パッケージの成功は未確認。`internal/i18n`、`internal/views` および本人確認通知に対応する `TestSecuritySettingsStaleSessionRequiresTOTPVerification` は成功した。実機・ブラウザーでの修正後確認は未実施。

## 中間実機検証・翻訳修正工程の完了

中間実機検証で承認された12キーの修正を完了し、修正版のCI、ChatGPTによる独立監査、Portainer更新、ユーザーによる修正後の実機確認が完了した。ユーザー確認はPASS。この中間実機検証・翻訳修正工程を完了とする。P7-A固定対象は1,769／1,769キー確定、全体レビュー確定は3,332／7,660キー（43.50%）。修正対象外の製品コード・CSS・英語辞書は変更していない。Outlook、未使用プロトコル、管理者専用機能等を含む全機能の網羅的検証は完了を意味せず、従来の各工程からの未確認事項を維持する。

### 修正版のCI・公開・実機確認

基準版は `v0.26.0`、基準コミットは `e7c193c3a5cb9b0c00a00d638c3e520c235a4491`。翻訳コミット `eea8242f365489e3d3b41a5a977c495607229d29` を指定し、CI実行元 `507a2cfb9803930a807a9d7be7de60fc5a41fbf6` の既存Workflowを実行した。[GitHub Actions Run #8（47280743288）](https://github.com/Ikuo-310/gofer/actions/runs/47280743288) は10分46秒で完了。LinuxのGo全テスト、JavaScript統合テスト、linux/amd64 Dockerビルド、GHCR公開、`ja-dev` 更新はいずれもPASS。ChatGPTによる独立監査もPASS。

固定タグは `ghcr.io/ikuo-310/gofer-ja:v0.26.0-ja.eea8242f3654`、固定タグdigestは `sha256:86ed60c3be32900a99f5fcc6299fd9a027f5a578b73d377ceb308cdc48522bd1`。ユーザーはPortainerを修正版に更新し、修正後の実機確認をPASSとした。

前節のWindows上のGoテスト失敗は正式な検証環境での結果ではない。今回のLinux CIで `go test ./...` は全パッケージ成功した。Windowsはソース編集・静的検証、GitHub Actionsは統合テスト・ビルド、Portainerは実機検証という役割分担を維持する。CI作業ツリーに残っていた再生成可能な未追跡キャッシュ2件は削除済み。Git除外設定・製品コード・Workflowは変更していない。

### F002：Gmail API接続タイムアウト

Portainerで修正版に更新後、一時的にGmail APIへの接続が失敗した。既読処理の `batchModify` で `context deadline exceeded` が発生し、アカウント接続テストも失敗した。同時期に確認したGoogle CloudダッシュボードのGmail APIエラー率は0%、中央値165ms、95パーセンタイル305msだった。これらの指標だけで原因を断定しない。

Goferコンテナの再起動後に接続テストが成功し、ユーザーによる復旧後の確認もPASS。OAuth再認証、旧版への切り戻し、コード修正は不要だった。根本原因は未特定であり、翻訳修正に起因する不具合とは確認されていない。次回以降のコンテナ更新時に同様の現象が発生した場合の参考情報として保持する。

## P7-B 全体の対象調査・翻訳計画案（当時の履歴）

v0.26.0（`e7c193c3a5cb9b0c00a00d638c3e520c235a4491`）を基準に、翻訳HEAD `eea8242f365489e3d3b41a5a977c495607229d29`、調査開始HEAD `c1225a2fd0ef317f7876f8f7473b4f7e89a62543`で調査した。P6未翻訳B 737とP7-AからBに延期した483は重複なく、現行でも未翻訳の候補1,220。実装・用途を踏まえ、B候補1,214、C延期候補6、D延期候補0とし、B候補を12機能領域、1,112グループ、27バッチに整理した。追加候補12およびtranslatedの既存訳レビュー11は別枠であり、B候補や初回翻訳維持率には含めない。

[P7-B対象調査・計画](P7B_SCOPE.md)と[機械可読のキー台帳](P7B_SCOPE.json)は、ChatGPTによるGitHub上の独立監査とユーザー承認を待つ**提案**であり、固定対象・承認済みの計画ではない。初回翻訳には着手していない。差出人の下書き保存時に翻訳文を英語文字列で判定する既存実装について、機能回帰の可能性を後続調査事項として記録した。辞書・進捗・用語集・製品コードは今回変更しない。既存の歴史的分類・実績とP7-Aからの未確認事項は維持する。


## P7-B 独立監査後の限定修正・追加対象編入（当時の履歴）

独立監査で元の1,220キーの集合・辞書・進捗・全体順序・バッチ規模の整合を確認した。ユーザー承認に基づき、P7B-01の所属14キーを修正し、重点確認で見つけた署名・取込・同期・画像・JMAPの13キーも使用機能へ移した。`server_text.go` の変換表・パターンのみの参照だった33キーは発生経路と原文の明確さを再確認し、B維持33・C延期0。

元の母集団はB 1,214・C 6・D 0を維持し、旧C/D由来の追加12（C 11・D 1）はユーザー承認を受けてBへ編入した。検討対象1,232＝B 1,226・C 6・D 0。Bは1,122グループ・27バッチ、既存translated 11は別枠レビュー。全Bがレビュー確定した場合、全体は4,558／7,660（59.50%）の見込みで、translated 11の追加確定は含まない。詳細は[P7-B調査](P7B_SCOPE.md)を参照する。

P7-B全体は修正後のChatGPT独立再監査とユーザー最終承認待ちであり、最終確定ではない。初回翻訳は未着手。`composeOneTimeFromError` の訳文を英語正規表現で判定する製品実装は、独立確認でもコード上の根拠を確認したが、実動作・影響範囲は未確認。製品側の国際化対応に関する後続調査事項として保持し、修正済み・回帰確定とは扱わない。


## P7-B 対象集合・翻訳計画の正式確定

ChatGPTによるGitHub上の独立再監査はPASSとなり、ユーザーがP7-B計画を最終承認し、P7B-01の初回翻訳への着手を承認した。[固定対象と計画](P7B_SCOPE.md)・[キー台帳](P7B_SCOPE.json)を正式確定する。元の調査母集団1,220キーのうちB 1,214に承認済み追加12を加え、固定対象は1,226キー／1,122グループ、27バッチ。C延期6、D延期0、translated 11は別枠レビュー。対象集合・グループ・バッチ構成は承認済みの内容を維持する。基準はv0.26.0、翻訳HEAD `eea8242f365489e3d3b41a5a977c495607229d29`、調査HEAD `78bb4b99d90817ddfd4dd2c9856abe947d842055`。進捗確定は初回翻訳のレビューと最終承認後に行う。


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


## メールボックス容量表示の限定修正

実機確認後のユーザー提案・承認により、mail.size.on_server を「メールサーバー上」から「サーバーでの保存容量」、mail.size.on_device を「Goferの保存容量」から「Goferでの保存容量」に変更した。保存先と容量の関係を対称的に明確化する。両キーのreviewed状態と原文ハッシュを維持し、正規進捗スクリプトで訳文ハッシュのみ更新する。P6-B4bの歴史的な確定時点の訳文・実績・初回翻訳維持率は変更しない。

アカウント容量サマリーでは数値の後にラベルが連結され、使用量詳細ではon_deviceが独立ラベルとして使われる。詳細のサーバー側は別キーmail.size.where_serverを使い、今回変更しない。表示順を言語ごとに調整できない実装はI18N-014に登録した。製品コードは変更せず、修正後の文字切れ・表示幅は次回実機検証へ引き継ぐ。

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

## Contacts／Contactの用語方針変更（P7B-06完了後）

ユーザーによる実機UI確認とChatGPTとの協議を契機に、Contactsの機能名・サービス名等と個々のContactを区別する方針に変更した。用語と適用条件の正本は翻訳ブランチの `internal/i18n/GLOSSARY-ja.md` とする。新方針はP7B-07以降の初回翻訳・実装用途調査・機能的整合性監査から適用し、既存確定訳に旧方針が残る間の表記差を許容する。既存確定訳を理由に新規翻訳を旧方針に合わせず、個別バッチで無断修正しない。過去の確定記録は当時の履歴として維持する。

翻訳工程の最終段階に予定する横断的な用語統一監査に、Contacts、Contact、Address book、Contact syncおよび関連訳文の見直しを追加する。機能名称と個々の登録データを区別し、共用キーと使用箇所、サーバー描画・JavaScript描画を調査する。候補を一覧化し、ユーザー・ChatGPTのレビューと承認後に辞書修正、既存進捗状態・原文ハッシュを維持した訳文ハッシュの更新、静的検証と後続実機確認を行う。横断修正は各バッチの初回翻訳維持率と別枠で集計し、過去の翻訳実績・レビュー履歴・集計値は遡及変更しない。今回は影響範囲調査と既存辞書の修正には着手しない。

## P7B-07 最終確定

ユーザー・ChatGPTのレビュー、GitHub上の独立差分監査PASSとユーザー最終承認を受け、固定66キー／55グループをすべてreviewedに確定。intentional_english・context_needed・保留は各0。翻訳開始前HEAD `36fe2057b4c27df5d5ecfcd8c20472ddc0a2bf6f`、初回翻訳HEAD `7d47e5bf99b398b892775ecc263c0870b3e5a0ef`、最終翻訳HEAD `773d299cc3113ac9cdf0e1a2993f394c6b22eb86`。初回対訳表55行、最終辞書差分66キー、対象外辞書変更0。

初回翻訳から変更8キー／7グループ、維持58キー／48グループ、維持率87.88%／87.27%。変更由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案1キー／1グループ、ChatGPT独立レビュー提案7キー／6グループ、機能的整合性監査による追加修正0。Codexは機能的整合性監査を実施し、固定対象全体の独立翻訳再レビューは未実施。現行の翻訳工程・バッチ規模を維持する。

P7B-07は新しいContacts／Contact方針を適用した最初のバッチであり、アドレス帳の機能・サービス名称と個々の連絡先の登録データを適切に区別した。旧方針による既存確定訳は最終段階の横断監査で見直し、今回は修正しない。詳細な用語と適用条件は翻訳ブランチの正本用語集を参照。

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


## P7-B完了版の実機検証と別枠修正

製品基準v0.26.0、ビルド `v0.26.0-ja.120d7b0999e5`、source_commit `120d7b0999e5b465492717e62793da88bd2ae5fc`、[Actions Run #9](https://github.com/Ikuo-310/gofer/actions/runs/47606838677)。ユーザーはGHCR公開、Portainerデプロイ、起動、About画面のバージョン・コミット一致を確認した。ユーザーの通常操作・各画面の確認範囲では機能回帰の報告なし。診断カードの項目名の折り返しは可読性・機能性を損なわず許容。アドレス帳画面中央・右ペインの個別データを指す「連絡先」は維持。I18N-046の実機再現は未確認で未解決。テストジョブの個別結果・digestは今回独立確認していない。

承認済み実機後の別枠修正14キーを実施。About更新確認状態1キー、ラベル作成例3キー、手動同期10キー。reviewed・原文ハッシュを維持し正規スクリプトで訳文ハッシュを更新する。P7-Bの固定対象・確定数・初回翻訳維持率は変更しない。句読点は文の長さよりUIの役割を優先し、入力例は『』、画面項目名は「」とする。既存の句読点・括弧・アドレス帳／連絡先の横断確認は全翻訳完了後の品質管理工程で、辞書と実装上の使用箇所・共用範囲を照合する。単純な一括置換は行わない。

サイドバーの個別同期メニューはアカウントを選ぶ。カレンダーの `calendar.sync.by_account` は複数カレンダーを含み得るアカウント単位であるため、単一の「選択したカレンダー」への置換は行わず保留する。未翻訳の `calendar.sync.refresh_account`、`contacts.sync.account`、`contacts.sync.by_account`、`js.sync.force_label` は先行翻訳せず、後続工程でプレースホルダー・実際の対象とJS更新後のアクセシビリティ表示を確認し手動同期方針を適用する。

I18N-047候補：複数アカウントの連絡先同期で一部失敗しても履歴には `Account contacts synced` が記録される。英語原文と日本語の「同期が完了」が部分失敗を示さない。製品実装上の問題として分離し承認済み訳を維持する。実機再現・全影響範囲・上流Issue重複は未確認。


## P7-B実機後の個別同期追加修正

ユーザー承認により calendar.sync.by_account を「アカウントごとにカレンダーを同期」から「選択したアカウント内のカレンダーを手動同期」へ別枠修正。サイドバーの個別メニューは選択したアカウントIDを送り、当該アカウントの複数カレンダーを対象とする。reviewed・原文ハッシュを維持し、正規スクリプトで訳文ハッシュを更新。前回の実機後別枠14キーとは別の追加1キーであり、P7-Bの固定対象・初回翻訳維持率には反映しない。

未翻訳のアドレス帳個別同期メニューは後続翻訳で「選択したアカウント内のアドレス帳を手動同期」を基本とし、実際の対象・プレースホルダーを確認する。未翻訳キーの先行翻訳は行わない。

settings.contacts.sync_all は internal/views/settings.templ のアドレス帳設定の一括ボタンのみで使用し、他機能との共用は確認されていない。account_id を指定せず共通同期APIに要求し、有効な同期設定のアカウントを列挙してアカウント単位で実行する。個々のプロバイダー設定には複数のアドレス帳を含み得る。ユーザーは現行訳「すべてのアドレス帳を手動同期」を最終承認した。アドレス帳専用画面で他機能との共用もないため、内部処理単位であるアカウントを明示する必要はなく、同期対象を簡潔に示す現行訳を優先する。辞書の追加変更は不要。実機検証後の別枠修正は前回14キーとカレンダー個別同期1キーの累計15キーで確定し、P7-Bの初回翻訳実績には含めない。追加ビルド・後続翻訳には着手せず、ChatGPTの最終独立監査を待つ。


## P7-B実機検証工程の最終完了

実機検証後の別枠修正15キーはChatGPT最終独立監査ALL PASS。修正反映版はsource_commit `c47f90db33a92339a6b83f85b731ff7862d07e7b`、ビルドバージョン `v0.26.0-ja.c47f90db33a9`、[Actions Run #10（47613840614）](https://github.com/Ikuo-310/gofer/actions/runs/47613840614)。ユーザーからGHCR公開、Portainer更新、修正反映版の実機再確認PASSの報告を受け、P7-B実機検証工程を正式完了とする。確認範囲はユーザーから報告された実機操作に限る。Actions各ジョブの個別結果・イメージdigest・全機能の実機動作はこの記録では独立確認していない。

カレンダー個別同期メニューは修正後の表示・文脈・レイアウトに問題なし。アドレス帳個別同期メニューの英語表示は未翻訳キーによるもので、後続翻訳工程で対応する。翻訳上の保留事項は0件。I18N-046・047は実機再現未確認の未解決事項として維持する。

ChatGPT最終独立監査は全登録済みSHA-256計9,348件の一致・不一致0を確認。P7-B固定対象1,226キー／1,122グループ、27バッチの確定実績、初回翻訳維持率、全体進捗は変更しない。辞書・製品コードは今回変更せず、次工程の翻訳には着手しない。

## P7-C 対象調査案

P7-A・P7-Bの翻訳および実機検証完了を受け、v0.26.0を基準とする[P7-C全体対象調査・分類・バッチ案](P7C_SCOPE.md)と[キー台帳](P7C_SCOPE.json)を作成した。未翻訳2,986キーの由来・暫定C/D判断、グループ・バッチ、translated 116キーの別枠レビューを記録する。独立監査およびユーザー承認前の案であり、対象固定やP7C-01の翻訳着手を意味しない。過去の分類・確定実績と維持率は変更しない。I18N-046・047は未解決のままとする。

## P7-C独立監査後の対象案修正

[P7-C対象調査案](P7C_SCOPE.md)および[キー台帳](P7C_SCOPE.json)で、監査指摘を受けたサーバー文言332キーの機能別再分類と、削除・権限確認のC/D境界を更新した。対象は引き続き独立再監査・ユーザー承認前の案であり、過去の確定実績を変更せず、P7C-01の翻訳にも着手しない。

## P7-C対象の正式固定

ChatGPT独立再監査ALL PASSとユーザー承認（ユーザー報告）を受け、承認基準の調査HEAD `2261f8baf9f7aa53018052b059c4e70332199969` の[P7-C対象](P7C_SCOPE.md)を2,859キー／2,663グループ／78バッチで正式固定。P7-D候補127キー、translated別枠116キー。P7C-01は31キー／28グループ。対象・分類・グループ・バッチ構成は承認時点のままとし、P7C-01の試験作業方式は固定完了報告後に確定する。翻訳には着手しない。I18N-046・047は未解決のまま維持する。

## 現行作業規則の分離と正本用語集の整理完了

文書再編の負担を踏まえて全面的な再編計画を中止し、現行作業規則を [JA_WORKFLOW.md](JA_WORKFLOW.md) に独立させた。本書は研究・判断・作業履歴として保持する。翻訳ブランチの正本用語集は単一ファイルのまま9領域に整理し、調査側の旧用語集は廃止して整理前のGit履歴への参照を保持した。

正本用語集の本文783行および本文を持つ51セクションについて、ChatGPTが整理前後の一致を独立確認した（ユーザー報告）。本文の削除、重複統合、翻訳方針の変更は行っていない。作業規則の分離と用語集整理について、ChatGPTによる承認範囲内の独立監査はPASS（ユーザー報告）。整理後の翻訳品質はP7C-07以降で評価する。

この文書整理の監査結果は、P7C-06の共用テンプレート本体のChatGPT独立確認、ChatGPT側での正規検証スクリプトの独立実行、ブラウザー・実機検証の実施を意味しない。P7C-06の監査範囲は [P7C-06最終独立監査結果](P7C_SCOPE.md#p7c-06-最終独立監査結果) に記録する。

## P7C-10完了後の担当分担改定

ChatGPTの辞書直接反映方式はCodexの利用枠節約と効率化のため導入したが、P7C-10ではChatGPT側の途中終了が繰り返され辞書反映工程を完遂できなかった。Codexが承認済み11キーを反映し逐語一致、機能的整合性監査の追加修正0件、ChatGPT最終独立監査の実施済み項目ALL PASSを確認した。ユーザーは作業遂行の安定性と工程管理の確実性を優先し、P7C-11以降は段階別承認方式へ恒久的に復帰することを承認した。翻訳品質の低下を理由とする変更ではない。現行の6工程は [JA_WORKFLOW.md](JA_WORKFLOW.md#codexchatgptの標準作業分担) を正本とする。

P7C-10の最終確定指示の行き違いは正当な停止条件のない途中終了と区別する。今回の文書改定でもCodexが正当な停止条件なく作業を途中終了し、再指示を受けて継続した。規範文書の不足とは区別する。

担当分担改定のChatGPT独立監査は、ユーザー報告によると実施済み項目ALL PASSで追加修正不要。確認範囲と未実施事項は[P7C対象記録](P7C_SCOPE.md#担当分担改定のchatgpt独立監査)に記録し、P7C-11工程4とは区別する。

## P7C-11 最終確定

固定10キー／10グループをreviewedに確定し、承認済み辞書Blob `c792be7616c219e45ac7ac6a6e5136143d460eb2` を維持。受信者である主催者に参加意思を伝えるメール本文の「回答」を方向別方針の用途別例外として正本用語集に統合した。初回訳からの変更3キー／3グループはユーザー直接提案で、誤訳訂正ではなく適用条件の改善。維持7キー／7グループ、各70.00%。取消通知の対象、空の予定名の代替、招待と変更通知のキー共用、工程4監査の範囲・未実施事項、確定集計と検証実績は[P7C対象記録](P7C_SCOPE.md#p7c-11-最終確定)を参照する。工程6の独立監査を待ち、P7C-12には着手しない。

P7C-11工程6のChatGPT最終独立監査は実施済み項目ALL PASS（ユーザー報告）。独立再計算と未実施事項の範囲は[P7C対象記録](P7C_SCOPE.md#p7c-11-工程6の最終独立監査)に記載し、工程4および担当分担改定の監査と区別する。

## P7C-12 最終確定

承認済み辞書Blob `aec2f4235eb504e7f5f1ba1e4cfe70d55aed2470` を維持し、固定48キー／47グループをreviewedに確定。初回から変更16キー／15グループ、維持32キー／32グループ、維持率66.67%／68.09%。アカウント追加・メール機能追加、削除の受付・完了、接続テストと保存を区別し、G0431のstrong要素を含む連結例を正本用語集に統合した。削除とサービス表示の静的問題候補はI18N-070〜072として記録。詳細、変更由来、独立監査の範囲・未実施事項と検証・進捗は[P7C対象記録](P7C_SCOPE.md#p7c-12-最終確定)を参照する。工程6の独立監査を待ち、P7C-13には着手しない。

## P7C-13 条件付き最終確定

ユーザーの今回限りの承認によりG0465の追加修正と検証後、固定44キー／44グループをreviewedに確定。初回訳からの変更23キー／23グループ、維持21キー／21グループ、維持率47.73%／47.73%。G0465の追加修正は既変更対象と重複する。OAuth権限の原文と要求scopeの不一致候補をI18N-073・074に登録。工程4の実施範囲・未実施事項と経緯は[P7C対象記録](P7C_SCOPE.md#p7c-13-工程4と条件付き最終確定)を参照する。工程6の最終独立監査を待つ。

## P7C-13完了後の作業分担改定

P7C-13では工程3の機能監査でCodex自身が発見したG0465の修正候補をユーザーが承認した後、再度工程3へ差し戻す指示が出され、不要な担当交代が生じた。最終的にはユーザー承認による条件付き確定で解消し、工程6の最終独立監査と直接記録まで完了した（[監査記録](P7C_SCOPE.md#p7c-13-工程6の最終独立監査)）。

ユーザーは手数を増やさないことを条件に、P7C-14以降の恒久的な作業規則改定を承認した。6工程と品質基準を維持し、工程4で追加修正を検討・承認、原則として工程5で承認訳反映・影響範囲の検証・最終確定を一続きに行う。工程3への差し戻しは既存監査では評価できない実質的な不整合等がある場合に限定する。現行規則は [JA_WORKFLOW.md](JA_WORKFLOW.md#工程4の追加修正承認と差し戻し条件) を正本とする。過去の工程記録は当時の履歴として維持し、辞書・進捗・固定対象には変更を加えない。P7C-14には着手しない。

## P7C-14 最終確定

工程4の独立監査通過と追加承認に基づきG0505・G2334を反映し、固定51キー／44グループをreviewedに確定。初回から変更24キー／18グループ、維持27キー／26グループ、維持率52.94%／59.09%。追加修正2件は工程2の変更対象と重複する。Gmail標準送信・独自SMTP、初期セットアップの既存ユーザー分岐、JMAP内部定型文をI18N-075〜077に登録し、JMAP接続テスト結果の翻訳漏れをI18N-015に統合した。変更由来、検証、問題の確認範囲・未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-14-最終確定)を参照する。工程6の最終独立監査を待つ。


## P7C-15 最終確定

追加修正なしで承認済み辞書を維持し、固定43キー／41グループをreviewedに確定。初回から変更22キー／20グループ、維持21キー／21グループ、維持率48.84%／51.22%。差出人追加不可案内の分岐をI18N-078に登録し、差出人専用SMTP接続テスト準備時の翻訳漏れをI18N-015に追記した。詳細、変更由来、検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-15-最終確定)を参照する。工程6の最終独立監査を待つ。

## P7C-16 最終確定

G0567の追加承認訳を反映し、固定47キー／46グループをreviewedに確定。初回から変更22キー／21グループ、維持25キー／25グループ、維持率53.19%／54.35%。「セキュリティの例外」の用語方針と別枠5キーの承認訳を反映し、テスト省略とOAuth再接続通知の問題をI18N-079・080に登録した。詳細、変更由来、検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-16-最終確定)を参照する。工程6の最終独立監査を待つ。

## P7C-17 最終確定

追加承認訳5キーを反映し、固定48キー／46グループをreviewedに確定。初回から変更7キー／7グループ、維持41キー／39グループ（85.42%／84.78%）。招待転送の失敗と結果未確認の混同をI18N-081に登録した。工程1の規範文書参照は出力切り詰めにより未完了のまま初回訳をPushしたが、後にユーザー指示で分割取得して全文参照・照合を完了した。再発防止として現行作業規則に分割読み込みと未取得範囲の再取得、参照完了後の初回翻訳着手を明記した。変更由来、確認範囲と進捗は[P7C対象記録](P7C_SCOPE.md#p7c-17-最終確定)を参照。工程6の最終独立監査を待つ。

## P7C-18 最終確定

追加承認訳2キーを反映し、固定37キー／37グループをreviewedに確定。初回から変更4キー／4グループ、維持33キー／33グループ（89.19%／89.19%）。カレンダー検出後の選択案内をI18N-082に登録し、招待通知の再試行文言の翻訳経路をI18N-019に追記した。工程4のChatGPT独立確認の実施範囲と未完了事項、変更由来、検証と進捗は[P7C対象記録](P7C_SCOPE.md#p7c-18-最終確定)を参照。工程6の最終独立監査を待つ。

## P7C-19 最終確定

追加承認訳2キーを反映し、固定43キー／42グループをreviewedに確定。初回から変更2キー／2グループ、維持41キー／40グループ（95.35%／95.24%）。同期エラー詳細の翻訳経路をI18N-083、同期対象の保存結果と失敗通知の不一致をI18N-084に登録した。いずれも静的確認であり実機再現等は未確認。変更由来と詳細は[P7C対象記録](P7C_SCOPE.md#p7c-19-最終確定)を参照。工程6の最終独立監査を待つ。


## P7C-20 最終確定

追加承認訳2キーを反映し、固定50キー／47グループをreviewedに確定。初回から変更15キー／15グループ、維持35キー／32グループ（70.00%／68.09%）。工程2のユーザー承認による全文参照例外、工程4の独立確認範囲と未実施事項、変更由来、I18N-085〜088の静的確認は[P7C対象記録](P7C_SCOPE.md#p7c-20-最終確定)を参照。工程6の最終独立監査を待つ。


## P7C-21 最終確定

工程4の確認済み範囲ALL PASS（ユーザー報告）と追加修正なしの指示を受け、承認済み辞書を維持し、固定48キー／39グループをreviewedに確定。初回から変更4キー／4グループ、維持44キー／35グループ（91.67%／89.74%）。整理後の用語集は初回翻訳で適切に活用され、レビューで確定用語の適用漏れによる修正はなかった。変更由来、機能上の確認と検証は[P7C対象記録](P7C_SCOPE.md#p7c-21-最終確定)を参照。工程6の最終独立監査を待つ。


## P7C-22 最終確定

追加承認2訳を反映し、固定45キー／45グループをreviewedに確定。初回から変更18キー／18グループ、維持27キー／27グループ（60.00%／60.00%）。確定用語の明確な適用漏れはなく、正本用語集は維持。G0823のGoogle一覧取得上限と失敗理由の不一致をI18N-089に登録した。変更由来の重複、工程4のユーザー報告、静的確認と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-22-最終確定)を参照。工程6の最終独立監査を待つ。

## P7C-23からの担当者別規範文書参照方式の試行（2026-12-12）

P7C-22までChatGPTはGitHub経由の規範文書取得で出力切り詰めや未完了が繰り返され、全文参照の実効性に課題があった。ユーザー承認により、Codexの全文参照は維持し、工程1の報告に翻訳判断で適用した文書のパス・Blob SHA・行範囲を追加する。ChatGPTはその範囲の直接取得と独自検索・追加参照を組み合わせる。現行規則は [JA_WORKFLOW.md](JA_WORKFLOW.md#担当者別の規範文書参照p7c-23から試行) を正本とする。6工程、承認境界、独立監査と翻訳品質基準は維持し、通常工程内で効果を評価する。今回の改定はP7C-22への遡及適用ではない。試行の品質改善・利用枠削減効果は未確定。辞書・正本用語集・進捗・固定対象は変更しない。


## P7C-23 最終確定

追加承認G0864を反映し、固定41キー／41グループをreviewedに確定。初回から変更8キー／8グループ、維持33キー／33グループ（80.49%／80.49%）。G0864の原文と確認不能条件の不一致をI18N-090に登録。担当者別参照方式の初回試行で明確な確定用語の適用漏れや参照不足による品質低下は認められなかったが、利用枠削減と長期的な品質改善の効果は未確定。正本用語集は維持した。変更由来、静的確認と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-23-最終確定)を参照。工程6の最終独立監査を待つ。

## P7C-24 最終確定

追加承認G0876・G0913を反映し、G0867を維持して固定48キー／48グループをreviewedに確定。初回から変更13キー／13グループ、維持35キー／35グループ（72.92%）。Teams参加情報の除去、通知の送信確認、返答の重複防止、予定の更新番号検証についてI18N-091〜094を独立登録した。変更由来、静的確認と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-24-最終確定)を参照。正本用語集は維持し、工程6のChatGPT最終独立監査を待つ。

P7-Cのキー確定率が50%程度に達した段階の中間ビルド・Portainer更新・実機検証方針を[P7-C対象記録](P7C_SCOPE.md#p7-c中間実機検証の方針)に記録した。今回のビルドは実施しない。

## P7C-25 最終確定

追加承認G0915・G0924・G0925を反映し、固定51キー／51グループをreviewedに確定。初回から変更12キー／12グループ、維持39キー／39グループ（76.47%）。返答の検証案内をI18N-095、Teams準備データ破棄失敗の通知経路をI18N-096に登録した。バージョン関連の訳は個別の実装文脈を踏まえ、既存の翻訳規則で扱えるため正本用語集は維持。変更由来、静的確認と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-25-最終確定)を参照。工程6のChatGPT最終独立監査を待つ。

## P7C-79 最終確定

工程4の独立監査通過・追加修正なしを受け、承認済み辞書を維持して固定3キー／3グループをreviewedに確定。初回から変更1キー／1グループ、維持2キー／2グループ（66.67%）。対象キーの実画面への到達条件は未確認であり、用語集と問題管理台帳は維持。詳細は[P7C対象記録](P7C_SCOPE.md#p7c-79-最終確定)を参照。工程6のChatGPT最終独立監査を待つ。

## v0.27.0正式移行

工程1の調査と工程2の統合・移行設計はChatGPT独立レビューPASS、P7-E 1,235キー・1,140グループ・36バッチと詳細設計はユーザー承認済み。詳細と入力Blobは [工程1報告](v0.27.0-audit/REPORT.md) と [工程2設計](v0.27.0-stage2/DESIGN.md) に記録する。翻訳基準は v0.27.0 b64a1cd6f5340ea1586b54717d48029c63555cff。旧翻訳HEAD 8a790d156deeefaacf4e9be872f7d156ec77726d、旧調査HEAD b100c9be87316b9f44e2cb93f0d1dcc90bf65cee、承認済み隔離HEAD c20b87e84acdce849643f04571649de85d5c5687。旧版の固定対象・分母・実績を保持する。正式移行の独立監査を待つ。

## P7C-26 最終確定（v0.27.0）

工程4の確認範囲内PASS・追加修正なしを受け、承認済み辞書を維持し、固定36キー／36グループをreviewedに確定。初回訳維持27キー／27グループ（各75.00%）。別枠の既存確定訳1キーはreviewedと原文ハッシュを維持して訳文ハッシュを更新し、維持率に含めない。共用操作「オンにし直す」を正本用語集へ追加した。新版基準の進捗、変更由来、検証と未実施事項は[P7C対象記録](P7C_SCOPE.md#p7c-26-最終確定v0270)を参照。工程6のChatGPT最終独立監査を待つ。

## P7C-27 最終確定（v0.27.0）

工程4の確認範囲内PASSと追加承認を受け、固定50キー／50グループをreviewedに確定。初回訳維持33キー／33グループ（各66.00%）。別枠の既存確定訳1キーをG1028と統一し、reviewed・原文ハッシュを維持して訳文ハッシュを更新した。Event versionとエラー後の再試行案内の方針を正本用語集・翻訳ガイドラインに反映。既存確定訳の広範囲な表記統一は最終横断監査へ送る。新版基準の進捗、変更由来、検証と未実施事項は[P7C対象記録](P7C_SCOPE.md#p7c-27-最終確定v0270)を参照。工程6のChatGPT最終独立監査を待つ。

## P7C-80 最終確定（v0.27.0）

工程4のユーザー・ChatGPT独立監査と承認を受け、承認済み辞書を維持して固定9キー／9グループをreviewedに確定。初回訳維持9／9キー・9／9グループ（各100.00%）。カレンダー操作制限の連結エラーで内部定型文の翻訳が漏れ得る問題をI18N-097に登録。正本用語集・翻訳ガイドラインは維持。新版進捗・検証・未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-80-最終確定v0270)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-28 最終確定（v0.27.0）

工程4の独立監査・追加承認を受け、G1043・G1064を反映して固定48キー／48グループをreviewedに確定。初回訳維持41キー／41グループ（各85.42%）。カレンダーの書き込み権限案内をI18N-098、移動前検証の文言をI18N-099に登録。正本用語集・翻訳ガイドラインは維持。新版進捗、変更由来、検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-28-最終確定v0270)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-29 最終確定（v0.27.0）

工程4の独立監査・追加承認を受け、固定G1109・G1113と別枠の既存確定訳1キーを反映し、固定42キー／42グループをreviewedに確定。G1113は初回訳への復帰で、初回訳維持31／42キー・31／42グループ（各73.81%）。別枠キーはreviewed・原文ハッシュを維持し訳文ハッシュを更新。正本用語集・翻訳ガイドラインは維持。新版進捗、変更由来、検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-29-最終確定v0270)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-30 最終確定（v0.27.0）

工程4の独立監査・追加承認を受け、G1140・G2497を反映し固定33キー／30グループをreviewedに確定。初回訳維持24／33キー（72.73%）、21／30グループ（70.00%）。新規カレンダー作成後のインポート失敗時に連結された内部定型英語が残り得る問題をI18N-100に登録。G1126・G1140・G2497の英語原文と実装の不一致は、日本語訳で対応済みの原文不備として記録し個別番号は付与しない。正本用語集・翻訳ガイドラインは維持。新版進捗・検証・未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-30-最終確定v0270)を参照し、工程6のChatGPT最終独立監査を待つ。中間ビルドは工程6完了後の個別承認で実施する。

## P7C-31 最終確定（v0.27.0）

工程4の独立監査PASS・追加承認を受け、固定G1160・G1164と別枠の既存確定訳2キーを反映し、固定48キー／35グループをreviewedに確定。初回訳維持41／48キー（85.42%）、28／35グループ（80.00%）。再試行・再実行・再開・続行と回数・次回日時の訳し分けを正本用語集・翻訳ガイドラインの既存規定に統合した。G1152・G1153・G1154・G1161・G1162の原文と実装条件の不一致は日本語訳で対応済みの原文不備として記録し、個別番号は付けない。問題管理台帳は維持。別枠2キーは同一データの一覧・詳細を統一し、reviewed・原文ハッシュを維持して訳文ハッシュを更新した。新版進捗・実装上の判断・変更由来・検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-31-最終確定v0270)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-32 最終確定（v0.27.0）

工程4の辞書差分・承認訳照合PASSと追加承認を受け、固定G1201〜G1205を反映して31キー／21グループをreviewedに確定。初回訳維持25／31キー（80.65%）、16／21グループ（76.19%）。追加修正は工程2の変更対象と重複し、英語原文の復元保証と実装上の制約の差に対応する。初回翻訳や規範文書の参照方式に起因する品質低下とは区別する。G1197・G1198は実装と原文の説明範囲に差を記録しつつ訳文維持。正本用語集のUndo項目に不可逆の警告と復元条件を統合し、一括取消の部分失敗通知をI18N-101に登録。工程4のChatGPTによる実装コードの独立確認は未完了で工程6に引き継ぐ。進捗・変更由来・検証・未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-32-最終確定v0270)を参照し、工程6最終独立監査を待つ。

## P7C-33 最終確定（v0.27.0）

工程4の独立監査通過・追加承認を受け、G1221・G1234を反映して新版original固定46キー／46グループをreviewedに確定。初回訳維持37／46キー・37／46グループ（各80.43%）。統合タグの対象条件とフォルダー処理の終了数を実装に合わせた。フォルダー失敗・中止時の終了イベントとJavaScriptの完了状態は静的経路を記録し、製品不具合とは断定しない。正本用語集・翻訳ガイドライン・作業規則・問題管理台帳は維持。進捗・変更由来・実装根拠と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-33-最終確定v0270)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-34 最終確定（v0.27.0）

工程4の承認訳・辞書差分独立監査PASSと追加承認を受け、G1255・G1270を反映し新版original固定38キー／33グループをreviewedに確定。初回訳維持22／38キー（57.89%）・18／33グループ（54.55%）。G1263は既存の「アドレス帳」の適用漏れへの修正で、G1255・G1270の追加修正は原文と実装の意味の差に対応する。Pollingの訳し分けを正本用語集の既存項目に統合し、自然な敬語と既存確定訳の横断整理を最終総合監査まで延期する方針を翻訳ガイドラインに記録した。同期フォールバック理由の翻訳漏れの2経路をI18N-102に登録。進捗・変更由来・実装根拠と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-34-最終確定v0270)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-81 最終確定（v0.27.0）

ユーザー・ChatGPTのレビューで初回訳全件が承認された。固定3キー／2グループの小規模バッチにつきユーザー承認の例外として工程3・4の個別報告・担当交代を省略し、Codexの機能的整合性確認後、辞書変更なしでreviewedに確定。初回訳維持3／3キー・2／2グループ（各100%）。発生元・到達性の静的確認と未確認事項、新版進捗は[P7C対象記録](P7C_SCOPE.md#p7c-81-最終確定v0270)を参照する。正本用語集・翻訳ガイドライン・作業規則は維持し、工程6のChatGPT最終独立監査を待つ。

## P7C-35 最終確定（v0.27.0）

工程4の独立監査通過・追加修正なしを受け、承認済み辞書を維持して新版original固定48キー／42グループをreviewedに確定。初回訳維持40／48キー（83.33%）、34／42グループ（80.95%）。変更8キー／8グループはすべてChatGPT独立レビュー提案のユーザー承認による。別アカウントへの移動の登録と完了の区別を正本用語集に追加。進捗・実装根拠・検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-35-最終確定v0270)を参照し、工程6のChatGPT最終独立監査を待つ。


## v0.28.0 追随・追加翻訳対象の移行

- 基準タグは v0.28.0（794bbd546479e85a37ce8010da392905205dca64）。
- 日本語化統合コミットは 2a227ed602dd9f513e8bdd2eae0007f6ba16c5f6。第1親を上流の正式リリース、第2親を旧日本語化履歴とした。
- [移行差分](v0.28.0-migration.json)に削除6、原文変更1、追加129キーと既存訳の一致候補を記録した。
- C・D・Eの過去の確定記録と初回訳維持率は保存する。削除キーは新版の有効対象から除外し、Eの未訳原文変更は新版原文を使う。
- 追加129キーはFに割り当てる。辞書には英語原文を暫定登録し、進捗はuntranslatedとする。既存訳の一致候補は文脈確認後に判断する。
- Fのバッチ・グループ分割と訳文は未確定。MCPの後継説明はE-R08と相互参照し、Fで審査する。
- 進捗検証は新版辞書と同一内容の隔離Git基準で正規validate・reportを実施。実タグのカタログハッシュと既存訳ハッシュも独立照合した。Go・Docker・実機検証は未実施。

## P7C-36 最終確定（v0.28.0）

工程4の独立監査PASS・追加修正なしを受け、承認済み辞書を維持して固定40キー／36グループをreviewedに確定。初回訳維持33／40キー（82.50%）、29／36グループ（80.56%）。G1334は移動レコードの登録と移動完了を区別し、G1364は初回訳を維持して長い名前の短縮を含め後日の実機確認対象とする。進捗・検証・未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-36-最終確定v0280)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-37 最終確定（v0.28.0）

工程4の確認範囲内PASS・追加修正なしを受け、承認済み辞書を維持して固定48キー／41グループをreviewedに確定。初回訳維持38／48キー（79.17%）、33／41グループ（80.49%）。G1397の「メールマガジン」は当該文章での採用とし、用語集の方針は変更しない。手動実行の結果表示・失敗件数の重複をI18N-103に登録し、G1387の表示・折り返しは後日実機確認する。進捗・実装根拠・検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-37-最終確定v0280)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-38 最終確定（v0.28.0）

工程4の独立監査・追加3訳の承認を受け、固定42キー／42グループをreviewedに確定。初回訳維持30／42キー・30／42グループ（各71.43%）。迷惑メール操作のプロバイダー差と欠落フォルダー名の連結を静的確認した。G1426はルール設定の入力例として既存の「メールマガジン」と統一し、Newsletterの正本用語集は維持。変更由来・進捗・検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-38-最終確定v0280)を参照し、工程6のChatGPT最終独立監査を待つ。

## P7C-39 最終確定（v0.28.0）

工程4独立監査完了と追加承認を受け、固定48キー／47グループをreviewedに確定。初回訳維持40／48キー（83.33%）・39／47グループ（82.98%）。G1439は自動検出中に一般的なホスト名を検証する実装に合わせた。工程2からの再修正を機能的整合性監査による追加承認修正として1件に集計。用語集への新規採録なし。変更由来・進捗・検証と未確認事項は[P7C対象記録](P7C_SCOPE.md#p7c-39-最終確定v0280)を参照。工程6のChatGPT最終独立監査を待つ。

## P7C-40 最終確定（v0.28.0）

固定48キー／46グループをreviewedに確定。初回訳維持42／48キー（87.50%）・40／46グループ（86.96%）。テーマ色編集、ロゴの配色、架空メールのリンク連結を確認した。G1517はサイドバーの配色に従う説明に修正。用語集の追記は不要。後続確認事項と変更由来は[P7C対象記録](P7C_SCOPE.md#p7c-40-最終確定v0280)を参照。工程6のChatGPT最終独立監査を待つ。

## P7C-41 最終確定（v0.28.0）

固定30キー／25グループをreviewedに確定。初回訳維持29／30キー（96.67%）・24／25グループ（96.00%）。G1549と別枠3キーのフィルター解除名を統一。別枠の訳文ハッシュを更新。用語集追記不要。詳細は[P7C対象記録](P7C_SCOPE.md#p7c-41-最終確定v0280)を参照。工程6の最終独立監査を待つ。

## P7C-42 最終確定（v0.28.0）

メール署名・一般設定の固定46キー／46グループをreviewedに確定。初回訳維持39／46キー・39／46グループ（各84.78%）。別枠2キーは訳文ハッシュのみ更新。翻訳ボタンの用語集記載を承認訳に合わせ、既知のI18N-013・031に対象を追記。詳細は[P7C対象記録](P7C_SCOPE.md#p7c-42-最終確定v0280)を参照。工程6の最終独立監査を待つ。

## P7C-43 最終確定（v0.28.0）

一覧・表示・地域・日時の固定37キーと別枠62キーをreviewedに確定。固定対象の初回訳維持は34／37キー・グループ（91.89%）。別枠の両ハッシュは維持した。自動既読の確認事項をI18N-104に記録。日時・数値とアドレス帳等の実表示は最終統合品質レビューへ引き継ぐ。詳細は[P7C対象記録](P7C_SCOPE.md#p7c-43-最終確定v0280)を参照。工程6の最終独立監査を待つ。

## P7C-44 最終確定（v0.28.0）

地域・日時・通知設定の固定11キー／11グループをreviewedに確定。初回訳維持10／11キー・グループ（90.91%）。ユーザー指摘G1644のみ変更し、追加修正なし。通知の利用可否と有効な方法の表示を区別し、C72の動的表示との整合確認を引き継ぐ。I18N-032・104と既存の最終統合確認事項を維持。詳細は[P7C対象記録](P7C_SCOPE.md#p7c-44-最終確定v0280)を参照。工程6のDot最終独立監査を待つ。

## P7C-45 最終確定（v0.28.0）

サインイン・セキュリティの固定49キー／48グループと別枠5キーをreviewedに確定。初回訳維持45／49キー（91.84%）、45／48グループ（93.75%）。変更はユーザー指摘に基づくDot提案2キー、Dot独立レビュー2キー。OAuthエラーの表示経路は未確認。設定説明の冗長表現は最終統合品質レビューで画面文脈を確認して検討する。詳細は[P7C対象記録](P7C_SCOPE.md#p7c-45-最終確定v0280)を参照。工程6のDot最終独立監査を待つ。

## P7C-46 最終確定（v0.28.0）

工程4のDot独立監査PASSとユーザー承認により、固定50キー／50グループおよび別枠 js.settings.passkey.cancelled をreviewedに確定。初回訳維持43／50（86.00%）、変更由来はユーザー指摘に基づくDot提案3キー、Dot独立レビュー4キー。別枠のユーザー指摘1キーは別集計。C45既存reviewedのG1658・G1672は、状態・原文ハッシュを保ち承認訳と訳文ハッシュのみ更新した。

G1716とsecurity.last_usedの共用先は日付のみ表示、セッション履歴は日時表示として既存方針を適用。認証アプリ未登録時にも代替認証案内が表示され得る静的条件をI18N-105に記録。実機再現、サーバー側の全到達条件、最新上流は未確認。製品コードと承認訳を維持した。

## P7C-47 工程5 最終確定（v0.28.0）

固定42キー／39グループをreviewedに確定。初回訳維持34／42キー（80.95%）、31／39グループ（79.49%）。ユーザー指摘に基づくDot提案3キー、Dot独立レビュー5キー。規範文書の全文参照不足を補い、7文書1,853行を再参照した。G1749・G1751・G1753の補完時候補はDot独立指摘と重複し、一度だけ計上。

G1764は異なる一括ユーザー変更エラー条件で共用される案内としてI18N-106に記録。確認画面の上限専用案内と全件選択の別経路も記載した。通常操作での到達条件、実機再現、最新上流、既存上流Issue／PRとの重複は未確認。製品コード・英語原文・承認訳は不変。

## P7C-48 工程5 最終確定（v0.28.0）

工程4のDot独立監査PASSとユーザー承認を受け、固定29キー／28グループをreviewedに確定し、進捗スクリプトで原文・確定訳のSHA-256を登録。初回訳維持25／29キー（86.21%）、24／28グループ（85.71%）。変更由来はDot独立レビュー4キー／4グループ。ユーザー指摘・Codex機能監査・工程4追加修正は各0件。別枠なし。G1799・G1802・G1810は廃止済みのため除外。

G1782・G1795は一般ユーザーのパスワード再設定と管理者のサインイン再設定トークン発行で共用され、英語原文の対象が実装より狭い。日本語訳は共用範囲に対応済み。既存I18N-001〜106と重複しないことを確認してI18N-107に記録。G1800は正規化後の通常ドメイン・ワイルドカードを表示し、余分な@を付けない。全体2段階認証と個別2要素認証、管理者によるセッション無効化と通常のサインイン状態を区別。

正規validate・report、進捗自動テスト、全登録済み原文・訳文ハッシュ、承認訳逐語一致、変更集合・対象外維持、差分チェックを実施。製品コード、英語原文、承認訳、正本用語集・ガイドライン・作業規則は不変。対象別エラー到達条件・実機再現、最新上流、既存上流Issue／PR重複、Go／JSテスト・ビルド・実機確認は未実施。

### P7C-49 工程5 最終確定

固定29キー／29グループをreviewedに確定し、進捗スクリプトで原文・確定訳SHA-256を登録。初回訳維持21／29キー・グループ（72.41%）。変更由来はユーザー指摘に基づくDot提案7キー／グループ、Dot独立レビュー1キー／グループ。Codex機能監査・工程4追加修正は0件。別枠なし。

工程1では `mfa_management.go` 614〜633行の分岐を読み違え、認証アプリ再設定時に既存の未使用リカバリーコードが無効になると誤報した。工程3で訂正し、Dotの独立確認とユーザー指摘でも再確認した。再設定分岐は旧TOTP認証情報を置き換え、既存リカバリーコードを保持する。コード無効化の分岐は新規設定側にある。G1834・G2405は原文側問題として扱わない。

G1817は認証アプリ維持が必須の場合にも、別の認証手段を追加する共用エラーが表示され得る条件をI18N-108に記録。G1829は英語原文のevery sign-inと、パスキー設定・認証方針による追加認証条件および設定済み説明の差をI18N-109に記録。両訳はユーザー承認訳を維持。通常経路の到達条件・実機・最新上流・既存上流Issue／PR重複は未確認。

正規validate・report、自動テスト、承認訳逐語一致、変更集合・対象外維持、差分チェックを実施。確定後の全登録ハッシュは原文6,701件・訳文6,701件、合計13,402件を再計算し不一致0。工程5開始時の両実リモートHEADは翻訳 `ff99e6a50d927c6d8a685894f362a7f5352fa391`、調査 `b3cbe5e272a8372feb37ebd8213741be510f5245`。Dot工程6最終独立監査を待つ。

## P7C-50 工程5 最終確定（v0.28.0）

アカウント間のメール移行・ユーザー設定のインポート／エクスポートの固定50キー／46グループをreviewedに確定。初回訳維持40／50キー（80.00%）、36／46グループ（78.26%）。変更由来はユーザー指摘に基づくDot提案8キー／グループ、Dot独立レビュー2キー／グループ。Codex機能監査・工程4追加修正は各0件。別枠なし。工程4承認の10訳を維持。

G1850・G1853・G1859は全体の処理済み数と総数を表示し、G1858は中止時の新規コピー／インポート済み数を表示する。G1879は日付のみ、G1860は日時。G1852の移行元削除件数はHTTP 200応答の実更新数ではなく要求ID数を集計し得るためI18N-110に記録。通常削除・完全削除の処理登録と接続先での完了は区別し、I18N-067と相互参照する。G1876は旧JMAPプロフィールで接続先URLが欠落する場合も共用されるためI18N-111に記録し、承認訳は両条件に対応。通常経路の到達条件、実機再現、外部接続先での最終反映、最新上流、既存上流Issue／PRとの重複は未確認。

正規validate・report、進捗自動テスト、承認訳の逐語一致、変更集合・対象外維持、差分チェックはCodex報告。確定後の全登録ハッシュは原文・訳文各6,751件、計13,502件をDotが独立再計算し不一致0。reviewed 6,676件、intentional_english 28件、全体確定6,704／8,908キー。工程5確定時の翻訳HEAD `158bed7a410d75908e25db38250839e743d16664`、補完前調査HEAD `b7ad33f55cb2c6ce4d2527f5f6b8314f8cef4ae5`。ユーザーの指示によりDotがGitHub上で研究記録の不足・配置を補完する。辞書・進捗・用語集・ガイドライン・作業規則・製品コードは変更しない。Goテスト、製品JS統合テスト、ビルド・ブラウザー・実機確認は未実施。工程6の独立監査を待つ。

## P7C-51 工程5 最終確定

固定36キー／32グループをreviewedに確定。初回訳維持25／36キー（69.44%）、23／32グループ（71.88%）。ユーザー指摘に基づくDot提案10キー／8グループ、Dot独立レビュー1キー／1グループ。工程4追加修正G1892は既存変更と重複する1キーで二重計上しない。別枠なし。

G1892の役割指定フォルダーは未解決判定の対象外。未解決の参照が残らず、元々有効などの条件を満たす場合に再有効化される。英語原文の説明範囲との差を確認し、承認訳で参照先フォルダーを特定できない条件を明確化した。

G1888はI18N-112、G1903はI18N-113に記録。G1893の旧JMAPファイルのunsupported経路はI18N-111に補足し、G1906はI18N-035既報。通常操作の到達条件、実機、プロバイダー別挙動、最新上流、上流Issue／PR重複は未確認。

工程5開始基準HEADは翻訳 `51b5214ef4592e157acffbd5483f54bc3e43747c`、調査 `2cfa23f56fa878484b4f3e57f98d331524ca3a78`。正規validate・report・進捗自動テスト、逐語一致、対象外・メタデータ維持、差分を確認。全登録ハッシュは原文・訳文各6,787件、計13,574件で不一致0。reviewed 6,712件は状態件数。Goテスト、製品JS統合テスト、ビルド・ブラウザー・実機確認は未実施。Dot工程6の監査を待つ。

## P7C-52 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定18キー／16グループをreviewedに確定。追加翻訳修正・別枠なし。初回訳維持12／18キー（66.67%）、11／16グループ（68.75%）。変更由来はユーザー指摘に基づくDot提案G1920の1キー／1グループ、Dot独立レビューG1918・G1919・G1923・G1924の5キー／4グループ。Codex監査・工程4追加修正は各0件。

G1912・G1913と既存確定キーの翻訳適用漏れはI18N-114、G1917の抽出条件と空状態はI18N-115、G1918〜G1924のメール原本の保存判定と原文の差はI18N-116に記録。I18N-036の一覧取得エラーのキー不一致とは区別する。保存済み限定では本文キャッシュと原本を区別し、未保存除外と読み取り等の個別失敗を別集計する。

G1915は通常完了時のUpdatedAtを起点に、非実行中で7日を超えたジョブを一覧取得時に削除する。G1922は選択フォルダー全体の処理済み数と総数を示し、総数の助数詞は共用メール件数キーが供給する。G1926はC51 G1910に固定空白を介して連結される。例は「インポート元2件、メール12通。 Goferでalex@example.comからエクスポートしたメールです。」。

開始基準は翻訳HEAD `9dcbc4e1cab0c7e1af7896e86bced52a06c989e4`、調査HEAD `d8171b403e98648babbf57dfdd988c2281728051`。実機再現、通常操作からの全到達条件、プロバイダー別挙動、最新上流、既存上流Issue／PR重複は未確認。Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機確認は未実施。正規検証と全登録ハッシュを確認し、Dot工程6の最終独立監査を待つ。

## P7C-53 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定31キー／29グループと別枠既訳6キーをreviewedに確定。既存reviewedの `signin.mfa.use_recovery` と別枠 `admin.age.future` は原文ハッシュを維持し承認済み訳文ハッシュを更新。G1952・G1953はP7-E-34に移管済みで対象外。追加翻訳修正なし。

初回訳維持27／31キー（87.10%）、25／29グループ（86.21%）。ユーザー指摘G1939が1キー、Dot独立レビューG1934・G1935・G1957が3キー。Codex監査・工程4追加修正は0件。別枠の改訳2キーは別集計。

G1931の直接参照先は確認できず、動的利用・実表示は未確認。G1955はユーザー詳細画面で、必須状態かつ第二要素未登録、有効、削除処理対象外の場合に表示される。個別2要素認証要件と全体方針・共用状態の2段階認証は現行用語集に従い使い分け、G1943・G1955を維持。認証用語の横断確認は最終統合レビュー候補とする。

既存問題管理台帳を照合し、新規の製品側問題は確認されなかった。実機、全到達条件、最新上流、既存上流Issue／PR重複は未確認。Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機確認は未実施。Dot工程6の最終独立監査を待つ。

## P7C-54 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定47キー／31グループをreviewedに確定。廃止G1981は対象外、別枠・追加翻訳修正なし。初回訳維持43／47キー（91.49%）、27／31グループ（87.10%）。ユーザー指摘G1982の1キー、Dot独立レビューG1970・G1987・G1988の3キー。Codex監査・工程4追加修正は各0件。

一括操作は条件一致人数、変更予定人数、実際の変更人数を区別する。G1982は全ユーザーに2段階認証を要求する全体方針、G1988はパスワード認証情報の有無を示す。G1987は管理者の認証準備で認証アプリが必要となるエラー経路を確認したが、一括操作からの通常到達条件は未確認。

G1983はユーザー状態変更後のメール処理への反映失敗で、変更済みの結果と失敗理由を保持する。I18N-106は入力不正・人数上限超過で共用される案内の問題であり原因が異なる。既存台帳を照合し、新規の製品側問題は確認されなかった。

開始基準は翻訳HEAD `9d57953a967db5bda47be64e698a65a0d4caa1b4`、調査HEAD `90bb448e6aa9863d2bddac35d35cfbf7bc9df527`。実機再現、通常操作からの全到達条件、最新上流、既存上流Issue／PR重複は未確認。Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機確認は未実施。Dot工程6の最終独立監査を待つ。


## P7C-55 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定28キー／20グループと別枠既訳5キーをreviewedに確定。C54の既存reviewed 4キーは状態・原文ハッシュを維持し、承認済み訳文のハッシュを更新した。廃止G2012・G2013は対象外。追加翻訳修正なし。初回訳維持22／28キー（78.57%）、15／20グループ（75.00%）。ユーザー指摘G1998は2キー／1グループ、Dot独立レビューG2003〜G2006は4キー／4グループ。Codex監査・工程4追加修正は各0件。既存確定訳4キーと別枠既訳5キーは維持率の別集計。

一括操作は変更予定人数を確認見出しとボタンに用い、結果は実際の変更人数を示す。2要素認証の確認・ボタン・結果の表現を統一した。招待トークンは1回に限り使用でき、発行または再発行時の表示は1回限り。期限切れと管理者による無効化を区別する。一般ユーザーは招待された本人が認証情報を設定し、管理者は招待ページでパスワードを設定後、管理画面への初回サインイン時に認証アプリを設定してリカバリーコードを保存する。コピー用テキストは招待先、招待ページ、招待トークン、有効期限の4行を維持する。

既存台帳のI18N-106は一括変更の異なる入力エラーでの共用案内を記録している。今回の確認範囲に新規製品側問題は確認されなかった。開始基準は翻訳HEAD `344f7eb2da142871bd08a80bb02d70bb96dc9039`、調査HEAD `86c0f62ea7630b03f78bfe7b5f745280794caf7f`。通常操作からの全到達条件、200人超のバックグラウンド処理、招待操作とコピーの実動作、最新上流・既存Issue／PRとの重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・実機・全テーマ・表示幅は未確認。工程6の独立監査を待つ。


## P7C-56 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定37キー／33グループをreviewedに確定。別枠・追加承認訳なし。G2047はP7-E-14-G01への移管を維持。初回訳維持27／37キー（72.97%）、23／33グループ（69.70%）。ユーザー指摘に基づく修正7キー／7グループ、Dot独立レビューG2015・G2018・G2035の3キー／3グループ、Codex監査・工程4追加修正は各0件。

G2027は検索条件なしで追加候補が0人のときに表示される。候補は管理者の権限範囲にあり、サービスアカウントを除く、削除処理対象外の一般ユーザーで、当該グループに未所属の人を対象に抽出する。G2043はグループ設定の更新競合時、入力フォームの保持を解除してグループ情報を再取得し、変更後の内容を表示する。

G2041の名前入力検証と文字数案内の不一致を、説明欄に関する既存I18N-037へ関連事項として補足した。グループ・ポリシー管理での共用を含む静的確認であり、実機再現は未確認。開始基準は翻訳HEAD `1dd7a9985065c1df1b5662b858df814e67ab8d4b`、調査HEAD `33e51b82515768fd514e6cc5badef1572254b2d6`。通常操作からの全到達条件、実機、最新上流・既存Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、全テーマ・表示幅は未確認。工程6のDot独立監査を待つ。


## P7C-57 工程5 最終確定

工程4独立監査PASSと承認を受け、固定40キー／37グループをreviewedに確定。既存reviewedのadmin.invite.username_helpは状態・原文ハッシュを維持し訳文ハッシュのみ更新。廃止G2074〜G2076・G2081〜G2084を除外。初回訳維持28／40キー（70.00%）、26／37グループ（70.27%）。ユーザー指摘に基づく修正2キー／2グループ、Dot独立レビュー10キー／9グループ、別枠1キー。Codex監査・工程4追加修正は各0件。

G2050は管理者の2段階認証を示し認証アプリが必要。G2053は直接参照先・動的利用・実表示が未確認。G2086・G2088は既定ポリシーの変更通知であり、個別ポリシーの適用範囲と区別する。G2059をI18N-117、G2077をI18N-118に登録し、G2068をI18N-039、G2086・G2090をI18N-043に補足。

開始基準は翻訳HEAD a3d416d7e9e95ae0037c64e72b8fdcd90c88a143、調査HEAD 35e5bd1b4f06b5886bdf20bcbdfa306659853522。通常到達条件、500件超の表示、認証・接続・再接続の実機、最新上流・既存Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。工程6のDot独立監査を待つ。


## P7C-58 工程5 最終確定

工程4の独立監査とユーザー承認を受け、固定43キー／39グループをreviewedに確定。G2094はP7-E-42-G10へ移管、G2095・G2097・G2098・G2100は廃止のまま。別枠 admin.user.mailbox_allowlist は状態・原文ハッシュを維持し訳文ハッシュを更新。admin.user.mailbox_dav はContacts横断見直しまで維持。初回訳維持32／43キー（74.42%）、31／39グループ（79.49%）。変更由来はユーザー指摘1キー／1グループ、Dot独立レビュー6キー／5グループ、Codex工程3監査の追加承認4キー／2グループ、別枠1キー。重複集計しない。

G2102は人数とポリシー影響の項目数に共用。G2106は未設定対象者の総数に対し一覧を一部省略し、全体方針と個別ポリシーでは認証要件が異なる。G2110・G2111・G2112・G2114・G2115・G2116・G2134はすべてShortDateTimeで年を省いた日付と時刻を表示。G2107は直接参照・動的利用・実表示未確認。G2125をI18N-119、G2128と別枠見出しをI18N-120、G2129をI18N-121に登録。

開始基準は翻訳HEAD 556d40c73e6c5c58df346d65e7df5b241fa987be、調査HEAD abd1d571334b20a9c15a6c0a007284a7fc6fa474。実機表示、通常到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。工程6の独立監査を待つ。


## P7C-59 工程5 最終確定

工程4の独立監査PASSとユーザー承認を受け、固定46キー／38グループをreviewedに確定。追加修正・別枠なし。初回訳維持34／46キー（73.91%）、30／38グループ（78.95%）。変更由来はユーザー指摘に基づくDot提案8キー／5グループ、Dot独立レビュー4キー／3グループ。Codex機能監査・工程4追加修正は各0件。

G2137は一般ユーザー一覧と管理者一覧を分け、詳細画面でユーザー種別を表示。G2148の「ステータス」と既存「状態」の横断統一は最終統合レビュー候補。G2143はパスワード再設定リクエストのShortDateTime、G2146は一致総数と表示範囲。プロフィール画像の定期チェックは待機・再試行可能・期限切れを対象とし、手動全件は時期を問わない。連絡先再取得は全体または指定ユーザーで実行し、画面の選択と実行中ジョブの対象は異なり得る。

G2154をI18N-122、G2163をI18N-123、G2166・G2170をI18N-124、G2172・G2173をI18N-125に登録。G2168・G2169の初期描画と動的更新の差は既存I18N-046に補足。実機、通常到達条件、最新上流・既存上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。工程6の独立監査を待つ。

## P7C-60 工程5 最終確定

v0.28.0。工程4のDot独立監査PASSとユーザー承認を受け、G2175〜G2218の固定48キー／44グループをreviewedに確定。初回訳維持39／48キー（81.25%）、35／44グループ（79.55%）。ユーザー指摘に基づくDot提案2キー／2グループ（G2182・G2210）、Dot独立レビュー7キー／7グループ（G2184・G2187・G2193・G2201・G2204・G2206・G2208）。Codex機能監査・工程4追加修正は各0件。別枠改訳のadmin.audit.verifyは維持率から除外し、原文ハッシュを維持して訳文ハッシュを更新、translatedからreviewedに変更。承認済み辞書は変更なし。

G2182の発生元別集計はActionSourceとActionKindの両方がある処理が対象。記録開始前などの情報がない処理はこの内訳から除外する。フォルダー同期は同期日時があればエラーの有無で一部完了・完了に分かれ、日時がなければ失敗。IDLEは正常でなく理由があればフォールバックで、定期確認の成功は示さない。判定待ちは設定済み数に含まれる。汎用SMTPは差出人専用SMTPとの共通送信経路を含み、接続・認証や送信の時間、試行数などをプロセス内で集計。再起動でリセットし、接続再利用の効果と管理負担の比較に使う。

管理者操作履歴とセキュリティの履歴はフィルター切替時の読み込み表示とユーザー管理無効時の案内を共用。閲覧にはActivityRead権限と原則10分以内の本人確認が必要。VerifyLongChangeで開始時に確認した長時間操作は同一ユーザー・同一セッションで継続中の例外がある。管理者操作履歴は管理概要・セキュリティ概要・ユーザー詳細でも共用。グループ削除は削除時の所属人数、追加・解除は実変更人数を使い、1人で情報があれば名前を表示する。G2189の整理の最終実行日時とG2212の履歴削除基準日時（解析成功時）はShortDateTime。

G2186・G2187・G2199・G2201を順にI18N-126〜129に登録。G2203・G2206はI18N-010に補足。静的確認済み。実機、通常到達条件、最新上流、上流Issue／PR重複は未確認。工程6のDot最終独立監査を待つ。

## P7C-61 工程5 最終確定

v0.28.0。工程4の独立監査と追加承認を受け、P7C-61の固定48キー／47グループ（G2219〜G2265）をreviewedに確定。別枠なし。初回訳維持42／48キー（87.50%）、41／47グループ（87.23%）。変更由来はユーザー指摘に基づくDot提案2キー（G2242・G2260）、Dot独立レビュー4キー（G2223・G2237・G2247・G2261）。Codex機能監査の追加候補G2261を工程4で承認し、工程5で「該当する履歴はありません」に修正。工程2変更済みの同一キーであり変更数に二重計上しない。

G2223はセキュリティの履歴の保存期間、G2221は管理者操作履歴の保存期間。G2242・G2243はユーザー自身のプロキシ追加の許可・禁止。旧許可リスト・旧プロキシのActionは現行表示分岐で扱われるが、現行での同一Actionの新規記録経路と実表示は未確認。G2222で埋め込まれる認証方針名のキーは対象外で、訳を変更していない。G2247のCredentialReset無効化Actionは管理者・一般ユーザーで共用され、発行時の問題I18N-107とは経路が異なる。

G2260の管理者操作履歴の閲覧範囲、Goferによる自動削除とチェーン検証の制約をI18N-130に、G2261の空表示の共用範囲をI18N-131に登録。I18N-107に無効化の共用Actionを関連事項として補足。通常画面からの到達条件、実機、最新上流・上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。工程6のDot最終独立監査を待つ。

検証実績：正規validate・report、進捗自動テスト、承認6訳逐語一致、辞書変更1キー、進捗変更48キー、登録原文・訳文ハッシュ各7,173件、全辞書プレースホルダー、対象外・進捗メタデータ維持、文書配置・既存本文維持および差分チェックを確認。reviewed 7,110、intentional_english 28、確定7,138／8,908キー。


## P7C-62 合同工程5 最終確定

合同工程5としてC63と同時に進行。工程4のDot独立監査PASSとユーザー承認により、固定31キー／29グループをreviewedに確定。廃止G2292の2キーは対象外、別枠なし。初回訳維持27／31キー（87.10%）、25／29グループ（86.21%）。変更4キーの由来はユーザー指摘に基づくDot提案1キー（G2291）、Dot独立レビュー3キー（G2271・G2279・G2295）。Codex機能監査・工程4追加修正は0件。

G2271・G2278・G2279の英語権限名と、サービスアカウント管理・セッション無効化・再設定トークン発行／無効化とパスワード変更要求の実範囲の差をI18N-132に登録。I18N-107は再設定トークン発行の共用エラーと無効化Actionの関連記録であり別経路。G2285はユーザー判断により初回訳を維持。トークンの名前・ID・hintは履歴に記録され得るが秘密値そのものと区別し、全記録経路の網羅的な秘密値非混入は未確認。G2291は終了済み・中止済みのうち削除条件を満たす記録を一定件数ずつ整理し、実行待ち・処理中・失敗・結果不明を復旧用に保持。G2295の本人確認は登録状況に応じパスキーまたは認証アプリを使用する。

合同検証：正規validate・report、進捗自動テスト、承認10訳の逐語照合、辞書無変更、進捗変更42キー・対象外とメタデータの維持、原文・訳文ハッシュ各7,215件、全辞書プレースホルダー、文書配置・差分を確認。reviewed 7,152とintentional_english 28の合計7,180／8,908キー。

実機、全到達条件、最新上流、上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。合同工程6のDot最終独立監査を待つ。


## P7C-63 合同工程5 最終確定

合同工程5としてC62と同時に進行。工程4のDot独立監査PASSとユーザー承認により、固定11キー／11グループをreviewedに確定。廃止10キーは対象外、別枠なし。初回訳維持5／11キー・5／11グループ（45.45%）。変更6キーの由来はユーザー指摘に基づくDot提案4キー（G2305・G2307・G2309・G2316）、Dot独立レビュー2キー（G2312・G2313）。Codex機能監査・工程4追加修正は0件。

G2296・G2307のポリシー保存値と実効値の差をI18N-133、G2305の共用リスト削除警告をI18N-134、G2312の接続先設定の照合範囲をI18N-135に登録。G2309は個人・オープンモードでの既定ポリシー例外取り消しの用途に対応する承認訳を維持。G2313はユーザーに適用される既定プロキシ、G2316は対象ユーザー自身のプロキシ。

合同検証：正規validate・report、進捗自動テスト、承認10訳の逐語照合、辞書無変更、進捗変更42キー・対象外とメタデータの維持、原文・訳文ハッシュ各7,215件、全辞書プレースホルダー、文書配置・差分を確認。reviewed 7,152とintentional_english 28の合計7,180／8,908キー。

実機、全到達条件、最新上流、上流Issue／PR重複、Goテスト、製品JS統合テスト、ビルド、ブラウザー・全テーマ・表示幅は未確認。合同工程6のDot最終独立監査を待つ。

## P7C-64 工程5 最終確定

単独の工程4独立監査PASS、追加改訳なし。v0.28.0の固定22キー／22グループをreviewedに確定、別枠なし。初回訳維持17／22キー・グループ（77.27%）。変更5キーはユーザー修正2キー（G2317・G2601）、Dot独立レビュー3キー（G2318・G2360・G2378）。Codex機能監査・工程4追加修正0件。承認5訳は逐語維持、辞書は変更しない。

HTTPガードはHost検査後に同一オリジンを検査し、ループバックの信頼例外、管理APIのcross-site拒否、HTMX通知と通常HTTP応答を区別する。G2317の英語原文とヘッダー不足・不正値を含む拒否条件、設定変更・再起動の復旧案内の差をI18N-136に登録。G2318はHost検査で別。G2378はDAV作成先URLの検証。共用名称検証は100文字と改行・制御文字、メールルール名は120文字の上限。host・detailを伴う接続・認証・設定取得などは概要と動的詳細を連結し、未知の外部詳細は原文を保持する。

G2524は完全一致キーが優先され、汎用パターンは登録済み理由の訳を挿入する。既知のOAuth理由3種の専用キーは対象外として維持。G2359・G2360などの発生元、G2524汎用パターンの通常到達条件は未特定。実機・全到達条件・最新上流・上流Issue／PR重複、Goテスト・製品JS統合テスト・ビルド・ブラウザー表示は未確認。

検証：正規validate・report、進捗自動テスト、承認5訳逐語照合、辞書無変更、進捗変更22キー・対象外とメタデータ維持、原文・訳文SHA-256各7,237件、全辞書プレースホルダー、文書配置・既存本文・索引・差分を確認。reviewed 7,174とintentional_english 28の合計7,202／8,908キー。工程6のDot最終独立監査を待つ。

## v0.29.0 正式移行（P7C-64完了後）

Dotの独立監査PASSとユーザー承認により、翻訳正本を 43fd8e98371ea48ca77a8eede1d7982ffdc92443 へfast-forwardした。第1親は正式タグ v0.29.0（3ba634c05e8fb2fdc823a986aaa1dead76f52f2d）、第2親は旧翻訳 4f2a99a36d75415a2b8a8ac7022f82ec8ac8cbbe。tree d083b567e9c0e850749b1e2c154051956f9bdf17 はDotの独立再構成と一致。旧調査基準は d184092bf02d7c22f360b10eed8ea8b23d964205。

[移行表](v0.29.0-migration.json)の changed に旧訳と旧状態・登録ハッシュを保全。v0.28.0の8,908件から追加112、削除0、原文変更13で9,020件。原文不変8,895件の訳と進捗を維持。旧固定対象・分母・過去実績は変更しない。有効対象はC 2,813、D 121、E 1,233、[旧F](v0.28.0-migration.json) 129。旧Fのメール保持関連5件は新版英語で未訳を継続。新版追加112件は旧Fと分け、英語暫定・untranslatedで管理する。グループとバッチは後日編成する。

旧reviewedの次の8件は別枠再レビューとし、暫定英語・context_neededで完了ハッシュを登録しない。

- 移動に加えコピーも含む操作を確認する対象は mail.folder_menu.rules、rules.filters.folder_pill。
- 経過時間による処理と新着限定の解除を確認する対象は rules.active_note、rules.description、rules.intro、settings.section.rules.description。
- settings.add_account.display_name、settings.add_account.your_name は大小文字のみの変更でも自動確定しない。

移行時点で reviewed 7,166、intentional_english 28（合計7,194）、translated 35、untranslated 1,780、context_needed 11（既存3＋別枠8）。ビルドと実機更新は別工程。

## v0.29.0 上流テストとCI制限時間の修正

v0.29.0日本語版CIでGoテストが2回失敗した。経過時間ルールのE2Eテストはメール移動と履歴記録が別のタイミングで完了するため、対象ユーザーの履歴も待ってから既存の分離・履歴・件数を確認する。管理者による連絡先補完の停止テストは、開始後のcontext.CanceledではLastErrorを空としジョブをStoppedにする一方、未開始時はdispatcherがキャンセルを記録する契約に合わせる。中断・未変更データ・再起動拒否・権限確認は維持。制御サーバーのCleanupはキャンセル済みテストcontextではなく期限付きの独立contextでShutdownする。

2回目のE2Eパッケージは既定10分の制限に達した。個別テストのハングとは断定せず、ci/ja-buildのGoテスト制限を20分に変更する。テスト除外・失敗無視や公開条件の変更は行わない。これらのテスト修正は上流v0.29.0由来のCI問題への対応であり、将来の日本語化PRには含めず別途扱う。ローカルGoテストは依存取得・権限変更を行わず実行検証対象外とし、GitHub Actionsで確認する。正規翻訳validate・reportは成功。


## P7C-72 工程5 最終確定

v0.29.0の固定50キー／47グループをreviewedに確定。別枠push.reminder.inは訳「{span}後」と既存原文・訳文ハッシュを維持してreviewedへ移行し固定集計外とした。初回訳維持37／50キー（74.00%）、34／47グループ（72.34%）。変更13キーはユーザー指摘に基づくDot提案7キー、Dot独立レビュー6キー。G2643はDot提案後にユーザーが表現調整。G2642は工程3機能監査で結果未確認時の断定を指摘し工程4で「処理の結果を確認できませんでした」を追加承認。既変更キーと重複するため変更数を二重計上しない。

要対応はグループ化した一覧項目数、一括再試行は個別処理の実行待ち登録・スキップ件数。I18N-027は実行開始を保証しない段階の英語表示、I18N-101は一括取消の部分失敗通知。G2642・G2643の共用エラーと復元範囲は別問題。Aboutはリリース確認とmaster比較を区別し、比較不能にはコミット空・比較APIの404が含まれる。G2661はモバイル同期ボタンのARIA操作名。通知方式のAPI対応・許可・購読と実際の配信を区別し、テスト前の設定保存失敗はI18N-032と関連。

リマインダーは「今から（10:00）」「15分後（10:00）」のように連結。事前通知時間は設定値を表示し、実到着時点の残り時間ではない。G2662の現行参照経路は未確認。G2396、G2642、G2643、G2646、G2656の問題候補は台帳に記録。実機・全到達条件・最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CIは未確認。

承認13訳・辞書差分1キー・別枠維持、進捗51キーと対象外・メタデータ、登録SHA-256原文・訳文各7,279件、全9,020キーのプレースホルダー、正規validate・report・進捗自動テスト、文書・台帳・差分を確認。reviewed 7,217、intentional_english 28、translated 34、untranslated 1,730、context_needed 11。レビュー確定7,245／9,020キー。工程6のDot最終独立監査を待つ。


## P7C-73・74・75 合同工程5 最終確定

工程4のDot独立監査PASSとユーザー承認を受け、v0.29.0の固定37キー／35グループを合同でreviewedに確定。別枠・追加翻訳修正なし。初回訳維持はC73が2／3キー・2／3グループ、C74が22／26キー・20／24グループ、C75が6／8キー・6／8グループ。合同30／37キー（81.08%）・28／35グループ（80.00%）。変更由来はDot独立レビュー7キー（G2386・G2411・G2435・G2487・G2534・G2488・G2366）。ユーザー指摘、Codex機能監査・工程4追加修正は各0件。承認訳と辞書を維持した。

ゴミ箱からすでに復元された連絡先の完全削除は競合となる。CardDAVのアドレス帳削除後に同期設定の更新が失敗する場合を削除自体の失敗と区別。Gofer Syncの新規同期先での事前検査と、Gmail・Outlookへの書き込み時に検出される同一メールアドレスの重複を区別。G2534は一括削除や編集時に同期先から外したコピーの削除関連エラーを扱う。

G2472・G2473の単複ペアは同訳で、選択には連絡先件数を使う。動的引数はアカウント数・メールアドレス・アドレス帳・URL・件数・プロバイダー・外部詳細等を維持。serverTextは完全一致、正規表現、接頭辞の順に照合し、未知の外部由来詳細は原文が残り得る。G2374・G2468は候補検出の集約エラーに置き換わる可能性があり、G2469・G2542の通常到達経路は未特定。

G2461のデコード前サイズ見積もりをI18N-142、G2487の有効化前限定の英語原文をI18N-143、G2534の明示的拒否とする英語原文をI18N-144に記録。I18N-061は選択時8MiBに関する別原因。承認訳は維持。実機・全到達条件・最新上流・上流Issue／PRとの重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は実施しない。工程6のDot最終独立監査を待つ。

検証は承認7訳逐語一致、辞書無変更、進捗37キー・対象外とメタデータ維持、登録SHA-256原文・訳文各7,316件、全9,020キーのプレースホルダー、正規validate・report・進捗自動テストを確認。reviewed 7,254、intentional_english 28、translated 34、untranslated 1,693、context_needed 11。レビュー確定7,282／9,020キー。台帳の索引と本文見出しは144件一致し昇順。従前の索引名と本文見出しの文言差21件は索引名を本文に合わせ、既存本文を維持した。


## P7C-76・77・84・85 合同工程5 最終確定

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


## P7C-78・v0.29.0移行再レビュー 工程5 最終確定

工程4のDot独立監査PASS、追加翻訳修正なし、ユーザー承認を受け、v0.29.0のC78固定34キー／30グループをreviewedに確定。初回訳維持25／34キー（73.53%）、21／30グループ（70.00%）。変更9キーはユーザー指摘に基づくDot提案3キー（G2413・G2420・G2590）とDot独立レビュー6キー（G2409・G2431・G2465・G2597・G2619・G2620）。翻訳工程1 HEAD `0ededc2a1fdd9db92bc3fff7134376ef71604cdd`、工程3 HEAD `77196ba6f8097d4da568565583b311cc468248d4`、開始調査HEAD `4944ac47f5e7033fe679196e14888d722f17067c`。辞書は工程3から変更しない。

v0.29.0移行時に旧reviewedからcontext_neededへ移った8キーを別枠で再レビューしreviewedへ確定。mail.folder_menu.rules、rules.active_note、rules.description、rules.filters.folder_pill、rules.intro、settings.section.rules.description、settings.add_account.display_name、settings.add_account.your_name。初回候補から修正4キー（ユーザー指摘2・Dot独立レビュー2）、維持4キーで、維持のうち2キーは大小文字変更のみの旧確定訳復帰。移行表と旧ハッシュは保全し、C78維持率とは別集計。C20 G0714は承認された既存reviewed改訳として原文ハッシュと状態を維持し訳文ハッシュのみ更新、C20の過去実績は変更しない。

Google・Microsoftはアカウントの「⋮」メニューの「再接続」からOAuth再認証し、「編集」は別経路。トークン取得エラーは必ずしも権限不足ではない（I18N-148）。CalDAVはカレンダーを検出後に設定を保存し、その保存が失敗し得る。返答可否には権限以外の制限・取得失敗もある（I18N-149）。検出件数はカレンダー数で単複両キーを維持し、後続の既定選択説明を連結する。CalDAV・JMAPの説明には英語残存の可能性があり（I18N-150）、I18N-082の選択状態との不一致は別。CalDAV予定データの編集・削除にはVEVENT数以外にも他コンポーネント、繰り返し、招待、ETag等の制約があり、1件なら操作可能と保証しない。I18N-097に連結エラーと完全一致への到達条件を補足。G2541の通常生成元は未特定。

メールルールのフォルダー絞り込みは移動先・コピー先を含む。新着時の処理と経過期間による定期確認を区別し、経過期間は同一アカウント内で残っているスレッドの最新メール日時も考慮する。無効なルールも手動実行でき、有効なルールは上から順に適用される。アカウントの表示名とメール差出人名を区別する。

承認14訳の逐語一致、辞書Blob不変、進捗43キーと対象外・メタデータ維持、移行表保全、原文・訳文の登録SHA-256各7,392件、全9,020キーのプレースホルダー、正規validate・report、進捗自動テスト、台帳索引・本文150件一致と差分を確認。確定後はreviewed 7,330、intentional_english 28、translated 34、untranslated 1,625、context_needed 3。レビュー確定7,358／9,020、P7-C確定2,780／2,813。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。


## P7C-82・83 合同工程5 最終確定

工程4のDot独立監査PASS、追加翻訳修正なし、ユーザー承認によりv0.29.0の固定C82 25キー／25グループ、C83 8キー／8グループをreviewedに確定。初回訳維持はC82 7／25（28.00%）、C83 8／8（100%）、合同15／33（45.45%）。変更18キーはユーザー指摘に基づくDot提案11（G2609・G2610・G2629〜G2637）とDot独立レビュー7（G2571〜G2573・G2584・G2587・G2611・G2612）。Codex機能監査・工程4追加修正0、別枠なし。工程1翻訳HEAD `655d677597aee0de074167fd8ce1ebf9efb6ec0d`、工程3翻訳HEAD `a48f2f12d94653a532e109b09b4c0f80ee0be276`、開始調査HEAD `aaac8432f4c3d257a91d57f5a01fae69853679b3`。承認18訳と辞書を維持する。

外部サインインIDの解除は残る主要サインイン方法が必要で、認証アプリだけを追加しても成立しない場合がある（I18N-151、アプリ自体の無効化はI18N-108）。IDの重複とリクエストの有効性を区別。OAuth再接続理由はinvalid_client、consent・interaction、その他に分類し、連結用と独立文の句点を区別。その他を認可失効とする原文は原因を限定できない（I18N-153）。フォームのリクエスト解析失敗では後続操作を中断し、実際の解除・関連付け失敗と区別する。

パスワード変更時は他の有効セッションを無効化し、端末台数ではない（I18N-121補足）。追加本人確認の案内はセッション操作・セキュリティ履歴でも共用（I18N-152）。対象セッション不一致等も失効と同じ案内になる（I18N-155）。パスキー表示はAttachment・BackupState・BackupEligibleに基づき閲覧端末との同一性や全端末への同期完了を検証しない（I18N-154）。セッションのブラウザー・プラットフォームはUser-Agentから識別する。OIDC接続結果の英語連結はI18N-156に記録。

G2581・G2582はインポート先・コピー先の既存確定訳と統一し、I18N-146の状況APIの別経路と区別。G2614・G2615のserver.text通常到達経路は未特定。正本用語集にはフォーム等の操作リクエスト解析失敗を「リクエストを確認できませんでした」とする条件と、OAuth authorization／consentの利用者向け接続案内を「アクセス許可」とする方針を追加。実データ・ファイルの読み取りや技術的な認可情報・処理とは区別する。既存確定訳の同用途の読み取り・OAuth認可表記は最終統合レビュー候補とし、遡及改訳しない。

承認18訳、辞書不変、進捗33キーと対象外・メタデータ維持、全9,020キーのプレースホルダーと登録原文・訳文各7,425件、正規validate・report・進捗自動テスト、文書と台帳の156件整合を確認。確定後reviewed 7,363、intentional_english 28、translated 34、untranslated 1,592、context_needed 3。レビュー確定7,391／9,020、P7-C現存originalは2,813／2,813。実機・全到達条件・最新上流・上流Issue／PR重複、Go・製品JS統合テスト・ビルド・CIは未確認。工程6のDot最終独立監査を待つ。


## P7D-01 工程5 最終確定

工程4のDot独立監査PASS、追加翻訳修正なし、承認済みの固定24キー／7グループをreviewedに確定。初回訳維持11／24キー（45.83%）、3／7グループ（42.86%）。変更13キーの由来はユーザー指摘に基づくDot提案4キー（admin.delete.description、admin.delete.audit、admin.audit.retention.note、admin.retention.note）とDot独立レビュー9キー。変更グループはG01・G02・G03・G07。Codex機能監査・工程4追加修正0件、別枠なし。翻訳工程1 HEAD `5727566a0516a940e66e1616e34a90031e068660`、工程3 HEAD `78e6692cb92c4a98442e071367253ad35556b803`、開始調査HEAD `3b972d18c0af04e9b8e85d44c4e995909206c8ae`。辞書Blob `29466a689ac00ebd03ecc90fec8f56ece4c2f24f` を維持。

G01は担当範囲と削除権限を持つ管理者が、無効な一般ユーザーを対象とし、ユーザー名の完全一致を確認する。開始・保留・再開と完了は別段階。確認ラベルは前半、固定半角空白、ユーザー名、固定半角空白、後半の順。Gofer側の認証アプリ登録情報、メールボックス認証情報、ローカルデータと、削除しない接続先データを区別。本人のエクスポートには再有効化、代替は停止後の検証済みサービスバックアップ。削除イベントは対象ID・ユーザー名をメタデータに保持し、subject_user_idは削除時NULLとなる。秘匿される情報の全範囲や全個人識別情報の削除は未確認。

G02は未失効セッションの更新行数と原文activeの差（I18N-157）。G02〜G04は無効化時の認証バージョン更新とMCPのトークン・OAuth許可への影響、管理者の全セッション無効化と本人側のMCP失効の別経路を区別（I18N-158）。再有効化のプロバイダー処理は再開要求・呼び出しと実際の成功を区別する。G05は所属解除に伴う実効ポリシーの変化・拒否条件を含む（I18N-159）。G06は自分の無効化拒否と、有効なSuper administratorと認証アプリ登録を要する保護条件を区別する（I18N-160）。

G07は管理者操作履歴とセキュリティの履歴の保存期間を区別。短縮後はワーカーが新しい閾値を用いて削除を進め、設定変更と削除完了は別。管理者操作履歴のチェックポイントは残存チェーン検証に使う。I18N-130のとおり途中の削除・改変と最新側の記録削除では検証可能範囲が異なる。全到達条件、実機、最新上流、上流Issue／PR重複、秘匿の全範囲は未確認。

承認13訳と辞書Blob不変、進捗24キー・対象外とメタデータ維持、全9,020キーのプレースホルダー、登録原文・訳文SHA-256各7,449件、正規validate・report・進捗自動テスト、台帳160件の索引・本文一致と差分を確認。確定後reviewed 7,387、intentional_english 28、translated 34、untranslated 1,568、context_needed 3。レビュー確定7,415／9,020、P7-D 24／121（残り97）。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。


## P7D-02 工程5 最終確定

工程4独立監査とユーザー承認を受け、固定21キー／3グループをreviewedに確定。初回訳維持7／21キー（33.33%）、0／3グループ（0%）。変更由来はDot独立レビュー14キー、ユーザー指摘0、Codex機能監査・工程4の新規変更キー0。工程4追加承認2キーは既変更キーの再修正であり重複計上しない。別枠なし。工程1翻訳HEAD `09ba4e1df9a3e5e8592f7fcb4c321140ae3893dc`、工程3翻訳HEAD `0fa32c39c8ae2d123ca409c3e83f745e539c25c9`、開始調査HEAD `c1d6c3638b9bd3bcbb4e56d69a72fc53d9c6d8c7`。

G01は招待と再設定、一般ユーザーと管理者、発行と使用を区別する。発行時は従来の認証情報とセッションを保持し、使用時の認証バージョン更新・セッション無効化と、管理者用の認証アプリ・未使用リカバリーコード・パスキーの失効を区別。無効なアカウントは無効のまま。強制パスワード変更は再設定トークンを作らず認証バージョンを更新する（I18N-158関連経路）。コピー文面の4行と引数を維持し、方法取得失敗・方法なし・パスワードのみの空配列共用をI18N-161に記録。I18N-107は発行時の共用エラーで別経路。管理者トークン使用と管理画面アクセス成立の条件差をI18N-163に記録。

G02は全体認証方針と個別2要素要件、パスキー単独、認証アプリ追加要求、既存セッションの扱いを区別する。個別設定と実効ポリシーの差をI18N-162に、有効化時の認証アプリ未設定エラーの対象範囲をI18N-164に記録。個別要件解除後の認証コード要求はI18N-109の関連経路。I18N-108は認証アプリ無効化時の実行エラーで別経路。

G03は初期設定の所有者パスワードと未使用リカバリーコードの置換予定を単複両キーで維持。現行の対象検証と完了処理は新規管理者の作成のみを許すため通常経路の既存認証情報の置換件数は0件。I18N-076への関連補足とする。

承認14訳と追加2訳、辞書変更集合2キー・対象外、進捗21キー・対象外とメタデータ、全9,020キーのプレースホルダー、登録原文・訳文SHA-256各7,470件、正規validate・report・進捗自動テスト、台帳164件の索引・本文一致と差分を確認。確定後reviewed 7,408、intentional_english 28、translated 34、untranslated 1,547、context_needed 3。レビュー確定7,436／9,020、P7-D 45／121。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。

## P7D-03 工程5 最終確定

工程4独立監査PASSとユーザー承認を受け、固定19キー／4グループをreviewedに確定。追加改訳なし。初回訳維持3／19キー（15.79%）、0／4グループ。変更由来はユーザー指摘に基づくDot提案13キー、Dot独立レビュー3キー。Codex機能監査・工程4の追加修正0、別枠なし。工程1翻訳HEAD `99133ac99012416e411cbbfe4f5f9cddb7e840e7`、工程3翻訳HEAD `b392d1f96959a266fad5e5a5ef26c93d7474fa56`、開始調査HEAD `2a2d7e1b77f7aac847c85a7c8493d6b34e9c6a44`。

G01は外部サインインIDとメールボックス接続・アクセス許可を区別。Google・Microsoft・汎用OIDCのID解除は認証バージョン更新と全旧セッション失効後、現在のブラウザーに新セッションを発行し、メールボックス認証情報を操作しない。英語確認文のセッション失効未記載をI18N-165に記録。I18N-151は残存主要認証手段の条件で別。履歴の失効後30日、アイドル期限・絶対期限と削除処理の実行時期をI18N-166に記録。I18N-121は端末数とセッション数、I18N-155は対象参照不一致の共用エラーで別。

G02はパスキー登録と追加認証設定の変更を区別。ON時、パスキー単独の現在セッションが新要件を満たさなければ再サインインが必要。確認ダイアログは変更前の未来の影響を表示。個別要件、管理者・全体方針、認証アプリの登録有無を区別しI18N-109・162に関連経路を補足。パスワード認証でアプリが必須かつ未設定なら登録に進む。認証アプリはコード確認完了で有効化し、無効化には残存手段と実効方針の条件があり、未使用リカバリーコードと他のセッションも失効する。I18N-108は無効化時の共用エラー。認証バージョン更新経路はI18N-158に補足。

G03はパスワード変更前の本人確認と変更後の新セッション発行を区別。G04はリカバリーコードの一度限りの表示、保存確認待ちの再生成、保存確認後の置換完了時の旧未使用コード失効と、本人の未使用コード一括無効化を区別。

承認16訳と初回維持3訳、辞書Blob不変、進捗19キーと対象外・メタデータ、全9,020キーのプレースホルダー、登録原文・訳文SHA-256各7,489件、正規validate・report・進捗自動テスト、台帳166件の索引・本文・差分を確認。確定後reviewed 7,427、intentional_english 28、translated 34、untranslated 1,528、context_needed 3。レビュー確定7,455／9,020、P7-D 64／121。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Go・製品JS統合テスト・ビルド・CI・実機検証は未実施。工程6のDot最終独立監査を待つ。

## P7D-04 担当変更試行と独立監査

### P7D-04 担当変更試行と独立機能監査

今回のみ従来の6工程の担当分担を変更し、Dotが初回翻訳・実装調査、ユーザーがレビュー・承認、Codexが独立機能監査と確定を担当した。Codexの初回翻訳は行っていない。Dot初回訳維持20／22キー（90.91%）、2／3グループ（66.67%）。ユーザー指摘は private_ack の読点1キー、Codex独立機能監査による追加承認は admin.proxies.detail の1キー。従来のCodex初回訳の維持率とは別試行。

- D04-G01（14件） `admin.proxies.detail`、`admin.security.http_ack`、`admin.security.http_confirm`、`admin.security.http_detail`、`admin.security.plaintext_ack`、`admin.security.plaintext_confirm`、`admin.security.plaintext_detail`、`admin.security.private_ack`、`admin.security.private_confirm`、`admin.security.private_detail`、`admin.security.revoke_confirm`、`admin.security.warning`、`admin.security.warning_title`、`security.mail.description`。
- D04-G02（4件） `identities.jmap_send_through`、`server.error.the_jmap_server_doesnt_offer_calendars_for_this`、`server.error.the_jmap_server_doesnt_offer_contacts_for_this`、`server.text.sending_wont_work_the_jmap_server_doesnt_let`。
- D04-G03（4件） `settings.account.delete_after`、`settings.account.delete_before`、`settings.account.delete_dav_after`、`settings.account.delete_dav_before`。

G01はHTTP検出、平文、プライベート接続先の一致条件、名前解決、ユーザー別実効プロキシ、例外取消後の再接続を静的確認。プロフィール画像は既定ポリシー、購読カレンダー・外部画像は対象ユーザーの実効値を参照し追加承認訳に反映。G02はJMAPの連絡先・カレンダー・送信能力、トークン案内、別SMTP送信後のコピー保存と失敗条件、ドメイン単位の許可と更新を確認。G03はsettings.templでメールアドレスとDAVアカウント名の挿入、ローカル削除と接続先データ、受付と完了を区別した。

HTTP検出のMX由来ドメインはI18N-167、実効プロキシはI18N-133に補足。I18N-134・135は削除警告と対象アカウントの照合、I18N-015は接続テスト結果、043はプロキシ削除時の再接続、070・071は削除処理、078は差出人追加可否の既存論点。JMAP送信済みコピー失敗とアカウント削除は別経路として扱う。

固定22キーをreviewedに確定。reviewed 7,449、intentional_english 28、translated 34、untranslated 1,506、context_needed 3。レビュー確定7,477／9,020、P7-D 86／121。登録原文・訳文SHA-256各7,511件。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Goテスト・製品JS統合テスト・ビルド・CI・実機確認は未実施。Dot最終独立監査待ち。

## P7D-05 担当変更試行

### P7D-05 担当変更試行と独立機能監査

今回のみ従来の6工程の担当分担を変更し、Dotが初回翻訳・実装調査、ユーザーがレビュー・承認、Codexが独立機能監査と確定を担当した。Codexの初回翻訳は行っていない。Dot初回訳維持26／35キー（74.29%）、3／5グループ（60%）。ユーザー指摘に基づく変更8キー、Codex独立監査による追加承認1キー。従来のCodex初回訳とは別集計。

- D05-G01（15件） `calendar.color.allow_access`、`js.calendar.access.allow`、`js.calendar.access.color`、`js.calendar.access.owned`、`js.calendar.access.personal`、`js.calendar.access.title.color`、`js.calendar.access.title.delete`、`js.calendar.access.title.remove`、`js.calendar.access.title.rename`、`js.calendar.access.title.rename_mine`、`settings.calendar_sync.allow_full`、`settings.calendar_sync.created_only`、`settings.calendar_sync.full_access_after`、`settings.calendar_sync.full_access_before`、`settings.calendar_sync.full_access_title`。
- D05-G02（9件） `calendar.delete.event_note`、`calendar.delete.occurrence_note`、`calendar.delete.series_note`、`calendar.delete.title_event`、`calendar.delete.title_occurrence`、`js.calendar.delete.confirm_event`、`js.calendar.delete.confirm_event_detail`、`js.calendar.delete.confirm_occurrence`、`js.calendar.delete.confirm_occurrence_detail`。
- D05-G03（6件） `contacts.book_stop.remove_detail`、`contacts.place.restore_description`、`contacts.view.trash_notice`、`js.contacts.trash.confirm_restore`、`js.contacts.trash.confirm_restore_single`、`js.contacts.unresolved.arrived_detail`。
- D05-G04（4件） `settings.contacts.clear_all_confirm`、`settings.contacts.delete_discovered_description`、`settings.contacts.delete_discovered_dialog`、`settings.contacts.delete_discovered_warning`。
- D05-G05（1件） `settings.operations.undo.delete`。

G01はGoogleカレンダーの権限、所有と共有、色、再認証とリンク連結を確認。メイン・ファミリーカレンダー削除制限を追加承認訳に反映。G02は単発・個別回・全体の削除と接続先を確認。G03は同期停止、ゴミ箱、復元先、書き戻し登録と成功を区別。G04は自動検出と手動保存、再登録禁止条件を確認。G05はGofer内の保留削除の取り消しと再表示条件を確認。I18N-168〜170を新規記録しI18N-139を補足。

固定35キーをreviewedに確定。reviewed 7,484、intentional_english 28、translated 34、untranslated 1,471、context_needed 3。レビュー確定7,512／9,020、P7-D固定121／121。登録原文・訳文SHA-256各7,546件。実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Goテスト・製品JS統合テスト・ビルド・CI・実機確認は未実施。Dot最終独立監査待ち。Dパート完了宣言は監査後。

## P7-E/F 統合編成の正式固定（v0.29.0）

2026-12-28、P7-D完了後の残存1,508キーをユーザー承認の第2案で41バッチ・335グループに正式固定した。平均36.8キー、最小23・最大50。旧E現存1,233、旧F129、v0.29.0追加112、既訳未確定34。未翻訳1,471、既訳34、文脈保留3。旧EF18〜20のサービスアカウント関連をEF18（39キー）・EF19（47キー）へ統合し、後続IDを再採番した。固定対象、旧バッチ対応、原文・現訳・由来・参照先は [P7EF_SCOPE.json](P7EF_SCOPE.json)、[P7EF_SCOPE.md](P7EF_SCOPE.md)、[P7EF_REVIEW.md](P7EF_REVIEW.md) に記録。全キー集合・重複・英日辞書値・進捗状態・グループ所属・基準Blobを独立照合し一致。旧E固定資料と移行表は保持する。P7-D04・05の担当変更試行に続きDot初回翻訳、ユーザー承認、Codex独立監査・反映・確定、Dot最終監査の分担を適用する。辞書・進捗・既存確定ハッシュは未変更。レビュー確定7,512／9,020。次回はEF01から開始する。実機、全到達条件、Goテスト、ビルド、CIは未確認／未実施。

## P7EF-01 旗色・検索条件・ツールバー（2026-12-28）

Dot初回翻訳・実装調査、ユーザーレビュー・承認後、Codexが固定37キー／10グループを独立静的監査し、承認どおりreviewedに確定。G08の rules.activity.note.flag_color_unchanged のみユーザー修正「フラグの色は変更不要」→「フラグの色に変更はありませんでした」。初回維持36／37キー（97.3%）、9／10グループ（90%）。追加修正なし。

6色とスター、旧ラベル移行、履歴の共用条件、検索・カテゴリ・ツールバー操作を照合。解除時の不一致にも一致と記す英語原文を製品側候補 I18N-171 に登録。承認表逐語比較、対象外・メタデータ維持、全9,020キーの引数出現数、登録SHA-256各7,583件、validate・report・進捗自動テストに合格。レビュー確定7,549／9,020、P7-E/F 37／1,508。Goテスト・製品JS統合テスト・ビルド・CI・実機は未実施。全到達条件・最新上流・上流Issue／PR重複は未確認。EF02未着手、Dot最終独立監査待ち。

基準は翻訳99aa43c3、調査dbf262d9、固定JSON 7fcef0c0fc16657a9f89bc7c5d605aec57668e86。reviewed 7,521、intentional_english 28、translated 34、untranslated 1,434、context_needed 3。

- G01〜07。keywords.FlagColors のRFC 9979の6色とGoの選択肢・JS検索チップの動的キーを照合。handler/labels.go は無効色・非対応を含む選択・登録失敗を区別。IMAP/JMAPのみ対応。storage/flag_color.go は設定でスターを付け、指定色一致時のみ色を解除してスターを維持。同名の現行ラベルを旧キーワードと区別し、{label} と実際の「フラグの色を設定」「フィルター」を確認。
- G08。mail_rules_apply.go と mailrules/notes.go で設定済み・解除対象なし、非対応、旧ラベルのスキップを照合。成功経路は実行待ち登録後で接続先完了を保証しない。設定・解除は失敗時も「{action}：{error}」の操作名となり、複数の履歴は「; 」で連結。I18N-103とは原因が異なる。
- G09〜10。検索の空値は色条件なし。カテゴリは {category} から {value} を経てcomboboxが入力値を挿入。JS読込中のタグとラベル操作を区別。スターは付け外し共用、既読なら未読化、未読なら既読化。迷惑メール解除の短い表示も確認。app.js の applyLabelsDialog は変更の保存に失敗がなく、アーカイブ指定と対応する処理がある場合にアーカイブを呼ぶ。

## P7EF-02 スレッド操作とメール表示（v0.29.0）

翻訳21bf607f・調査e7377103を基準に、Dot初回翻訳・ユーザー承認後、Codexが固定36キー／10グループを独立静的監査して確定。新規33／33キー・9／9グループ維持（各100%、Cc:／Bcc: の intentional_english 2件を含む）。既訳3／3は別集計で両ハッシュを維持し状態のみ変更。ユーザー修正0、Codex追加修正0。辞書31件変更、進捗34件reviewed・2件英語維持。I18N-006を補足し、成功応答の件数欠落をI18N-172に記録。

承認36訳逐語一致、対象外・メタデータ・固定JSON維持、全9,020キーの引数出現数、原文・訳文SHA-256各7,616件、validate・report・進捗自動テスト合格。reviewed 7,555、intentional_english 30、translated 31、untranslated 1,401、context_needed 3。レビュー確定7,585／9,020、P7-E/F 73／1,508。Goテスト・製品JS統合テスト・ビルド・CI・実機は未実施。全到達条件・最新上流・上流Issue／PR重複未確認。EF03未着手、Dot最終独立監査待ち。

- G01・03。個別成功は1通。スレッドは同一フォルダーの移動対象をメールIDで重複排除し、残りも最初の所属先で一度だけ集計。全体／一部と残存の単複を確認。部分移動と各残存文は半角空白で連結し、残存文はアーカイブでも共用。移動ダイアログは集計エラーを返すが、アーカイブでは残存取得失敗時も移動数を保持し説明を省略。成功はGofer内の移動とキュー登録で、接続先同期完了の保証なし。
- G02・07。spamはjunkに正規化。個人側はアカウントの割り当て設定、共有側はメールボックス指定時のみ当該設定へのボタン。選択可能な受信トレイはローカル用。共有のinboxは汎用案内。
- G04〜06。通常の宛先行は mail.thread.to と同じ全角コロンで先頭名と残数、展開時は全員。Expressの表示ラベルはRFCヘッダーとは別。GoとJS読込表示、DateFullの日時、スレッドの移動・ラベル操作を照合。一覧のアカウント列は両者共通。表形式で複数通かつ同一アカウント内で共有メールボックス識別子が異なるスレッドは複数表示。
- G08・09。l／→は親を展開、展開済みなら先頭の子へ。h／←は子から親へ、展開済み親では折りたたむ。子で右、閉じた親で左は移動なし。仮想allの既定名Allは既存All mailに統一。実フォルダーや独自名のデータは未変更。
- G10。両経路とも0件は空、1件はそのまま、2件は「A、B」、3件以上は settingsJoinComma で末尾以外を連結し「A、B、C」。移行確認、設定の割り当て・再接続、ルール・プロファイルのインポート案内で助詞や括弧との間に余分な空白なし。

## P7EF-03＋04 共有メールボックス合同監査（v0.29.0）

翻訳89255038・調査ef7c9bb4を基準に固定バッチを維持。Dot初回訳・ユーザー承認後、Codexが独立静的監査し74件をuntranslatedからreviewedに確定。

| 対象 | 初回訳維持 | グループ維持 | 判断・変更由来 |
| --- | --- | --- | --- |
| EF03 | 36／36（100%） | 10／10（100%） | 有効は同期・表示対象。再検出待ちも含める（I18N-173） |
| EF04 | 36／38（94.74%） | 6／8（75%） | G01 sender_deferred はユーザー指摘に基づくDot提案、G05 shared_folder_no_way_back はユーザー直接提案 |
| 合同 | 72／74（97.30%） | 16／18（88.89%） | Codex追加修正0。差出人確認の範囲をI18N-174に記録 |

承認74訳逐語一致、辞書・進捗各74件のみ変更。対象外・メタデータ・固定JSON維持。全9,020キーの引数出現数、登録原文・訳文SHA-256各7,690件、validate・report・進捗自動テスト合格。reviewed 7,629、intentional_english 30、translated 31、untranslated 1,327、context_needed 3。レビュー確定7,659／9,020、P7-E/F 147／1,508。Goテスト・製品JS統合テスト・ビルド・CI・実機は未実施。全到達条件・最新上流・上流Issue／PR重複未確認。EF05未着手、Dot最終独立監査待ち。

- EF03。自動追加時に同じアドレスの手動登録、変更済みの名前、削除履歴を尊重。サーバー名が空ならドメイン方式に戻り、@前から作った名前にドメイン由来・任意・なしの接頭辞を適用。共有解除時の自動無効化は設定に従い、再共有で復帰するのは自動停止分。本人が無効にした差出人は維持。メールボックス自体の無効化は同期・フォルダー表示・差出人選択に作用し、サーバーの共有権限を変えない。表示名下のアドレス表示とアカウント別選択を確認。取得失敗、待機、確認済み0件、未完了を区別。
- EF03・04。SMTPはアカウントの認証でMAIL FROM、条件付きRCPT TO、RSETまででDATAなし。応答付きの暫定判定は sender_deferred、応答を取得できない場合は sender_unknown。JMAPは共有先の送信機能がなければサーバーの許可を条件に自身のアカウントを使用。Outlookはデバイスコード方式で既存許可にSMTPがない場合に追加同意を案内し、mail_access=1 で再サインインする。
- EF04。統合ゴミ箱は有効な共有先で統合表示と一括消去の両設定がオンの場合に対象。個別消去とともに全利用者への影響を明示。ゴミ箱内／ゴミ箱なしの完全削除は {inside} にメール数と必要時の配下数を挿入。確認文は接続先での完了保証を含まない。共有内の必要フォルダー不足時に個人側へ移さず、下書き・送信済みコピーの保存失敗と送信拒否を区別。
- EF04。HasRole は通常の用途または空・custom以外の共有用途を保護。自身の改名・移動・削除と配下による移動・削除制限を区別。復元は共有ゴミ箱の親を調べ、JMAPでは親なしの最上位も許可。特定不能時は拒否。ローカルは受信トレイと迷惑メールの割り当て・解除、統合受信トレイ表示と迷惑メール移動先を確認。保存後のサーバー同期なし。

## P7EF-05＋06＋07 合同監査（v0.29.0）

翻訳21de0960・調査c9a50d9aを基準に固定バッチを維持。Dot初回翻訳・ユーザー承認後、Codexが独立静的監査し102件を確定。EF06-G01は新規・既訳の両方に数える。

| 対象 | 固定キー／群 | 新規初回維持（キー・群） | 既訳維持（キー・群） |
| --- | --- | --- | --- |
| EF05 | 36／6 | 34／34・5／5 | 2／2・1／1 |
| EF06 | 36／8 | 21／27・4／7 | 7／9・1／2 |
| EF07 | 30／9 | 12／12・4／4 | 11／18・2／5 |
| 合同 | 102／23 | 67／73（91.78%）・13／16 | 20／29・4／8 |

EF06新規6件はユーザー指摘に基づくDot提案。既訳改訳9件は別集計。Codex追加訳修正0。返信元の優先順位とIDLEの学習条件はI18N-175・176、JMAP時のCardDAV表示と理由再描画は031・102に補足。Gmailリアルタイム2件の現行参照先は未特定。

承認102訳逐語一致。辞書77件（新規68・既訳9）、進捗102件（reviewed 97・英語維持5）。全9,020キーの引数出現数、原文・訳文SHA-256各7,763件、対象外・メタデータ・固定JSON維持、validate・report・進捗自動テスト合格。reviewed 7,726、intentional_english 35、translated 2、untranslated 1,254、context_needed 3。レビュー確定7,761／9,020、P7-E/F 249／1,508。Goテスト・製品JS統合テスト・ビルド・CI・実機未実施。全到達条件・最新上流・上流Issue／PR重複未確認。EF08未着手、Dot最終独立監査待ち。

- EF05-G01〜03。作成と署名のMarkdown切替は書式喪失判定と確認・取消ラベルを共用し、本文と署名の説明を分ける。表・チェックリスト等の例外、プレビュー変換、サーバーエラーとJS通知、署名の表示・保存を照合。自動保存は1・3・5・10・15秒。
- G04〜06。削除・一括処理等のDeletedSendOutcomeは取消、再試行しない結果不明、撤回不能な送信中を独立集計し単複表示。Mailvelope表示失敗時は受信状態を維持。キャッチオールは返信元選択用。Gmail APIはFromListed、SMTP・OutlookはFromUnknownで手動指定、JMAPは報告ドメインを読み取り専用で表示。入力検証と保存拒否、既存差出人の優先を確認。任意のFromでの送信保証なし。
- EF06-G01〜03。Web Pushの管理者制限と開いている間のブラウザー通知を区別。1分未満・分・時間、24時間以後は短い日付。OutlookのIMAP許可不足時は再接続、IDLE通知でGraph同期を開始。即時完了は保証しない。監視外は定期確認、JMAPはアカウント全体。最低間隔は候補の無効化、説明、サーバー拒否で同じ分間隔を使用。
- G04〜08。監視上限は既定3、天井15。学習・拒否・再サインインと定期確認への移行を照合。通知領域はtoastのaria-label。Goの停止表示・再開操作、JSのメール・カレンダー・連絡先通知を確認。定期確認の見出しは「分ごと」を維持。新規修正6件は settings.notifications.web_push_not_allowed、settings.outlook_push.sign_in_needed、server.error.sync_interval_below_minimum、settings.sync.minimum_note、settings.sync.mode_description_imap、settings.sync.idle_limit.learned。
- EF07-G01〜05。期間と開始前・開始時・既定・なしの通知、購読更新間隔を区別。Meet・Teamsの再試行は同一draft_idを引き継ぐ。ブラウザーの28秒中断、DNS SRV/TXTの検索結果と試行URLのログ、サーバー側正規表現が渡す {tried} を区別。
- G06〜09。ページ送りと省略部の読み上げ、時刻入力解析と無効表示、スクロールバー3方式、設定リクエストと統合後データの1 MiB制限（既存超過値の縮小は許容）を照合。
- 既訳改訳は同期の分間隔2件、購読の分・時間間隔4件、会議リンク1件、CardDAVのブラウザー・サーバー各1件。原文ハッシュ29件維持、訳文ハッシュ9件のみ更新。日本語テスト期待値は購読3件と追加承認されたCardDAVの読点1字のみ変更。1日1回は維持。

## v0.30.0 正式移行（2026-12-28）

ユーザー承認済みの隔離候補 dba633c14304640a36d2a82e67356bff1b663a6f（tree e941706fd80fbfa932154020537a14b4d5076b02）へ翻訳正本をfast-forward。第1親は上流正式タグ a0c19c4c95bc8c3ddb18673c87f760eecf528875、第2親は旧翻訳 c4ad4b7e4c23511f5681d82577cf75c3580130a2。Dotが両親から独立merge-treeを再構成し候補との差分が移行後の日本語辞書だけであることを確認。日本語独自10ファイル（用語集、辞書、テスト）を上流と統合し、前回のテスト安定化・購読間隔・CardDAV期待値・Markdownリテラルを保全。製品コード・CI変更なし。

9,020→9,039キー（追加19、削除0、原文変更6、不変9,014）。不変キーの訳・進捗は全件維持。原文変更6件（旧reviewed）は英語暫定値・context_neededに戻し、旧訳とハッシュを v0.30.0-migration.json に退避。追加19件はuntranslated。既存保留3件・既訳未確定2件を維持。全9,039件の移行明細・投影の監査済みBlobを移行表に記録。固定P7EF_SCOPE.jsonは不変、1,508件（確定249・残り1,259）すべて原文不変。追加19・再レビュー6の機能別割り振り案は移行表に記録し、正式バッチ編成は保留。

確定進捗 reviewed 7,720、intentional_english 35、translated 2、untranslated 1,273、context_needed 9。レビュー確定7,755／9,039。登録原文・訳文SHA-256各7,757件（計15,514件）。台帳I18N-176まで、固定履歴・用語集・C50保全stashを維持。Dot独立監査で全移行行と原文不変値・旧新ハッシュ・全引数・固定投影・正規validate/reportを再確認しPASS。Codexの進捗・日時・画像関連NodeテストPASS、ローカルGoテスト中止（CIのみ）、Docker・実機未検証。

#261の画像取得User-AgentはGofer。保存失敗時はホスト名付き403ログを確認できる。Privacy・差出人許可取消も追加。DBスキーマ173→174→175は不可逆。ユーザーが永続データのバックアップ済みと報告。更新後は各通知端末でGoferを一度開く必要がある。CIはci/ja-build（358510ac）、source_commit=dba633c14304640a36d2a82e67356bff1b663a6f、base_version=v0.30.0。正式移行後にCIビルドおよび実機確認を行う。

## P7EF-08＋09＋10 メールの保存範囲と管理上限（v0.30.0）

翻訳dba633c1・調査2cae22ccを基準に固定91キー／23グループを合同実施。Dot初回訳、ユーザー承認、Codex独立静的監査・反映・確定。初回維持は追加承認分を含めて再集計した。

| 固定範囲 | キー維持 | グループ維持 | 変更由来・判断 |
| --- | --- | --- | --- |
| EF08 | 36／37 | 9／10 | ユーザー指摘G04-02。事前保存と開いた後の保存期間を区別 |
| EF09 | 29／29 | 8／8 | 0件・全件・部分完了で「メールの保存結果」を共用 |
| EF10 | 22／25 | 3／5 | ユーザー指摘G01-03。Codex提案・追加承認G05の単複2件 |
| 合同 | 87／91（95.60%） | 20／23（86.96%） | 当初承認時89／91・21／23から人数句の重複を修正 |

admin.policy_impact.keep_less.one／other は {people} の直後の「人」を削除。EF26-G03で admin.policy_impact.people.one／other を「{count}人」とする前提をユーザー承認済み。今回は未変更のため当面は人数句だけ英語が残る。操作エラーは「再試行してください。」を原則とし、this server／locally がGoferの保存領域なら「Goferに保存」「Goferから削除」等とする。既存の「もう一度お試しください」「このサーバー」等は用途・共用先を確認して最終統合レビューで横断整理する。

独立逐語比較91件一致。辞書87件、進捗91件（reviewed 87、5・10・25・50 MBは単位表記維持でintentional_english 4）。対象外・メタデータ・固定JSON維持。全9,039キーの引数出現数、原文・訳文SHA-256各7,848件、validate・report・進捗自動テストに合格。reviewed 7,807、intentional_english 39、translated 2、untranslated 1,182、context_needed 9。レビュー確定7,846／9,039、P7-E/F 340／1,508。製品側候補I18N-178〜180。実機・全到達条件・最新上流・上流Issue／PR重複未確認。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー確認は未実施。EF11以降未着手、Dot最終独立監査待ち。

- EF08-G01〜04。既定は開いたメールのみ。直近30・90・365日または全期間の推定件数と容量は上限内の対象で、増加時は未取得分を背景で取得。縮小・解除は事前取得分の保存データを削除し、元メールはフォルダーに残る。1件だけ _one を使用。
- G05〜10。迷惑メール・ゴミ箱は既定除外で明示追加可。Gmailはラベル単位の選択なし。対象外、全件保存、部分保存を区別。開いた後は最終閲覧日を基準にし、スター付き・下書き・送信待ち・事前保存対象などを保護。再取得可能性も確認する。本文検索や接続先に到達できないときの閲覧はGofer側の保存内容に依存する。
- EF09-G01〜03。未完了なら同期一時停止を実行中より優先。件数とバイト数を別表示。失敗の再試行は待機記録を解除。G03-02は handleSetFolderKeepContent が writeFolderError に change which folders are kept を渡し、一般エラー分岐で Couldn't と句点を補いserverTextで照合する。NotFound等は別経路。
- G04〜08。利用者要求の完了イベントで失敗・連続一時失敗・解除・件数結果を分岐。一時失敗の再試行待ちは15分から最長24時間、サイズ超過エラー等は7日。事前取得の上限超過分は許可時に一括取得可能。接続不能で事前保存が役立つ場合の案内、管理ジョブ名、取得後の内容読取失敗を区別。既存Go／JSテストに変更を要する日本語期待値なし。
- EF10-G01〜05。設定した範囲と管理上限の狭い方を実効範囲とし、開いた後の保存期間とは分離する。管理画面の1通上限は5・10・25・50・64 MB、既定25 MB。超過一括取得を禁止しても個別閲覧はGoferの読取上限内で可能。変更前後の実効範囲が縮むアカウント数が {count}、その所有者数を別キーで整形した人数句が {people}。例として人数句確定後は「2人のユーザーの3アカウントで…」となる。

## P7EF-11＋12 経過期間ルール・コピー・アカウント設定（v0.30.0）

翻訳3a991a48・調査24b980f2。Dot初回翻訳・ユーザー承認後、Codexが固定62キー／18グループを独立静的監査し、追加承認1件を含め確定。

| 対象 | 新規初回維持 | 新規グループ維持 | 既訳維持 |
| --- | --- | --- | --- |
| EF11 | 31／39（79.49%） | 4／9 | — |
| EF12 | 20／21（95.24%） | 7／8 | 2／2・1／1群 |
| 合同 | 51／60（85%） | 11／17（64.71%） | 2／2・1／1群 |

ユーザー指摘に基づくDot提案はEF11-G03-04〜07、G04-02、G05-03、G07-01、G09-02の8件。EF12-G04-02は内容不一致でも発生しMessage-ID一致を直接確認しない経路があるため、Codex提案「同じID」を追加承認。期間の月数は「ヶ月」、経過期間の入力・検索単位は「日・ヶ月・年」。既存の「か月」は最終統合レビューで用途別に横断整理し、他の文脈に機械適用しない。

承認62件逐語一致。辞書60件変更、62件reviewed、既訳IMAP制限2件の両ハッシュ維持。英語維持追加0。対象外・メタデータ・固定JSON維持。全9,039キーの引数出現数、原文・訳文SHA-256各7,908件、validate・report・進捗自動テスト合格。reviewed 7,869、intentional_english 39、translated 0、untranslated 1,122、context_needed 9。レビュー確定7,908／9,039、P7-E/F 402／1,508。I18N-103補足、181〜184登録。全到達条件・最新上流・上流Issue／PR重複未確認。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機未実施。EF13未着手、Dot最終独立監査待ち。

- EF11。数値と単位は別欄で「メールの経過期間｜超える｜12｜ヶ月」。1以上、上限36500日・1200ヶ月・100年。月・年は暦で遡り月末を補正し、境界より前を判定。同一アカウント・スレッドの削除されていないメールごとに受信・送信・作成日時の順で補い最新を使用。未指定時は迷惑メール・ゴミ箱・下書きを除外。共有先や指定時の例外は181参照。
- 個別有効化前に変更見込みを走査し、別表示の数字に「通のメールが変更対象です」を続ける。実行後は変更数、停止時は処理済み件数句と対象総数。履歴の {messages} は「メール{count}通」で、定期確認の個別記録は100件まで。停止時は変更済み分を保持。完全削除警告は移動かつForGood。経過期間ルールは一括有効化・インポート時に無効維持。
- EF12。別アカウントへのコピーは元を保持し、登録と完了を区別。同一アカウント、実行待ち、既存コピーを判定。Message-ID・送信者・件名・日時を照合し、IDなしでコピー受入先から再コピーする場合にも抑止条件あり。Gmail読み戻し不能と内容不一致、JMAPの既存データ比較を区別。I18N-067の結果通知や113の重複回避とは別。
- 保存済み認証情報を別ホストへ流用せず、IMAP・JMAPと独自SMTPのパスワードを区別。OAuthのIMAP・SMTPホスト変更は拒否。表示名と差出人名は別管理で同名指定が可能。設定置換拒否のアカウント名は settingsJoinAnd で連結。既存Go／JSテストの日本語期待値に変更の必要なし。

## P7EF-13＋14 AIアクセス（MCP）・トークン（v0.30.0）

翻訳090f738c・調査fba47259。Dot初回翻訳、ユーザー承認、Codexによる固定89キー／17グループの独立機能監査後、追加承認2件を含む確定作業をユーザーの指示でDotが直接担当。Codexは監査結果報告までで辞書・進捗変更なし。Codexの独立監査とDotの確定・検証を区別する。

| 対象 | 初回訳維持 | グループ維持 |
| --- | --- | --- |
| EF13 | 39／46（84.78%） | 4／8（50%） |
| EF14 | 43／43（100%） | 9／9（100%） |
| 合同 | 82／89（92.13%） | 13／17（76.47%） |

ユーザー指摘に基づくDot提案5件：EF13-G01-01・04（許可・拒否ボタン）、G02-01（自分のメールボックス）、G02-07・G03-02（アドレス帳全体／サービス）。Codex独立機能監査2件：G06-02・04（Guestは参加者。未回答や欠席も含む対象、招待・変更・取消通知および主催者への返答）。G06-04はユーザーの再確認後も参加者を維持。個別の登録データの検索・閲覧・追加・変更・削除は連絡先を維持。既訳・意図的英語維持追加0。既存用語集の適用で足りるため更新なし。

- EF13。登録済みリダイレクトURIの一致、不正要求・PKCE・本人確認、拒否時動作を確認。過去の戻り先ホスト／カスタムスキームで警告を判定し、アプリ名や本人性の保証ではない。アカウント管理権限要求は初期未選択。全メールボックスは後日追加分を含む。個別指定時はアカウント・設定管理・連絡先スコープを利用不可。カレンダーは本人のメールボックス選択との関係あり。許可された操作と対象を分離する。
- EF14。OAuthアプリのサインアウトと手動トークンの無効化は別処理。発行直後のみ秘密値表示、認証ヘッダー、日付表示、期限・失効・最終使用状態、本人確認を区別。ポリシー禁止は既存アクセスを拒否し、再許可しても既に失効・期限切れ、認証バージョン不一致等のアクセスが復活するわけではない。settings.mcp.verify_title の通常参照は未特定。
- I18N-185〜188：名前長さの単位差、失効後の再取得失敗、OAuthポリシー確認エラー、メールボックス選択肢／ラベル取得エラー。Codex報告およびDotが関連コード・既存台帳を確認。Go／JS既存テストの日本語期待値はCodex静的監査で追加変更不要と報告。最新上流・上流Issue／PR重複・実機再現・全到達条件は未確認。Goテスト、製品JS統合テスト、ビルド、CI、ブラウザー・実機操作は未実施。

### P7EF-13＋14 確定検証・監査記録 — PASS

ユーザー指示によりCodexの固定89件独立機能監査（追加承認2件）を引き継いでDotが直接反映・確定。翻訳コミット 273be1265d25f21eccbf74f9ba1ffa618f7044e0（親090f738c）、辞書Blob bf146330bbbac08d3f9d98252d9e9c4173f858d7、進捗Blob 8b902b0a2ef6d87a6a10060b40e055fd136e321e。開始時両ローカル・実リモートHEAD一致、保全stash維持。初回承認表と追加承認を別途期待値として再構成し、承認89訳逐語一致、辞書・進捗変更集合各89キー、全9,039キーのプレースホルダー出現数、原文・訳文SHA-256各7,997件（計15,994件）の独立再計算、対象外・メタデータ・固定JSON・用語集維持、台帳188件の索引・本文見出しID／名称一致・昇順・既存本文維持、正規validate・report・進捗自動テスト・差分チェックPASS。reviewed 7,958、intentional_english 39、translated 0、untranslated 1,033、context_needed 9。レビュー確定7,997／9,039、P7-E/F 491／1,508。初回訳の担当と確定作業の担当は同一のDotであり、独立機能監査はCodexが実施した。Dotは追加指摘・承認値・成果物を検証した。通常参照未特定のverify_title、実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機検証は未実施。

## P7EF-15以降の作業分担改定（2026-12-29）

D04・D05およびEF01〜14で試行したDot初回翻訳とCodex独立機能監査を正式な4工程に再編する。ユーザー承認によりGitHub同期をDotに一本化し、Codexはローカル確定まで、Dotは最終監査・記録後にPushする。EF13＋14はCodexの監査完了後の反映・確定をユーザーの指示によりDotが直接担当した。そこで得られた担当変更の例外を明記した。利用枠・アクセス制限等に備え旧6工程本文はJA_WORKFLOW.md内にそのまま保持し、ユーザー判断で復帰可能とする。承認・独立機能監査・静的検証の品質は維持。改定はEF15から適用し過去実績の工程番号・集計は遡及変更しない。

## P7EF-15＋16 管理API・管理者権限（v0.30.0）

翻訳273be126・調査470095f0。新4工程の初回運用。Dot初回翻訳・ユーザーレビュー・Codex独立機能監査77キー／14グループを完了し、ユーザーが追加変更3件を承認した。ユーザーの指示で確定作業をDotが引き取り、反映・静的検証・ローカルCommit・最終検証・GitHub同期を担当する。Codexは独立監査までで変更・Commit・GitHub通信なし。初回翻訳者と確定検証担当はDotであり、独立機能監査はCodexが担当した。

| 対象 | 初回訳維持 | グループ維持 |
| --- | --- | --- |
| EF15 | 38／42（90.48%） | 4／7（57.14%） |
| EF16 | 35／35（100%） | 7／7（100%） |
| 合同 | 73／77（94.81%） | 11／14（78.57%） |

ユーザー指摘1件（EF15-G02-06「完了するまでお待ちください。」）。Codex独立機能監査後の追加承認3件（EF15-G01-03：影響が全種類とは限らないため「いずれか」、G01-04：新規必須化に既存認証要件強化も含める、G05-03：応答のnext_cursorと要求のcursorを区別）。既訳・意図的英語維持追加0。JSON項目名・指定値・Retry-After・Bearerを維持。最高管理者（Super administrator）は承認済み、後続の役割名と整合を確認する。用語集の変更は今回なし。
- EF15。writeAdminAPIConfirmationの3種類のエラー確認と200人超で承認不可の共用表示。details・fields・accept等のAPI項目はそのまま。確認後は同一要求を再送し、status保存済みの関連サービス適用失敗、旧version競合、Retry-After指定の待機、404不存在・担当範囲外の共用を区別。削除confirmはユーザー名で一般ユーザーの無効状態が条件。個別2要素認証と全体ポリシーによる2段階認証を区別。admin.api.error.two_step 通常生成経路は未特定。
- EF16。authzの権限定義、管理ルート、ナビ・権限一覧を照合。履歴の閲覧・保持期間・管理者操作履歴のエクスポート、ジョブ停止を含む診断権限、管理者・サービスアカウントの管理と閲覧、ポリシーのセキュリティ設定を含む保護グループ所属変更、ユーザーの有効化・無効化・セッション失効・再設定トークン・パスワード変更要求を区別した。
- I18N-132・164に関連経路補足、I18N-189〜191に診断操作権限、ポリシーのセキュリティ権限、2段階認証確認文の対象範囲を登録。EF16承認訳は維持。Codexによる静的監査では既存Go／JSテストの日本語期待値に変更不要。実機・全到達条件・最新上流・上流Issue／PR重複未確認。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機確認は未実施。

### P7EF-15＋16 新工程3・4 確定検証 — PASS

ユーザー指示によりCodexの独立機能監査完了後の反映・確定をDotが引き取った。翻訳コミット 00dfaae4c353f7ae07aacf129427e162359b9595（親273be126）、辞書Blob 878411821e541f0a8dd93cc46751d728ec7e2fea、進捗Blob 4d1464e242d531e98f49badbb064e91f9774cfe7。開始時両ローカル・実リモートHEAD一致、保全stash維持。初回表とユーザー承認・追加承認値から別途期待値を構成し、承認77訳全件逐語一致、辞書・進捗変更集合各77キー、全9,039キーのプレースホルダー出現数、原文・訳文SHA-256各8,074件（計16,148件）の独立再計算、対象外・メタデータ・固定JSON・用語集・現行規範維持、台帳191件の索引・本文見出しID／名称一致・昇順・既存本文維持、正規validate・report・進捗自動テスト・差分チェックPASS。reviewed 8,035、intentional_english 39、translated 0、untranslated 956、context_needed 9。レビュー確定8,074／9,039、P7-E/F 568／1,508。独立機能監査はCodex実施、Dotは承認値・成果物検証とGitHub同期を担当。通常生成経路未特定のadmin.api.error.two_step、実機・全到達条件・最新上流・上流Issue／PR重複は未確認。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機確認は未実施。

## P7EF-17＋18 新工程3（v0.30.0）

ローカル確定・Dot最終監査／Push待ち。Dotが初回翻訳、ユーザーが70訳と用語集8項目を承認、Codexが独立機能監査・反映・静的検証を担当。開始HEADは翻訳00dfaae4、調査0b64bdab。

EF17は31キー・7グループ。新規維持30/30・7/7（各100%）。G07は新規分で集計し、G07-02の文脈保留再レビュー1件は別枠で改訳。EF18は39キー・9グループ。ユーザー指摘でG04-03を「1行のテキストで入力してください。」に変更し、維持38/39（97.44%）・8/9（88.89%）。合同70キー・16グループ、新規維持68/69（98.55%）・15/16（93.75%）。新規の意図的英語維持・独立機能監査による追加改訳は各0件。

EF17では最高管理者・セキュリティ管理者・運用担当者は全体のみ。ユーザー管理者・ヘルプデスク・監査担当者はグループ限定可能。役割名・役割・サービスアカウントを用語集に登録。役割変更はセッションを維持し次の権限判定から反映。最後の最高管理者の保護はI18N-160、限定時の権限差は192を参照。取得失敗は一覧・詳細に加え認証方針、役割、グループ、セッションにも共用するため「管理画面のユーザー情報を読み込めませんでした。」から「管理画面の情報を取得できませんでした。」へ変更（I18N-038）。

EF18ではサービスアカウントの対話サインインと最高管理者の割り当ては不可。管理APIではトークン使用時の役割で権限を判定する。作成後に詳細ページで発行。名前の位置条件はI18N-039、無効時の有効トークン数は193、管理欄の再有効化は194を参照。

別入力の期待値と承認70訳が逐語一致。辞書・進捗の変更集合各70件。全9,039キーの引数出現数と登録原文・訳文SHA-256各8,144件を独立照合。正規validate・report、進捗自動テスト合格。reviewed 8,105、intentional_english 39、translated 0、untranslated 887、context_needed 8。レビュー確定8,144/9,039、EF638/1,508。固定JSON・対象外・進捗メタデータ維持。台帳194件。既存テストの日本語期待値は静的確認のみ。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機・実API操作・GitHub通信は未実施。表示幅、全到達条件、最新上流との重複は未確認。

## P7EF-19 新工程3（v0.30.0）

ローカル確定・Dot最終独立監査／監査記録／Push待ち。開始HEADは翻訳cdaaf955、調査c09646cd。Dot初回翻訳、ユーザー承認、Codex独立機能監査・反映・静的検証。新規維持47/47キー・9/9グループ（各100%）。ユーザー改訳・Codex追加改訳・既訳・保留再レビュー・意図的英語維持は各0件。

発行直後の秘密値表示、コピーと確認操作、MCP共用、個別無効化、アカウント単位の利用停止と再有効化、全トークン削除と履歴保持を区別した。詳細はP7EF_SCOPE.mdのEF19を参照。

I18N-193に削除確認の件数を補足し、無期限と利用条件を195、既に利用不能なトークンの無効化案内を196に登録。原文の説明範囲として承認訳を維持。別入力による47訳の逐語一致、辞書・進捗各47キーの変更、対象外・メタデータ維持、全9,039キーの引数出現数、原文・訳文各8,191件のSHA-256独立再計算、正規validate・report・進捗自動テスト合格。reviewed 8,152、intentional_english 39、translated 0、untranslated 840、context_needed 8。レビュー確定8,191/9,039、EF685/1,508。日本語テスト期待値は静的確認のみ。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機・実API操作・GitHub通信は未実施。

## P7EF-20＋21 新工程3・4 確定（v0.30.0）

固定68キー・15グループ。Dot初回訳、ユーザー指摘3キー（EF20-G01-01・G03-03、EF21-G07-03）、Codex独立機能監査後の追加承認1キー（EF20-G04-05、Profile＝ユーザーアカウント）を反映。初回訳維持64/68（94.12%）、11/15（73.33%）。詳細はP7EF_SCOPE.mdのEF20＋21を参照。正本用語集を維持し、既存確定用語の適用漏れと対訳表への使用箇所・動作概要の併記を次回以降の確認事項とした。Codex独立監査後の確定はDotが実施。

起動時設定、認証モード、接続元許可、DB・診断・同時処理上限、外部サインインとメールボックスOAuth、Gmail確認・Outlook通知・VAPID鍵の適用条件を照合。I18N-197〜203登録。承認68訳逐語一致、辞書・進捗各68件変更、全9,039キー引数出現数、原文・訳文各8,259件ハッシュ、正規validate/report・進捗自動テスト・差分チェック合格。レビュー確定8,259/9,039、EF753/1,508。実機・全到達条件・最新上流・重複は未確認。Goテスト・製品JS統合テスト・ビルド・CI・実機・秘密値取得未実施。

## P7EF-22＋23 新工程3　ネットワークとシステムの状態（v0.30.0）

固定65キー／13グループを独立機能監査し承認訳でreviewed化。新規初回訳維持はEF22 25/28キー・3/6グループ、EF23 34/36キー・6/7グループ（G07は新規分）、合同59/64（92.19%）・9/13（69.23%）。ユーザー指摘5件はEF22-G02-02・G05-04・G06-02、EF23-G01-10・11。新規英語維持・監査による追加改訳なし。旧保留1件は別集計。

admin.ops.retainedは全体のPending＋Failedが個別と同種のTotalになるため旧保留を解除。収集時点の差は残る。「メールの処理」を維持し、名称見直しは最終統合レビュー候補。EF24-G04の人数句は後続で「{count}人」とする前提。台帳I18N-204〜206に直接到達性・暗号化・送信状態の説明差を記録。詳細はP7EF_SCOPE.mdを参照。

承認65訳逐語一致、辞書・進捗各65キーのみ変更。全9,039キーの引数出現数・原文と訳文SHA-256各8,324件を独立照合。validate・report・進捗自動テスト合格。reviewed 8,285、intentional_english 39、translated 0、untranslated 708、context_needed 7。レビュー確定8,324/9,039、EF818/1,508。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機確認は未実施。全到達条件・最新上流・上流Issue／PR重複は未確認。工程4のDot監査・同期待ち。

## P7EF-24＋25 新工程3　システムの状態・診断とサインイン設定（v0.30.0）

固定80キー／18グループを独立機能監査。初回訳維持はEF24 44/45キー・10/11グループ、EF25 33/35キー・5/7グループ、合同77/80（96.25%）・15/18（83.33%）。ユーザー指摘はEF24-G04-03、EF25-G02-05・G03-03。Google・Microsoftは正式ブランド名として英語維持し初回維持に含めた。既訳・旧保留・追加改訳なし。

確認・容量計測・集計の時点と診断の対象を区別。EF23の人数句を確定。Goferへの外部サインインとメールボックス接続を分け、サーバー設定と個人の利用条件を確認。I18N-207〜213に製品側候補を記録。詳細はP7EF_SCOPE.mdを参照。

承認80訳逐語一致、辞書78キー、進捗80キー（reviewed 78・intentional_english 2）。全9,039キーの引数出現数、原文・訳文SHA-256各8,404件の独立照合、validate・report・進捗自動テスト合格。reviewed 8,363、intentional_english 41、translated 0、untranslated 628、context_needed 7。レビュー確定8,404/9,039、EF898/1,508。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機検証・実環境値取得は未実施。全到達条件・最新上流・上流Issue／PR重複未確認。工程4のDot監査・同期待ち。

## P7EF-26＋27 新工程3　ポリシー変更の影響と割り当て（v0.30.0）

固定77キー／14グループを独立機能監査し承認訳で確定。初回維持はEF26 38/42（90.48%）・7/8、EF27 35/35（100%）・6/6、合同73/77（94.81%）・13/14（92.86%）。ユーザー指摘に基づくDot提案はEF26-G02-01〜04の4件。既訳・旧保留・新規英語維持・監査による追加改訳なし。

EF10の人数句を確定し、ポリシーによる処理制限とユーザー操作を区別。正本用語集にロック／ロック解除、未設定、強制適用、割り当て／割り当て解除の4項目を追加。拒否人数・購読数・処理状態・同期間隔・保護対象・優先順位の製品側候補をI18N-214〜219に登録。詳細はP7EF_SCOPE.mdを参照。

承認77訳逐語一致、辞書・進捗各77キーのみ変更。全9,039キーの引数出現数と原文・訳文SHA-256各8,481件を独立照合。validate・report・進捗自動テスト合格。reviewed 8,440、intentional_english 41、translated 0、untranslated 551、context_needed 7。レビュー確定8,481/9,039、EF975/1,508。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機検証は未実施。全到達条件・最新上流・上流Issue／PR重複未確認。工程4のDot監査・同期待ち。

## P7EF-28＋29 新工程3　ポリシーの割り当て・接続経路（v0.30.0）

固定73キー／10グループを承認どおりreviewed。初回維持はEF28が33/34（97.06%）・3/4、EF29が37/39（94.87%）・4/6、合同70/73（95.89%）・7/10（70%）。ユーザー指摘に基づくDot提案はEF28-G02-13、EF29-G02-07・G03-02。追加改訳・既訳・旧context_needed・新規意図的英語維持は各0。

I18N-220〜224を追加。既定の強制適用の説明は219、保存値と実効値の差は133を参照。個人プロキシは禁止中も保存され、本人画面は本人分のみ計数し再許可で再び利用可能。所有者なしの既定経路は既定ポリシーを参照。変更後のreconnectAllAccountsは失敗や早期復帰を通知側で判定できず、再接続成功は保証しない（043関連）。admin.policies.proxies.choose は参照未特定。固定JSON・用語集・既存確定訳は維持。

承認訳逐語一致、辞書・進捗各73キーのみ。全9,039キーの引数出現数、原文・訳文SHA-256各8,554件、validate・report・進捗自動テスト確認。reviewed 8513、intentional_english 41、translated 0、untranslated 478、context_needed 7。確定8554/9039、EF1048/1508。Go・製品JSテストの日本語期待値は静的確認のみ。実リモート通信・製品テスト実行・ビルド・CI・ブラウザー・実機確認なし。工程4のDot最終監査・同期待ち。

## P7EF-30＋31 新工程3・4　許可リスト・接続の例外とサインイン方法（v0.30.0）

固定80キー／15グループ。Dot初回訳、ユーザー指摘10キー（EF30-G08-01・03・06、EF31-G01-07、G04-01・02、G05-02、G06-01・08・09）、Codex独立機能監査後の追加承認3キー（EF31-G02-03、G05-02、G06-03）を反映。G05-02は再修正で二重計上しない。初回維持はEF30 34/37（91.89%）・8/9、EF31 34/43（79.07%）・1/6、合同68/80（85.00%）・9/15（60.00%）。既訳・旧保留・新規英語維持なし。開始HEADは翻訳380689e3、調査5ca0f549。Codexが固定全件の独立機能監査を完了後、ユーザー追加承認を受けDotが確定を引き取った。

許可リスト・例外の空と未設定、Gmail/Outlook指定とサーバー制限、HTTP自動検出・暗号化なし・内部アドレス例外を区別。登録待ちユーザーの利用可能なサインイン方法、パスキー単独許可、既存認証要件強化及び無効化対象を確認。I18N-225〜229を登録。既存の「アカウント」と「アカウント設定」の訳し分けを最終統合レビュー候補に追加。詳細はP7EF_SCOPE.md参照。

承認80訳、辞書・進捗各80キーのみを対象に確定。期待値：reviewed8593、intentional_english41、translated0、untranslated398、context_needed7、レビュー確定8634/9039、EF1128/1508。製品テスト・ビルド・CI・ブラウザー・実機操作は未実施。全到達条件・最新上流・上流Issue／PR重複未確認。確定検証・監査結果はP7EF_SCOPE.md参照。

### P7EF-32＋33 新工程3 独立機能監査・ローカル確定候補

期限更新と絶対期限、接続用アカウントの種類・上限と最短同期間隔を確認。I18N-230・231を登録。reviewed 8656、intentional_english 44、translated 0、untranslated 332、context_needed 7。確定8700/9039、EF1194/1508。詳細はP7EF_SCOPE.md参照。

最終統合レビューでは前回の「アカウント」と「アカウント設定」に加え、「アカウント」単独で主語や対象が曖昧な既存確定訳を横断確認する。Goferユーザーアカウント、メール・カレンダー・アドレス帳の接続先アカウント、外部サインインID、サービスアカウントを機能・画面・参照実装で区別する。単純置換はしない。EF33-G05-02は種類設定の説明内のため「この設定で許可されなくなったアカウント」を維持。対象外辞書は未変更。

### P7EF-34＋35 新工程3 独立機能監査・ローカル確定候補

未翻訳65件をreviewedで登録。初回維持60/65・18/21。購読の更新停止と予定保持、入出力の一時停止と管理者による中止、通知経路、設定のロック、サーバー表示名と接続先の違い、認証要件のリンク連結を確認。購読と翻訳のポリシー確認失敗時の表示をI18N-232・233に記録。reviewed 8721、intentional_english 44、translated 0、untranslated 267、context_needed 7。確定8765/9039、EF1259/1508。実機・全到達条件・最新上流・上流Issue／PR重複未確認。詳細はP7EF_SCOPE.md参照。

### P7EF-36＋37 新工程3・4 独立機能監査・確定

固定76キー／18グループ全reviewed。初回維持65/76（85.53%）・10/18。ユーザー指摘8キーとCodex独立機能監査後の追加承認10キー（重複5、初回に戻った2）を反映。既定ポリシーの強制適用、削除後の実効設定、サインイン方法の制限と登録待ちユーザー、管理者の役割、一覧の表示範囲、アドレス帳同期の集計と接続拒否の範囲を確認。I18N-120・219・227補足、234〜236新規登録。期待値reviewed8797、intentional_english44、translated0、untranslated191、context_needed7、確定8841/9039、EF1335/1508。詳細はP7EF_SCOPE.md参照。

### P7EF-38＋39 新工程3・4 独立機能監査・確定

固定85キー／19グループ（新規84・旧保留1）を全reviewed化。新規初回維持76/84（90.48%）・15/19。ユーザー指摘2とCodex独立機能監査後の追加承認6を反映。履歴保存と削除の順序、ポリシー変更・サービスアカウント操作・権限、概要の失敗集計・セキュリティ変更履歴・リンク範囲、MCP失効と本人確認を確認。D03から移管した security.sessions.revoke_others_confirm の旧保留理由と再判定結果をP7EF_SCOPE.mdに保存して解除。I18N-237〜242新規、132・189・190・193補足。期待reviewed8882、intentional_english44、translated0、untranslated107、context_needed6、確定8926/9039、EF1420/1508。詳細はP7EF_SCOPE.md参照。

### P7EF-40＋41 新工程3・4 独立機能監査・確定

固定88キー／18グループを全reviewed化。初回維持81/88（92.05%）・14/18。ユーザー指摘5キー、追加承認3キー（重複1、最終変更7）。再設定方法の単複、管理者役割、ジョブの再起動時保持・中止条件・一括操作失敗原因を確認。I18N-243〜247新規、120・161・189補足。既存の「リセットトークン」と「再設定トークン」は横断レビュー候補。期待reviewed8970、intentional_english44、translated0、untranslated19、context_needed6、確定9014/9039、EF1508/1508。詳細はP7EF_SCOPE.md参照。

### v0.30.0 別枠25キー 新工程3・4 独立機能監査・確定

固定EF外のv0.30.0移行表（v0.30.0-migration.json、Blob 43b10c3369f4e08158116da7a7b36141e0d9cbae）の追加19件・変更6件。7機能グループ（G01認証要件3、G02プロキシ2、G03セッション・AIアクセス4、G04カレンダー同期2、G05選択操作2、G06外部画像・プライバシー11、G07メールインポート1）。開始HEAD翻訳40849d30、調査06184718。全25件のCodex独立機能監査完了後、追加3訳をユーザー承認しDotが確定。新規初回訳維持17/19（89.47%）・5/7（71.43%）、ユーザー指摘2キー（G06-07、G07-01）。原文変更6キーは別集計（追加承認3キーG02-01、G03-01・02。再レビュー案の維持3/6）。意図的英語維持なし。旧確定訳・旧登録ハッシュ・旧理由を移行表に保全し現行原文・訳文のSHA-256で再登録。移行表及び固定EFは変更しない。

G01：パスキー必須のアカウント、認証アプリ設定タイミングと再設定トークン。G02：プロキシ接続先等の変更で保存済みパスワードを保持する条件を明確化。G03：個別・一括サインアウトに伴う全Web Push購読削除とMCPアクセス失効、AIのみ失効した際の結果通知、パスワード変更時の現在セッション置換を確認。G04：Go・JS同文、読み込めない予定のキャッシュ保持と他予定更新、{events}最大3件の名前と超過件数。G05：メール・連絡先選択メニューの共用。G06：個別メール・差出人許可が全般の自動表示より優先、迷惑メールは全般自動許可の対象外、差出人の外部画像自動表示解除で表示前確認へ戻る。保存済み画像再利用・開封情報の断定を台帳登録。G07：ZIP展開容量の上限超過時に登録翻訳キーが経由されず英文が直接表示される問題を記録。I18N-248〜252新規、158・242補足。英語原文・製品実装は変更しない。

承認25訳を全reviewed化。辞書・進捗変更各25キーのみ、固定EF 1508/1508・英語辞書・用語集・移行表・対象外・既存研究記録維持。期待reviewed8995、intentional_english44、translated0、untranslated0、context_needed0、全9039/9039確定。横断統一レビュー・保留改訳・最新上流追随は後工程。実機・全到達条件・最新上流・上流Issue／PR重複未確認。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機・実データや秘密情報取得は未実施。全件確定宣言は工程4同期確認後。

#### v0.30.0 別枠25キー 確定検証・監査記録 — PASS（Push前）

Codex独立機能監査全25件／7グループ完了。追加3訳はユーザー承認済み。Dotの確定データ検証は承認25訳との逐語一致、辞書・進捗変更各25、対象外・メタデータ・移行表・固定EF保全、旧6件の理由・旧訳・旧ハッシュ保全、全9,039キーのプレースホルダー出現数、登録原文・訳文SHA-256各9,039件（計18,078件）独立再計算、台帳252件の索引・本文見出しID／名称一致・昇順・既存本文保全、正規validate・report・進捗自動テスト・差分チェックPASS。レビュー確定9,039/9,039（reviewed 8,995、intentional_english 44、未翻訳・文脈保留0）。EF1,508/1,508を維持。実機・全到達条件・最新上流・上流Issue／PR重複未確認。両ローカルCommitの差分検証後、開始実リモートとの一致を確認し、非強制atomic Pushする。

### 実機確認保留改訳（v0.30.0、全キー確定後の別枠）

JA_UI_REVIEW.md の20項目を現行辞書・機能と照合。改訳15項目16キー全件についてCodex独立機能監査完了。追加承認UI-JA-001はSPF・DKIM・DMARC・一時エラーへ同一警告が共用されるため送信許可に原因を限定しない。003はDateの未国際化、006は語順固定、020は標準フォルダー名表示の実装問題として区別。004・012は解決済み維持。005の3サービスとDAV専用分岐、009同期の共用、011予定あり・なしと選択エラー、013一覧空状態、014元処理ID維持、015本人確認、016 OIDC、017著作者クレジットの原文維持、018インポート順序、019経過期間による定期確認を確認。I18N-253・254新規、014・072・177補足。旧バッチの初回訳維持率・固定スコープ・既存研究履歴は遡及変更しない。用語集のFreeを「予定なし」へ変更し、エンベロープ送信元（ドメイン警告）とエンベロープ送信者（詳細ラベル）の区別を登録。対象16キーの原文ハッシュ維持、訳文ハッシュ更新。017はintentional_englishへ変更（著作者クレジットを原表記で維持）。期待 reviewed8994、intentional_english45、他0、確定9039/9039。横断統一監査は予備調査のみで未反映。実機再確認、全到達条件、最新上流・上流Issue／PR重複未確認。Goテスト・製品JS統合テスト・ビルド・CI・ブラウザー・実機検証は未実施。

#### 実機確認保留改訳 確定検証・監査記録 — PASS（Push前）

Codex独立機能監査全20項目／16キー完了、UI-JA-001追加承認反映。Dotは承認16訳との逐語比較、現行原文・登録原文ハッシュ不変、辞書・進捗変更各16、intentional_english理由、対象外・固定EF・移行表・既存研究記録保全、用語集のFree・Envelope senderのみ変更、全9,039キーのプレースホルダー出現数・原文訳文SHA-256各9,039件独立再計算、台帳254件の索引と本文ID・名称・昇順、正規validate・report・進捗自動テスト・差分チェックPASS。reviewed 8,994、intentional_english 45、未翻訳・文脈保留0。全6 worktreeのclean・保全stashと実リモート照合後に両ブランチを非強制atomic Pushする。実機再確認・Goテスト・製品JS統合テスト・ビルド・CI・最新上流確認は未実施。

### H01 限定横断監査「アドレス帳／連絡先」— v0.30.0

初回確定後の別枠。翻訳 cb063c4a31f624378cd26f5ad254679ac1408c92、調査 fb9d970d04bbacca444ff6943df9ec35f3eb7076 を起点に、ユーザー承認25キーを独立機能監査。既存用語集のサービス・管理単位と個別データの区別を適用。旧バッチの初回訳維持率・確定履歴は維持。

- ページ・設定・管理（8キー）。contacts.title は layout.templ、contacts.templ、sidebar.templ、外観プレビューで共用。app.js:11060,11457 のページ名・仮見出しと統一。設定ナビ、ペイン、ローカル機能、アカウント単位の同期欄、管理者・所有者の診断ナビと見出しも「アドレス帳」。
- 接続・サービス（12キー）。プロキシ経由の接続先と管理画面の dav 種別を対象とし、個別の利用可否は settings.templ:2197–2208 の通常3サービス／DAV専用分岐に従う。contacts_unused は同期無効かつ設定可能、contacts_unset はそのほかの無効時。同期設定、ウィザードと次工程、再接続の不足項目（account_reconnect.go:61,115 と settings-page.js:3475）を統一。contactProviderLabel の既知4名称は保持し、既定表示だけ変更。同期設定を促す有効化エラーは server_text.go:780 の対応表を確認、直接の発生元は未特定。
- 同期通知（5キー）。app.js:19912–19938 の開始・成功・失敗・応答本文がない場合の終了表示、31766–31770 のアカウント同期要求失敗が対象。一時停止は別表示。個別の Gofer Sync、検索・編集・移動・削除・インポート・履歴、settings.section.contacts.description、UI-JA-009、contacts_on は登録データのため維持。

既存254件に今回の補足を要する新事実なし。I18N-072 の表示条件とサービス名称の変更を区別。Go・JSテストに対象の日本語固定期待値は検出せず。承認25訳は reviewed と原文SHA-256を維持し訳文SHA-256のみ更新。期待値は reviewed 8,994、intentional_english 45、他0、確定9,039/9,039。Go・製品JSテスト、ビルド、CI、ブラウザー・実機確認、上流追随は未実施。

### H01 アドレス帳／連絡先　Dot最終独立監査 — PASS（Push前）

承認25訳の逐語一致、辞書・進捗変更集合各25キー、対象外・メタデータ・固定範囲・移行表・旧実績保全、reviewed・原文ハッシュ維持、全9,039キーのプレースホルダーと原文・訳文SHA-256各9,039件独立再計算、変更ファイル・親HEAD・研究履歴保全、Git差分チェック、全6 worktree clean・C50保全stash維持を確認。Codexの全件独立機能監査・正規validate/report・進捗自動テストはPASS。既存の個別連絡先データ用訳とUI-JA-009、settings.section.contacts.descriptionは維持。通常発生元未特定の有効化エラーは記録のまま。全体確定9,039/9,039（reviewed 8,994、intentional_english 45）。ユーザーの最新方針に従い、今後の横断監査は後から判明した重要な用語・意味の不整合に限定し、3,886件の再レビューや単なる表現統一は行わない。Goテスト・製品JS統合テスト・ビルド・CI・実機確認・最新上流追随は未実施。実リモートの開始HEAD照合後に非強制atomic Push。

### 2026-12-30：日本語化独自テストの除去と以後の検証方針

ユーザーは辞書の訳文を変更するたびに独自テストの期待値を変更・実行する運用を廃止することを指示した。v0.30.0（a0c19c4c95bc8c3ddb18673c87f760eecf528875）と翻訳HEAD 9df01d64を比較した結果、製品実装差分は0。辞書・用語集のほか、言語テスト5ファイル（Handler locale、i18n dates、i18n、views i18n、JS dates）と別件の安定化修正3ファイルだけが差分。言語テスト5ファイルを基準タグと完全一致する内容に戻す。これには日本語化の検証過程で追加したde/pt-brの日時テストも含む。上流の共通テストを削除せず、元の履歴はGitに残す。authoperator/control_test.go、e2e/user_mail_rules_test.go、handler/user_admin_backfill_test.goのテスト安定化修正は維持し、日本語翻訳PRとは分離。

辞書だけの追加や改訳では静的な全キー集合・プレースホルダー出現数・非空・承認訳逐語照合・原文/訳文SHA-256・正規validate/report・差分確認を継続する。製品Go/JSテストは個別工程では起動しない。スクリプト未変更時の進捗自動テスト反復も省略し、スクリプト変更時または統合検証で必要な場合のみ実施する。上流製品テストは最終CIで維持。研究側正本の作業規則・翻訳ガイドライン・上流提出方針を改定し、上流のAGENTS.md・CONTRIBUTING.mdは変更しない。Goferプロジェクト限定であり他プロジェクトには適用しない。

### H02 限定横断監査「サーバー／アカウント」— v0.30.0

開始翻訳HEAD a5739fd57284c1bbac0a5dbe766e45926396fd2e、調査HEAD 3e9ee0c7a21e5918cd02488bcf5ce47d452f7c26。ユーザー承認38キー／6グループのCodex独立機能監査完了。G01 Goferの設定・処理・ネットワーク到達先8、G02 Goferのログ5、G03 メールサーバーの容量・変更取消・共有メールボックス9、G04 アドレス帳の接続先4、G05 アカウント設定への案内10、G06 ユーザーアカウント・外部認証2。G06 admin.user.providers_detail は関連付け済みIDの列挙と現在の認証ポリシーによる使用可否が別であるため、追加承認「Goferへのサインイン用に関連付けられた外部サービスのアカウント」を反映（I18N-119既存、台帳254件維持）。残37訳は監査合格。Goferの設定・処理・保存とネットワーク到達先、接続先メール／DAVサーバー、アカウント設定、Goferユーザーと外部認証IDの区別を用語集に登録。対象外の確定訳・過去実績・固定EF・製品コード・テスト・英語辞書は変更しない。

Dotは承認済み38訳との逐語一致、変更集合各38キー・reviewedと原文ハッシュの維持、全9,039キーのプレースホルダーと原文・訳文SHA-256各9,039件、対象外・メタデータ・固定スコープ・既存履歴を確認。reviewed 8,994、intentional_english 45、他0、確定9,039/9,039。現行の検証限定規定に従い、独自言語テスト・上流共通テスト・進捗自動テスト・ビルド・CI・実機検証は実施しない。正規validate/report、差分チェック後にローカル確定と実リモート照合・非強制atomic Pushを実施する。

### H03 限定横断整理「再設定トークン」— v0.30.0

翻訳 2ea08a881c86b141be484b0ec37b6f7a009e1fa5、調査 f02c39f6a62290f0f11257410168fd980b0e7bb4 を起点に、初回確定とは別枠で承認26キーを独立機能監査。管理者の発行画面・コピー文面と入力欄の呼称を既存用語集の「再設定トークン」に統一。追加改訳なし。

- 認証・履歴・描画エラー6件。次回のパスワード変更要求ではセッションを無効にし、トークンは発行しない。再設定のリクエスト記録と発行を区別。無効時の案内はパスワード・パスキー・外部認証で共用。
- 変更画面・個人利用の復旧案内2件、リクエスト6件、ページタイトル2件。一般ユーザーのリクエストではユーザー名の登録や発行完了を断定せず、管理者による発行とローカル復旧コマンドを区別。
- 一般・共用の引換7件、管理者用3件。internal/admin/users.go の IssueCredentialReset と internal/views/enrollment_redemption.templ の分岐を照合。一般ユーザーは許可された方法で同じ一回限りのトークンを使用。パスキー登録開始は assets/js/passkey-registration.js で入力欄からトークンのみをPOSTし、外部サービスは credential_reset_providers.go で同欄を受け取る。完了案内は方法別。管理者は別の管理者が発行したトークンでパスワードを再設定し、次回の認証アプリ設定とリカバリーコードの生成・保存が必要（I18N-163）。

辞書・進捗は各26件。reviewed と原文SHA-256を保ち訳文SHA-256のみ更新。SMTP統計、繰り返し予定、カード配置、テーマの「リセット」計7件、旧実績、用語集、台帳254件、固定スコープは維持。検証は辞書・進捗の静的照合、正規validate/report、差分チェックに限定。テスト・ビルド・CI・実機確認なし。

### H03 再設定トークン　Dot最終独立監査 — PASS（Push前）

独立機能監査26件PASS、承認訳逐語一致、辞書・進捗変更各26キーのみ、全9,039キーのプレースホルダー・登録原文／訳文SHA-256各9,039件独立照合、対象外・メタデータ・用語集・固定範囲・台帳254件・既存研究記録保全、別機能のリセット7件維持。正規validate/report・差分チェックPASS、reviewed 8,994、intentional_english 45、確定9,039/9,039。全6 worktree clean、保全stash維持。製品コード・テストは変更せず、各種テスト・ビルド・CI・実機確認は未実施。実リモート開始HEAD照合後、両ブランチを非強制atomic Pushする。

### H04 限定横断整理「期間・同期間隔の表記」— v0.30.0

翻訳 f48039201aadecbfd1bc7310455f5a68e4b326b5、調査 3625d3bf776445bcafdec6543242b375decbae96 を起点に、初回確定とは別枠で承認8キーを独立機能監査。追加改訳なし。

- カレンダー4件。assets/js/app.js:16921–16942 で monthly は month に対応。数値欄の横は「ヶ月」、要約は「{count}ヶ月ごと」。単複の両方と入力途中の「…」、開始日・終了条件との連結を確認。抽象的な周期名と月間表示は維持。
- 管理者操作履歴2件。internal/views/admin_audit_activity.templ:84 と admin_activity.templ:124,246 はそれぞれの RetentionDays を共通ダイアログの現在値に使用。管理者操作履歴の単複を、セキュリティ履歴と同じ「日間」に統一。
- 定期確認2件。internal/views/settings.templ:1963 の初期表示と assets/js/settings-page.js:1632 の設定変更時に同じ分数単位で「定期確認（{minutes}分間隔）」を表示。繰り返し・説明文の「ごと」と区別。

用語集の日時・期間・繰り返し・同期間隔の条件と例を更新。カレンダー表示名は既存の4項目を維持。辞書・進捗は各8件、reviewed と原文SHA-256を保って訳文SHA-256のみ更新。旧実績・台帳254件・固定スコープを維持。検証は辞書・進捗の静的照合、正規validate/report、差分チェックに限定。テスト・ビルド・CI・実機確認なし。

### H04 期間・同期間隔の表記　Dot最終独立監査 — PASS（Push前）

独立機能監査8件PASS、承認訳逐語一致、辞書・進捗変更各8キーのみ、全9,039キーのプレースホルダー・登録原文／訳文SHA-256各9,039件独立照合、対象外・メタデータ・固定範囲・台帳254件・既存研究記録保全。用語集の関連6項目の差分が合意どおりであることを確認。正規validate/report・差分チェックPASS、reviewed 8,994、intentional_english 45、確定9,039/9,039。全6 worktree clean、保全stash維持。製品コード・テストは変更せず、各種テスト・ビルド・CI・実機確認は未実施。実リモート開始HEAD照合後、両ブランチを非強制atomic Pushする。

### H05 限定横断整理「再試行してください」— v0.30.0

- 新工程3で承認済み58キーのGo・テンプレート・JSの表示条件と共用先を静的に確認。管理・認証、外観設定、カレンダー、メール、連絡先、同期などの操作エラー後の案内を「再試行してください。」に統一。再送・再実行・再開・続行、処理結果の確認とは区別した。
- app.js の Google Meet／Teams のリンク準備中は同じ下書きの準備状況を再確認する。予定作成の結果が不明な場合は同じ予定の結果を確認し、重複作成を避ける。招待への回答結果が未確認の場合も同期後に開き直す手順を維持した。
- カレンダー検出時の Google／Microsoft の再接続、iCloud の新しいアプリ用パスワードの入力、連絡先の再読み込み、同期の待機など、再試行の前提を維持。既存の I18N-056・081 は台帳で継続管理する。
- 追加改訳候補なし。承認訳58件と対応する訳文SHA-256のみを辞書・進捗に反映し、用語集の外観設定の例と保留記述を更新。reviewed・原文SHA-256・初回実績・確定履歴・固定スコープは維持。

### H05 再試行案内　Dot最終独立監査 — PASS（Push前）

独立機能監査58件PASS、承認訳逐語一致、辞書・進捗変更各58キーのみ、全9,039キーのプレースホルダー・登録原文／訳文SHA-256各9,039件独立照合、対象外・メタデータ・固定範囲・台帳254件・既存研究記録保全。辞書・用語集のお試しください残存0件、用語集の差分は承認どおり。正規validate/report・差分チェックPASS、reviewed 8,994、intentional_english 45、確定9,039/9,039。H01〜H05の限定横断整理155キー完了。次はv0.30.0基準の実機用ビルドと表示確認、用語集整理、上流への完了報告・追随方針の相談。master追随は未実施。全6 worktree clean、保全stash維持。製品コード・テストは変更せず、各種テスト・ビルド・CI・実機確認は未実施。実リモート開始HEAD照合後、両ブランチを非強制atomic Pushする。

### v0.30.0 完成版の実機確認と最終辞書修正

2026-12-30、Actions #17でGo・JS共通テストとDocker公開が成功（同一SHAで失敗ジョブ再実行）。QNAPでv0.30.0-ja.3f7035682727の起動を確認。ユーザーがパーソナルモードの日常利用範囲を確認し、一通り問題なしと報告。管理画面は未確認。UI-JA-021のcontacts.field.emptyを「空」から「なし」に承認・反映し、reviewed／原文SHA-256を維持し訳文SHA-256のみ更新。変更後の再ビルド・実機確認は未実施。I18N-177の描画経路特定・再現記録、I18N-255のフィルター参照キー共用問題を登録。製品コード・共通Yes／No訳は維持。全9,039キー確定を維持。提出用用語集の候補はGLOSSARY-ja-upstream.md（詳細正本は変更せず保存）。

## 本家統合後の現行進捗正本への移行（2027-01-01）

PR #317提出時の確定済み9,411キー（upstream-edeb556bの候補辞書・進捗）を基準に、本家v0.31.0（82aa6e03d1adf0c69d88e3acf21da594837f9f4e）の英日辞書に移行。9,397キーの確定状態・両ハッシュを保持し、承認済み55追加・1変更をreviewedとして登録、13廃止を現行進捗から除外した。全9,453キー中reviewed 9,406、intentional_english 47。詳細は [v0.31.0差分確認記録](releases/v0.31.0.md) を参照。旧v0.30.0進捗、M01〜M06確定履歴、実績、辞書および用語集はGit履歴上に保全。既存ファイルを移動・削除しない。

以降は正式版の英日辞書差分だけを確認し、承認後に同一のtranslation-progress.jsonを更新する。タグ参照の読み取り専用validate/reportを使用し、製品ブランチの切替や辞書複製は行わない。運用手順は [JA_WORKFLOW.md](JA_WORKFLOW.md#本家統合後の正式版保守2027-01-01以降) を参照。
