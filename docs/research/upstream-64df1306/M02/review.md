# M02 管理者：招待・ユーザーのメール認証（初回訳）

基準 master 64df13065af1ab2a52bf356ec4a87dd964677e12。固定72キー・9グループ。承認前の初回提案。

## 機能概要

M01で設定した認証先を使う新しい招待方式：設置管理者がメールアドレスで一般ユーザーを招待すると、本人はメールアカウントのパスワードでGoferに初回サインインし、Goferにメールアカウントが追加される。招待リンク方式とは異なりトークンや期限がない。管理者は既存のIMAP/JMAPメールアカウントに対してGoferへのサインイン手段を有効・無効にできる。メールアカウントの削除とは別で、有効化を解除するとその手段でのセッションが無効になる。許可先・認証情報・ポリシー・権限を区別する。

用語はM01承認訳と旧正本用語集の「ユーザーアカウント」「メールアカウント」「登録待ち」「サインイン」「再設定トークン」「メールのセキュリティ設定の変更」「セッションを無効化」「再試行してください」。管理者が開くユーザーの詳細ページと本人のアカウント設定は別。
参照：internal/views/admin_users.templ（招待・変更・コピー結果）、internal/views/admin_mail_sign_in.templ（アカウント認証の行・確認・警告）、internal/views/admin_user_page.templ（バッジ）、internal/handler/admin_mail_sign_in.go、auth_text.go、local_login.go、internal/auth/mail_login_accounts.go、mail_login_setups.go、mail_login_new_people.go、internal/views/admin_audit_activity.go。旧GLOSSARY-ja.mdとJA_TRANSLATION_GUIDELINES.md。

## M02-G01 招待・ユーザー変更の監査履歴

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G01-01<br>`admin.audit.action.invitation.mail_account` | Changed the invitation for {target} to the mail account {address} ({server}) | {target}の招待方法をメールアカウント{address}（{server}）でのサインインに変更 | 招待方法をメール認証に変更した監査履歴 |
| M02-G01-02<br>`admin.audit.action.user.invited_with_mail` | Invited {target} to join with the mail account {address} ({server}) | {target}をメールアカウント{address}（{server}）でのサインインで登録するよう招待 | メール認証による登録招待の監査履歴 |
| M02-G01-03<br>`admin.audit.action.user.joined_with_mail` | {target} joined with the mail account {address} ({server}) | {target}がメールアカウント{address}（{server}）でサインインして登録 | メール認証で初回登録した監査履歴 |
| M02-G01-04<br>`admin.audit.action.user.mail_login_off` | Stopped {target} signing in with the mail account {address} ({server}) | {target}のメールアカウント{address}（{server}）でのサインインを無効化 | 管理者によるメール認証無効化の監査履歴 |
| M02-G01-05<br>`admin.audit.action.user.mail_login_on` | Let {target} sign in with the mail account {address} ({server}) | {target}のメールアカウント{address}（{server}）でのサインインを許可 | 管理者によるメール認証有効化の監査履歴 |

