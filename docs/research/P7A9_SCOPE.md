# P7-A9 データ移行：対象調査・再分類・作業単位案

独立レビュー前の暫定案。最終訳や初回翻訳は行っていない。

## 基準と照合

v0.26.0。翻訳HEAD `73529f54fc6775de85920b2bef1b2f7dd1edc1a8`、調査HEAD `c0bc4cfdce997c8860c343a7403a0ad6e773d12c`。P6のデータ移行／A／untranslatedを抽出した51キーは全件現行untranslated、英日同値。進捗はuntranslated 4,862、translated 116、reviewed 2,656、intentional_english 26、context_needed 0、計7,660。

## 実装と翻訳判断

メールエクスポートはアカウントのフォルダーをmboxとしてZIPにまとめる。メール取込はmbox・emlまたはZIPをアップロード後、アカウントと取込先を確認して開始する。既存メールは重複時にスキップする。アカウント間のコピーは元を残し、移動はコピー保存後に元を削除する。削除先・完全削除は元フォルダー等の条件に依存する（`internal/views/mail_export.templ`、`mail_import.templ`、`mail_transfer.templ`、`internal/handler/mail_transfer.go`）。

プロファイルは設定・署名・アカウント・メールルール・連絡先を扱い、パスワードやサインイン情報は含まれない。設定置換、連絡先の競合処理、アカウントの再接続を区別する。Keep bothとSkipはメールルール取込でも共用される（`internal/views/profile_transfer.templ`、`mail_rules_import.templ`）。カレンダーデータの移行はこの51キーの対象として推定しない。

開始・中断は結果ではない。サーバー描画のジョブ状態は日時や件数と連結し、アップロード状況はJSが更新する。詳細・エラー・複数形と画面全体を後続工程で確認する。

## 再分類

| 機能領域 | A | B | C | D | 計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| メール取込 | 8 | 1 | 0 | 0 | 9 |
| 共用・状態 | 6 | 2 | 0 | 1 | 9 |
| エクスポート・共用 | 3 | 0 | 0 | 0 | 3 |
| メール共通 | 4 | 0 | 0 | 0 | 4 |
| メールのコピー・移動 | 4 | 0 | 0 | 0 | 4 |
| プロファイル | 22 | 0 | 0 | 0 | 22 |
| 合計 | 47 | 3 | 0 | 1 | 51 |

## グループ・既存訳・バッチ案

固定A 47キー／47グループ、異なる英語原文47種類。P7-A9-1の単一バッチを提案する。全reviewed・intentional_englishの完全一致参照を検索し、原文・訳文・進捗・両SHA-256をJSONに記録した。意味的参照はJSONのsemantic_reviewed_candidatesに区別して記録する。原文が一致しても用途を比較し自動流用しない。

共用キーと参照箇所はJSONのshared_keysに記録した。Deleteは成果物やアップロードの削除を含むためDへ延期。状態断片3キーはBへ延期。

## 全キーの用途と分類

