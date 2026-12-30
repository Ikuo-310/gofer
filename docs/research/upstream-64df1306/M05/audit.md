# M05 工程3 独立機能監査

master 64df13065af1ab2a52bf356ec4a87dd964677e12、調査親 4ac0e71490b82d502f21c429e48d1c9d042a2e83。scope.json、migration.json、初回 proposal.json・review.md と承認 approved.json（77ab012448bc5dcd2f32ae89ae96dc8b37e94d55）を照合。全69件新規。追加改訳不要。工程4待ち。

初回維持68/69（98.55%）、G01・G03の2/3組（66.67%）。ユーザー承認変更は G02-01 のみ。英語維持の追加なし。

## 全件の実装照合

- G01 管理画面19件。internal/views/admin_search.go:74–115,152–227 と internal/handler/admin_search.go:15–73。ユーザー・グループ・管理者・ロール・サービスアカウント、ポリシー、サインイン、ネットワーク3項目、履歴・保持設定、稼働状況・保存領域、ジョブ・構成・アバターを確認。branding はサーバー名とサインインメッセージ、max_accounts はメールアカウント数上限のポリシーに対応。ナビゲーション権限に加え保持設定は ActivityRetention、構成情報は DiagnosticsRead、既定ポリシーの項目は PoliciesRead と公開対象の判定を通す。管理者自身のアカウントは一般設定のセキュリティ項目の一部を共用する。
- G02 表示6件。assets/js/settings-search.js:115–125,160–220,339–354。応答失敗・リダイレクト時は失敗した取得結果を破棄し、次の入力で再取得する。G02-01「検索できませんでした。再度入力してください。」は再試行操作と一致。0件は none、正数は goferTn が地域書式の count を渡す（assets/js/i18n.js:38–44）。one/other は同訳。internal/views/settings_search.templ:21–53 で検索欄のプレースホルダー、入力欄と一覧のアクセシブル名、クリアボタンのアクセシブル名を確認。クリア後は入力欄に戻る。
- G03 設定44件。internal/views/settings_search.go:63–210,227–254 の words 指定から anchor 優先、なければ section を採用しハイフンを下線に変換。アカウント・同期・ルール・処理・診断・連絡先・外観・地域・作成と表示・セキュリティ・詳細・移行・情報の参照先を照合。internal/handler/handler.go:4248–4265 と各 shown 条件でサインイン有効性、所有者、プロキシ許可、フォント、会議設定などを反映。認証アプリ、セッション、メール保護、移行、会議、AI、同期、外観、地域などは管理ポリシーでも共用。AIアクセス（MCP）はタイトルで AI を検索可能。表示スタイル3種は用語集 L673–676 の日本語名と一致。

## 別名と検索条件

両画面の参照集合と承認別名63件が一致。全件で半角カンマと空白を確認。internal/views/settings_search.templ:85–91 は別名・説明をデータ属性に格納し、タイトルと所在を表示。assets/js/settings-search.js:28–84,204–214 は入力をNFD分解し一部の結合記号を除いて小文字化、空白で分割して全語一致を要求する。別名はカンマで配列化せず、文字・数字・下線以外の直後も語頭として扱う。漢字で始まる語は途中でも一致。タイトルは非漢字の途中一致も許す。順位はタイトル先頭、タイトル語頭、別名、タイトル途中、所在、説明の順に各語を採点する。別名追加は行わない。

## master 固有の製品側候補

かな・英字で始まる語は別名中の複合語の途中から一致しない。例として「リバースプロキシ」だけでは「プロキシ」に一致しない。他の検索対象で一致する可能性はある。検索仕様上の留意点で、今回の追加改訳・旧台帳への登録は不要。権限を越える表示や誤誘導を示す新たな問題は今回の静的照合では確認していない。

## 静的検証

validate.cjs、git diff --check 合格。9,387件の両SHA・引数と固定354件を照合。親に承認訳・reviewed・訳文SHAだけを反映した期待値と全体一致。辞書・進捗各69件、対象外9,318件・原文SHA・メタデータ不変。reviewed 9,340、intentional_english 47、確定9,387/9,387、untranslated・translated・context_needed は各0、master差分354/354。製品テスト、ビルド、CI、実機、外部通信は未実施。

## 規範参照（Blob・全文取得範囲）

- 両 AGENTS.md 6c3f14621caef1de88d7c1c9fe124082034622dc L1–5
- Gofer-upstream/CONTRIBUTING.md 778478856c0c43a16fc557b755366b78d6301630 L1–191
- Gofer-research/CONTRIBUTING.md 909e957c6625f83da9541c0f3df5503f62ef764e L1–187
- docs/research/JA_WORKFLOW.md 8579c686333588c899cab2d207f7925390a205f4 L1–232（現行工程 L7–65）
- docs/research/JA_TRANSLATION_GUIDELINES.md 14e97f7947372003253b7b24bf9bddefa1455933 L1–283（機能・エラー・承認 L83–256）
- Gofer/internal/i18n/GLOSSARY-ja.md 54be2d0fefa1fe93c1cbd7a518492d924d788bcf L1–1036（表示・設定 L649–724、認証・管理 L725–1036）

## 工程4 Dot独立監査 — PASS

2026-12-30、ユーザー承認69訳（G02-01の1変更）を会話の確定値から再構成して承認JSON・固定scope・候補辞書へ逐語照合。辞書・進捗各69キー、対象外9,318キー、変更6ファイル、全9,387原文／訳文SHA・プレースホルダー、旧9,033確定訳、固定354キー全バッチ承認訳、旧進捗・C50 stashを確認。検索語データ属性、検索語頭・漢字部分一致、失敗案内と一致なしの区別を実装で再確認。validate.cjs・Git差分チェックPASS。reviewed 9,340、intentional_english 47、確定9,387／9,387、master差分354/354。全7 worktree clean、旧翻訳・PR専用master無変更。研究ブランチのみ同期。製品自動テスト・ビルド・Actions・実機確認なし。PR提出準備は別工程。