## M02-G02 本人確認・サインイン・参加制限

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G02-01<br>`admin.delete.kept_out` | Their mail addresses can't join by themselves on a domain that lets new people join. To let them back in, invite them. | 削除されるユーザーのメールアドレスは、新規ユーザーの登録が許可されているドメインでも自主登録できなくなります。再び利用を許可するには招待してください。 | ユーザー削除時の自主登録禁止の説明 |
| M02-G02-02<br>`auth.admin.verify.mail_sign_in` | Verify this administrator session before changing how someone signs in. | ユーザーのサインイン方法を変更する前に管理者として本人確認してください | 機密操作前の管理者セッションの追加本人確認 |
| M02-G02-03<br>`auth.field.mail_setup_address` | Enter a full mail address, such as name@example.com. | 『name@example.com』のようにメールアドレスを省略せず入力してください | メール認証の招待用アドレスの入力検証 |
| M02-G02-04<br>`auth.field.mail_setup_lists` | The allowed mail lists don't let this person have this mail account. | このユーザーは許可リストの制限によりこのメールアカウントを使用できません | メールアカウント登録の許可リスト拒否 |
| M02-G02-05<br>`auth.field.mail_setup_method` | This person's policies don't let them sign in with a mail account. | このユーザーに適用されるポリシーではメールアカウントでのサインインが許可されていません | サインイン手段のポリシー拒否 |
| M02-G02-06<br>`auth.field.mail_setup_no_server` | No mail server is approved for this address's domain. | このメールアドレスのドメインに許可されたメールサーバーはありません | ドメイン用認証先が未登録 |
| M02-G02-07<br>`auth.field.mail_setup_taken` | This address already signs someone else in, or is waiting to. | このメールアドレスは他のユーザーのサインインに使用されているか、その初回サインイン待ちです | 他ユーザーの登録済み・登録待ちのアドレス衝突 |
| M02-G02-08<br>`auth.primary.mail` | Your mail account password was accepted. | メールアカウントのパスワードを確認しました。 | メールアカウントによる一次認証の成功 |
| M02-G02-09<br>`signin.username_or_email` | Username or email address | ユーザー名またはメールアドレス | Goferのサインイン識別子の入力ラベル |

## M02-G03 招待の状態・有効期限・取消

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G03-01<br>`admin.invite.address` | Mail address | メールアドレス | メールアカウント認証の招待先入力欄 |
| M02-G03-02<br>`admin.invite.domains` | Domains with an approved server: {domains} | 許可済みメールサーバーがあるドメイン：{domains} | 入力したドメインが未許可の場合の利用可能ドメイン案内 |
| M02-G03-03<br>`admin.invite.link_note` | Gofer shows the new invitation only once. It expires after 24 hours. | 新しい招待の詳細は1回だけ表示されます。有効期間は24時間です。 | 招待リンクへの切替時の情報表示・期限 |
| M02-G03-04<br>`admin.invite.revoke_detail_mail` | {user} will no longer be able to join by signing in with {address}. You can invite them again later. | {user}は{address}でサインインして登録できなくなります。後から再度招待できます。 | メール認証での招待を無効化する確認 |
| M02-G03-05<br>`admin.invite.since` | Since {date} | 設定日時：{date} | メール認証の登録待ちとなった日時 |
| M02-G03-06<br>`admin.invite.state.mail` | Waiting for first sign-in | 初回のサインイン待ち | ユーザー一覧の招待状態 |

## M02-G04 メールアカウントでの招待・案内

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G04-01<br>`admin.invite.copy_text_mail` | Sign in to Gofer with your mail account<br>Open: {url}<br>Mail address: {address}<br>Password: the password of your mail account | Goferにメールアカウントでサインイン<br>サインインページ：{url}<br>メールアドレス：{address}<br>パスワード：メールアカウントのパスワード | 招待先に伝える案内のコピー文面（4行） |
| M02-G04-02<br>`admin.invite.mail_note` | They sign in with this address and its password. Gofer adds the mail account the first time they do. There is no link to send, and nothing expires. | このメールアドレスとメールアカウントのパスワードでサインインします。初回サインイン時にGoferがメールアカウントを追加します。招待リンクを送信する必要はなく、有効期限もありません。 | メールアカウントでの招待の説明 |
| M02-G04-03<br>`admin.invite.mail_ready` | They join by signing in with {address} and its password. | {address}とメールアカウントのパスワードでサインインして登録します。 | 招待完了ダイアログの登録方法案内 |
| M02-G04-04<br>`admin.invite.mail_ready_title` | {username} can sign in now | {username}がサインインできるようになりました | メール認証の招待成功ダイアログの見出し |
| M02-G04-05<br>`admin.invite.mail_send` | What to tell them | 招待先への案内 | コピー用の招待文面の見出し |
| M02-G04-06<br>`admin.invite.server_address` | {server} checks their password, with the whole address as the username. | {server}がメールアドレス全体をユーザー名としてパスワードを確認します | 認証先と認証ユーザー名がアドレス全体の場合の入力補助 |
| M02-G04-07<br>`admin.invite.server_local` | {server} checks their password, with the part before the @ as the username. | {server}がメールアドレスの@より前の部分をユーザー名としてパスワードを確認します | 認証先と認証ユーザー名がローカルパートの場合の入力補助 |

