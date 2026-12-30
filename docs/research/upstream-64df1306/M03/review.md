# M03 初回対訳表

本人側のメール認証設定です。メールアカウントを削除するのとGoferへのサインインに使う設定を解除するのは別操作です。唯一のサインイン方法の場合は解除・削除・接続条件変更が制限されます。AIトークンは既存のトークンの値を変えずに権限等を編集でき、失効したものは一覧から削除できます。

原文変更1キー（security.verify.description）、追加52キー。固定基準 64df13065af1ab2a52bf356ec4a87dd964677e12。既存訳・進捗未変更。

### M03-G01　本人のサインイン解除・アカウント変更（11キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M03-G01-01 | This account no longer signs you in to Gofer | このメールアカウントはGoferへのサインインに使用できなくなりました | サインインへの使用を解除した際の通知 |
| M03-G01-02 | You don't sign in to Gofer with this account. | このメールアカウントはGoferへのサインインに使用されていません。 | 解除済みのアカウントを解除しようとした場合 |
| M03-G01-03 | This account no longer signs you in to Gofer, because its server or username was changed. An administrator can turn it on again. | メールサーバーまたはユーザー名が変更されたためこのメールアカウントはGoferへのサインインに使用できなくなりました。管理者が再度有効にできます。 | 変更後のアカウントカード（管理者による再有効化が必要） |
| M03-G01-04 | This account no longer signs you in to Gofer, because its server or username was changed. You can turn it on again in its menu, with Use to sign in. | メールサーバーまたはユーザー名が変更されたためこのメールアカウントはGoferへのサインインに使用できなくなりました。メニューから「サインインに使用する」を選択すると再度有効にできます。 | 変更後のアカウントカード（本人が再有効化可能） |
| M03-G01-05 | You'll no longer be able to sign in to Gofer with {address}. | {address}でGoferにサインインできなくなります。 | 認証に使用中のメールアカウント削除時の警告 |
| M03-G01-06 | This account is your only way to sign in to Gofer, so you can't delete it yet. Add a passkey in Settings, Security first, or ask an administrator for a reset token. | このメールアカウントはGoferへの唯一のサインイン方法のためまだ削除できません。先に「設定」の「セキュリティ」でパスキーを登録するか管理者に再設定トークンの発行を依頼してください。 | 他の認証手段がない場合の削除制限 |
| M03-G01-07 | You sign in to Gofer with this account. If you change its server, port, encryption or username, that stops working until an administrator turns it on again. | このメールアカウントはGoferへのサインインに使用されています。メールサーバー・ポート・暗号化方式・ユーザー名を変更すると管理者が再度有効にするまでサインインに使用できなくなります。 | 認証に使用しているアカウントの編集時の警告 |
| M03-G01-08 | This account is your only way to sign in to Gofer, so its server, port, encryption and username can't change yet. Add a passkey in Settings, Security first, or ask an administrator for a reset token. | このメールアカウントはGoferへの唯一のサインイン方法のためメールサーバー・ポート・暗号化方式・ユーザー名はまだ変更できません。先に「設定」の「セキュリティ」でパスキーを登録するか管理者に再設定トークンの発行を依頼してください。 | 唯一の認証手段の接続条件変更制限 |
| M03-G01-09 | {address} will no longer sign you in to Gofer, and your other devices where you used it are signed out now. The account and its mail stay. | {address}でGoferにサインインできなくなり、この方法でサインインした他のデバイスのセッションは直ちに無効化されます。メールアカウントとそのメールは残ります。 | 本人による認証解除の確認（現在のセッションは維持） |
| M03-G01-10 | This account is your only way to sign in to Gofer, so you can't stop using it yet. Add a passkey in Settings, Security first, or ask an administrator for a reset token. | このメールアカウントはGoferへの唯一のサインイン方法のためまだ使用を解除できません。先に「設定」の「セキュリティ」でパスキーを登録するか管理者に再設定トークンの発行を依頼してください。 | 唯一の認証手段の解除制限 |
| M03-G01-11 | Stop signing in with this account? | このメールアカウントのサインインへの使用を解除しますか？ | 本人による認証解除の確認ダイアログ |

