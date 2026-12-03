# P7-A8 セキュリティ・認証：対象調査・再分類・作業単位案

この記録とJSONは独立レビュー前の暫定案。初回翻訳は行っていない。元候補を固定し、関連対象外キーは参照に留める。

## 基準と照合

v0.26.0。翻訳HEAD `0dacd47ecd24e8df317c79c2eb4ca69cd07498d6`、調査HEAD `d926cec5222b47039c0147d08cad3164a81716b9`。着手時は両方クリーンで追跡参照も一致。P6のセキュリティ・認証／A／untranslatedを独立抽出し88キー、現行untranslated 88、英日同値88、辞書欠落0、P7-A1〜A7元候補との重複0。進捗はuntranslated 4,948、translated 116、reviewed 2,570、intentional_english 26、context_needed 0、計7,660。

## 実装と翻訳判断

- イベント名は `internal/handler/security_events.go` の種別・成功判定で選ばれ、管理画面では主体と対象を別列に表示する。主体名なしはSystem、対象名なしはInstanceの代替表示であり、常に実体を特定できるとは限らない。本人履歴は対象ユーザーに限定し、イベントの発生日時・結果・詳細を表示する。ユーザー削除は開始と完了、パスワードリセットは要求と完了、ローカル復旧は開始、招待は発行と失効、インスタンスのセットアップアクセスは発行・更新・検証・完了を区別する。発生条件は `internal/auth/admin_user_deletion.go`、`admin_user_invitation.go`、`password_reset_request.go`、`local_recovery.go`、`setup_state.go`、`setup_access.go` を参照。イベントの成功は操作全体の完了を常に意味しない。
- 外部サービスによるサインインはGoferのユーザーに外部IDを関連付ける機能であり、メールアカウント接続とは異なる。Google／Microsoftはプロバイダーが未構成ならNot configured、構成済みでIDなしならNot connected、IDがあればConnected。Connect／DisconnectはサインインIDの関連付けを変更する。画面の説明・認可範囲と最後の認証手段の制約は対象外文言と合わせて確認する（`internal/views/password_security.templ`）。
- パスキーの追加は登録、Removeは個別登録の削除。追加TOTPのConfirm changeは設定変更の確認であり、コード確認ではない。TOTP登録済み・直近の本人確認・管理者のロック状態で変更可否が決まる。パスワードは設定済み状態と変更フォームの現行・新規・確認入力を区別する。
- リカバリーコード生成は仮バッチで、保存確認とReplaceの確定後に旧未使用コードの失効と新コードの挿入が同一トランザクションで行われる。別バッチ生成は未確定の生成をやり直す。Revokeは既存の未使用コードの失効。TOTPと直近の本人確認が前提（`internal/auth/mfa_management.go`、`internal/handler/mfa_security.go`）。
- セッション欄のSigned in／Last activeは日時項目、Signed outは終了日時項目および終了状態であり、イベント名と区別する。現在と他の有効セッション、古い履歴を区別し、全他セッションの操作は現在を除く。重要操作前の追加本人確認はTOTPまたはパスキーで、どちらもない場合はログアウトして再サインインする。直近確認の上限は10分（`internal/auth/mfa_management.go`、`assurance_policy.go`）。
- TOTPの新規設定／再設定ではQRと手動セットアップキーを表示し、新しいアプリのコードを検証する。再設定の確定は旧TOTP認証情報を失効、新規を登録し、既存セッションを失効させたうえ現在の利用を新しいセッションに引き継ぐ。無効化は未使用リカバリーコードも失効し、セッションを更新する。新規設定時も以前の未使用コードを失効する。再設定時の既存リカバリーコードについては新規設定・無効化と同一視しない。
- Microsoftデバイス認証はOutlookメール接続のOAuthフロー（`internal/handler/microsoft_device_signin.go`）。コピーアイコンはコードのコピー、リンクはコピーを試みMicrosoftの画面を開く。クリップボード失敗は無視されうる。手順2は手順1との関係に依存しBへ延期。ページタイトルは既存の `Gofer - …` 形式と照合する。

