# Japanese glossary

These are the standard Japanese terms for Gofer's interface. Keep new messages consistent with them. Check the source key and its use when a term has more than one meaning.

## Mail

| English | 日本語 | Usage |
|---|---|---|
| Inbox | 受信トレイ | Standard role folder, not an arbitrary folder named “Inbox”. |
| Sent | 送信済み | Standard role folder. |
| Drafts | 下書き | Draft messages and the drafts folder use context-appropriate wording. |
| Spam | 迷惑メール | Standard role folder. Keep “スパム” for technical explanations or provider terminology when needed. |
| Trash | ゴミ箱 | Standard role folder. |
| Archive | アーカイブ | Mail action and destination. |
| Starred / star | スター付き / スターを付ける | Message state/action. Check source wording for unstar. |
| Scheduled | 送信予約 | Messages scheduled to be sent. |
| Folder | フォルダー | Location or mailbox container. |
| Local folders | ローカルフォルダー | Local Gofer storage scope. |
| Unified folders | 統合フォルダー | Cross-account view. |
| Label | ラベル | Provider or Gofer classification attached to messages. |
| Tag | タグ | Gofer rule/category concept where source distinguishes it from labels. Candidate: use「ラベル」throughout mail UI if implementation treats both identically. Confirm per key before merging. |
| Thread / conversation | スレッド | Group of related messages. Candidate「会話」is natural in some screens, but consistent with common Japanese mail UI and search wording needs review. |
| Message | メール / メッセージ | User-facing mail item:「メール」. Technical MIME/server object:「メッセージ」. |
| Mailbox | メールボックス | Account/server mailbox, not the Gofer account profile. |
| Compose | 作成 / メールを作成 | Button/menu may use「作成」if context says mail; explanatory copy uses full form. |
| Reply / Reply all | 返信 / 全員に返信 | Message actions. |
| Forward | 転送 | Message action. |
| Attachment | 添付ファイル | User-facing file. |
| Mark as read / unread | 既読にする / 未読にする | Use「既読にする」for the action label. |
| Move to | 移動 | Dialog/action. Name the destination in context. |
| Schedule send | 送信予約 | Delay delivery until selected time. |
| From / To / Cc / Bcc | 差出人 / 宛先 / CC / BCC | UI headers. Preserve actual RFC header names and address values. |
| Subject | 件名 | Mail field. |
| Search | 検索 | Search action and UI. |
| Filter | フィルター | Search condition or active filter; distinguish from a mail rule. |
| Rule / mail rule | ルール / メールルール | Automatic processing conditions/actions. Use「振り分けルール」only when the source specifically means filing. |
| Newsletter | ニュースレター | Message category. |
| Remote images | 外部画像 | Images loaded from outside the message; explain privacy implications in context. |
| Signature | 署名 | Compose signature. |
| Identity | 差出人情報 | Sender identity used to compose mail; distinguish from authentication identity. Candidate「送信者ID」not preferred without UI context. |

## Accounts, contacts, calendar

| English | 日本語 | Usage |
|---|---|---|
| Account (mail provider connection) | アカウント | Connected service and credentials. |
| Gofer user account | ユーザーアカウント | Application sign-in account; add「ユーザー」where ambiguous. |
| Profile (sign-in profile) | プロフィール | Person's Gofer settings and sign-in context. |
| Profile (export/import file) | プロファイル | Candidate「設定ファイル」may be clearer; verify exact format and UI. |
| Contacts | 連絡先 | People/contact records and navigation section. |
| Address book | アドレス帳 | Source/provider or a named address book. Keep distinct from a person record. |
| Calendar | カレンダー | Calendar container. |
| Event | 予定 | Calendar item. Prefer「イベント」only in protocol/API or provider terminology. |
| Series / occurrence | 予定シリーズ / 個々の予定 | Recurring series versus one instance. |
| Guest / organizer | 参加者 / 主催者 | Calendar event roles. |
| Reminder | リマインダー | Calendar alert before an event. |
| Subscription | 購読 | Read-only calendar feed subscription. Distinguish from user account subscription. |

## Settings, security, administration

