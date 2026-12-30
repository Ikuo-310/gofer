# Gofer 日本語化 PR専用 master 差分移行

基準：64df13065af1ab2a52bf356ec4a87dd964677e12（同期済みFork master、Issue #315の回答時点）
旧翻訳：bc793558b86f38a9fd78d18fb038359f3df05c9c（v0.30.0完成版）
旧調査：a85db73fb96a27435860e4528d9e7896c56c5846

PR専用worktree：I:/code/Gofer-upstream（i18n/japanese-upstream）。本ファイル群は調査ブランチ内だけに保存し、製品worktreeには完成まで仮訳辞書を投入しない。既存v0.30.0辞書・進捗・規範文書・台帳・C50 stash は保全。

## 差分

- 英語辞書 9,039 → 9,387。追加352、削除4、原文変更2、原文不変9,033。
- 不変キーの旧訳・status・両SHAを完全維持。旧reviewedとintentional_englishのみ。追加は暫定英語・untranslated、変更は暫定英語・context_needed、旧訳・旧原文・旧ハッシュはmigration.jsonおよびscope.jsonに保持。
- 既存のtranslation-progress.cjsは正式タグ専用のため改変せず、新しいsource.commit基準の独立静的検証を用いる。タグ偽造・製品テスト追加はしない。
- 2026-12-30 #315で作者はmaster追随、ja.json、簡易GLOSSARY-ja.md、READMEの日本語対応言語追加を希望。PR後の新規キーは作者が補う。PRの前にこの固定スナップショットとの差分のみを監査。
- PR専用worktreeに最終確定辞書・簡易用語集・README.md／README.zh-CN.mdの言語の記述のみ反映。README日本語版新規作成・製品コード・独自CI・調査書・追加テストは対象外。

## 固定バッチ

| バッチ | 内容 | キー | グループ |
|---|---|---:|---:|
| M01 | 管理者：メールサーバーによるサインイン設定 | 76 | 12 |
| M02 | 管理者：招待・ユーザーのメール認証 | 72 | 9 |
| M03 | 本人のメール認証・セキュリティとAIトークン | 53 | 5 |
| M04 | オンライン会議・メール作成マクロ・表示設定 | 84 | 10 |
| M05 | 設定・管理画面の検索 | 69 | 3 |

合計354キー。各キーID・原文・原文変更情報はscope.json。既存の4工程を適用し、初回訳・承認・Codex独立監査・確定・静的確認の記録をこのディレクトリに限定する。
設定検索語は実装の検索対象・区切り・正規化を確認してから訳す。

## 参照と検証

旧翻訳正本 internal/i18n/GLOSSARY-ja.md と旧研究のJA_WORKFLOW.md、JA_TRANSLATION_GUIDELINES.mdを参照。簡易提出用用語集は docs/research/GLOSSARY-ja-upstream.md をベースにする。
すべての旧9,039キーの原文と訳文ハッシュ、プレースホルダーを独立照合。移行時全9,387キーの引数一致・重複なし・空値なしを確認。
PR最終段階で作者指定の共通 go test ./internal/i18n を別の適切な環境で検討。今回テスト・CI・ビルド・Push・PR提出は未実施。

既存7言語の辞書すべてに language.name.ja が既に存在する。i18n.go は locales/*.json を埋め込み、ディレクトリを列挙する。作者指定どおり他言語辞書への追加・製品コード修正は行わない。READMEは英語版と簡体字中国語版の既存の対応言語列挙（各2箇所）だけを更新する予定。

静的検証：node docs/research/upstream-64df1306/validate.cjs （Gofer-researchから）。移行時は全9,387キーPASS、reviewed 8,988／intentional_english 45／untranslated 352／context_needed 2。旧9,039キーの完全照合と不変9,033キーの逐語・ハッシュ・状態一致を確認済み。