## 再分類

| 機能領域 | A | B | C | D | 計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| イベント・アクティビティ | 23 | 0 | 0 | 0 | 23 |
| 外部サービスによるサインイン | 9 | 0 | 0 | 0 | 9 |
| ローカル・パスキー・パスワード | 16 | 0 | 0 | 0 | 16 |
| 共通見出し | 2 | 0 | 0 | 0 | 2 |
| リカバリーコード | 8 | 0 | 0 | 0 | 8 |
| セッション・本人確認 | 14 | 0 | 0 | 0 | 14 |
| 認証アプリ・TOTP | 10 | 1 | 0 | 0 | 11 |
| Microsoftデバイス認証 | 4 | 1 | 0 | 0 | 5 |
| 合計 | 86 | 2 | 0 | 0 | 88 |

Aは独立した名称、操作、見出し、短い状態・日時項目。Bは番号付き手順に依存する `signin.device.step_paste` と、再設定の開始・確定の両段階で使われる `security.totp.submit.replace`。C・Dは0。具体的な用途、分類根拠、使用箇所、延期理由は下表とJSONに記す。

## グループ・既存訳・バッチ案

固定A 86キー／86グループ、異なる英語原文84種類。原文が同じでも用途の違う組はJSONの `different_use_same_source` に記録し、機械的に統合しない。全領域のreviewed／intentional_englishから同一原文を検索し、9キーに9参照を収録した。参照の原文・現行訳・進捗・両SHA-256・使用箇所と用途比較はJSONに記載し、ハッシュ不一致は0。原文の一致だけで流用しない。認証・リカバリーの関連確定訳も各キーの semantic_reviewed_candidates に原文・訳文・両ハッシュと用途比較を記録した。

正本 `internal/i18n/GLOSSARY-ja.md` のローカルサインイン、外部サービスでのサインイン、2段階認証アプリ、認証コード、2段階認証情報、リカバリーコード生成・保存、2段階認証アプリの再設定を参照する。Application sign-inの用語集記述は画面全体との照合待ちの候補であり確定扱いしない。一般的な独立操作は既存確定訳を優先し、対象が異なれば個別に判断する。

単一バッチ **P7-A8-1：86キー／86グループ**を提案する。認証・履歴・セッションの用語を同時にレビューする。

## 全キーの用途と分類