## M02-G05 招待方式の選択・切り替え

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G05-01<br>`admin.invite.description_join` | They join with an invitation link, or by signing in with their mail account. | 招待リンクを使用するかメールアカウントでサインインして登録します。 | 一般ユーザーの招待ダイアログの2方式説明 |
| M02-G05-02<br>`admin.invite.join` | How they join | 登録方法 | 招待方式の選択欄 |
| M02-G05-03<br>`admin.invite.join_detail` | {user} hasn't joined yet. | {user}はまだ登録を完了していません。 | 初回サインイン前の登録方法変更の説明 |
| M02-G05-04<br>`admin.invite.join_detail_active` | The current invitation for {user} will stop working. | {user}の現在の招待は無効になります。 | 有効な招待リンクから変更する場合の注意 |
| M02-G05-05<br>`admin.invite.join_detail_mail` | {user} can join by signing in with {address}. | {user}は{address}でサインインして登録できます。 | 現在のメールアカウント認証による招待状態 |
| M02-G05-06<br>`admin.invite.join_link` | Invitation link | 招待リンク | 登録方法の招待リンク選択肢 |
| M02-G05-07<br>`admin.invite.join_mail` | Their mail account | メールアカウント | 登録方法のメールアカウント選択肢 |
| M02-G05-08<br>`admin.invite.join_menu` | Change how they join | 登録方法を変更 | ユーザー管理メニューの操作名 |
| M02-G05-09<br>`admin.invite.join_submit` | Invite | 招待 | 招待・登録方法変更の確定ボタン |
| M02-G05-10<br>`admin.invite.join_title` | Change how {user} joins | {user}の登録方法を変更 | 登録方法変更ダイアログの見出し |

## M02-G06 管理者によるサインインの許可・変更

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G06-01<br>`admin.user.mail_sign_in.again` | Turn on again | 再度有効にする | 変更で無効となった認証手段を再有効化するボタン |
| M02-G06-02<br>`admin.user.mail_sign_in.on` | They can sign in with {address} and this account's password | {address}とこのメールアカウントのパスワードでサインインできます | アカウント行の使用可能な認証状態 |
| M02-G06-03<br>`admin.user.mail_sign_in.on_detail` | They can sign in to Gofer with {address} and this account's password. Their other ways to sign in stay. | {address}とこのメールアカウントのパスワードでGoferにサインインできます。他のサインイン方法は引き続き使用できます。 | 認証手段の追加確認の説明 |
| M02-G06-04<br>`admin.user.mail_sign_in.on_title` | Let {user} sign in with this mail account? | {user}がこのメールアカウントでGoferにサインインできるようにしますか？ | 認証手段を追加する確認ダイアログのタイトル |
| M02-G06-05<br>`admin.user.mail_sign_in.replaces` | This takes the place of {address}, which will no longer sign them in. | {address}に代わってこのメールアカウントがサインインに使用されます。これまでのメールアカウントはサインインに使用できなくなります。 | 既存のメールアカウント認証を置き換える注意 |
| M02-G06-06<br>`admin.user.mail_sign_in.turned_on` | They can now sign in with {address}. | {address}でサインインできるようになりました | 認証手段の設定成功通知 |
| M02-G06-07<br>`admin.user.mail_sign_in.use` | Use to sign in | サインインに使用する | メールアカウントを認証手段として設定するボタン |

