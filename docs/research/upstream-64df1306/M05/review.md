# M05 初回対訳表

検索対象のタイトル・説明・カテゴリに加えて検索用の別名を照合する機能です。別名63キーは画面に直接表示されず、検索結果への導線として使用されます。原文のカンマ＋空白を維持し、検索語単位で自然な日本語にします。大文字小文字を区別せず、入力を空白で分割してすべての語が一致する候補を順位付けします。別名は語頭一致（漢字で始まる検索語は部分一致）なので、独立した語で区切ることが重要です。英字の規格・サービス名を維持し、必要な日本語別名を補います。設定名・説明は既存確定訳が別途検索対象になります。

基準 64df13065af1ab2a52bf356ec4a87dd964677e12。新規69キー。辞書・進捗未変更。

## M05-G01 管理画面検索の別名・検索語（19キー）

| ID | 英語原文 | 日本語案 | 機能・用途 |
|---|---|---|---|
| M05-G01-01 | log, audit, history, events, sign-ins, failed | ログ, 監査, 履歴, イベント, サインイン, ログイン, 失敗 | 管理者操作・セキュリティの履歴 |
| M05-G01-02 | admin, owner, help desk, delegate | 管理者, オーナー, ヘルプデスク, 委任 | 管理者一覧・管理権限 |
| M05-G01-03 | pictures, photos, logos | 画像, 写真, ロゴ, アバター | プロフィール画像のチェック |
| M05-G01-04 | branding, name, banner, announcement, login page | ブランディング, 名前, バナー, お知らせ, ログイン画面, サインイン画面 | Goferサーバー名・サインインメッセージのポリシー |
| M05-G01-05 | environment variables, server settings, GOFER, Docker | 環境変数, サーバー設定, GOFER, Docker | Goferの起動時の設定 |
| M05-G01-06 | teams, members, departments | チーム, メンバー, 部署 | グループ管理 |
| M05-G01-07 | background, running, queue, progress, stop | バックグラウンド, 実行中, キュー, 進捗, 中止 | ジョブ一覧・中止操作 |
| M05-G01-08 | limit, maximum, quota | 制限, 上限, 最大, クォータ | アカウント登録数の上限ポリシー |
| M05-G01-09 | base URL, web address, HTTPS, encryption, port, listen | ベースURL, Webアドレス, HTTPS, 暗号化, ポート, 待ち受け | Goferの公開URL・待受アドレス |
| M05-G01-10 | IP addresses, allowed networks, trusted proxies, reverse proxy, local network, CIDR | IPアドレス, 許可ネットワーク, 信頼するプロキシ, リバースプロキシ, ローカルネットワーク, CIDR | Goferへの接続元ネットワーク設定 |
| M05-G01-11 | webhooks, push, notifications, real time | Webhook, Webフック, プッシュ, 通知, リアルタイム | Webhook通知の設定 |
| M05-G01-12 | rules, restrictions, permissions, allow, limits, defaults | ルール, 制限, 権限, 許可, 上限, 既定値 | ポリシー一覧 |
| M05-G01-13 | delete old events, keep, days, log | 古い履歴の削除, 保持, 保存期間, 日数, ログ | セキュリティ・管理者操作履歴の保存期間 |
| M05-G01-14 | permissions, rights, access, help desk | 権限, アクセス権, アクセス, ヘルプデスク | 管理者の役割一覧 |
| M05-G01-15 | API, token, automation, scripts, bot | API, トークン, 自動化, スクリプト, ボット | サービスアカウント |
| M05-G01-16 | login, OAuth, single sign-on, SSO, OpenID Connect, client ID, Google, Microsoft | ログイン, OAuth, シングルサインオン, SSO, OpenID Connect, クライアントID, Google, Microsoft | サインイン設定・サインイン方法ポリシー |
| M05-G01-17 | disk space, database, size, offline, download | ディスク容量, データベース, サイズ, オフライン, ダウンロード | 保存容量・メール事前保存ポリシー |
| M05-G01-18 | status, performance, load, problems, database | 状態, パフォーマンス, 負荷, 問題, データベース | システムの状態 |
| M05-G01-19 | people, invite, invitation, add user, reset password, suspend, delete user | ユーザー, 招待, ユーザー追加, パスワード再設定, 無効化, ユーザー削除 | 一般ユーザー管理 |