| キー | 原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `security.activity.events` | Security activity events | A | 本人のセキュリティ履歴ダイアログ内イベント一覧のアクセシブル名 |
| `security.activity.view` | View activity | A | 本人のセキュリティ履歴一覧を開くボタン |
| `security.apps.connect` | Connect | A | Google／MicrosoftのGoferサインインIDを関連付けるボタン。プロバイダー設定済み・未接続・本人確認済みの場合 |
| `security.apps.connected` | Connected | A | 外部サインインIDの関連付け済み状態。メール接続状態ではない |
| `security.apps.connected_identities` | Connected sign-in identities | A | OIDCの関連付け済みサインインID一覧のアクセシブル名 |
| `security.apps.disconnect` | Disconnect | A | GoferサインインIDの関連付けを解除する操作・確認見出し。最後の認証手段等では制限される |
| `security.apps.learn` | Learn what application sign-in authorizes | A | 外部サービスでのGoferサインインが認可する範囲の説明を開くボタンのアクセシブル名 |
| `security.apps.not_configured_short` | Not configured | A | サインインプロバイダーがインスタンスで未設定の表示 |
| `security.apps.not_connected` | Not connected | A | 設定済みサインインプロバイダーにIDを関連付けていない状態 |
| `security.apps.providers` | Sign-in providers | A | Goferサインイン用プロバイダー一覧のアクセシブル名 |
| `security.apps.title` | Application sign-in | A | 外部IDを使うGoferサインインの設定カード見出し |
| `security.event.actor.system` | System | A | 管理者のイベント一覧で主体ユーザー名が空のときの代替表示 |
| `security.event.subject.instance` | Instance | A | 管理者のイベント一覧で対象ユーザー名が空のときの代替表示 |
| `security.event.title.account_disabled` | Account disabled | A | 管理者がGoferユーザーを無効にしたイベント名 |
| `security.event.title.account_enabled` | Account enabled | A | 管理者がGoferユーザーを有効にしたイベント名 |
| `security.event.title.credential_changed` | Security credential changed | A | 認証情報の変更成功イベント名。パスワード、TOTP、パスキー等を含みうる |
| `security.event.title.deletion_started` | User deletion started | A | 管理者によるユーザー削除の開始イベント名。削除完了ではない |
| `security.event.title.identity_linked` | Sign-in identity connected | A | Goferサインイン用外部IDの関連付け成功イベント名 |
| `security.event.title.identity_unlinked` | Sign-in identity disconnected | A | Goferサインイン用外部IDの関連付け解除成功イベント名 |
| `security.event.title.invitation_issued` | Enrollment invitation issued | A | Goferユーザー登録用の招待発行イベント名。再発行も含む |
| `security.event.title.invitation_revoked` | Enrollment invitation revoked | A | ユーザー登録用招待の失効イベント名 |
| `security.event.title.local_recovery` | Local account recovery started | A | ローカル操作によるアカウント復旧の開始イベント名。復旧完了ではない |
| `security.event.title.password_change_required` | Password change required | A | 管理者が対象ユーザーにパスワード変更を必須に設定したイベント名 |
| `security.event.title.policy_changed` | Security policy changed | A | セキュリティポリシー変更イベント名 |
| `security.event.title.recovery_code_used` | Recovery code used | A | リカバリーコード使用イベント名 |
| `security.event.title.reset_requested` | Password reset requested | A | ユーザーがパスワードリセットを要求したイベント名。リセット完了ではない |
| `security.event.title.setup_issued` | Setup access issued | A | インスタンス初期化時のセットアップアクセストークン発行イベント名 |
| `security.event.title.setup_rotated` | Setup access rotated | A | ローカル操作によるセットアップアクセストークンの更新イベント名 |
| `security.event.title.setup_verified` | Setup access verified | A | セットアップアクセストークンの検証成功イベント名。セットアップ完了ではない |
| `security.event.title.signed_in` | Signed in | A | Goferへのサインイン成功イベント名 |
| `security.event.title.signed_out` | Session signed out | A | セッション失効成功のイベント名。履歴の日時欄と区別 |
| `security.event.title.user_deleted` | User deleted | A | 管理者によるユーザー削除完了イベント名。開始とは別 |
| `security.local.identifier` | Local sign-in identifier | A | ローカルサインイン識別子の定義リストにつくアクセシブル名 |
| `security.local.title` | Local sign-in | A | Goferのローカル認証方式のカード見出し |
| `security.mail.title` | Mail security | A | メールセキュリティ設定カードの見出し |
| `security.page_title` | Security settings | A | 設定ページのブラウザタイトル用のセキュリティ設定名。page.titleで包む |
| `security.passkey` | Passkey | A | 追加本人確認画面のパスキー方式の名称 |
| `security.passkeys.add` | Add passkey | A | パスキー登録ダイアログの起動・見出し・登録送信。直近の本人確認が必要 |
| `security.passkeys.extra_totp_confirm` | Confirm change | A | パスキー使用時の追加TOTP要件の変更を確認するボタン。設定変更自体の確認でありコード入力ではない |
| `security.passkeys.name` | Passkey name | A | 新しく登録するパスキーの名称入力欄 |
| `security.passkeys.registered` | Registered passkeys | A | 登録済みパスキーの一覧のアクセシブル名 |
| `security.passkeys.remove` | Remove passkey | A | 個別パスキーの削除ボタン・確認見出し。削除可否と本人確認に依存 |
| `security.passkeys.title` | Passkeys | A | パスキー管理カードの見出し |
| `security.password.change` | Change password | A | 既存パスワードの変更ダイアログの起動・見出し・送信。MFA必須なら直近本人確認が必要 |
| `security.password.confirm` | Confirm new password | A | 変更フォームの新しいパスワード再入力欄 |
| `security.password.current` | Current password | A | 変更フォームの現在のパスワード入力欄 |
| `security.password.new` | New password | A | 変更フォームの新しいパスワード入力欄 |
| `security.password.not_set` | Not set | A | パスワード未設定の状態。ローカルID未設定とは別 |
| `security.password.set` | Set | A | パスワード設定済み状態。設定する操作ではない |
| `security.recovery.different_batch` | Generate a different batch | A | 保存確認前の仮コードを破棄し、別の仮バッチ生成を開始する操作 |
| `security.recovery.generate` | Generate new recovery codes | A | 有効なTOTPと直近本人確認がある場合に新しい仮リカバリーコードを生成する操作 |
| `security.recovery.new_codes` | New recovery codes | A | 新規コード一覧のアクセシブル名。設定画面のほかログイン復旧画面でも使用 |
| `security.recovery.replace` | Replace old recovery codes | A | 保存確認後、仮コードを有効化し、旧未使用コードを失効させる確定操作 |
| `security.recovery.revoke` | Revoke recovery codes | A | 未使用で有効なリカバリーコードを失効させる操作 |
| `security.recovery.revoke_action` | Revoke codes | A | リカバリーコード失効の確認ダイアログに渡す操作名 |
| `security.recovery.save_title` | Save the new recovery codes | A | 仮生成した新コードの保存と保存確認を促すパネル見出し |
| `security.recovery.title` | Recovery codes | A | リカバリーコード管理カードの見出し |
| `security.sessions.active` | Active | A | 現在以外で有効なセッションの状態バッジ |
| `security.sessions.last_active` | Last active | A | セッションの最終利用日時を示す読み上げ用項目名 |
| `security.sessions.list` | Current and recent sessions | A | 現在と最近のセッション一覧のアクセシブル名。履歴一覧でも同じ行部品を使用 |
| `security.sessions.older` | Older sessions | A | 過去のセッション履歴ダイアログ見出し |
| `security.sessions.revoke_others` | Sign out all other sessions | A | 現在以外の全有効セッションを失効させる確認操作 |
| `security.sessions.show_older` | Show older | A | 省略された過去のセッションをダイアログで開く操作 |
| `security.sessions.sign_out` | Sign out | A | 現在以外の有効セッションを個別に失効させる確認操作 |
| `security.sessions.signed_in` | Signed in | A | セッションのサインイン日時についての読み上げ用項目名。イベント名ではない |
| `security.sessions.signed_out` | Signed out | A | 無効になったセッションの状態バッジと終了日時の読み上げ用項目名。終了理由は手動サインアウトに限らない |
| `security.sessions.title` | Sessions | A | セッション管理カードの見出し |
| `security.sign_in_again` | Sign in again | A | 追加認証手段がないときログアウトして再サインインするボタン |
| `security.start_over` | Start over | A | TOTP設定途中のチャレンジを作り直す操作 |
| `security.totp.code_label.replace` | Code from the new authenticator | A | 再設定用の新しい認証アプリから得るコードの入力欄 |
| `security.totp.manual_key` | Manual setup key | A | TOTP新規設定・再設定の手動設定用秘密キーの表示ラベル |
| `security.totp.manual_key_label.new` | New authenticator manual setup key | A | 新規登録の手動セットアップキーにつくアクセシブル名 |
| `security.totp.manual_key_label.replace` | Replacement authenticator manual setup key | A | 再設定用の手動セットアップキーにつくアクセシブル名 |
| `security.totp.set_up` | Set up an authenticator app | A | TOTP認証情報がないときの認証アプリ新規設定開始ボタン |
| `security.totp.submit.replace` | Replace authenticator app | B | 既存TOTPの再設定開始と新しいコード検証後の確定に共用。延期：開始と確定の両段階に適切な表現を周辺文言と検討する。 |
| `security.totp.title` | Authenticator app (TOTP) | A | TOTP認証アプリ設定カードの見出し |
| `security.totp.turn_off` | Turn off | A | TOTPを無効にする確認操作。代替認証手段やポリシーによって制限 |
| `security.totp.verify_title.new` | Verify the new authenticator | A | 新しい認証アプリからのコード入力を求める新規設定パネル見出し |
| `security.totp.verify_title.replace` | Verify the replacement authenticator | A | 再設定用の認証アプリからのコード入力を求めるパネル見出し |
| `security.username.not_set` | Not set | A | Goferローカルサインインのユーザー名が空の状態。パスワードの設定状態とは別 |
| `security.verify.code` | Authenticator app code | A | 重要操作前の追加本人確認画面で認証アプリコードを入力する欄 |
| `security.verify.code_button` | Verify code | A | 追加本人確認画面で入力済みTOTPコードを検証する送信ボタン |
| `security.verify.passkey_button` | Verify with a passkey | A | 追加本人確認を登録済みパスキーで行うボタン |
| `signin.device.copy` | Copy code | A | Outlookメール接続に使うMicrosoftデバイスコードのコピーアイコンのアクセシブル名 |
| `signin.device.open` | Copy code and open Microsoft | A | デバイスコードのコピーを試みMicrosoft認証画面を開くリンク。コピー成功は保証されない |
| `signin.device.step_paste` | 2. Paste it at Microsoft | B | Outlook接続の番号付き手順2。手順1でコピーしたコードをMicrosoftへ貼り付ける指示。延期：手順1、コード、画面を開く操作との順序・指示対象を保つ必要がある。 |
| `signin.device.title` | Connect Outlook | A | Outlookメールアカウント接続のデバイス認証画面見出し |
| `signin.title.device` | Gofer - Connect Outlook | A | Outlookメール接続デバイス認証画面のブラウザタイトル。既存Gofer - 形式と照合 |

