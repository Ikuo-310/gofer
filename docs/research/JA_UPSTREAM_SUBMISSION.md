# Gofer日本語翻訳の上流提出方針

調査日：2026-12-02。参照した上流 `master` のHEADは [`61fe76efd4211de5dae39a1b9a7ae7f74c654ff8`](https://github.com/cristianadrielbraun/gofer/commit/61fe76efd4211de5dae39a1b9a7ae7f74c654ff8)。[CONTRIBUTING.md](https://github.com/cristianadrielbraun/gofer/blob/61fe76efd4211de5dae39a1b9a7ae7f74c654ff8/CONTRIBUTING.md)、[AGENTS.md](https://github.com/cristianadrielbraun/gofer/blob/61fe76efd4211de5dae39a1b9a7ae7f74c654ff8/AGENTS.md)、コミット固定のファイルツリー、Issue・PRおよび実差分を参照した。上流は変化するため、提出時に最新の規定・実装・開発者の指示を再確認する。

## 上流の公式貢献規定

以下は上記コミット時点の公式文書の要約であり、本プロジェクト独自の運用条件とは区別する。

- バグ修正より大きな変更は、内容を示すIssueで事前相談する。規定は受け入れ可能性を先に尋ねる趣旨であり、すべての個人Forkでの作業開始に一律の事前承諾が必須だとは記載していない。日本語版では下記の独自方針に従い、上流PR提出前に受け入れ意思を確認する。
- PRは1件1変更。修正・機能・文書更新を混ぜず、無関係なリファクタリングを含めない。ブランチは `master` に追随し、生成済みtemplの衝突は手修正せず再生成する。公式文書はForkの利用を一律に必須とはしていない。Issue #92では開発者が翻訳協力者にForkからのPRを提案した。
- コミット題名は利用者にとっての変更を表す英語の命令文、接頭辞・末尾ピリオドなし。本文に問題と変更後の挙動を記し、およそ72文字で折り返す。PR説明は変更内容・理由、関連Issue、実施テストを記載し、スキーマ・設定・環境変数・既定動作の変更があれば明示する。
- UI変更には前後のスクリーンショット、少なくともExpressとスマートフォン幅を含める。3スタイル、ライト／ダーク、電話幅および各アカウント種別への適合を確認し、対応できない部分は説明する。
- 変更が到達し得る各Goパッケージのテストをpush前に実行し、広範な変更には `go test ./...` を実行する。JSの挙動変更には `scripts/test-*.cjs` を追加・更新する。修正には修正前に失敗するテスト、機能には判断処理のテストを用いる。テストは架空データを使い、実メールサーバーへ接続・送信しない。PRに実行したテストを記載する。Dockerビルドを常に必須とする明文は確認していない。
- AI利用自体は禁止されていない。AIエージェントにもCONTRIBUTINGを読ませて従わせる。AIをコミットの共同著者にせず、生成ツールの記載をコミットやPR説明に加えない。AGENTS.mdはCONTRIBUTINGの参照・遵守と、従えない規則がある場合の説明を求める。
- 利用者向け文字列はGo／templでは `i18n.T`、JSでは `goferT` を経由し、新規キーは全言語辞書に追加し、主要用語は `GLOSSARY-*.md` に従う。現行規定は列挙する辞書が4言語だが、実際のツリーには後述の6言語がある。提出時は実ファイルとテストを再照合する。翻訳できない言語があってもキーを省略せずPRで説明する。
- `*_templ.go` は対応する `.templ` と同時に、`go.mod` のtemplバージョンで生成してLFで提出する。変更対象の言語登録、日付、メールやテストの具体的な差分は最新実装に依存し、公式文書は言語追加時の固定ファイル一覧を定めていない。

## Issue #92と中国語PRの経緯

[Issue #92](https://github.com/cristianadrielbraun/gofer/issues/92) は2026-11-06に `h88782481` が簡体字中国語のUI、辞書、日付・数値、用語集、README、セットアップガイドを要望した。READMEとガイドはこのIssueで個別に求められたもので、言語追加全般の必須条件を示すものではない。

1. [開発者の回答](https://github.com/cristianadrielbraun/gofer/issues/92#issuecomment-6679845837) は、自分で確認できない大規模なAI実装に不安があり、中国語を理解しないため品質を十分に判断できないと説明した。原文の一部：**“I'm not comfortable leaving such a big implementation in hands of AI”**（「そのような大きな実装をAIに任せることには不安があります」）。開発者は、翻訳協力者がForkして翻訳を追加し、訳が意味をなすか確認したうえでPRを提出することを歓迎した。これはAIの全面禁止ではない。
2. [提案者の回答](https://github.com/cristianadrielbraun/gofer/issues/92#issuecomment-6679875425)：**“Okay, I will try to go PR”**（「分かりました、PRを出してみます」）。
3. [開発者の再回答](https://github.com/cristianadrielbraun/gofer/issues/92#issuecomment-6680294104) はIssueを閉じてPRを待つと述べた。原文の一部：**“I'll wait for that PR!”**（「そのPRを待っています」）。Issueは同日クローズされた。
4. [PR #95](https://github.com/cristianadrielbraun/gofer/pull/95) は同じ `h88782481` が自身のForkから提出し、2026-11-07にマージされた。PRのマージコミットSHAは [`d750fb92e6c2a462e67d58eafa9805784c058b80`](https://github.com/cristianadrielbraun/gofer/commit/d750fb92e6c2a462e67d58eafa9805784c058b80)。Gitのコミット作者は `Baimo`、コミッターは `GitHub` と記録され、PRの提出者はGitHub上で `h88782481` と表示されている。[PR上の開発者コメント](https://github.com/cristianadrielbraun/gofer/pull/95#issuecomment-6707403404) は返信・転送件名の変更を確認すると述べている。IssueとPRは同じ提案者・主題でつながり、コミットメッセージとPRのマージSHAが #95 を示すが、Issueを閉じた時点でPR番号が指定されていたわけではない。

これは中国語の協力を歓迎した先例であり、日本語PRの採用や提出方法の保証ではない。

## 中国語対応コミットの25ファイル

以下は指定コミットの実差分であり、日本語版にも同一の変更が必要という意味ではない。

| ファイル | 当時の主な変更目的 |
| --- | --- |
| `README.md` | 中国語READMEへのリンクと対応言語の表示 |
| `README.zh-CN.md` | 中国語READMEの追加 |
| `assets/js/app.js` | 中国語の返信・転送件名接頭辞を認識し、二重接頭辞を防ぐ |
| `assets/js/i18n.js` | 年月日・時刻・日付範囲のロケール書式 |
| `assets/js/settings-page.js` | 再接続案内のリスト結合を翻訳可能にする |
| `docs/setup.md` | 中国語セットアップガイドへのリンク |
| `docs/setup.zh-CN.md` | 中国語セットアップガイドの追加 |
| `internal/handler/handler.go` | 元の件名を正規化して返信のスレッドヘッダーを判定 |
| `internal/i18n/GLOSSARY-zh-cn.md` | 中国語用語集の追加 |
| `internal/i18n/dates.go` | Go側の年月日・12時間表記・日付範囲 |
| `internal/i18n/dates_test.go` | 日付・時刻書式のGoテスト |
| `internal/i18n/i18n_test.go` | 中国語ロケールと辞書のテスト |
| `internal/i18n/locales/en.json` | 共通化した新規キーを英語へ追加 |
| `internal/i18n/locales/es.json` | 同じ新規キーをスペイン語へ追加 |
| `internal/i18n/locales/pt-br.json` | 同じ新規キーをブラジルポルトガル語へ追加 |
| `internal/i18n/locales/zh-cn.json` | 簡体字中国語辞書の追加 |
| `internal/mail/message/subject_prefix_test.go` | 中国語件名接頭辞のGoテスト |
| `internal/mail/message/threading.go` | 中国語の返信・転送接頭辞の正規化 |
| `internal/views/i18n_test.go` | 言語別の表示・リスト結合のGoテスト |
| `internal/views/mail_to_account.templ` | 宛先アカウント一覧の区切りをローカライズ |
| `internal/views/mail_to_account_templ.go` | templから生成した対応コード |
| `internal/views/settings_labels.go` | リストの区切りを言語別メッセージで結合 |
| `scripts/test-compose-quote-language.cjs` | 返信・転送など作成画面の言語関連テスト |
| `scripts/test-i18n-dates.cjs` | JS日付・時刻書式のテスト |
| `scripts/test-reconnect-note-language.cjs` | 再接続案内のリスト結合テスト |

**応用できる点**：辞書・用語集、GoとJS両方の日付書式、言語別リスト結合、利用者に見える文言の翻訳、対象に合うテストは提出時の検討材料となる。**日本語固有の確認**：自然な日付・時刻、助数詞・複数形、引用・返信・転送、フォントと表示幅、メール件名の相互運用は日本語に合わせて判断する。中国語の接頭辞処理を日本語へ機械的に流用しない。**上流で既に利用できる仕組み**：調査時HEADでは `locales/*.json` の埋め込み・列挙、年月日形式のGo／JS処理、中国語接頭辞とリスト結合が存在する。現在の日本語Forkの実装、最新上流との差分、既存テストを提出直前に照合する。言語選択・ロケール登録は差分と現在の仕組みを確認して決め、25ファイルを提出対象として固定しない。

## 各言語のREADMEとセットアップガイド

調査時HEADの[Gitツリー](https://api.github.com/repos/cristianadrielbraun/gofer/git/trees/61fe76efd4211de5dae39a1b9a7ae7f74c654ff8?recursive=1)（再帰一覧、truncated=false）ではUI辞書は英語 `en`、ドイツ語 `de`、スペイン語 `es`、ブラジルポルトガル語 `pt-br`、ルーマニア語 `ro`、簡体字中国語 `zh-cn` の6種類。ルートのREADMEは `README.md` と `README.zh-CN.md`、`docs/` のセットアップガイドは `setup.md` と `setup.zh-CN.md` のみである。[英語README](https://github.com/cristianadrielbraun/gofer/blob/61fe76efd4211de5dae39a1b9a7ae7f74c654ff8/README.md) と[英語ガイド](https://github.com/cristianadrielbraun/gofer/blob/61fe76efd4211de5dae39a1b9a7ae7f74c654ff8/docs/setup.md) の言語切替も英語・簡体字中国語を示す。他のUI対応言語について同名の翻訳版は存在しない。READMEの対応言語列挙やCONTRIBUTINGの辞書列挙が実ツリーの全言語と一致しない点にも注意する。

**日本語プロジェクトの確定方針**：日本語版READMEは作成せず、日本語版セットアップガイドも現時点の対象としない。GoferのUIと関連する利用者向け文言を優先する。既存の英語READMEへの日本語対応表示など、言語追加に伴う必要最小限の文書変更は提出時に検討する。開発者から日本語版文書を求められた場合は再検討する。

## 日本語プロジェクト独自の品質管理

日本語ネイティブのユーザーが訳文を判断し、Codexの初回翻訳、ユーザーとChatGPTのレビュー、Codexによる固定対象全体の独立翻訳再レビュー、ユーザーとChatGPTの最終レビューを行う。機能・用途を必要な範囲で確認し、正本用語集と翻訳ガイドラインで表記を統一する。進捗はキー単位で管理し、原文・訳文ハッシュで確定後の変更を検出する。初回翻訳維持率は変更履歴の指標であり品質の正答率ではない。CI統合検証、Dockerビルド、実機確認を計画し、未実施の検証を実施済みと主張しない。これらは開発者の確認可能性への懸念に対応する本プロジェクト独自の管理であり、ハッシュ・維持率等を上流が要求したわけではない。

## 提出工程と境界（プロジェクト方針）

翻訳完成をIssue提出の前提としない。基準はGofer v0.26.0。計画済みの段階的な実機確認はIssueの時期と独立に進める。

1. 個人利用向け日本語翻訳を継続する。
2. v0.26.0より後の正式リリースを確認する。
3. 既にユーザーが報告したIssueへの対応状況を確認する。
4. 日本語翻訳の進捗と品質管理を説明する英語Issueの提出を検討し、提出する。未完成であれば明示する。
5. 開発者の受け入れ意思・追加指示と希望する提出方法を確認する。
6. Issue提出後も翻訳を継続し、完成させる。
7. 計画済みの統合検証・Dockerビルド・実機確認を実施する。
8. 最新上流に追随し、新規・変更・削除キーと日本語固有の対応を再確認して、提出に必要な差分のみ整理する。
9. 最新の公式規定と開発者の指示に従って最終検証する。
10. 開発者の承諾を前提に、Issueと関連付けたPRを提出する。

Issueには、Goferを個人利用し、日本語対応を目的としたForkで翻訳が進行中であること、提出時点の進捗、日本語ネイティブによるレビュー、複数段階の品質管理、正本用語集、実施済みと予定の統合・実機検証、完成後の提供意思を説明する。未実施のテストを完了済みと記さない。Issueでの受け入れ意思確認と、完成後のPR提出は別工程。今回はIssue・PRを作成しない。

| ブランチ | 役割 |
| --- | --- |
| `i18n/japanese` | 日本語翻訳・日本語対応実装 |
| `research/ja-localization` | 調査・翻訳品質管理・進捗 |
| `ci/ja-build` | 独自CI・Dockerビルド |

調査文書、進捗JSON、独自CI、個人運用設定は原則として上流提出対象外。最新上流を基準に必要な変更を抽出し、翻訳ブランチをそのままPRにすることは前提としない。上流採用の可否にかかわらず個人利用版の開発・運用を継続できる構成を維持する。

## 提出直前の再確認

- 最新のCONTRIBUTING.md・AGENTS.md、言語追加実装、開発者の承諾・追加指示。
- 辞書キー・プレースホルダーの完全性、日本語固有の機能、上流の追加・変更・削除キー。
- 実施したテストと実機確認、UIの前後画像・Express・スマートフォン幅。
- README・セットアップガイドの提出範囲、PRの変更ファイル集合、英語コミットメッセージの規定。

上流の規定と実装は変更され得る。上記の調査時点の内容を提出時に無条件で適用しない。