| キー | 英語原文 | 分類 | グループ | 用途・分類理由 |
| --- | --- | --- | --- | --- |
| `js.settings.import.reading` | Reading the messages… | B | — | メールファイルのアップロード進捗が100%になった後、応答待ち中のJS表示。完了通知ではない。アップロード進捗に連動する一時状態文であり、進捗表示全体と扱う。 |
| `transfer.all_folders` | All folders | A | G001 | メール書き出しとアカウント間転送の全フォルダー選択チェックボックスのARIA名 |
| `transfer.back` | Back | A | G002 | メール書き出しのフォルダー選択画面から一覧に戻る操作 |
| `transfer.choose_account` | Choose an account | A | G003 | メールのコピー・移動で移行元と移行先の両アカウント選択欄に使うプレースホルダー |
| `transfer.choose_folder` | Choose a folder | A | G004 | 共通フォルダー選択欄とメールルール用フォルダー選択ダイアログの案内 |
| `transfer.delete` | Delete | D | — | メール入出力ジョブの削除操作。未確認アップロードや書き出し成果物も対象になり得る。アップロードやエクスポート成果物の削除に関わる操作で影響範囲を関連警告と合わせて確認する。 |
| `transfer.export.jobs` | Exports | A | G005 | メール書き出しジョブ一覧の見出し |
| `transfer.export.start` | Start export | A | G006 | 選んだメールフォルダーのエクスポート処理を開始する送信ボタン |
| `transfer.export_button` | Export… | A | G007 | プロファイルおよびメールのエクスポート画面を開くボタン。メール画面内にも使用 |
| `transfer.folder_name` | Folder name | A | G008 | メール取り込みおよびアカウント間転送で新規作成するフォルダー名の入力欄 |
| `transfer.import.files` | Files | A | G009 | メール取り込みファイル選択欄のラベル |
| `transfer.import.into_account` | Into account | A | G010 | メール取込先アカウント選択の見出し |
| `transfer.import.jobs` | Imports | A | G011 | メール取り込みジョブ一覧の見出し |
| `transfer.import.skip` | Don't import | A | G012 | メール取込元ごとのフォルダー選択で、その取込元を取り込まない選択肢 |
| `transfer.import.start` | Start import | A | G013 | メール取り込み先を確認した後に処理を開始するボタン |
| `transfer.import.upload` | Upload and review | A | G014 | メールファイルをアップロードして取込先確認へ進むボタン |
| `transfer.import.where` | Where the messages go | A | G015 | メールの取込先フォルダーを選ぶ領域の見出し |
| `transfer.import_button` | Import… | A | G016 | プロファイルまたはメールの取り込み画面を開くボタン |
| `transfer.mail.export` | Export mail | A | G017 | メールのエクスポート設定行とダイアログの見出し |
| `transfer.mail.heading` | Mail | A | G018 | 設定画面のメールデータ移行セクション見出し |
| `transfer.mail.import` | Import mail | A | G019 | メールのインポート設定行とダイアログの見出し |
| `transfer.mail.transfer_button` | Copy or move… | A | G020 | アカウント間のメールコピー・移動画面を開くボタン |
| `transfer.move.folders` | Folders and where they go | A | G021 | コピー・移動するフォルダーと移行先の設定欄の見出し |
| `transfer.move.jobs` | Transfers | A | G022 | アカウント間のメール転送ジョブ一覧見出し |
| `transfer.move.mode_label` | Copy or move | A | G023 | コピーまたは移動の方式を選ぶラジオグループのARIA名 |
| `transfer.move.start` | Start | A | G024 | 選択したメールのコピーまたは移動を開始するボタン |
| `transfer.profile.accounts` | Accounts | A | G025 | プロファイル内のメール等のアカウント取込プレビュー一覧見出し |
| `transfer.profile.export` | Export profile | A | G026 | プロファイルのエクスポート設定行・ダイアログ・送信ボタン |
| `transfer.profile.file` | Profile file | A | G027 | プロファイルインポート用ファイル入力欄のラベル |
| `transfer.profile.go_accounts` | Go to Accounts | A | G028 | プロファイル取込結果からアカウント設定へ移動するボタン |
| `transfer.profile.heading` | Profile | A | G029 | 設定画面のプロファイル移行セクション見出し |
| `transfer.profile.import` | Import profile | A | G030 | プロファイルインポート設定行とダイアログ見出し |
| `transfer.profile.import_another` | Import another | A | G031 | プロファイル取込結果から別のファイルの取込を開始するボタン |
| `transfer.profile.import_button` | Import | A | G032 | プロファイルの選択内容を確定してインポートする送信ボタン |
| `transfer.profile.in_profile` | In the profile | A | G033 | 連絡先の競合比較で、取込ファイル側の項目につく見出し |
| `transfer.profile.keep_both` | Keep both | A | G034 | 連絡先の名前による競合とメールルール名の競合で、既存と新規の両方を残す選択肢。メールアドレスが同じ連絡先では不可 |
| `transfer.profile.preferences` | Preferences | A | G035 | プロファイル内の外観・通知・同期等の設定を取り込む選択肢。現在の設定を置き換える |
| `transfer.profile.reload` | Reload | A | G036 | 設定反映のためGoferを再読み込みする結果画面のボタン |
| `transfer.profile.replace` | Replace | A | G037 | 連絡先競合で既存項目を置き換える選択肢と一括選択。アカウント設定置換とは別 |
| `transfer.profile.replace_settings` | Replace settings | A | G038 | 既存アカウントの設定置換を選ぶ項目。既存の認証情報等の維持条件は関連説明参照 |
| `transfer.profile.review` | Review import | A | G039 | プロファイルファイル送信後に内容を確認する画面へ進むボタン |
| `transfer.profile.rules_heading` | Mail rules | A | G040 | プロファイル内メールルールの一覧見出し。ルールの取込プレビューも共用 |
| `transfer.profile.same_email` | In Gofer, same email | A | G041 | 連絡先競合比較で、Gofer内の同一メールアドレスの既存連絡先につく見出し |
| `transfer.profile.same_name` | In Gofer, same name | A | G042 | 連絡先競合比較で、Gofer内の同名の既存連絡先につく見出し |
| `transfer.profile.skip` | Skip | A | G043 | 連絡先・アカウント競合、およびメールルールインポートで該当項目を取り込まない選択肢。一括選択にも使用 |
| `transfer.profile.status.exists` | Already connected | A | G044 | プロファイルにあるアカウントが既に接続済みである状態表示 |
| `transfer.profile.status.new` | Needs reconnecting | A | G045 | 取り込む新規アカウントが同期開始前に再接続を要する状態表示 |
| `transfer.profile.status.unsupported` | Not available here | A | G046 | プロバイダーのサインインが現インストールで未設定のため利用できない状態表示 |
| `transfer.review` | Review | A | G047 | 取込済みアップロードについて取込先確認画面を開く操作 |
| `transfer.status.canceled` | Canceled | B | — | メール書き出しジョブの中断済み状態。開始日時等の断片と連結。ジョブ状態・日時等と連結される状態断片。 |
| `transfer.status.starting` | Starting… | B | — | メール入出力・アカウント間コピー移動の開始直後の状態。日時等と連結。複数のジョブ状態・日時等と連結される状態断片。 |