## 同一原文・対象外・後続確認

- `Signed in`：security.event.title.signed_in：Goferへのサインイン成功イベント名／security.sessions.signed_in：セッションのサインイン日時についての読み上げ用項目名。イベント名ではない。
- `Not set`：security.password.not_set：パスワード未設定の状態。ローカルID未設定とは別／security.username.not_set：Goferローカルサインインのユーザー名が空の状態。パスワードの設定状態とは別。

対象外文言はJSONの `related_keys` と各キーの `related_outside_keys` に記載。特に認証プロバイダーの認可範囲、認証情報変更によるセッション失効、リカバリーコード保存確認、手順前後、日時文言と整合させる。後続では全参照の利用箇所の役割、実際の画面幅・読み上げ、本人確認の猶予時間、異常経路を確認する。ブラウザ・実機確認は未実施。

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

## P7-A8 後続確認事項

- 外部サービスでのGoferサインインとメールアカウント接続、外部IDの関連付け・解除と認可範囲の画面上の区別。
- セキュリティイベント名と結果・詳細・日時、成功・失敗・開始・完了・無効化・有効期限切れの整合性。セットアップトークンの発行・再発行・検証とセットアップ完了も区別する。
- リカバリーコードの仮生成・再生成・保存確認・置き換え・失効の各段階。
- 現在と他のセッション、およびSigned out「終了」の状態バッジと日時項目の読み上げ。
- TOTP新規設定・再設定・無効化による認証情報、リカバリーコード、セッションへの影響。手動設定用キーと既存セットアップキーの文言、本人確認の猶予時間と追加認証表示。
- B延期の認証アプリ再設定操作とMicrosoftデバイス認証手順。ブラウザーでの表示幅・折り返し・アクセシブル名・読み上げ・異常経路。

これらは今回の確定を妨げない。ブラウザー・実機確認は未実施。
