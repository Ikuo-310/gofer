# 国際化実装上の問題管理台帳

基準：翻訳HEAD `58ed79ca8c876bc59d488519d93af4a871c578c9`、調査HEAD `92e257b97118532561af015c9d6b19ad4ff9b3b5`、製品基準 v0.26.0 `e7c193c3a5cb9b0c00a00d638c3e520c235a4491`。実装位置は翻訳HEADでの静的調査に基づく。過去資料の結果は当時のものであり、最新上流での再現・未修正を保証しない。以下のIssue・PRはいずれも本台帳のためには未提出で、既存上流Issue・PRとの重複調査も未実施。修正候補は未実施で、外部由来の自由文の機械翻訳を前提としない。

固定IDは再利用せず、統合時は旧IDと統合先を残す。最新上流への追随時には各項目の実装と再現条件を再確認し、修正済み・未解決・再現不能を根拠付きで再判定する。翻訳品質の問題や単なる未翻訳キーとは区別する。

| ID | 問題 | 確認状況 |
| --- | --- | --- |
| I18N-001 | メール作成ラベルの折り返し | 日本語・中国語でユーザー実機確認、その他の現行言語は確認条件下で発生なし |
| I18N-002 | 添付アップロードの英語エラー判定 | 静的・関数単位確認、実機表示未確認 |
| I18N-003 | 送信状態APIのエラー未翻訳 | 静的確認、実表示未確認 |
| I18N-004 | OAuth再接続案内の動的英語 | 静的確認、実機未確認 |
| I18N-005 | メールサイズ超過の動的英語 | 静的確認、実機未確認 |
| I18N-006 | 未知のフォルダー役割識別子 | 静的確認、通常経路の発生未確認 |
| I18N-007 | 差出人検証の英語文字列依存 | 静的な回帰候補、実動作未確認 |
| I18N-008 | 同期画面のrepair文字列依存 | 条件・翻訳経路を要調査 |
| I18N-009 | フォルダー割り当てエラーの原因混在 | 静的確認、実機未確認 |
| I18N-010 | 管理履歴ページ送りの共通キー | 静的確認、読み上げ未確認 |
| I18N-011 | 詳細検索のCC／BCC固定文字列 | 静的確認、対応要否未決定 |
| I18N-012 | CRLF環境のJSテスト関数抽出 | テスト環境問題、製品動作とは別 |
| I18N-013 | 本文翻訳の文書表示でエラーが翻訳を経由しない | Codex静的調査・ChatGPT独立コード確認済み、実機未確認 |
| I18N-014 | メールボックス容量表示の語順固定 | 静的確認、実装改善・実機確認は未実施 |
| I18N-015 | アカウント接続テスト結果の未翻訳メッセージ | Codex静的調査・ChatGPT独立コード確認済み、実機表示・全影響範囲は未確認 |
| I18N-016 | 連絡先の一括ゴミ箱移動の個別失敗理由が未翻訳 | Codex静的調査・ChatGPT独立コード確認済み、実機表示・全影響範囲は未確認 |
| I18N-017 | 同期対象のカレンダーの選択保存時に成功メッセージが翻訳されない | Codex静的調査・ChatGPT独立コード確認済み、実機再現・全影響範囲は未確認 |
| I18N-018 | 予定への返信操作失敗時の状態変更メッセージが未翻訳 | Codex静的調査・ChatGPT独立コード確認済み、実機表示・全影響範囲は未確認 |
| I18N-019 | 招待通知の送信再試行時のメッセージが翻訳されない | Codex静的調査・ChatGPT独立コード確認済み、実機再現・全影響範囲は未確認 |
| I18N-020 | メール詳細のカレンダーカードに表示される参加者の回答状態が翻訳されない | Codex静的調査・ChatGPT独立コード確認済み、実機表示・全影響範囲は未確認 |
| I18N-021 | 移動結果未確認時にも未移動を断定する見出し | Codex静的調査・ChatGPT独立コード確認済み、実機・全影響範囲未確認 |
| I18N-022 | 削除結果未確認時にも失敗を断定する見出し | Codex静的調査・ChatGPT独立コード確認済み、実機・全影響範囲未確認 |
| I18N-023 | Meeting availabilityの英語原文が処理対象を明確に表していない | Codex静的調査・ChatGPT独立コード確認済み、実機・全影響範囲未確認 |
| I18N-024 | 委任会議メッセージとグループ所属を含む表示条件の不一致 | 静的調査・独立コード確認済み、実機・全影響範囲未確認 |
| I18N-025 | 繰り返し予定編集の通常到達しないと考えられる分岐 | 静的調査・独立コード確認済み、実機・全影響範囲未確認 |
| I18N-026 | 参加者の表示名長超過時にもメールアドレスの修正を求める | 静的調査・独立コード確認済み、実機・全影響範囲未確認 |
| I18N-027 | 再試行開始が保証されない段階で実行中と表示 | 静的調査・独立コード確認済み、実機・全影響範囲未確認 |
| I18N-028 | 操作件数と一覧項目数の不一致 | 静的調査・独立コード確認済み、実機・全影響範囲未確認 |
| I18N-029 | 同期中止要求のHTTPエラーと結果未確認時の表示 | 静的調査・独立コード確認済み、実機・全影響範囲未確認 |
| I18N-030 | 同期スキップ理由と状態・結果表示の不一致 | 静的調査・独立コード確認済み、実機・全影響範囲未確認 |
| I18N-031 | JMAP利用時のCardDAV固有エラー表示 | 静的経路・独立コード確認済み、実機未確認 |
| I18N-032 | テスト通知前の設定保存失敗と送信失敗の見出し共用 | 静的経路・独立コード確認済み、実機未確認 |
| I18N-033 | セキュリティの履歴・セッション履歴取得・描画失敗時のエラー表示 | Codex静的調査・ChatGPT独立コード確認済み、実機未確認 |
| I18N-034 | メールのコピー・移動における中止要求の異常応答処理 | 静的調査・独立コード確認済み、実機未確認 |
| I18N-035 | メールインポート元名称の翻訳適用漏れ | 静的調査・独立コード確認済み、実機未確認 |
| I18N-036 | メールエクスポート開始画面のアカウント一覧取得エラーにおける翻訳キーの不一致 | 静的調査・独立コード確認済み、実機未確認 |
| I18N-037 | グループ説明の入力検証エラーと表示文言の不一致 | 静的調査・独立コード確認済み、実機未確認 |
| I18N-038 | 管理画面の複数の取得処理におけるエラーキーの共用 | 静的調査・独立コード確認済み、実機未確認 |
| I18N-039 | ユーザー名入力案内の制約記載漏れ | 静的調査・独立コード確認済み、実機未確認 |
| I18N-040 | 認証アプリ未登録者の集計範囲と表示文言の不一致 | 静的調査・独立コード確認済み、実機未確認 |
| I18N-041 | 許可リスト適用除外者と検査結果の表示範囲 | 静的調査・独立コード確認済み、実機未確認 |
| I18N-042 | セキュリティ例外取得エラーの共用 | 静的調査・独立コード確認済み、実機未確認 |
| I18N-043 | プロキシ削除後の再接続処理と通知内容の整合性 | 静的調査・独立コード確認済み、実機未確認 |
| I18N-044 | 履歴の保存設定取得エラーの共用 | 静的調査・独立コード確認済み、実機未確認 |

## I18N-001 メール作成画面のCJKラベル折り返し