## 対象外と後続確認

関連文言の原文・状態はJSONのrelated_keysを参照。特にメールの重複スキップ、移動時の元データ削除、連絡先重複の制約、アカウント設定の置換、認証情報の不包含と再接続、設定・ルールの取込条件は、後続の説明文と合わせて確認する。サーバー初期描画とhtmx更新、JSのアップロード進捗、失敗・中断・再開、連結・複数形、全テーマと狭幅表示を実機確認する。ブラウザ・実機確認は未実施。

## P7-A9-1 最終翻訳・進捗確定

翻訳開始前 `73529f54fc6775de85920b2bef1b2f7dd1edc1a8`、対象調査 `4adac02161a5390f7598ede4bc5eefaa63ce9aa3`、初回翻訳 `c920b86ec496a45e150bbf5b8892ede6b27153f2`、最終翻訳 `6f0196e3dc5cebd2ce71b0c4beb135a78144e27c`。ChatGPTの対象調査独立監査と最終翻訳独立監査はいずれもPASS、追加修正要求0、ユーザー最終承認済み。固定47キー／47グループをreviewedに登録し、各原文・最終訳文のSHA-256を正規進捗スクリプトで記録・照合した。初回翻訳および翻訳開始前からの最終累積の対象外辞書差分は0、B延期3・D延期1キーは不変。固定スコープJSONは調査時点のままとする。

初回維持35／47キー・グループ（74.47%）、変更12キー・グループ。ユーザー直接提案0、ユーザー指摘に基づくChatGPT提案7、ChatGPT独立レビュー5、Codex独立翻訳再レビュー0。旧Profile方針を維持した場合の参考値は41／47（87.23%）だが、正式実績は35／47（74.47%）。

| ID | 英語原文 | 初回訳 | 最終確定訳 | 由来・理由 |
| --- | --- | --- | --- | --- |
| G015 | Where the messages go | メールのインポート先 | インポート先フォルダー | ChatGPT独立レビュー：アカウントとフォルダーを区別 |
| G021 | Folders and where they go | フォルダーと移行先 | 移行元と移行先 | ユーザー指摘に基づくChatGPT提案：コピー・移動に共用するフォルダー対応 |
| G022 | Transfers | メールのコピー・移動 | コピー・移動一覧 | ChatGPT独立レビュー：処理一覧の見出し |
| G026 | Export profile | プロファイルをエクスポート | ユーザー設定をエクスポート | ユーザー指摘に基づくChatGPT提案：環境移行用Profileの方針変更 |
| G027 | Profile file | プロファイルファイル | ユーザー設定ファイル | ユーザー指摘に基づくChatGPT提案：環境移行用ファイルの名称 |
| G029 | Profile | プロファイル | ユーザー設定 | ユーザー指摘に基づくChatGPT提案：環境移行用データの見出し |
| G030 | Import profile | プロファイルをインポート | ユーザー設定をインポート | ユーザー指摘に基づくChatGPT提案：環境移行用データの取込 |
| G031 | Import another | 別のプロファイルをインポート | 別のユーザー設定をインポート | ユーザー指摘に基づくChatGPT提案：別ファイルの取込 |
| G033 | In the profile | プロファイル内 | インポート元のデータ | ユーザー指摘に基づくChatGPT提案：連絡先競合のインポート側 |
| G034 | Keep both | 両方残す | 両方を残す | ChatGPT独立レビュー：自然な操作表現 |
| G041 | In Gofer, same email | Gofer内の同じメールアドレス | Gofer内の同一メールアドレス | ChatGPT独立レビュー：メールアドレスによる競合 |
| G046 | Not available here | ここでは利用できません | この環境では利用不可 | ChatGPT独立レビュー：環境における利用可否 |

Profileは個人情報「プロフィール」、Gofer利用者アカウント「ユーザーアカウント」、環境移行用データ「ユーザー設定」、Profile file「ユーザー設定ファイル」、Profile picture「プロフィール画像」、Preferences「設定」と使い分ける。環境移行用データには設定・署名・アカウント・メールルール・連絡先等が含まれ、パスワード・サインイン情報は含まれない。名称だけで範囲が伝わらない場合は後続の説明文で明示する。In the profile「インポート元のデータ」は連絡先競合比較に限る。

## 後続確認事項

- ユーザー設定に含まれる設定・署名・アカウント・メールルール・連絡先の明示、プロフィール・ユーザーアカウント・ユーザー設定の区別、およびメール本体の入出力との区別。
- 重複スキップと既存データ保持、メールのコピー・移動・完全削除の説明と警告、移行元・移行先フォルダー設定と画面表示。
- 連絡先・メールルール・アカウントの競合選択と一括操作、同一メールアドレスの連絡先で両方を残せない制限、既存アカウントの設定置換と認証情報・既存メール等の維持、取込後の再接続と同期開始。
- アップロード進捗・処理状態・日時・複数形・連結文言、延期B 3キー・D 1キーと関連文言、失敗・中断・再開、サーバー描画・htmx更新・JS表示の整合性。
- 画面幅・折り返し・アクセシブル名・読み上げ。ブラウザー・実機確認は未実施。