| English | 日本語 | Usage |
|---|---|---|
| Settings | 設定 | UI section. |
| Appearance | 外観 | Visual theme and layout settings. |
| Theme / style | テーマ / スタイル | Theme colors versus Classic/Minimal/Express style selector. |
| Sync / synchronization | 同期 / 同期処理 | Action or process. |
| Sync interval | 同期間隔 | Repeat interval, e.g.「5分ごと」. |
| Polling | ポーリング / 定期確認 | Use「ポーリング」in technical diagnostics; use「定期確認」for a user-facing interval label. |
| Sign in / sign out | サインイン / サインアウト | Application authentication. For mail provider flows, use「ログイン」if the actual provider screen says so. |
| Password / app password | パスワード / アプリ用パスワード | Keep provider-specific names verbatim if they differ. |
| Passkey | パスキー | Standard term. |
| Authenticator app | 認証アプリ | Setup/user-facing UI. |
| TOTP | TOTP | Protocol acronym. Explain as「認証アプリで生成する確認コード」for users. |
| Two-factor authentication | 2要素認証 | Technical standard phrasing;「二段階認証」はprovider language only when matching its UI. |
| Recovery code | リカバリーコード | Security setup and sign-in. Candidate「復旧コード」needs product-context review. |
| Session | セッション | Sign-in session. |
| Token | トークン | Preserve token type in surrounding text: setup, reset, invitation, access. |
| Credential | 認証情報 | Username/password, token or key as applicable. |
| Administrator / admin panel | 管理者 / 管理画面 | Person/role and UI. |
| User | ユーザー | Gofer application account holder. |
| Owner (initial setup role) | 所有者 | The Gofer user that owns existing or newly initialized data during initial setup. Keep distinct from「管理者」, which is an administrative role. |
| Setup token | セットアップトークン | Private token used to open initial setup. Keep distinct from invitation and password-reset tokens. |
| Username | ユーザー名 | Identifier used to sign in to a Gofer account. |
| Allowlist | 許可リスト | Host/network policy. |
| Exception | 例外 | Explicitly approved security exception. |
| Plaintext | 平文 | Unencrypted network traffic. |
| Private network | プライベートネットワーク | Technical explanation; user-facing help may say「ローカルネットワーク」when accurate. |
| Diagnostics | 診断 | Troubleshooting/operational information. |
| Provider | プロバイダー | Service implementation, e.g. Google; use「サービス」in general help when clearer. |
| Server | サーバー | Host providing protocol service. |
| Timeout | タイムアウト | Maximum wait; do not translate as expiration. |

## Dates, time, and counts

| English | 日本語 | Usage |
|---|---|---|
| Time of day | 時刻 | Point in time, e.g. 15:04. |
| Duration | 時間 / 所要時間 | Elapsed length. Include「分間」where natural and needed. |
| Elapsed time | 経過時間 | Time since event; relative display uses「5分前」. |
| Validity period | 有効期間 | How long a token/invitation remains valid. |
| Expiration / expires | 有効期限 / 期限切れ | Deadline/state. |
| Retry in | N分後に再試行 | Delay before another attempt. |
| Every N minutes | N分ごと | Repeating cadence, not a clock time. |
| Date / date range | 日付 / 日付範囲 | Calendar dates. |
| Time range | 時刻範囲 | Clock times; distinguish from duration. |
| Count | 件数 / 通 / 人 / 個 | Choose counter by the actual entity being counted. |
| One / other plural forms | Same Japanese wording by default | Keep both catalog keys and test counts and grammar in context. |
| 12-hour / 24-hour clock | 12時間制 / 24時間制 | Honor the saved user setting. Use 午前・午後 naturally for 12-hour display. |
| Relative date | 相対日付 | Today/yesterday and user-local date display. |

## Keep in English

Product, protocol, and standard names: Gofer, Gmail, Outlook, iCloud, IMAP, SMTP, JMAP, CalDAV, CardDAV, OAuth, Web Push, Passkey when used as a branded feature name, Classic, Minimal, Express. Do not translate code, URLs, host names, protocol identifiers, account/provider names, or external setting labels when exact matching is needed.

## Service setup and network

| English | 日本語 | Usage |
|---|---|---|
| Client ID | クライアントID | OAuth or external service setup field. |
| Client Secret | クライアントシークレット | OAuth client credential. |
| Redirect URI | リダイレクトURI | Exact callback value configured at the external provider. Preserve the URI itself. |
| Access Token | アクセストークン | Credential granting access to an API. |
| Refresh Token | リフレッシュトークン | Credential used to renew an access token. |
| SMTP Host | SMTPホスト | Outgoing mail server host field. |
| STARTTLS | STARTTLS | Protocol command/mode. Preserve capitalization. |
| Reverse Proxy | リバースプロキシ | Proxy in front of Gofer. |
| Rate Limit | レート制限 | Limit on request frequency. |
| Endpoint | エンドポイント | Specific protocol/service address. Preserve URI or host value. |
| Log Level | ログレベル | Logging verbosity setting. |
| Local sign-in | ローカルサインイン | Authentication to a Gofer account with its local identifier and credentials. Source keys `security.local.title`, `security.local.identifier`, `security.local.description`. |
| Application sign-in | 外部サービスでのサインイン | Source `security.apps.title` and related `security.apps.*` keys describe external federated identities used to sign in to Gofer. Candidate wording pending review against the full screen context. |

“Local sign-in” and “Application sign-in” name different authentication paths. The former uses Gofer's local account identifier and password/passkey. The latter uses an external identity provider. Keep the distinction explicit in headings and descriptions.