- **発見・分類**：P7B-01後のユーザー実機確認／多言語レイアウト。日本語の「差出人」が「差出」「人」に折り返され、現行対応言語を切り替えたユーザー実機確認で中国語も同様に発生した。その他の現行対応言語はユーザーが確認した条件では発生せず、該当ラベルはラテン文字4文字以下に収まっていた。正式対応済みの中国語でも発生するため、日本語固有ではない多言語レイアウトの改善候補とする。Codexによる独立再現・計算済みCSSの測定は未実施。確認した端末幅・スタイル・倍率等の詳細は未記録であり、未確認条件での発生有無は断定しない。
- **箇所・条件・原文**：`internal/views/compose.templ` の `ComposeDialog` 73行、`ComposeField` 717行、`ComposePane` 945行。キーは `mail.filters.from`、`mail.field.to`／`mail.field.cc`／`mail.field.bcc`。差出人と宛先類のラベルはFlex行の `w-8 shrink-0`（通常のspacing設定で2rem）の固定幅で、ラベル自体に `whitespace-nowrap` はない。`shrink-0` は列の縮小を抑えるが、固定幅に収まらないCJK文字の折り返しは防がない。短い英語のFrom等とCJKの文字幅は異なる。固定幅と通常の改行が有力な原因候補だが、報告画面の計算済みスタイル・幅は未測定であり断定しない。
- **範囲・確認**：ダイアログとペインに差出人行があり、宛先・Cc・Bccは共通 `ComposeField`。件名は独立のプレースホルダー。`assets/js/app.js` の新規・返信・転送のモード／ビュー選択が作成画面を利用するため影響候補だが各経路の発生は未確認。`assets/css/input.css` の `@media (max-width: 1023.98px)` 内7181行付近はダイアログのラベルを `3.25rem` に変更するため、小画面も常に同じ2remとは限らない。Classic／Minimal／Express、ライト／ダーク、デスクトップ／スマートフォン、ペイン、倍率、長い宛先・Cc/Bcc、表示切れを要確認。全スタイル・端末に発生すると断定できない。
- **暫定・候補**：「差出人」の不自然な短縮やCSS変更は行わない。候補はラベル列の共通最小幅、改行抑止・縮小抑止、文字列の表示幅を考慮した列・レスポンシブ配置。長い他言語と入力欄幅、溢れ・ズーム・各スタイルを比較する。
- **上流追随・出典**：最新上流のテンプレート、Tailwind生成値、CSSの優先順位と各画面の実表示を再確認する。今回のユーザー報告と上記ソースの静的調査、実機検証方針は [JA_LOCALIZATION.md](JA_LOCALIZATION.md) の中間実機検証を参照。

## I18N-002 添付アップロード理由の英語判定