## M02-G07 サインインの状態・エラー

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G07-01<br>`admin.user.mail_sign_in.already_off` | This person doesn't sign in with a mail account. | このユーザーはメールアカウントでのサインインを使用していません | 無効化済み認証手段を再度解除した場合等の通知 |
| M02-G07-02<br>`admin.user.mail_sign_in.badge` | Signs in | サインインに使用 | メールアカウントの認証手段バッジ |
| M02-G07-03<br>`admin.user.mail_sign_in.badge_changed` | Sign-in stopped | サインイン不可 | 接続先などの変更で認証に使用できなくなった状態バッジ |
| M02-G07-04<br>`admin.user.mail_sign_in.changed` | The server or username of this account was changed, so it no longer signs them in. | このメールアカウントのメールサーバーまたはユーザー名が変更されたためサインインできなくなりました。 | 認証手段として登録した接続条件が変わった場合 |
| M02-G07-05<br>`admin.user.mail_sign_in.failed` | The change couldn't be made. Try again. | サインインの設定を変更できませんでした。再試行してください。 | 認証手段の変更失敗通知 |
| M02-G07-06<br>`admin.user.mail_sign_in.gone` | This account was removed, so it no longer signs them in. | このメールアカウントが削除されたためサインインできなくなりました。 | 認証手段のメールアカウントが削除された状態 |
| M02-G07-07<br>`admin.user.mail_sign_in.row` | Sign-in | サインイン | メールアカウント詳細にある認証状態の項目名 |
| M02-G07-08<br>`admin.user.mail_sign_in.see_policy` | See their policy | このユーザーのポリシーを確認 | ポリシー拒否の設定先へのリンク |

## M02-G08 認証条件・セキュリティ警告

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G08-01<br>`admin.user.mail_sign_in.approved` | The approved server for {domain} | ドメイン{domain}に許可されたメールサーバー | 認証先表示に付随する許可状態 |
| M02-G08-02<br>`admin.user.mail_sign_in.needs_security` | This mail account isn't on a server approved for its address, so only an administrator who can change mail security can turn this on. | このメールアカウントはメールアドレスのドメインに対して許可されたメールサーバーを使用していないため、メールのセキュリティ設定を変更する権限を持つ管理者だけが有効にできます。 | 許可外メールサーバーの管理者権限不足エラー |
| M02-G08-03<br>`admin.user.mail_sign_in.no_answer` | The mail server couldn't check the saved password, so nothing was changed. Try again later. | メールサーバーで保存済みパスワードを確認できなかったため設定は変更されていません。しばらくしてから再試行してください。 | 接続先の応答・認証確認失敗 |
| M02-G08-04<br>`admin.user.mail_sign_in.other_server` | This isn't the mailbox of this address on the approved server, {server}. | このメールアカウントは許可済みメールサーバー{server}上のこのメールアドレスのメールボックスと一致しません。 | 許可先・ユーザー名等の不一致警告 |
| M02-G08-05<br>`admin.user.mail_sign_in.policy` | Their policies don't let them sign in with a mail account. | このユーザーに適用されるポリシーではメールアカウントでのサインインが許可されていません | 許可されていない認証方法のエラー |
| M02-G08-06<br>`admin.user.mail_sign_in.refused_password` | The mail server refuses the saved password, so nothing was changed. The person has to update it in the account first. | メールサーバーが保存済みパスワードを受け付けなかったため設定は変更されていません。ユーザーは先にアカウント設定でパスワードを更新する必要があります。 | 保存済み資格情報の拒否と対処 |
| M02-G08-07<br>`admin.user.mail_sign_in.server` | The password they type is sent to | 入力されたパスワードの送信先 | 認証確認ダイアログのサーバーアドレスの見出し |
| M02-G08-08<br>`admin.user.mail_sign_in.stale` | The account was changed in the meantime. Check where the password goes, then confirm again. | 確認中にメールアカウントの設定が変更されました。パスワードの送信先を確認してから再度確定してください。 | 確認表示後に接続条件が変更された場合の拒否 |
| M02-G08-09<br>`admin.user.mail_sign_in.taken` | Someone else already signs in with this address. | このメールアドレスはすでに他のユーザーのサインインに使用されています | 既存認証用アドレスとの衝突 |
| M02-G08-10<br>`admin.user.mail_sign_in.two_factor` | They don't use two-factor sign-in. With it, the password alone wouldn't be enough. | このユーザーはサインイン時に2段階認証を使用していません。2段階認証を使用していればパスワードだけではサインインできません。 | メールアカウントのパスワードだけで認証できる状態への警告 |
| M02-G08-11<br>`admin.user.mail_sign_in.unencrypted` | The connection to this server isn't encrypted, so others on the way could read the password. | このメールサーバーへの接続は暗号化されていないため通信経路上の第三者にパスワードが読み取られる可能性があります。 | 平文通信のパスワード送信警告（複数画面共用） |
| M02-G08-12<br>`admin.user.mail_sign_in.unsuitable` | This account can't be used to sign in. It has to be an IMAP or JMAP account with a username and a saved password. | このメールアカウントはサインインに使用できません。ユーザー名と保存済みパスワードがあるIMAPまたはJMAPアカウントが必要です。 | サインイン手段として適さないアカウントへの案内 |
| M02-G08-13<br>`admin.user.mail_sign_in.whole_profile` | Anyone who knows this mail account's password can open everything they have in Gofer, their other accounts included. | このメールアカウントのパスワードを知っている人は、他のアカウントを含むこのユーザーのGofer内のすべての情報にアクセスできます。 | Goferの他アカウントを含む全データへのアクセスの警告 |

