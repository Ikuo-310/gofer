# M01 管理者：メールサーバーによるサインイン設定（初回訳）

基準 master 64df13065af1ab2a52bf356ec4a87dd964677e12。固定76キー・12グループ。すべて初回提案。承認前は候補辞書・進捗に反映しない。

## 機能の概要

メールサーバー自体へのサインインではなく、IMAP／JMAPのメールアカウントの認証情報でGoferへサインインする機能。管理者はメールアドレスのドメインごとにサインイン用の認証先を登録し、初回サインインでユーザーを登録できる選択肢と所属先グループも設定できる。許可先を変更・解除しても既に設定済みのメールアカウントでの認証が直ちに無効になるわけではない。登録待ちユーザーは許可先が必要。許可されるサーバーの登録は、それだけでメールのセキュリティポリシーを迂回しない。

既存用語集の「サインイン」「メールアカウント」「ユーザーアカウント」「メールのセキュリティ設定の変更」「暗号化なし」「アカウント設定」「再試行してください」を使用。管理者のユーザー詳細ページのMailboxesタブは既存確定訳「メールアカウント」。Noneは「なし」。Removeは外部メールサーバーそのものを削除しないためサインイン用の許可解除とした。人数句は共通単複。

参照：internal/views/admin_mail_servers.templ、internal/handler/admin_mail_servers.go（拒否条件、検出、保存・削除通知）、internal/auth/mail_login_servers.go（ドメイン・認証先、利用人数・登録待ち）、internal/auth/mail_login_new_people.go（自主登録）、internal/handler/admin_groups.go、admin_api_groups.go、admin_sign_in.go、internal/views/admin_audit_activity.go、admin_user_page.templ。旧正本GLOSSARY-ja.md、JA_TRANSLATION_GUIDELINES.mdに従う。


## M01-G01 管理画面・グループ割り当て

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G01-01<br>`admin.api.refused.group_in_use` | The group can't be deleted: it's gone already, or new people who join with their mail account are put in it. | グループはすでに削除されているか、メールアカウントで新規登録するユーザーの割り当て先になっているため削除できません。 | 管理APIのグループ削除拒否 |
| M01-G01-02<br>`admin.groups.error.new_people` | This group can't be deleted: new people who join with an address at {domain} are put in it. Choose another group for them under Sign-in first. | このグループは{domain}のメールアドレスで新規登録するユーザーの割り当て先になっているため削除できません。「サインイン」で別のグループを指定してください。 | 管理画面のグループ削除拒否と変更場所 |
| M01-G01-03<br>`admin.sign_in.mail_accounts` | Mail accounts | メールアカウント | サインイン設定の認証方法名 |
| M01-G01-04<br>`admin.sign_in.mail_accounts_per_person` | Turned on for each person, on the Mailboxes tab of their page | 各ユーザーの詳細ページの「メールアカウント」タブで個別に有効にします | 認証方法を有効にする場所の説明 |

## M01-G02 サーバー変更の監査履歴

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G02-01<br>`admin.audit.action.security.mail_login_server_added` | Approved {server} for signing in with addresses at {target} | ドメイン{target}のメールアドレスによるサインインに使用するメールサーバーとして{server}を許可 | 許可先追加の監査履歴 |
| M01-G02-02<br>`admin.audit.action.security.mail_login_server_changed` | Changed the approved server for signing in with addresses at {target} to {server} | ドメイン{target}のメールアドレスによるサインインに使用するメールサーバーを{server}に変更 | 許可先変更の監査履歴 |
| M01-G02-03<br>`admin.audit.action.security.mail_login_server_removed` | Removed {server}, the approved server for signing in with addresses at {target} | ドメイン{target}のメールアドレスによるサインインに使用するメールサーバー{server}の許可を解除 | 許可先解除の監査履歴 |