## M05-G02 設定検索の操作・結果（6キー）

| ID | 英語原文 | 日本語案 | 機能・用途 |
|---|---|---|---|
| M05-G02-01 | The settings could not be loaded. Type again to retry. | 設定を読み込めませんでした。再入力して再試行してください。 | 検索対象の取得失敗（再入力で再取得） |
| M05-G02-02 | No settings found | 該当する設定はありません | 検索一致なし |
| M05-G02-03 | {count} result | 検索結果：{count}件 | 一致結果数・単数 |
| M05-G02-04 | {count} results | 検索結果：{count}件 | 一致結果数・複数 |
| M05-G02-05 | Clear search | 検索をクリア | 検索入力を消去するボタン |
| M05-G02-06 | Search settings | 設定を検索 | 検索欄のラベル・プレースホルダー |

## M05-G03 設定検索の用途別検索語（44キー）

| ID | 英語原文 | 日本語案 | 機能・用途 |
|---|---|---|---|
| M05-G03-01 | add account, mailbox, server, folders, calendar, password, Gmail, Outlook, IMAP | アカウント追加, メールボックス, サーバー, フォルダー, カレンダー, パスワード, Gmail, Outlook, IMAP | アカウント設定 |
| M05-G03-02 | Claude, ChatGPT, assistant, connector, API | Claude, ChatGPT, アシスタント, コネクター, API | AIアクセス（MCP） |
| M05-G03-03 | Google, Microsoft, single sign-on, SSO, login | Google, Microsoft, シングルサインオン, SSO, ログイン | 外部サービスでのサインイン |
| M05-G03-04 | 2FA, two-factor, two-step, MFA, one-time code | 2FA, 2要素認証, 2段階認証, MFA, 多要素認証, ワンタイムコード | 認証アプリ・認証ポリシー |
| M05-G03-05 | address book, collect addresses, add automatically | アドレス帳, アドレス収集, 自動登録 | 検出した連絡先の自動作成 |
| M05-G03-06 | dark mode, light mode, night, theme, system | ダークモード, ライトモード, 夜間, テーマ, システム | カラーモード |
| M05-G03-07 | plain text, rich text, HTML, Markdown | プレーンテキスト, リッチテキスト, HTML, Markdown | メール形式 |
| M05-G03-08 | write, new email, popup, window, full screen | 作成, 新規メール, ポップアップ, ウィンドウ, 全画面 | メール作成画面の表示方法 |
| M05-G03-09 | senders, recipients | 差出人, 宛先 | 連絡先の検出元 |
| M05-G03-10 | alerts, push, new mail notifications | アラート, プッシュ, 新着メール通知 | デスクトップ通知・Web Pushポリシー |
| M05-G03-11 | problems, errors, logs, avatars | 問題, エラー, ログ, プロフィール画像, アバター | 診断 |
| M05-G03-12 | mailto, default mail app | mailto, 既定のメールアプリ | メールリンク |
| M05-G03-13 | backup, move, migrate, restore | バックアップ, 移動, 移行, 復元 | エクスポートとインポート |
| M05-G03-14 | typeface, Google Fonts, lettering | 書体, Google Fonts, 文字 | フォント |
| M05-G03-15 | threads, conversation view, thread | スレッド, 会話表示 | スレッドごとにまとめる設定 |
| M05-G03-16 | licenses, credits, open source | ライセンス, クレジット, オープンソース | オープンソースソフトウェア |
| M05-G03-17 | infinite scroll, pages, pagination | 無限スクロール, ページ, ページ分割 | 一覧のスクロール方法 |
| M05-G03-18 | username, login | ユーザー名, ログイン | ローカルサインイン |
| M05-G03-19 | backup, mbox, download | バックアップ, mbox, ダウンロード | メールのエクスポート |
| M05-G03-20 | exceptions, proxy, unencrypted, local network, certificate, blocked server | 例外, プロキシ, 暗号化なし, ローカルネットワーク, 証明書, 接続拒否 | メールのセキュリティ・例外ポリシー |
| M05-G03-21 | migrate, transfer, move accounts | 移行, 転送, アカウント間の移動 | メールのコピー・移動 |
| M05-G03-22 | dark mode, plain text, original, HTML | ダークモード, プレーンテキスト, オリジナル, HTML | メール本文の配色・表示形式 |
| M05-G03-23 | Jitsi, video call, Google Meet, Teams, conference | Jitsi, ビデオ通話, Google Meet, Teams, 会議 | オンライン会議・会議サーバーポリシー |
| M05-G03-24 | outbox, queue, sending, failed, waiting | 送信トレイ, キュー, 送信中, 失敗, 待機中 | メールの処理 |
| M05-G03-25 | proxy, SOCKS, VPN, Tor | プロキシ, SOCKS, VPN, Tor | 個人プロキシ・関連ポリシー |
| M05-G03-26 | custom theme, colors, palette, logo | カスタムテーマ, 色, カラーパレット, ロゴ | カスタムテーマ |
| M05-G03-27 | reading pane, preview, split view, columns, list only | 閲覧ペイン, プレビュー, 分割表示, 列, 一覧のみ | 画面の配置 |
| M05-G03-28 | fingerprint, face, security key, biometric, passwordless | 指紋, 顔認証, セキュリティキー, 生体認証, パスワードレス | パスキー |
| M05-G03-29 | faster, speed, preload, data usage | 高速化, 速度, 先読み, データ使用量 | ポインターを合わせたときの先読み |
| M05-G03-30 | backup, settings, preferences | バックアップ, 設定, 環境設定 | ユーザー設定のエクスポート |
| M05-G03-31 | backup codes, 2FA, lost phone | バックアップコード, 2FA, スマートフォン紛失 | リカバリーコード |
| M05-G03-32 | tracking, pictures, external images, block images, privacy | トラッキング, 画像, 外部画像, 画像のブロック, プライバシー | 外部画像の表示設定 |
| M05-G03-33 | filters, automatic, sort, move | フィルター, 自動, 振り分け, 移動 | メールルール |
| M05-G03-34 | devices, sign out, log out, browsers | デバイス, サインアウト, ログアウト, ブラウザー | セッション管理 |
| M05-G03-35 | check for new mail, refresh, interval, minutes | 新着メールの確認, 更新, 間隔, 分 | 同期間隔・最短同期間隔ポリシー |
| M05-G03-36 | real time, push, instant, refresh | リアルタイム, プッシュ, 即時, 更新 | アカウントの同期方式 |
| M05-G03-37 | bold, thin, light, heavy, font | 太字, 細字, ライト, ヘビー, フォント | 文字の太さ |
| M05-G03-38 | 24-hour, 12-hour, AM, PM, clock | 24時間制, 12時間制, AM, PM, 時計 | 時刻の表示形式 |
| M05-G03-39 | time zone, UTC, clock, region | タイムゾーン, UTC, 時計, 地域 | タイムゾーン |
| M05-G03-40 | combined inbox, all inboxes, all accounts | 統合受信トレイ, すべての受信トレイ, すべてのアカウント | 統合フォルダー |
| M05-G03-41 | labels, categories | ラベル, カテゴリ | 統合タグ |
| M05-G03-42 | upgrade, new version, release | アップグレード, 新バージョン, リリース | 更新情報 |
| M05-G03-43 | theme, look, skin, design, Classic, Minimal, Express | テーマ, 外観, スキン, デザイン, クラシック, ミニマル, エクスプレス | 表示スタイル |
| M05-G03-44 | Monday, Sunday, Saturday, calendar | 月曜日, 日曜日, 土曜日, カレンダー | 週の開始曜日・関連ポリシー |