### M03-G02　本人のメールアカウント認証設定（14キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M03-G02-01 | You can now sign in to Gofer with this account | このメールアカウントでGoferにサインインできるようになりました | サインイン設定成功の通知 |
| M03-G02-02 | Your administrator approved {server} for this address. If you move the account there, you can keep signing in with it. | 管理者はこのメールアドレスの認証先として{server}を許可しています。アカウント設定で接続先をこのメールサーバーに変更すれば引き続きサインインに使用できます。 | 認証先との不一致時の案内（接続設定の変更） |
| M03-G02-03 | This account isn't on the mail server approved for its address, so only an administrator can turn this on. | このメールアカウントはメールアドレスのドメインに対して許可されたメールサーバーを使用していないため管理者だけが有効にできます。 | 許可先外の場合の本人による有効化拒否 |
| M03-G02-04 | You can sign in to Gofer with {address} and this account's password. Your other ways to sign in stay. | {address}とこのメールアカウントのパスワードでGoferにサインインできます。他のサインイン方法は引き続き使用できます。 | 本人による認証追加確認 |
| M03-G02-05 | Sign in to Gofer with this account? | このメールアカウントをGoferへのサインインに使用しますか？ | 有効化確認ダイアログのタイトル |
| M03-G02-06 | Your administrator doesn't allow you to sign in with a mail account. | 管理者の設定によりメールアカウントでのサインインは許可されていません。 | 適用ポリシーによる拒否 |
| M03-G02-07 | The mail server refuses the password saved for this account, so nothing was changed. Update it in the account first, with Edit. | メールサーバーがこのメールアカウントの保存済みパスワードを受け付けなかったため設定は変更されていません。先にアカウント設定の「編集」でパスワードを更新してください。 | 保存済みパスワードの認証失敗時の対処 |
| M03-G02-08 | This takes the place of {address}, which will no longer sign you in. Your other devices where you used it are signed out now. | {address}に代わってこのメールアカウントがサインインに使用されます。これまでのメールアカウントはサインインに使用できなくなり、その方法でサインインした他のデバイスのセッションは直ちに無効化されます。 | 既存のメール認証を置き換える警告 |
| M03-G02-09 | The password you type is sent to | 入力したパスワードの送信先 | 認証先メールサーバーの表示ラベル |
| M03-G02-10 | Someone else already signs in with this address. Ask an administrator about it. | このメールアドレスはすでに他のユーザーのサインインに使用されています。管理者にお問い合わせください。 | メール認証用アドレスの競合 |
| M03-G02-11 | You don't use two-factor sign-in. With it, the password alone wouldn't be enough. | サインイン時に2段階認証を使用していません。2段階認証を使用していればパスワードだけではサインインできません。 | 2段階認証が設定されていない場合の追加警告 |
| M03-G02-12 | Verify it's you on the Security page first. You'll come back to your accounts, where you can open this again. | 先に「セキュリティ」ページで本人確認してください。本人確認後はアカウント設定に戻るので再度このダイアログを開いてください。 | 追加本人確認が必要な場合の案内 |
| M03-G02-13 | Anyone who knows this account's password can open everything you have in Gofer, your other accounts included. | このメールアカウントのパスワードを知っている人は、他のアカウントを含むGofer内のすべての情報にアクセスできます。 | メール認証に伴う全ユーザーデータへのアクセス警告 |
| M03-G02-14 | You can sign in to Gofer with {address} and this account's password. | {address}とこのメールアカウントのパスワードでGoferにサインインできます。 | 認証に使用中のアカウントカード |

### M03-G03　セキュリティ履歴（9キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M03-G03-01 | The mail account used to sign in was changed or removed. | サインインに使用していたメールアカウントが変更または削除されました。 | セキュリティ履歴の失敗理由（接続先変更／削除） |
| M03-G03-02 | The mailbox is one of this person's accounts, but signing in with it isn't turned on. | このメールボックスはユーザーの登録済みアカウントの1つですがサインインへの使用は有効になっていません。 | 登録済みメールボックスでの認証未許可 |
| M03-G03-03 | The allowed mail lists don't let this person have the mail account. | このユーザーは許可リストの制限によりこのメールアカウントを使用できません。 | 許可リストによる認証・登録拒否の履歴 |
| M03-G03-04 | This address can't join by itself. An administrator has to invite it. | このメールアドレスで自主登録できません。管理者による招待が必要です。 | 削除や招待取消後の自主登録拒否 |
| M03-G03-05 | No mail server is approved for the address's domain any more. | このメールアドレスのドメインで許可されたメールサーバーがなくなりました。 | 認証先メールサーバーの許可解除 |
| M03-G03-06 | The mail server couldn't check the password. | メールサーバーでパスワードを確認できませんでした。 | 認証先の応答不能等の履歴 |
| M03-G03-07 | AI access token changed | AIアクセストークンを変更 | 既存トークンの設定変更履歴 |
| M03-G03-08 | Sign-in with a mail account turned off | メールアカウントでのサインインを無効化 | メール認証解除のセキュリティ履歴 |
| M03-G03-09 | Sign-in with a mail account turned on | メールアカウントでのサインインを有効化 | メール認証有効化のセキュリティ履歴 |