## M01-G03 メールサーバーの登録・一覧

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G03-01<br>`admin.mail_servers.add` | Add server | サーバーを追加 | 一覧の追加ボタン・追加確認ボタン |
| M01-G03-02<br>`admin.mail_servers.add_detail` | Passwords typed with an address of the domain are sent to this server. | このドメインのメールアドレスでサインインするときに入力したパスワードはこのメールサーバーに送信されます。 | 登録先のパスワード送信についての注意 |
| M01-G03-03<br>`admin.mail_servers.add_title` | Add a mail server people sign in with | サインインに使用するメールサーバーを追加 | 追加ダイアログのタイトル |
| M01-G03-04<br>`admin.mail_servers.added` | The mail server of {domain} was added. | ドメイン{domain}のメールサーバーを追加しました | 登録成功の通知 |
| M01-G03-05<br>`admin.mail_servers.detail` | The approved mail server for each address domain. | メールアドレスのドメインごとにサインインに使用できるメールサーバーを指定します。 | 一覧・設定セクションの説明 |
| M01-G03-06<br>`admin.mail_servers.domain` | Address domain | メールアドレスのドメイン | ドメイン入力欄のラベル |
| M01-G03-07<br>`admin.mail_servers.domain_help` | The part after the @. Subdomains need a server of their own. | メールアドレスの@より後ろの部分です。サブドメインは個別にメールサーバーを指定してください。 | ドメイン入力方法の説明 |
| M01-G03-08<br>`admin.mail_servers.empty` | No mail server is approved yet. | 許可済みのメールサーバーはまだありません | 許可先一覧の空表示 |
| M01-G03-09<br>`admin.mail_servers.failed` | The mail servers couldn't be read or changed. Try again. | メールサーバーの情報を取得または変更できませんでした。再試行してください。 | 一覧取得・変更の共用エラー |
| M01-G03-10<br>`admin.mail_servers.gone` | This domain has no mail server any more. | このドメインに許可されたメールサーバーはありません | 既に解除されたドメインの通知 |
| M01-G03-11<br>`admin.mail_servers.title` | Mail servers people sign in with | サインインに使用するメールサーバー | 管理サインイン画面のセクション名 |

## M01-G04 登録済みメールサーバーの編集

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G04-01<br>`admin.mail_servers.changed` | The mail server of {domain} was saved. | ドメイン{domain}のメールサーバーを保存しました | 編集保存後の通知 |
| M01-G04-02<br>`admin.mail_servers.edit` | Edit | 編集 | 一覧の編集ボタン |
| M01-G04-03<br>`admin.mail_servers.edit_detail` | People keep signing in at the server their mail account is on now, and at this one once they move their account to it. | ユーザーは現在利用中のメールサーバーで引き続きGoferにサインインできます。アカウントの接続先を今回指定するメールサーバーへ変更するとそのサーバーで認証します。 | 許可先変更後の既存アカウントの認証先 |
| M01-G04-04<br>`admin.mail_servers.edit_label` | Edit the mail server of {domain} | ドメイン{domain}のメールサーバーを編集 | 編集ボタンのアクセシブル名 |
| M01-G04-05<br>`admin.mail_servers.edit_people.one` | {count} person signs in with an address of this domain. Nobody is signed out. | このドメインのメールアドレスでサインインするユーザーが{count}人います。サインアウトされるユーザーはいません。 | 編集時の人数と既存セッションの維持 |
| M01-G04-06<br>`admin.mail_servers.edit_people.other` | {count} people sign in with an address of this domain. Nobody is signed out. | このドメインのメールアドレスでサインインするユーザーが{count}人います。サインアウトされるユーザーはいません。 | 同じ表示の複数形 |
| M01-G04-07<br>`admin.mail_servers.edit_title` | Mail server of {domain} | ドメイン{domain}のメールサーバー | 編集ダイアログの見出し |
| M01-G04-08<br>`admin.mail_servers.edit_waiting.one` | {count} person is waiting for their first sign-in, which will be at the server saved here. | 初回のサインイン待ちのユーザーが{count}人います。初回はここで保存するメールサーバーで認証します。 | 登録待ちユーザーと変更後の認証先 |
| M01-G04-09<br>`admin.mail_servers.edit_waiting.other` | {count} people are waiting for their first sign-in, which will be at the server saved here. | 初回のサインイン待ちのユーザーが{count}人います。初回はここで保存するメールサーバーで認証します。 | 同じ表示の複数形 |