## M02-G09 管理者によるサインインの解除

| ID / キー | 英語原文 | 日本語初回訳 | 使用箇所・動作の概要 |
|---|---|---|---|
| M02-G09-01<br>`admin.user.mail_sign_in.off` | Not used to sign in | サインインに未使用 | 認証手段として使用していない状態 |
| M02-G09-02<br>`admin.user.mail_sign_in.off_again` | If the account is on the approved server for its address, they can turn this on again themselves. To prevent that, leave Mail account out of the sign-in methods in their policy. | このメールアカウントがメールアドレスのドメインに対して許可されたメールサーバー上にある場合、ユーザーは自分で再度有効にできます。これを防ぐにはユーザーのポリシーのサインイン方法から「メールアカウント」を除外してください。 | 管理者が解除しても本人が再設定できる条件と防止方法 |
| M02-G09-03<br>`admin.user.mail_sign_in.off_detail` | {address} will no longer sign them in, and the devices where they used it are signed out now. The mail account itself stays. | {address}ではサインインできなくなり、この方法で認証した端末のセッションは直ちに無効化されます。メールアカウント自体は残ります。 | 認証手段の解除と無効化されるセッション、メールデータの保持 |
| M02-G09-04<br>`admin.user.mail_sign_in.off_title` | Stop {user} signing in with their mail account? | {user}のメールアカウントでのサインインを無効にしますか？ | メール認証解除の確認タイトル |
| M02-G09-05<br>`admin.user.mail_sign_in.only_way` | They have no other way to sign in, so they can't come back until you give them a reset token. | ユーザーは他のサインイン方法を持っていないため再設定トークンを発行するまではサインインできなくなります。 | 唯一の認証手段を解除する警告 |
| M02-G09-06<br>`admin.user.mail_sign_in.stop` | Stop using to sign in | サインインへの使用を解除 | アカウント認証の解除ボタン |
| M02-G09-07<br>`admin.user.mail_sign_in.turned_off` | {address} no longer signs them in. | {address}ではサインインできなくなりました | メール認証の解除成功通知 |

## 独立監査で重点確認

- G04-01 コピー文面は4行。{url}・{address}のみ。メールアカウントのパスワードそのものを出力する記述ではない。
- G05 招待方式変更時の旧トークン無効化とメールアカウント認証の招待取り消しを区別。
- G06／G09 置換・解除対象の認証手段とセッション、メールアカウント保存データの保持。
- G08-13 原文の全データアクセス警告とG08-10の追加認証の有無を照合。原文上の注意不足があれば製品側候補として分離。
- 72キー引数一致。候補辞書・進捗への反映、Commit、製品テスト・CI・ビルド・実機・GitHub通信は未実施。