- **発見・分類・箇所**：P6-C3／翻訳文による表示分岐への影響候補。`handleComposeAttachmentUpload`、`assets/js/app.js` の `uploadComposeAttachmentFile`／`composeUploadErrorMessage`、`js.compose.upload.*`。
- **条件・原文**：サイズ超過や保存失敗の翻訳済み理由を `too large`、`cancel`、`previewed inline`、`network|failed` の英語正規表現にかけるため分類・案内が変わり得る。未知の外部英語残存は別。通常キャンセル・通信エラーにはJS固定英語や通知を通らない経路があり、翻訳由来の入力が全分岐に流れるとは限らない。
- **確認・暫定・候補**：静的経路と関数単位の比較済み、一部日本語入力は人工的。実表示未確認。添付・送信自体の成否が変わる根拠は確認されていない。変更なし。候補は安定したエラーコード／種類で分岐し表示時に翻訳する方法。
- **上流追随・出典**：API・キャンセル経路・表示分岐を再確認。[P6C_SCOPE.md](P6C_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP6-C統合検証。

## I18N-003 送信状態APIのエラー未翻訳

- **発見・分類・箇所**：P6-C4／辞書を通らないエラー表示。`internal/handler/outgoing_status.go` の `outgoingSendSummaryResponseFrom`、`LastError`／`SentCopyLastError`、`assets/js/app.js` の通知・状態表示。
- **条件・原文**：送信・送信済みコピーの失敗や中断時に保存された内部定型英語や外部自由文をAPIが翻訳せず返す。辞書キーだけの翻訳では当該経路の英語を解消できない。状態や操作可否は別の状態値で決まる。
- **確認・暫定・候補**：静的確認、実際の表示・外部理由は未確認。現状維持。内部の既知エラーのコード化・ローカライズと外部詳細の原文表示を検討。
- **上流追随・出典**：保存形式・API・通知経路を再確認。[P6C_SCOPE.md](P6C_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md)。

## I18N-004 OAuth再接続案内の動的英語

- **発見・分類・箇所**：P6-B3／動的文字列。`internal/handler/user_mail_body_error.go` の `writeEmailBodyError`、`server.msg.this_account_needs_to_be_reconnected_before`。
- **条件・原文**：恒久OAuthエラーでGmail／Outlookのアカウント情報を取得できると、翻訳済み固定文をメールアドレス入り英語で上書きする。再接続判定と表示は別。
- **確認・暫定・候補**：静的確認、実機未確認、製品変更なし。アドレスをプレースホルダーにした翻訳キーを検討。
- **上流追随・出典**：分岐とHTML／通知経路を再確認。[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP6-B3・P6-C統合検証。

## I18N-005 メールサイズ超過の動的英語

- **発見・分類・箇所**：P6-B3／動的文字列。`internal/handler/user_mail_body_error.go` の `messageTooLargeFailure`。
- **条件・原文**：自動ダウンロード上限またはGoferの表示上限超過時にサイズ／制限値入りの英語を生成する。両条件を一つの問題にまとめるが制約と数値の意味は区別する。サイズ判定自体の問題とは未確認。
- **確認・暫定・候補**：静的確認、実機未確認、変更なし。条件別の翻訳キーとサイズのプレースホルダーを検討。
- **上流追随・出典**：両経路と単位・表示先を再確認。[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP6-B3・P6-C統合検証。

## I18N-006 未知のフォルダー役割識別子の表示

- **発見・分類・箇所**：P6-B4b／内部識別子の露出。`assets/js/app.js` の `showMissingFolderToast`、`js.mail.missing_folder.other`／`js.mail.missing_folder.choose_other`。
- **条件・原文**：未知の役割IDを `{role}` にそのまま渡すため翻訳文中に識別子が現れ得る。通常運用で未知IDが来るかは未確認。設定を開く操作は維持される。
- **確認・暫定・候補**：静的確認、実機未確認、変更なし。既知の役割名のローカライズと未知値向けの汎用表現を検討。
- **上流追随・出典**：送出可能なIDとフォールバックを確認。[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP6-B4b・P6-C統合検証。

## I18N-007 差出人検証の翻訳文への英語判定

- **発見・分類・箇所**：P7-B対象調査／機能回帰候補。`assets/js/app.js` の `composeOneTimeFromError`／`saveComposeDraft`、`goferT` が返す検証文。
- **条件・原文**：下書き保存で `/valid address|address to send/` が表示用エラーを判定する。日本語では一致せず、空・不正の差出人の特別な処理を通らない可能性がある。手動／自動保存への実影響は未確定。
- **確認・暫定・候補**：静的確認、実機未確認、回帰の発生は未確定。変更せず後続調査。検証結果をコード／構造化状態で返す方法を検討。
- **上流追随・出典**：戻り値・両保存経路・言語別挙動を再確認。[P7B_SCOPE.md](P7B_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md)。

## I18N-008 同期状態のrepair文字列判定

- **発見・分類・箇所**：P7-B対象調査／言語依存の可能性。`assets/js/app.js:13453` の `account.status === "skipped"` と `/repair/i`、`js.sync.meta.skipped_repair`。
- **条件・原文**：エラー文字列に英語のrepairがあると専用状態を表示する。サーバーの供給値が翻訳済みか、翻訳によって分岐が変わるかは未確認。
- **確認・暫定・候補**：静的な条件のみ確認、実機未確認、変更なし。機械可読な理由コードでの分岐を検討。
- **関連**：スキップ理由と状態・結果表示の不一致はI18N-030。英語文字列を用いた分岐の言語依存性とは区別する。
- **上流追随・出典**：生成元・翻訳経路・状態表示を追跡して問題か判定。[P7B_SCOPE.md](P7B_SCOPE.md)。

## I18N-009 フォルダー割り当てエラーの原因混在

- **発見・分類・箇所**：P7B-01機能監査／英語原文と実装条件の不一致。`internal/storage/folder_role_choice.go` の `SetFolderRoleChoices`／`ErrFolderRoleChoice`、`internal/handler/folder_roles.go`、`server.msg.give_each_folder_one_role_at_most`。
- **条件・原文**：重複以外の不正な役割、INBOX、存在しない・選択対象外のフォルダー、アカウント・プロバイダー不一致でも共通エラーを返すが原文は重複だけを説明する。
- **確認・暫定・候補**：静的確認、実機未確認。ユーザー承認の「フォルダーへの割り当てが不正です。」は原因を限定しないが、重複禁止の具体的説明を失う個別判断。原因の区分と各条件に合う原文・翻訳を検討。
- **上流追随・出典**：区分されたら訳を再検討し提出時に暫定訳の理由を説明。[P7B_SCOPE.md](P7B_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md)。

## I18N-010 管理履歴のページ送り用アクセシブル名

- **発見・分類・箇所**：P7-A11／共通キーの意味範囲。`internal/views/admin_activity.templ`、`internal/views/admin_audit_activity.templ`、`admin.activity.pagination`。
- **条件・原文**：セキュリティ履歴を示す原文のキーを管理操作履歴にも使用。読上げ対象と原文の範囲が一致しない可能性がある。
- **確認・暫定・候補**：両参照を静的確認、実際の読み上げ未確認。現状維持。共通で成立する名前か用途別キーの分離を検討。
- **上流追随・出典**：原文・両画面・支援技術表示を確認。[P7B_SCOPE.md](P7B_SCOPE.md) のP7-A11引継ぎ。

P7B-24で日本語訳を両用途に成立する「履歴のページ移動」に変更し、日本語での意味範囲の不一致に対応した。英語原文側の問題は残り、国際化実装・共用キーの問題として継続管理する。Codex静的調査・ChatGPT独立コード確認済み、実際の支援技術による読み上げは未確認。

## I18N-011 詳細検索のCC／BCC固定文字列

- **発見・分類・箇所**：P7-A6／辞書外の利用者向け表示。`internal/views/maillist.templ` の詳細検索の宛先種別選択肢。
- **条件・原文**：CC／BCCを固定文字列として表示し、辞書を経由しない。ただしRFC由来の略語であり、表示を変える必要があるかは未判断。
- **確認・暫定・候補**：静的確認、実機未確認、変更なし。既存の表示用キーの再利用、または英語維持を明示した扱いを検討。
- **上流追随・出典**：利用箇所と他言語・アクセシビリティを確認。[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP7-A6。

## I18N-012 Windows CRLFでのJSテスト抽出失敗

- **発見・分類・箇所**：P6-B／P6-C／テスト環境。`scripts/test-mail-operation-actions.cjs`、`test-mail-operations-attention.cjs`、`test-mail-operation-details.cjs`、`test-folder-visibility.cjs`、`test-compose-quote-language.cjs`。
- **条件・原文**：JS関数の末尾をLF専用文字列で抽出するテストがCRLFで失敗する。UI原文・翻訳に関係なく発生し、製品の国際化不具合ではない。
- **確認・暫定・候補**：過去記録では翻訳前後のCRLFで失敗、LF形式または読み込み時LF正規化で対象テストが成功。各テストの手順は元記録を参照。通常CRLF実行を成功扱いしない。改行非依存の抽出またはパーサーを検討。
- **上流追随・出典**：各スクリプトとWindows設定を再確認。[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP6-B1・P6-B4a・P6-C統合検証。

## I18N-013 本文翻訳の文書表示経路における未翻訳エラー

- **発見・分類・箇所**：P7B-02／辞書による翻訳処理を経由しないエラー表示。関連キーは `server.error.message_body_is_empty` 等。基準は翻訳HEAD `0e121cae1229b7ff9b7c895e4066a1904e6d57a3`。`internal/handler/user_translation.go:133–137`、`internal/handler/translation.go:191–196`。
- **条件・原文**：通常APIは `serverText(ctx, err.Error())` を経由する一方、文書表示は `err.Error()` を直接 `writeTranslatedEmailError` に渡す。同関数はメッセージを翻訳せずHTMLにエスケープして埋め込む。既知の内部定型エラーが英語で表示され得る。I18N-003の送信状態APIとは異なる経路であり重複しない。
- **確認・暫定・候補**：Codexによる静的調査とChatGPTによるGitHub上の独立コード確認は実施済み。実機表示、実際の発生条件、全影響範囲は未確認。製品コード変更・上流Issue／PR提出は未実施。既知の内部定型エラーを適切に翻訳して文書表示へ渡す方法を候補とし、外部サービス由来の自由文の機械翻訳は前提としない。
- **上流追随・出典**：最新上流で表示・翻訳経路と `translation.go` 内のその他の `writeTranslatedEmailError` 呼び出しを確認する。既存上流Issue／PRとの重複は未調査。[P7B_SCOPE.md](P7B_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP7B-02記録を参照。

## I18N-014 メールボックス容量表示の語順固定

- **発見・分類・基準**：P6-B4b確定後のユーザー実機確認と追加提案／多言語の文組み立て。翻訳HEAD `f55252076115b52e095687d819368eb68ac6753b`、調査HEAD `2af23b0e19cce4e71b5728f777a16c47d3c3d8a8`、基準版v0.26.0。
- **箇所・条件・原文**：`internal/views/mailbox_size.templ` の `accountMailboxSizeLine` は数値の後に `mail.size.on_server`／`mail.size.on_device` の翻訳ラベルを固定連結する。辞書だけでは言語ごとに語順を変更できない。現在の組み立て例は「1.7 GB サーバーでの保存容量 · 72.9 MB Goferでの保存容量」、日本語で望ましい例は「サーバーでの保存容量：1.7 GB · Goferでの保存容量：72.9 MB」。これらは形式例で、実機での再描画結果を示すものではない。
- **確認・暫定・候補**：コード上の固定順序を静的確認。今回の承認済み訳は辞書のみ更新し、語順は変わらない。使用量詳細の `mail.size.on_device` は数値下の独立ラベル、サーバー側は別キー `mail.size.where_server` を使用する。修正後の幅・文字切れは次回実機確認。言語ごとに数値とラベルの配置を調整できる実装を検討し、数値の強調、スケルトン、レスポンシブ表示、`assets/js/actions.js` の動的更新を維持する。テンプレート・CSS・JavaScriptの修正は未実施。
- **上流追随・出典**：最新上流でテンプレート、動的更新・表示幅と他言語への影響を再確認。Issue・PRは未提出、上流の重複調査は未実施。[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP6-B4b履歴と今回の限定修正記録を参照。

## I18N-015 アカウント接続テスト結果の未翻訳メッセージ

- **発見・分類・基準**：P7B-04／辞書による翻訳処理を経由しない接続テスト結果表示。Gofer v0.26.0、確認基準翻訳HEAD `7dcc1974a9c0d2d6d85536543c69ef91e8756796`。関連キーは `server.msg.connection_successful`、`server.msg.gmail_api_mail_access_successful`、`server.msg.microsoft_graph_mail_access_successful`。
- **箇所・条件・原文**：`internal/mail/user_account_connection.go:93–102` の `UserIMAP.TestAccount` が英語の成功メッセージを直接生成し、`internal/handler/user_account_connection.go:13–22` と `internal/handler/handler.go` の `writeConnectionTestResults` を経由して翻訳せず結果を渡す経路がある。`assets/js/settings.js:86` は非空の `result.message` を辞書の代替文言より優先するため、関連キーを翻訳しても英語表示の可能性がある。別の接続テスト経路では `i18n.T` 等で翻訳しており、両経路を区別する。I18N-001〜014とは異なる経路で重複しない。
- **確認・暫定・候補**：Codex静的調査とChatGPTによるGitHub上の独立コード確認は実施済み。実機表示・全影響範囲は未確認で、エラー・警告・JMAP接続結果の同様の問題は後続調査とする。製品コード変更・上流Issue／PR提出は未実施。既知の定型メッセージを翻訳キーまたは構造化結果コードで扱い、利用者のロケールに応じて表示する方法を検討する。外部サービス由来の自由文エラーを一律に翻訳することは前提としない。
- **上流追随・出典**：最新上流で該当経路、実機表示、影響範囲、エラー・警告・JMAP結果を再確認する。既存上流Issue／PRとの重複調査は未実施。[P7B_SCOPE.md](P7B_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP7B-04を参照。

## I18N-016 連絡先の一括ゴミ箱移動時の個別失敗理由が翻訳を経由しない

- **発見・分類・基準**：P7B-05／JSON応答経由の未翻訳エラー表示。Gofer v0.26.0、確認基準翻訳HEAD 0e19e1b1a9bad4b4ef85ae9ae309a0d280368392。
- **箇所・条件・原文**：internal/handler/contact_trash_copies.go:25–49 が一括ゴミ箱移動の個別失敗理由を生成し、internal/handler/contact_trash.go:160–175 は翻訳せずJSONに格納して返す。assets/js/app.js:3735–3752 は理由を通知へ直接追加し、定型英語が表示される可能性がある。単一削除や一括完全削除にはserverTextで翻訳する経路があり区別する。既存I18N-001〜015とは別経路。
- **確認・暫定・候補**：Codex静的調査とChatGPTによるGitHub上の独立コード確認済み。実機表示・全影響範囲は未確認。製品コード変更・上流Issue／PR提出は未実施。既知の定型失敗理由を翻訳キーまたは構造化結果コードで扱い利用者のロケールで表示する方法を検討する。外部サービス由来の自由文エラーの一律翻訳は前提としない。
- **上流追随・出典**：最新上流で該当経路、実機表示と影響範囲を再確認。上流Issue・PRの重複調査は未実施。[P7B_SCOPE.md](P7B_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP7B-05記録を参照。

## I18N-017 同期対象のカレンダーの選択保存時に成功メッセージが翻訳されない

- **発見・分類・基準**：P7B-09／辞書による翻訳処理を経由しない成功メッセージ。Gofer v0.26.0、翻訳HEAD `280a7a07b1a4b86ada73d3254cc1dc5ab0df882c`。関連キーは `server.text.calendar_sources_saved`。
- **箇所・条件・原文**：`internal/handler/calendar_sources.go:49` と `internal/handler/user_calendar_controls.go:50` は同期対象のカレンダーの選択保存後、固定英語 `Calendar sources saved.` を翻訳せず `CalendarSyncSettingsResult` に渡す。`internal/views/settings.templ` は受け取ったmessageを直接表示する。`internal/handler/server_text.go:713` に対応キーが登録されているが、この2経路では辞書の訳文を使用しない。同一原因・同一文言のため1件とし、I18N-001〜016とは別経路で重複しない。
- **確認・暫定・候補**：Codexの静的調査およびChatGPTによるGitHub上の独立コード確認は実施済み。実機再現・全影響範囲は未確認。製品コード修正・上流Issue／PR提出は未実施。両経路で利用者のロケールに応じて既知の成功文言を翻訳する方法を検討する。
- **上流追随・出典**：最新上流の実装と表示経路、実機再現、既存上流Issue／PRとの重複は未確認。[P7B_SCOPE.md](P7B_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP7B-09を参照。

## I18N-018 予定への返信操作失敗時の状態変更メッセージが翻訳されない

- **発見・分類・基準**：P7B-10／辞書を経由しない状態変更メッセージ。Gofer v0.26.0、翻訳HEAD `814fbfc62813bdd58c4221e50fa05b5222b297dc`。原文は `The reply status changed. Check its current state before trying again.`、関連キーは `server.text.the_reply_status_changed_check_its_current_state`。
- **箇所・条件・原文**：`internal/handler/calendar_reply.go:342` と `internal/handler/user_calendar_reply_controls.go:123` は予定への返信操作の失敗時に同じ固定英語を生成し、`internal/views/calendar_response.templ:139` は受け取った文言を翻訳せず直接表示する。対応キーは登録済みだが、この2経路では辞書の訳文を使用しない。同一原因・同一文言のため1件とし、I18N-001〜017とは重複しない。I18N-017とは操作・表示経路が異なる。
- **確認・暫定・候補**：Codex静的調査とChatGPTによるGitHub上の独立コード確認は実施済み。実機再現・全影響範囲は未確認。製品コード修正・上流Issue／PR提出は未実施。利用者のロケールで既知の状態文言を翻訳する方法を検討する。
- **上流追随・出典**：最新上流の状況および上流Issue／PRとの重複は未確認。[P7B_SCOPE.md](P7B_SCOPE.md)、[JA_LOCALIZATION.md](JA_LOCALIZATION.md) のP7B-10を参照。

## I18N-019 招待通知の送信再試行時のメッセージが翻訳されない

- **発見・分類・基準**：P7B-11／辞書を経由しない再試行メッセージ。Gofer v0.26.0、翻訳HEAD `e1175a3102de37f7252524f4378d7b31b8330c97`。Codex静的調査とChatGPT独立コード確認済み。
- **箇所・条件・原文**：`internal/handler/user_calendar_notification_retry.go:60–81` は、送信状態が失敗以外の場合に `This delivery cannot be retried safely in its current state. No new email was queued.`、再試行登録に失敗した場合に `Delivery changed or retry could not be queued. No additional email was queued by this request.`、再試行登録後にワーカーへ通知できない場合に `Retry was queued. Delivery will resume when this account's worker is available.` を翻訳せず表示データに渡し、`internal/views/calendar_delivery.templ:52` が直接表示する。対応キーは順に `server.text.this_delivery_cannot_be_retried_safely_in_its`、`server.text.delivery_changed_or_retry_could_not_be_queued`、`server.text.retry_was_queued_delivery_will_resume_when_this`。共有ストア側の最初の2文は `internal/handler/calendar_delivery.go:145` でserverTextを経由する。3文は同一原因・表示経路の1件とし、I18N-018とは操作・経路が異なりI18N-001〜018と重複しない。
- **未確認・候補**：実機再現、全影響範囲、最新上流、上流Issue／PRとの重複は未確認。既知の定型文を利用者のロケールで翻訳する方法を検討する。製品コード修正・上流提出は未実施。

## I18N-020 メール詳細のカレンダーカードに表示される参加者の回答状態が翻訳されない

- **発見・分類・基準**：P7B-11／翻訳を経由しない動的文と固定語順。Gofer v0.26.0、翻訳HEAD `e1175a3102de37f7252524f4378d7b31b8330c97`。ChatGPT独立コード監査で発見し、Codexが表示経路を追加調査した。
- **箇所・条件・原文**：`internal/handler/calendar_mail_event.go:245–258` はMETHOD:REPLYの参加者名またはアドレスに `name + " accepted"`、`name + " replied Maybe"`、`name + " declined"` を連結する。`mailCalendarCard` がitem.ReplyをMailCalendarEventData.Statusに渡し、`internal/views/mail_calendar.templ:43` が翻訳せず直接表示する。名前と状態の語順は固定。既存の `calendar.participant.accepted`、`calendar.participant.declined`、`calendar.participant.tentative` 等は名前付き文の組み立てに直接使われず、辞書翻訳だけでは解消できない。I18N-001〜019とは別経路で重複しない。
- **未確認・候補**：状態を構造化して表示処理に渡し、言語別のプレースホルダー付き文で組み立てる方法を検討する。実機表示、送信済みメールでの実際の発生、全影響範囲、最新上流、上流Issue／PRとの重複は未確認。Codex静的調査・ChatGPT独立コード確認は実施済み。製品コード修正・上流提出は未実施。


## I18N-021 予定の移動結果が未確認でも未移動と断定する見出し

- **発見・分類・基準**：P7B-12、Gofer v0.26.0、翻訳HEAD `fa4d1670fc7646d19a29f7a2ff54097397111395`。英語表示にも存在する一般的な製品表示上の問題。
- **箇所・条件**：`assets/js/app.js` の `moveCalendarEvent` と `saveCalendarMove` は、明確な移動失敗と保存要求後の通信エラーによる結果未確認に共通の `js.calendar.move.not_moved` を見出しとして使う。後者の本文は `js.calendar.move.unconfirmed` で確認を促すが、英語見出しは未移動を断定する。画面上の位置を戻しても接続先での保存結果は確定しない。日本語の暫定見出し「予定の移動」は維持。結果に応じた見出しの分離を検討する。
- **確認状況**：Codex静的調査・ChatGPTのGitHub上の独立コード確認済み。実機再現・全影響範囲、最新上流、既存上流Issue／PRとの重複は未確認。製品コード・英語辞書修正と上流提出は未実施。I18N-001〜020とは別経路。

## I18N-022 削除結果が未確認でも削除失敗と断定する見出し

- **発見・分類・基準**：P7B-12、Gofer v0.26.0、翻訳HEAD `fa4d1670fc7646d19a29f7a2ff54097397111395`。英語表示にも存在する一般的な製品表示上の問題。
- **箇所・条件**：`assets/js/app.js` の `deleteCalendarContextEvent` はHTTPエラーで `uncertain` が設定されても `js.calendar.delete.failed_title` を用いる。`internal/handler/user_calendar_delete.go` には削除結果未確認や接続先で削除後にローカル更新が未完了となる応答がある。既存の `js.calendar.delete.not_confirmed` を適切な条件で使用する方法を検討する。両キーの承認済み日本語訳は維持。
- **確認状況**：Codex静的調査・ChatGPTのGitHub上の独立コード確認済み。実機再現・全影響範囲、最新上流、既存上流Issue／PRとの重複は未確認。製品コード・英語辞書修正と上流提出は未実施。I18N-021とは別の操作・経路でありI18N-001〜020とも重複しない。

## I18N-023 Meeting availabilityの英語原文が処理対象を明確に表していない

- **発見・分類・基準**：P7B-12、Gofer v0.26.0、翻訳HEAD `fa4d1670fc7646d19a29f7a2ff54097397111395`。英語原文の曖昧性であり、国際化固有の実装不具合とは断定しない。
- **箇所・条件**：`server.error.choose_a_calendar_before_checking_meeting_availability` は `internal/handler/user_calendar_meeting_options.go` の `handleUserCalendarMeetingOptions` で使われ、`readMeetingCapability` はGoogle Meet／Microsoft Teamsの利用可否を確認する。`internal/views/calendar_create.templ` のオンライン会議設定経路であり空き時間確認ではない。関連する `server.error.invalid_meeting_availability_request`、`server.error.could_not_show_meeting_availability` はP7B-13で同一のオンライン会議利用可否確認経路と調査確認し、空き時間確認と区別した。確定訳は順に「オンライン会議の利用可否を確認するリクエストが正しくありません。」「オンライン会議の利用可否を表示できませんでした。」。
- **確認状況**：Codex静的調査・ChatGPTのGitHub上の独立コード確認済み。実機再現・全影響範囲、最新上流、既存上流Issue／PRとの重複は未確認。製品コード・英語辞書修正と上流提出は未実施。I18N-001〜022とは別の原文・経路。


## I18N-024 委任会議の非対応メッセージと表示条件の不一致

- **発見・分類・基準**：P7B-13、Gofer v0.26.0、翻訳HEAD `d7f7cefa8971f69645683515589fc3b4a2130029`。英語原文と表示条件の不一致であり、国際化固有の実装不具合ではない。
- **箇所・条件・候補**：`internal/handler/calendar_meeting_caldav.go` は参加者・主催者属性の `SENT-BY`、`DELEGATED-TO`、`DELEGATED-FROM`、`MEMBER` のいずれかで `server.text.delegated_meetings_are_not_supported_yet` を返す。グループ所属を示すMEMBER単独でも委任会議の英語文言となる。日本語確定訳「代理や委任を含む会議にはまだ対応していません。」は維持。属性に応じた文言の分離または対象条件を包含する原文を検討する。
- **確認状況**：Codex静的調査・ChatGPTのGitHub上の独立コード確認済み。実機再現・全影響範囲、最新上流、上流Issue／PRとの重複は未確認。製品コード・英語辞書修正と上流提出は未実施。I18N-001〜023とは別経路。

## I18N-025 通常到達しないと考えられる繰り返し予定編集のエラー分岐

- **発見・分類・基準**：P7B-13、Gofer v0.26.0、翻訳HEAD `d7f7cefa8971f69645683515589fc3b4a2130029`。国際化固有の問題ではなく、到達可能性・不要な翻訳キーの調査候補。
- **箇所・条件・候補**：`internal/handler/calendar_update.go` でseriesが真になる条件にscope=seriesが含まれ、その後のif series内で同じscope条件を再検証する。静的調査では `server.error.choose_edit_series_to_change_all_occurrences` の分岐に通常到達しないと考えられる。確定訳を維持し、製品コード・辞書キーは削除しない。
- **確認状況**：Codex静的調査・ChatGPTのGitHub上の独立コード確認済み。実機再現・全影響範囲、最新上流、上流Issue／PRとの重複は未確認。製品コード・英語辞書修正と上流提出は未実施。I18N-001〜024とは別経路。

## I18N-026 参加者の表示名の長さ超過時にもメールアドレスの修正を求める

- **発見・分類・基準**：P7B-13、Gofer v0.26.0、翻訳HEAD `d7f7cefa8971f69645683515589fc3b4a2130029`。英語原文と表示条件の不一致であり、国際化固有の実装不具合ではない。
- **箇所・条件・候補**：`internal/handler/calendar_create.go:247` 付近ではメールアドレス不正または参加者の表示名長超過に同じ `server.error.enter_valid_guest_email_addresses` を返し、原文は後者を表さない。確定訳「参加者の名前またはメールアドレスを確認してください」を維持し、アドレス検証と表示名長超過のエラー分離を検討する。`len(address.Name)` による上限は255文字ではなく255バイトで、日本語等のマルチバイト文字はASCIIより少ない文字数で上限に達し得る。制限自体の妥当性は未調査で、不具合と断定しない。
- **確認状況**：Codex静的調査・ChatGPTのGitHub上の独立コード確認済み。実機再現・全影響範囲、最新上流、上流Issue／PRとの重複は未確認。製品コード・英語辞書修正と上流提出は未実施。I18N-001〜025とは別の検証経路。


## I18N-027 再試行の開始を保証しない段階で実行中と表示する

- **発見・分類・基準**：P7B-14、Gofer v0.26.0、翻訳HEAD `1bf1032eac600dea941e2b88810b5decacce21ce`。英語原文と処理段階の不一致であり、国際化固有の実装不具合ではない。
- **箇所・条件・候補**：`internal/handler/mail_operations.go:303` のhandleRetryFailedMailOperationsは再試行可能状態への登録とワーカー通知後に応答するが、接続先での実行開始は保証しない。`assets/js/app.js:12425` は `js.operations.retry_all.help` と `js.operations.retry_all.retrying.one`／`other` を表示し、英語は実行中と読める。確定訳「Goferが再試行を受け付けました。」を維持。見出し2キーは未翻訳で後続翻訳では受付・登録段階を示す。見出し・説明原文を実際の段階と一致させる改善を検討する。
- **確認状況**：Codex静的調査・ChatGPTのGitHub独立コード確認済み。実機再現・全影響範囲、最新上流、上流Issue／PRとの重複は未確認。製品コード・英語辞書修正・上流提出は未実施。I18N-001〜026と別経路。

## I18N-028 個々の操作件数と一覧項目数の不一致

- **発見・分類・基準**：P7B-14、Gofer v0.26.0、翻訳HEAD `1bf1032eac600dea941e2b88810b5decacce21ce`。英語原文と集計対象の不一致。
- **箇所・条件・候補**：`internal/handler/mail_operations.go` のmailOperationsList、`internal/models/mail_operations.go:111` のMailOperationsList.Total、`internal/views/settings.templ` のSettingsOperationsContentが対象。`settings.operations.total.one`／`other` の数は `len(l.Groups) + len(l.Operations)` の一覧項目数であり、個々のメールに対する処理件数とは一致しない場合がある。確定訳「ローカルに保持されている処理一覧：{count}項目」を維持し、単位を明確にする原文を検討する。集計自体を不具合と断定しない。
- **確認状況**：Codex静的調査・ChatGPTのGitHub独立コード確認済み。実機再現・全影響範囲、最新上流、上流Issue／PRとの重複は未確認。製品コード・英語辞書修正・上流提出は未実施。I18N-001〜027と別経路。

## I18N-029 同期中止要求のHTTPエラー処理と結果未確認時の表示

- **発見・分類・基準**：P7B-14、Gofer v0.26.0、翻訳HEAD `1bf1032eac600dea941e2b88810b5decacce21ce`。一般的な製品実装・エラー表示上の問題で、国際化固有の実装不具合ではない。
- **箇所・条件・候補**：`assets/js/app.js:13168` のcancelMailSyncと `js.sync.cancel_failed` は通信例外時に英語で中止失敗と表示するが、要求のサーバー到達・結果は不明。fetch応答のresponse.okを確認せず、HTTPエラーは同じ通知経路に入らず、中止要求中の状態が適切に解除されるか後続確認が必要。確定訳「同期の中止要求の結果を確認できませんでした」を維持。HTTPステータス検証、明確な失敗と結果未確認の区別、状態・中止処理中表示の管理、必要に応じたサーバー状態再確認を検討する。I18N-021・022と同じ結果未確認の論点だが同期中止の別経路。
- **確認状況**：Codex静的調査・ChatGPTのGitHub独立コード確認済み。実機再現・全影響範囲、最新上流、上流Issue／PRとの重複は未確認。製品コード・英語辞書修正・上流提出は未実施。I18N-001〜028と重複しない。メールのコピー・移動における別経路はI18N-034を参照。

## I18N-030 同期スキップ理由と状態・結果表示の不一致

- **発見・分類・基準**：P7B-15、Gofer v0.26.0、初回翻訳HEAD `896bae9bc81c7a0514d1fcb1f18867ff2ff4aedb`。英語原文と実際の処理理由・状態表示の不一致。
- **根拠・条件**：`internal/mail/user_imap_manual.go` のrunManualはメール同期無効によるerrUserIMAPDisabledをアカウント単位でskippedに加算する。`internal/mail/sync.go` のsyncAccountsWithOperationは修復中のアカウントを通常同期からスキップする。`assets/js/app.js` のhandleMailManualSyncEventは集計結果を終了通知へ使用し、_mailSyncStatusLabel等はskippedで実行中と解釈する共用キーを使う。英語のG0541、失敗とスキップを併記する通知、関連状態・進捗通知は理由を実行中に限定する。
- **日本語対応・候補**：G0541は「{count}アカウントの処理をスキップしました。」、承認済み別枠修正の`js.sync.status.running`は「スキップ済み」とし、理由を限定しない。後続の関連未翻訳キーにも同じ考え方を適用する。サーバーの機械可読な理由と、状態・通知・英語原文を整合させる改善を検討する。製品実装・英語原文は未変更。
- **関連・確認状況**：I18N-008はrepair文字列判定の言語依存性であり、表示理由の限定という本件とは区別する。Codex静的調査・ChatGPT GitHub独立コード確認済み。実機再現・全影響範囲・上流Issueとの重複は未確認。

## I18N-031 JMAP利用時のCardDAV固有エラー表示

- **分類・基準**：P7B-17、Gofer v0.26.0、翻訳HEAD `b7262f0b482306ae2d366197722011466fded923`。国際化固有ではなく、英語原文を含む一般的な製品表示上の問題。
- **箇所・条件・候補**：`assets/js/settings-page.js` の共通アドレス帳検出処理はJMAP時も通信例外・ストリーム取得失敗にCardDAV固有の失敗文言、タイムアウトにCardDAV固有の文言を表示する静的経路がある。説明文のないエラーイベントと検査進捗イベントが通常のJMAP処理で発生するかは未確認。接続方式に応じた文言、または両方式に適用できる原文・表示を検討する。G0470の承認済み訳は維持する。
- **確認状況**：Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、上流Issue・PRとの重複は未確認。製品コード・英語辞書は未変更、上流提出は未実施。I18N-001〜030とは別経路。

## I18N-032 テスト通知送信前の設定保存失敗と送信失敗の見出し共用

- **分類・基準**：P7B-17、Gofer v0.26.0、翻訳HEAD `b7262f0b482306ae2d366197722011466fded923`。国際化固有ではなく、英語原文を含む一般的な製品表示上の問題。
- **箇所・条件・候補**：`assets/js/app.js:9095–9125` のテスト通知処理は、設定保存に失敗し送信を開始しなかった場合にも送信失敗の見出しを表示する。設定保存失敗と送信処理自体の失敗を区別する改善を検討する。G0441の承認済み訳は維持する。
- **確認状況**：Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、上流Issue・PRとの重複は未確認。製品コード・英語辞書は未変更、上流提出は未実施。I18N-001〜031とは別経路。

## 対象外・区別が必要な後続事項

- P7-A5の自動保存条件を全解除すると設定が既定値に戻る可能性は、静的調査のみの一般的な製品不具合候補で、翻訳や国際化との因果は未確認。[P7A5_SCOPE.md](P7A5_SCOPE.md) を参照し、別件として実機確認する。
- 画面幅・ARIA・連結表示の一般的な後続検証、外部サービス自由文、未翻訳文言だけでは個別の実装不具合を確定しない。具体的な不一致や再現条件を得た時点で登録する。過去の実機検証で修正済みの翻訳文は未解決の製品問題として数えない。

G0949 `server.text.cancelled_events_cannot_be_deleted_in_gofer` は原文・キーの登録を確認したがエラー生成元・表示経路は未特定。具体的な不具合は未確認で、個別番号を割り当てず後続調査する。

G0483の色設定検証表示はアカウントID未取得時にも使われるが、通常到達は未確認。個別問題番号を割り当てず後続確認する。


## I18N-033 セキュリティの履歴・セッション履歴取得・描画失敗時のエラー表示

- **分類**：国際化固有ではない一般的な製品表示上の問題。
- **確認済み**：`internal/handler/security_events.go` と `internal/handler/security_sessions.go` の各履歴取得ハンドラーは、セキュリティの履歴・セッション履歴それぞれの取得・描画失敗時に翻訳済み本文を含むHTTP 500を返す。`internal/views/password_security.templ` の各ダイアログはhtmxで内容を取得し、初期状態は読み込み中表示。ページ移動もそれぞれ同じ表示領域を更新する。同梱htmx 2.0.4の標準responseHandlingは4xx・5xx応答を差し替えない。調査した関連JavaScriptの範囲では各履歴ダイアログ専用の失敗通知・読み込み表示解除処理は確認できていない。両者は共通の問題構造のためI18N-033の同一問題の影響範囲として扱う。
- **影響候補**：初回取得失敗時に読み込み中表示が、ページ移動失敗時に既存内容が残り、失敗が利用者に伝わらない可能性がある。実機挙動としては未確定。
- **確認状況・方針**：Codex静的調査・ChatGPT独立コード確認済み。実機再現、実際のブラウザー表示、別の通知経路、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。製品コード・英語辞書は変更せず、上流提出は日本語対応PRのマージ後に改善提案を検討する。

## I18N-034 メールのコピー・移動における中止要求の異常応答処理

- **分類**：国際化固有ではない一般的な製品実装・状態表示上の問題。I18N-029とHTTPエラー未確認・要求結果未確定の論点は共通するが、対象API、複数ジョブの部分失敗、再操作抑止と通知経路が異なるため独立管理する。
- **確認済み**：`assets/js/app.js` の `followMailTransfer` は要求前に `canceling = true` とし、通信例外を無視してHTTPエラーを確認しない。複数ジョブの一部が失敗しても個別の失敗表示・再送はなく、実行中ジョブが残る間は中止処理中を優先し、trueの間は再要求しない。全取得ジョブが実行中でなくなれば結果表示、取得結果が空なら通知を終了する。ポーリング成功は中止要求そのものの成功確認ではない。再読み込み後は追跡情報から通知を再構築し、条件によって再要求できる。設定ページのhtmx操作は同じAPIだが共有フラグとは別経路。APIの503・404・500応答、停止処理と状態保存失敗時のログ処理を確認した。
- **確認状況・後続**：Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。通信障害の再現は日本語化工程の完了条件に含めず、必要に応じ将来の個別Issueで行う。

## I18N-035 メールインポート元名称の翻訳適用漏れ

- **分類**：国際化実装に直接関係する翻訳適用漏れ。`internal/handler/mail_import_routes.go` と `server_text.go` では確認画面の名称に `serverText` を適用する一方、処理中の `source.Name` と失敗メール詳細の `skipped.Source` には適用しない。自動生成された `message file`／`message files` を含む名称が表示経路により英語のまま残る可能性がある。
- **対応候補**：G0903の承認済み訳は維持し、利用者指定のファイル名・フォルダー名を不必要に翻訳せず、自動生成部分を適切にローカライズする。Codex静的調査・ChatGPT独立コード確認済み。実機表示、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。日本語化に直接関係するため後続の通常操作による実機確認対象とする。

I18N-034・035とも製品コード・英語辞書は未変更。上流提出は別途指示まで行わない。

## I18N-036 メールエクスポート開始画面のアカウント一覧取得エラーにおける翻訳キーの不一致

- **分類**：国際化固有ではなく、英語原文を含む一般的な製品エラー表示上の問題。
- **確認済み**：`internal/handler/mail_export_routes.go` の `mailExportPanelData` はエクスポート対象のアカウント一覧を取得するが、失敗時の `renderMailExportPanel` は `server.error.could_not_list_exports` を使いHTTP 500を返す。`renderMailExportJobs` は実際のエクスポートジョブ一覧取得失敗時にも同じキーを使う。前者は取得対象とエラー文言が一致しない。G0696の承認済み訳「エクスポート一覧を取得できませんでした」は維持する。
- **改善候補**：アカウント一覧取得失敗時に既存の `server.error.could_not_list_accounts` を使うなど、取得対象に応じてキーを使い分ける。
- **確認状況**：Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。通信障害の再現試験は日本語化工程の完了条件に含めない。製品コード・英語辞書は変更せず、上流提出も行わない。


## I18N-037 グループ説明の入力検証エラーと表示文言の不一致

- **分類**：一般的な製品実装・表示文言上の問題。対象はP7B-G0055。
- **確認済み**：`internal/directory/directory.go` の `CleanDescription` は前後の空白を除き、500文字超過、不正なUTF-8、改行・復帰・タブ以外の制御文字を同じ `ErrDescriptionLong` で返す。グループ作成・変更から伝播し、`internal/handler/admin_groups.go` の `adminGroupFormError` はいずれも文字数だけを案内する `admin.groups.error.description_invalid` に変換し、`internal/views/admin_groups.templ` が入力欄に表示する。承認済み訳「説明は500文字以内で入力してください。」を維持する。
- **改善候補**：検証理由に応じてエラーと表示文言を使い分ける。
- **確認状況**：Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。

## I18N-038 管理画面の複数の取得処理におけるエラーキーの共用

- **分類**：一般的な製品実装・表示文言上の問題。対象はP7B-G0764。
- **確認済み**：`internal/handler/admin_users.go` はユーザー一覧・認証方針・グループ、`admin_user_page.go` はユーザー詳細・認証方針・グループ・セッション、`admin_administrators.go` は管理者一覧・認証方針・管理者詳細の取得失敗に同じ `server.error.failed_to_load_administrator_users` を使用する。取得対象がユーザー情報以外の場合にもユーザー情報の読込失敗と表示される。承認済み訳「管理画面のユーザー情報を読み込めませんでした。」を維持する。
- **改善候補**：取得対象に応じたエラーキーを使い分ける。
- **確認状況**：Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。

I18N-042・044も取得対象の異なるエラーキーの共用という問題構造は共通するが、別の取得処理として独立管理する。

## I18N-039 ユーザー名入力案内の制約記載漏れ

- **分類**：一般的な製品実装・表示文言上の問題。対象はP7B-G0060 `admin.invite.username_help`。
- **確認済み**：`internal/auth/admin_user_invitation.go` の `newUserInvitation` は `internal/auth/identity_policy.go` の `PrepareUsername` で検証する。前後の空白を除き、3〜32文字の半角英数字・ピリオド・アンダースコア・ハイフンを許すが、先頭と末尾は半角英数字に限る。現行英語原文と承認済み日本語入力案内は文字数と使用可能文字を示す一方、位置条件を記載しない。既存の `auth.field.username_syntax` は英語・日本語とも位置条件を示す。
- **改善候補**：英語原文を含む入力案内に位置条件を追加する。日本語版だけで不足を補わず、G0060の承認済み訳を維持する。
- **確認状況**：Codex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。

I18N-037〜039は一般的な製品異常系の再現試験を日本語化工程の完了条件に含めない。製品コード・英語辞書は未変更、上流提出は行わない。


## I18N-040 認証アプリ未登録者の集計範囲と表示文言の不一致

- **分類**：一般的な製品実装・表示文言上の問題。対象はP7B-G0088。
- **確認済み**：`internal/auth/instance_security_policy.go` は認証アプリ未登録者を有効かつ削除処理中でないユーザーに限定して数える。無効・招待保留・削除中の未登録者が存在しても対象内の未登録者が0人なら、`internal/views/admin_sign_in_policy.templ` は「全員がすでに認証アプリを登録しています。」と表示する。承認済み訳を維持する。
- **改善候補**：英語原文を含め、実際の集計対象を表示文言に明示する。

## I18N-041 許可リスト適用除外者と検査結果の表示範囲

- **分類**：一般的な製品実装・表示文言上の問題。対象はP7B-G0015。
- **確認済み**：`internal/handler/admin_mail_allowlist.go` は適用除外ユーザーを拒否一覧の検査から除外する。`internal/views/admin_mail_security.templ` は制限あり・拒否一覧0件の場合に「すべてのメールボックスが許可リストの範囲内です。」と表示する。検査対象外のメールボックスの存在と表示範囲が一致しない場合がある。承認済み訳を維持する。
- **改善候補**：検査対象外の存在を考慮し、実際の検査対象を明示する。

## I18N-042 セキュリティ例外取得エラーの共用

- **分類**：一般的な製品実装・表示文言上の問題。対象はP7B-G0769。
- **確認済み**：`internal/handler/admin.go` はセキュリティ例外の取得失敗とプロキシ情報の取得失敗に同じエラーキーを使う。承認済み訳「メールのセキュリティ例外を読み込めませんでした。」を維持する。
- **改善候補**：取得対象に応じてエラーキーを使い分ける。I18N-038・044と問題構造は共通するが別取得処理として独立管理する。

## I18N-043 プロキシ削除後の再接続処理と通知内容の整合性

- **分類**：一般的な製品実装・表示文言上の問題。対象はP7B-G0079。
- **確認済み**：`internal/handler/admin_proxies.go` と `internal/handler/own_proxies.go` は削除成功後に再接続関数を同期的に呼び出し、復帰後に通知する。必要サービスがない場合や一覧取得失敗時は処理せず戻り、ユーザー別IMAPの個別再起動失敗はログに記録する。再接続関数は呼び出し元が結果を判定できる戻り値を返さない。`internal/mail/sync.go` の通常同期は停止後の再開を非同期に行い、`internal/mail/user_imap.go` のユーザー別IMAPは旧セッション停止・設定リセット後に作業を再投入する。
- **影響・改善候補**：通知時点で保証されるのはプロキシ削除成功と再接続関数からの復帰であり、各接続の正常な開始・完了・成功は保証されない。処理結果に応じて通知を使い分ける。承認済み訳「プロキシを削除しました。アカウントの再接続中です。」を維持する。

## I18N-044 履歴の保存設定取得エラーの共用

- **分類**：一般的な製品実装・表示文言上の問題。対象はP7B-G0763 `server.error.failed_to_load_administrator_security_activity`。
- **確認済み**：`internal/handler/admin_security_events.go` の `AuthenticationEventRetention` と `internal/handler/admin_audit_activity.go` の `AdminAuditRetention` の取得失敗にも履歴取得エラーを使う。失敗対象は履歴そのものではなく保存設定の場合がある。承認済み訳「履歴を読み込めませんでした。」を維持する。
- **改善候補・関連**：保存設定用のエラーキーを分けるか、ページ全体の取得失敗として案内する。I18N-038・042と共用キーの問題構造は共通するが、I18N-033の個人向け履歴ダイアログの表示問題とは別経路。

I18N-040〜044はCodex静的調査・ChatGPT独立コード確認済み。実機再現、全影響範囲、最新上流、既存Issue／PRとの重複は未確認。一般的な異常系の再現試験は日本語化工程の完了条件に含めない。製品コード・英語辞書は変更せず、上流提出は行わない。


## I18N-045 プロフィール画像診断のアクセス再検証エラーの分類不一致

- **分類**：一般的な製品実装・エラー応答の問題。対象はP7B-G0654 `server.error.avatar_access_expired`。
- **確認済み**：`internal/handler/avatar.go` のイベント一覧・送信者一覧は `read.validate()` の失敗を一律に `avatar access expired`、HTTP 500で返す。`internal/handler/user_admin_avatars.go` の再検証は管理者権限・対象ユーザーの状態・コンテキストを確認し、`internal/storage/user_diagnostics.go` は権限喪失に加えてDB問い合わせエラーも返し得る。英語原文の期限切れは実際の失敗理由を必ずしも正確に表さない。通常の一覧画面では `assets/js/diagnostics.js` がHTTPエラー本文を使用せず、共通の読み込み失敗文言を表示する。
- **方針・改善候補**：G0654の承認済み訳「プロフィール画像へのアクセス期限が切れました」を維持する。失敗理由に応じたエラー応答・原文の区別を検討する。製品コード・英語辞書の変更、上流提出、一般的な異常系の意図的再現は行わない。
- **確認状況**：Codex静的調査・ChatGPT独立実装確認済み。実機再現・全影響範囲・最新上流・既存上流Issue／PRとの重複は未確認。既存台帳に同じ経路の登録は確認されていない。


## I18N-046 連絡先診断の動的更新時におけるイベント表示の翻訳適用漏れ

- **分類**：国際化実装に直接関係する翻訳適用漏れ。
- **確認済み**：`internal/views/admin_diagnostics_contacts.templ` は初期描画でイベント名と既知の保存済み詳細を翻訳する。`internal/handler/admin.go` の状態APIはイベントデータをJSONで返す。`assets/js/diagnostics.js` の `contactEventLabel()` は一部イベント種別を英語風の代替表示にし、`renderContactEventRow()` は `event.message` を翻訳せず表示する。初期化時および連絡先関連SSE受信時に状態APIを再取得し一覧を再描画する。`internal/handler/sse_event.go` のSSE自体の翻訳とは別経路。初期描画で日本語だったイベント名・履歴詳細が動的更新後に英語へ戻る可能性がある。
- **対象・対応候補**：同期失敗等のイベント名（G0026を含む）と既知の保存済み詳細（G0029〜G0046等）を、動的更新でも適切にローカライズする。外部の自由文は不用意に翻訳しない。P7-B完了後の実機検証における重点確認事項とする。
- **確認状況**：Codex静的調査・ChatGPT独立実装確認済み。実機再現・全影響範囲・最新上流・既存上流Issue／PRとの重複は未確認。製品コード・英語辞書の変更、上流提出、一般的な異常系の意図的再現は行わない。


## I18N-047 連絡先同期の部分失敗と履歴の完了表示

- **分類**：一般的な製品実装・表示上の問題。対象はP7B-G0030・G0041。
- **確認済み**：`internal/handler/google_contacts.go` の `handleSyncAccountContacts` と `internal/handler/user_contact_pull.go` の `handleUserSyncAccountContacts` は全アカウント失敗の場合は戻るが、一部失敗の場合は `Account contacts synced` の履歴を記録した後、部分成功の応答を返す。履歴詳細の英語原文と承認済み日本語「アカウントの連絡先の同期が完了」は部分失敗を明示しない。動的更新で履歴詳細に翻訳が適用されないI18N-046とは別の問題。
- **候補・確認状況**：全成功と部分成功に応じて履歴を分ける。承認済み訳は維持。Codex静的確認済み、実機再現・全影響範囲・最新上流・既存上流Issue／PR重複は未確認。製品コード・英語辞書の変更、異常系の意図的再現、上流提出は行わない。


## I18N-048 Gofer Sync無効時の英語説明とコピー保持の不一致

- **分類・対象**：一般的な製品の説明文と実装の不一致。P7C-G0009、`contacts.sync.info`。英語原文は無効時に連絡先がメインの保存場所にのみ存在すると説明する。
- **静的確認済み**：`internal/storage/contact_profiles.go` の `SetContactProfileSyncEnabled` は同期有効状態を更新し、`internal/storage/user_contact_edit.go` は保存時に同期設定・同期先を扱う。`internal/storage/contacts_test.go` の `TestStoppingContactSyncKeepsExistingProviderCopy` は同期先の関連付け変更後に既存プロバイダー側コピーが保持されることを検証する。このテストだけで無効化の全経路を証明しない。
- **対応候補**：英語を含む説明を実際の停止・コピー保持動作に整合させる。承認済み日本語訳は同期の停止を説明する。製品コード・英語辞書は変更しない。
- **未確認**：無効化の全経路・全影響範囲、実機再現、最新上流の状態、既存上流Issue／PRとの重複。Codex静的確認済み。上流提出は未実施。