## M01-G05 接続設定の検出・入力確認

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G05-01<br>`admin.mail_servers.error.domain` | Enter a domain, such as example.com. | 『example.com』のようにドメインを入力してください | 不正ドメインの入力エラー |
| M01-G05-02<br>`admin.mail_servers.error.exists` | This domain already has a mail server. | このドメインのメールサーバーはすでに登録されています | 同一ドメインへの重複登録エラー |
| M01-G05-03<br>`admin.mail_servers.error.group` | This group is gone. Choose another one. | このグループはすでに存在しません。別のグループを選択してください。 | 存在しないグループの入力エラー |
| M01-G05-04<br>`admin.mail_servers.error.jmap` | Enter the server's name or its https:// address. | メールサーバーのホスト名またはhttps://で始まるアドレスを入力してください | JMAP接続先の入力エラー |
| M01-G05-05<br>`admin.mail_servers.error.server` | Enter the server's name and a port from 1 to 65535. | メールサーバーのホスト名と1〜65535のポート番号を入力してください | IMAP/SMTP等の入力エラー |
| M01-G05-06<br>`admin.mail_servers.find` | Find settings | 設定を検出 | メールサーバー設定の自動検出ボタン |
| M01-G05-07<br>`admin.mail_servers.found` | Settings found. Check them before you save. | 設定が見つかりました。保存する前に確認してください。 | 自動検出成功の案内 |
| M01-G05-08<br>`admin.mail_servers.not_found` | No settings found for {domain}. Enter them below. | {domain}の設定が見つかりませんでした。以下の項目を入力してください。 | 自動検出失敗と手動入力案内 |

## M01-G06 メール接続設定・ユーザー名

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G06-01<br>`admin.mail_servers.imap` | IMAP server | IMAPサーバー | IMAPホスト入力欄 |
| M01-G06-02<br>`admin.mail_servers.jmap` | JMAP server | JMAPサーバー | JMAPのURL・ホスト入力欄 |
| M01-G06-03<br>`admin.mail_servers.smtp` | SMTP server | SMTPサーバー | SMTPホスト入力欄 |
| M01-G06-04<br>`admin.mail_servers.type` | Type | 種類 | IMAP/JMAPの種類選択 |
| M01-G06-05<br>`admin.mail_servers.unencrypted` | Unencrypted | 暗号化なし | TLS・STARTTLSと並ぶ通信方式 |
| M01-G06-06<br>`admin.mail_servers.username` | Username | ユーザー名 | 外部メールサーバーでの認証ユーザー名 |
| M01-G06-07<br>`admin.mail_servers.username_address` | Whole address ({username}) | メールアドレス全体（{username}） | アドレス全体を認証名に使用する選択肢 |
| M01-G06-08<br>`admin.mail_servers.username_local` | Part before the @ ({username}) | @より前の部分（{username}） | ローカルパートを認証名に使用する選択肢 |
| M01-G06-09<br>`admin.mail_servers.username_row` | Username like {username} | ユーザー名の例：{username} | 許可先一覧の認証ユーザー名の例 |

## M01-G07 認証・管理権限の説明

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G07-01<br>`admin.mail_servers.info` | Administrators who can reset how people sign in, such as help desk, can turn signing in on for a mail account on its approved server. For any other server they also need to be allowed to change mail security. Administrators who can invite people can set them up with a mail account on one of these servers. People with a mail account on one of these servers can also turn it on for themselves, in the account's menu in their settings. Adding a server here signs nobody in by itself, unless you let new people join. | ヘルプデスクなどユーザーのサインイン方法を再設定できる管理者は、許可されたメールサーバー上のメールアカウントをサインインに使用できるように設定できます。それ以外のメールサーバーを使用するにはメールのセキュリティ設定を変更する権限も必要です。ユーザーの招待権限を持つ管理者は、これらのメールサーバー上のメールアカウントでサインインするようユーザーを招待できます。これらのメールサーバー上のメールアカウントを持つユーザーも、アカウント設定のメニューから自分でサインインに使用できるように設定できます。新規ユーザーの登録を許可しない限り、ここでメールサーバーを追加しただけでは誰もサインインできるようにはなりません。 | 管理者の権限、本人による有効化、新規登録の例外を説明する情報ポップアップ |

