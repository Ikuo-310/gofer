# M06 追加追随30キーの初回対訳表

Microsoft 365の職場・学校アカウントで共有メールボックスを使う機能が追加された。共有メール用の委任権限をMicrosoftで認可し、個別のメールボックスのアドレスを入力して登録する。個人用Microsoftアカウントは対象外。ユーザー自身のメールボックスと区別し、共有メールとしての送信にはSend As権限が必要。Goferの登録解除はMicrosoft上のメール・フォルダーを削除しない。IMAP/JMAPの自動検出とは別。

新規24・原文変更6。前版の確定9,387キーを保持し、9,381キーはそのまま引き継ぐ。固定基準 edeb556b。

## M06-G01 Outlook認証・共有メールの許可

| ID | 英語原文 | 日本語案 | 機能・用途 |
|---|---|---|---|
| M06-G01-01 | Outlook sign-in is not set up. | Outlookへのサインインが設定されていません。 | Outlook接続テスト：認証未設定 |
| M06-G01-02 | Outlook mail | Outlookメール | Outlook接続テストの名称・メールアクセス |
| M06-G01-03 | Gofer can access your Outlook mail. | GoferはOutlookメールにアクセスできます。 | Outlook接続テスト成功 |
| M06-G01-04 | Microsoft will ask you to let Gofer read, organize and send your mail. | Goferがメールの読み取り、整理、送信を行うことをMicrosoftの認可画面で許可します。 | Outlookアカウント追加時の認可案内 |
| M06-G01-05 | Gofer syncs and sends mail through Outlook. You can also allow SMTP for your own mail. | GoferはOutlook経由でメールの同期と送信を行います。自分のメールの送信にはSMTPも使用できます。 | アカウント追加ウィザードの接続方式 |
| M06-G01-06 | Personal Microsoft accounts cannot use shared mailboxes. For a work or school account, sign in and add each mailbox by address. Sending requires Send As permission. | 個人用Microsoftアカウントでは共有メールボックスを使用できません。職場または学校のアカウントでサインインし、共有メールボックスのアドレスを1件ずつ追加してください。送信には差出人として送信する権限（Send As）が必要です。 | Microsoft 365での利用条件 |
| M06-G01-07 | Allow shared mail | 共有メールへのアクセスを許可 | Microsoft 365の共有メール権限追加・再認可ボタン |
| M06-G01-08 | Sign in again for personal mail only | 自分のメールのみで再サインイン | 共有メール権限を要求せず既存アカウントを再認証 |
| M06-G01-09 | Microsoft didn’t finish signing in with shared mail. If your organization no longer allows it, open the account’s Shared mailboxes and choose “Sign in again for personal mail only”. | 共有メールへのアクセスを許可した状態でMicrosoftへのサインインを完了できませんでした。組織がアクセスを許可しなくなった場合はアカウント設定の「共有メールボックス」を開き「自分のメールのみで再サインイン」を選択してください。 | 共有メール権限を取得できない再認証時の案内 |

## M06-G02 共有メールボックスの登録・管理

| ID | 英語原文 | 日本語案 | 機能・用途 |
|---|---|---|---|
| M06-G02-01 | Manage shared mailboxes from the account menu in Accounts. IMAP and JMAP find them during sync. For Microsoft 365, add each address there. Each mailbox has its own folders and unread counts. | アカウント設定で対象のアカウントのメニューから共有メールボックスを管理します。IMAPとJMAPでは同期時に検出します。Microsoft 365では共有メールボックスのアドレスを1件ずつ追加します。それぞれ独自のフォルダーと未読件数を持ちます。 | 共有メールボックス機能全体の設定説明 |
| M06-G02-02 | Shared mailbox address | 共有メールボックスのアドレス | 追加欄のプレースホルダー |
| M06-G02-03 | Check and add | 確認して追加 | アクセスを確認し登録する操作 |
| M06-G02-04 | Check the address and your access to this shared mailbox. | 共有メールボックスのアドレスとアクセス権限を確認してください。 | アドレス・権限の確認失敗 |
| M06-G02-05 | The mailbox check timed out. Try again. | メールボックスの確認がタイムアウトしました。再試行してください。 | 共有メールボックス追加のタイムアウト |
| M06-G02-06 | Microsoft is limiting requests. Try again later. | Microsoftがリクエストを制限しています。しばらくしてから再試行してください。 | Microsoft側の要求制限 |
| M06-G02-07 | Couldn’t check the mailbox. Try again. | メールボックスを確認できませんでした。再試行してください。 | 追加時の確認失敗 |
| M06-G02-08 | Mail may be out of date | メールが最新の状態ではない可能性があります | 共有メールボックスの同期不完全時の警告 |
| M06-G02-09 | Remove from Gofer | Goferへの登録を解除 | Microsoft側のデータを削除せず共有メールボックスを登録一覧から除外 |
| M06-G02-10 | Remove {mailbox} from Gofer | 「{mailbox}」のGoferへの登録を解除 | 登録解除ボタンのアクセシブル名 |

## M06-G03 下書き・送信・フォルダー操作

| ID | 英語原文 | 日本語案 | 機能・用途 |
|---|---|---|---|
| M06-G03-01 | Enter a valid address to save this draft. | この下書きを保存するには有効なメールアドレスを入力してください。 | 一度限りの差出人アドレスが無効で保存できないとき |
| M06-G03-02 | That From address is unavailable. Choose another address. | この差出人アドレスは使用できません。別のアドレスを選択してください。 | Outlookの差出人アドレスが使用できない |
| M06-G03-03 | Allow shared mail again before sending from this mailbox. | このメールボックスから送信するには共有メールへのアクセスを再度許可してください。 | 共有メール権限不足による送信拒否（登録時にも共用） |
| M06-G03-04 | This shared mailbox is off or no longer available. Choose another address. | この共有メールボックスは無効になっているか使用できなくなっています。別のアドレスを選択してください。 | 無効・利用不能の共有メールボックスから送信を試みた場合 |
| M06-G03-05 | This draft belongs to another mailbox or has changed. Reopen it and choose a From address. | この下書きは別のメールボックスにあるか内容が変更されています。下書きを開き直して差出人アドレスを選択してください。 | 下書きの所属先・状態不一致 |
| M06-G03-06 | The saved sender doesn’t match the delivery settings. Reopen the draft and choose a From address. | 保存された差出人が送信設定と一致しません。下書きを開き直して差出人アドレスを選択してください。 | 差出人と送信先設定の不整合 |
| M06-G03-07 | The shared mailbox is temporarily unavailable. Try again later. | 共有メールボックスを一時的に使用できません。しばらくしてから再試行してください。 | 一時的な共有メールボックス利用不能 |
| M06-G03-08 | Couldn’t check the sender. Try again. | 差出人を確認できませんでした。再試行してください。 | 差出人情報取得失敗 |
| M06-G03-09 | Couldn’t save the new draft. The previous draft is still available. | 新しい下書きを保存できませんでした。以前の下書きは残っています。 | 差出人変更時等の新規下書き保存失敗 |
| M06-G03-10 | You can only move messages and folders within the same Outlook mailbox. | メールとフォルダーは同じOutlookメールボックス内でのみ移動できます。 | Outlookメールボックス間移動の拒否 |
| M06-G03-11 | Allow shared mail again before changing this mailbox's folders. | このメールボックスのフォルダーを変更するには共有メールへのアクセスを再度許可してください。 | 共有メール権限不足でフォルダー操作を拒否 |