### M03-G04　本人確認・セキュリティ設定・セッション（5キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M03-G04-01 | Mail account | メールアカウント | ローカルサインインの登録済みメールアドレスの項目名 |
| M03-G04-02 | You can also sign in with this address and that mail account's password. | このメールアドレスとメールアカウントのパスワードでもサインインできます。 | ローカルサインイン設定の認証方法案内 |
| M03-G04-03 | Verify it’s you to see the rest | その他の設定を表示するには本人確認が必要です | プライバシー設定が先に表示されている場合の本人確認見出し |
| M03-G04-04 | Mail account | メールアカウント | セッションの認証方法・管理者のサインイン方法の表示名 |
| M03-G04-05 | Your password, passkeys, sessions and other security settings are hidden until you verify. This keeps them safe if someone else uses your device. | 本人確認を行うまでパスワード・パスキー・セッションなどのセキュリティ設定は表示されません。他の人がこのデバイスを使用してもセキュリティ設定を見られないようにするためです。 | 本人確認前のセキュリティ設定非表示の説明（原文変更） |

### M03-G05　AIアクセストークンの編集・削除（14キー）

| ID | 英語原文 | 日本語訳案 | 機能・用途 |
|---|---|---|---|
| M03-G05-01 | Edit | 編集 | 有効なAIアクセストークンの編集ボタン |
| M03-G05-02 | Edit {name} | 「{name}」を編集 | トークン編集ボタンのアクセシブル名 |
| M03-G05-03 | Edit the token {name} | トークン「{name}」の編集 | トークン編集ダイアログのタイトル |
| M03-G05-04 | The token stays the same, and changes count right away. Some AI clients only notice new permissions after you reconnect them. | トークンの値は変わりません。変更は直ちに反映されます。AIクライアントによっては新しい権限を反映するために再接続が必要です。 | 名前・許可操作・対象メールボックスの編集説明 |
| M03-G05-05 | It expires on {date}. To use one for longer, make a new token. | 有効期限：{date}。それより長く使用するには新しいトークンを発行してください。 | 編集時の既存有効期限と延長不可の案内 |
| M03-G05-06 | It doesn’t expire. | 有効期限はありません。 | 無期限トークンの編集時の表示 |
| M03-G05-07 | The token could not be changed. | トークンを変更できませんでした。 | 編集失敗の通知 |
| M03-G05-08 | This token no longer works, so it can’t be changed. | このトークンはすでに使用できないため変更できません。 | 無効化済みまたは期限切れ等のトークンの変更拒否 |
| M03-G05-09 | Remove | 削除 | 無効化済み・期限切れトークンを一覧から除去するボタン |
| M03-G05-10 | Remove {name} | 「{name}」を削除 | 一覧から削除するボタンのアクセシブル名 |
| M03-G05-11 | Remove the token {name}? | トークン「{name}」を削除しますか？ | 使用できないトークンを一覧から削除する確認 |
| M03-G05-12 | It no longer works. This only takes it off this list; your security activity still shows that it was made. | このトークンはすでに使用できません。一覧から削除するだけで発行したことはセキュリティの履歴に残ります。 | 一覧からの削除と発行履歴保持の説明 |
| M03-G05-13 | The token could not be removed. | トークンを削除できませんでした。 | 一覧からの削除失敗の通知 |
| M03-G05-14 | Its account was removed or the mailbox is turned off. | アカウントが削除されたかメールボックスが無効になっています。 | トークン設定の利用できなくなったメールボックスの補足 |