## M01-G08 新規ユーザーの参加・登録

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G08-01<br>`admin.mail_servers.new_people` | Let new people join | 新規ユーザーの登録を許可 | 自主登録の有効化スイッチ |
| M01-G08-02<br>`admin.mail_servers.new_people_detail` | Anyone with a mailbox at this domain can use this Gofer. | このドメインにメールボックスを持つユーザーは誰でもGoferを利用できます。 | 登録許可スイッチの補助説明 |
| M01-G08-03<br>`admin.mail_servers.new_people_group` | Group for new people | 新規ユーザーの所属グループ | 登録時の割り当て先選択 |
| M01-G08-04<br>`admin.mail_servers.new_people_group_none` | None | なし | 所属グループ未指定の選択肢 |
| M01-G08-05<br>`admin.mail_servers.new_people_info` | They sign in with their address and mail password. The first time, Gofer creates their profile and adds the mail account. People who were deleted, or whose invitation was revoked, can't join this way until you invite them again. Someone who already has the mailbox in Gofer doesn't get a second profile. | メールアドレスとメールアカウントのパスワードでサインインします。初回サインイン時にGoferがユーザーアカウントを作成しメールアカウントを追加します。削除済みのユーザーや招待を取り消されたユーザーは再度招待されるまでこの方法では登録できません。すでにそのメールボックスをGoferに登録しているユーザーに新しいユーザーアカウントは作成されません。 | 自主登録時のアカウント作成・登録禁止・重複防止説明 |
| M01-G08-06<br>`admin.mail_servers.new_people_row` | New people can join | 新規ユーザーの登録が可能 | 許可先一覧の登録許可状態 |
| M01-G08-07<br>`admin.mail_servers.new_people_row_group` | New people can join, in the group {group} | 新規ユーザーの登録が可能（所属グループ：{group}） | 許可先一覧の割り当て先付き状態 |

## M01-G09 利用人数・登録待ち人数

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G09-01<br>`admin.mail_servers.people.one` | {count} person signs in with an address of this domain | このドメインのメールアドレスでサインインするユーザーが{count}人います | 許可先一覧の認証手段登録済みユーザー数 |
| M01-G09-02<br>`admin.mail_servers.people.other` | {count} people sign in with an address of this domain | このドメインのメールアドレスでサインインするユーザーが{count}人います | 同じ表示の複数形 |
| M01-G09-03<br>`admin.mail_servers.waiting.one` | {count} person is waiting for their first sign-in | 初回のサインイン待ちのユーザーが{count}人います | 許可先一覧の登録待ち人数 |
| M01-G09-04<br>`admin.mail_servers.waiting.other` | {count} people are waiting for their first sign-in | 初回のサインイン待ちのユーザーが{count}人います | 同じ表示の複数形 |

## M01-G10 既存利用者のポリシー拒否

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G10-01<br>`admin.mail_servers.refused.domain` | No policy lets people add mail accounts with addresses at {domain}. | ドメイン{domain}のメールアカウントの追加を許可するポリシーがありません。 | 許可するポリシーがない：ドメイン |
| M01-G10-02<br>`admin.mail_servers.refused.private` | {server} is on a private network, and no policy allows it. | {server}はプライベートネットワーク上にありますが接続を許可するポリシーがありません。 | 許可するポリシーがない：プライベート接続 |
| M01-G10-03<br>`admin.mail_servers.refused.server` | No policy lets people connect to {server}. | {server}への接続を許可するポリシーがありません。 | 許可するポリシーがない：メールサーバー |
| M01-G10-04<br>`admin.mail_servers.refused.type` | No policy lets people add {type} accounts. | 種類が{type}のメールアカウントの追加を許可するポリシーがありません。 | 許可するポリシーがない：アカウント種類 |
| M01-G10-05<br>`admin.mail_servers.refused.unencrypted` | No policy allows an unencrypted connection to {server}. | {server}への暗号化されていない接続を許可するポリシーがありません。 | 許可するポリシーがない：暗号化なし |

## M01-G11 新規登録者のポリシー拒否

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G11-01<br>`admin.mail_servers.refused_new.domain` | The policies for new people don't let them add mail accounts with addresses at {domain}. | 新規ユーザーに適用されるポリシーではドメイン{domain}のメールアカウントの追加が許可されていません。 | 新規登録者のドメイン制限 |
| M01-G11-02<br>`admin.mail_servers.refused_new.private` | {server} is on a private network, and the policies for new people don't allow it. | {server}はプライベートネットワーク上にありますが新規ユーザーに適用されるポリシーでは接続が許可されていません。 | 新規登録者のプライベート接続制限 |
| M01-G11-03<br>`admin.mail_servers.refused_new.server` | The policies for new people don't let them connect to {server}. | 新規ユーザーに適用されるポリシーでは{server}への接続が許可されていません。 | 新規登録者のメールサーバー制限 |
| M01-G11-04<br>`admin.mail_servers.refused_new.sign_in` | The policies for new people don't let them sign in with a mail account. | 新規ユーザーに適用されるポリシーではメールアカウントでのサインインが許可されていません。 | 新規登録者のサインイン方法制限 |
| M01-G11-05<br>`admin.mail_servers.refused_new.type` | The policies for new people don't let them add {type} accounts. | 新規ユーザーに適用されるポリシーでは種類が{type}のメールアカウントの追加が許可されていません。 | 新規登録者のアカウント種類制限 |
| M01-G11-06<br>`admin.mail_servers.refused_new.unencrypted` | The policies for new people don't allow an unencrypted connection to {server}. | 新規ユーザーに適用されるポリシーでは{server}への暗号化されていない接続が許可されていません。 | 新規登録者の暗号化なし通信の制限 |

## M01-G12 メールサーバーの許可解除

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M01-G12-01<br>`admin.mail_servers.remove` | Remove | 許可を解除 | 一覧と確認ダイアログの許可解除ボタン |
| M01-G12-02<br>`admin.mail_servers.remove_detail` | Turning signing in on for more mail accounts of this domain will need an administrator who can change mail security. | このドメインの他のメールアカウントでもサインインできるようにするにはメールのセキュリティ設定を変更する権限を持つ管理者が必要になります。 | 許可解除後の新たな認証設定の権限 |
| M01-G12-03<br>`admin.mail_servers.remove_label` | Remove the mail server of {domain} | ドメイン{domain}のメールサーバーの許可を解除 | 許可解除ボタンのアクセシブル名 |
| M01-G12-04<br>`admin.mail_servers.remove_people.one` | {count} person signs in with an address of this domain, and still can. | このドメインのメールアドレスでサインインするユーザーが{count}人います。これらのユーザーは引き続きサインインできます。 | 既に認証を設定したユーザーへの影響説明 |
| M01-G12-05<br>`admin.mail_servers.remove_people.other` | {count} people sign in with an address of this domain, and still can. | このドメインのメールアドレスでサインインするユーザーが{count}人います。これらのユーザーは引き続きサインインできます。 | 同じ表示の複数形 |
| M01-G12-06<br>`admin.mail_servers.remove_title` | Remove the mail server of {domain}? | ドメイン{domain}のメールサーバーの許可を解除しますか？ | 許可解除確認ダイアログのタイトル |
| M01-G12-07<br>`admin.mail_servers.remove_waiting.one` | {count} person is waiting for their first sign-in, and can't sign in until this domain has an approved server again. | 初回のサインイン待ちのユーザーが{count}人います。このドメインに対して再びメールサーバーが許可されるまではサインインできません。 | 登録待ちユーザーへの影響説明 |
| M01-G12-08<br>`admin.mail_servers.remove_waiting.other` | {count} people are waiting for their first sign-in, and can't sign in until this domain has an approved server again. | 初回のサインイン待ちのユーザーが{count}人います。このドメインに対して再びメールサーバーが許可されるまではサインインできません。 | 同じ表示の複数形 |
| M01-G12-09<br>`admin.mail_servers.removed` | The mail server of {domain} was removed. | ドメイン{domain}のメールサーバーの許可を解除しました | 許可解除成功通知 |

## 未承認・独立監査で確認する点

- G07-01：管理者が許可先を登録すること、自主登録を許可すること、既存利用者が認証方法を追加することの区別。原文末尾は新規登録許可の例外を案内するが、自動サインインを意味しない。
- G04／G12：認証設定済みと初回サインイン待ちの対象・人数。既存セッションの無効化と認証先切替を混同しない。
- G10／G11：既存利用者の候補ポリシーすべてで拒否される場合と、新規登録者へ適用する実効ポリシーで拒否される場合の区別。{type} は AccountTypeName の表示を確認。
- 許可を解除（Remove）はメールサーバー自体の削除ではない。既存訳に機械置換しない。
- プレースホルダー全76件一致。Go／JS自動テスト、ビルド、CI、実機、GitHub通信、確定・Commitは未実施。
