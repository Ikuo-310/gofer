# P7-A11 管理機能：対象調査・再分類・固定スコープ暫定案

ChatGPT独立監査・ユーザー承認前の暫定案。固定Aと翻訳バッチは承認前であり、翻訳は行わない。

## 基準と候補

v0.26.0。翻訳HEAD `77aa77b0fdecdffee867c701b712d6cb7d34569e`、調査HEAD `ccfaefd2fb1604072e3040cf845b9d5ef35a9e01`。P6の管理機能／A／untranslatedから620キーを抽出。英日辞書の欠落0、現行untranslated 620、P7-A1〜A10固定Aとの重複0。P7-A12の元領域は診断・共有サーバー文言。

## 調査状況

620キーの原文・現行値・進捗、使用箇所、用途、暫定分類をJSONに記録した。静的な完全キー参照のない `admin.mfa.change` と `admin.title` は用途を確定できずBに延期した。

## 調査済み：管理・セキュリティ履歴

セキュリティ履歴と管理操作履歴は別タブ。対象ユーザー削除済みタグは操作ではない。履歴設定ボタンはそれぞれの保存期間を開く。セキュリティ履歴用ページ送りのアクセシブル名は管理操作履歴でも共用され、原文の security が後者に合わないためBに延期する。Sign-in and security は個別ユーザー画面でも共用。IdentitiesはサインインIDの履歴であり、メール差出人情報の既存訳を流用しない。

| キー | 原文 | 分類 | 用途・理由 |
| --- | --- | --- | --- |
| `admin.activity.deleted` | Deleted | A | セキュリティ履歴表で対象ユーザーが削除済みの場合に対象名へ付く状態タグ。削除操作ではない。  |
| `admin.activity.events_heading` | Instance events | A | 管理画面のサインイン・セキュリティ履歴一覧の見出し。  |
| `admin.activity.filter.all` | All activity | A | インスタンスのセキュリティ履歴を全種類に絞り込み解除するフィルター。  |
| `admin.activity.filter.failures` | Failures | A | セキュリティ履歴から失敗を選ぶフィルター。  |
| `admin.activity.filter.identities` | Identities | A | セキュリティ履歴からサインインID関連を選ぶフィルター。メールの差出人情報とは異なる。  |
| `admin.activity.filter.policy` | Policy changes | A | セキュリティ履歴からポリシー変更を選ぶフィルター。  |
| `admin.activity.filter.recovery` | Recovery | A | セキュリティ履歴から復旧に関するイベントを選ぶフィルター。  |
| `admin.activity.filter.sessions` | Sessions | A | セキュリティ履歴からセッション関連イベントを選ぶフィルター。  |
| `admin.activity.filter_label` | Filter administrator security activity | A | セキュリティ履歴フィルター群のnavのアクセシブル名。  |
| `admin.activity.next_nav` | next security activity page | A | セキュリティ履歴の次ページリンクのナビゲーション通知用ラベル。  |
| `admin.activity.pagination` | Security activity pagination | B | セキュリティ履歴と管理操作履歴の両方のページ送りnavのアクセシブル名。原文のsecurityは後者に一致しない。 セキュリティ履歴を特定する原文が管理操作履歴のページ送りでも共用されるため、両画面で成立する表現と実装上の制約を同時に判断する必要がある。 |
| `admin.activity.previous_nav` | previous security activity page | A | セキュリティ履歴の前ページリンクのナビゲーション通知用ラベル。  |
| `admin.activity.records` | Activity records | A | セキュリティ履歴と管理操作履歴のタブ群のアクセシブル名。  |
| `admin.activity.settings` | Settings | A | セキュリティ履歴と管理操作履歴それぞれの保存期間設定ダイアログを開くボタン。  |
| `admin.activity.tab.administration` | Administration | A | 管理操作履歴へ切り替えるタブ。  |
| `admin.activity.tab.security` | Sign-in and security | A | サインイン・セキュリティ履歴タブと、個別ユーザー画面の同名セクション見出しで共用。  |
| `admin.activity.table_label` | Instance security activity events | A | インスタンスのセキュリティイベント表のアクセシブル名。表は個別ユーザー画面でも共用される。  |

## 調査済み：管理操作履歴

管理操作履歴はサインイン・セキュリティ履歴と別の記録。種類フィルターはAdminAuditKindsから動的生成し、CSV／JSON Linesのエクスポートにも現在のフィルターを渡す。権限、MFA対象、例外は監査文へ挿入される断片のためCに延期する。

| キー | 原文 | 分類 | 用途・理由 |
| --- | --- | --- | --- |
| `admin.audit.denied` | Refused | A | 管理操作履歴の表で拒否された操作につく結果バッジ。  |
| `admin.audit.done` | Done | A | 管理操作履歴の表で拒否以外につく結果バッジ。  |
| `admin.audit.exception.http_discovery` | HTTP discovery | C | メールセキュリティの例外追加・削除の監査文にkindとして挿入する対象句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.exception.plaintext_transport` | unencrypted connections | C | メールセキュリティの例外追加・削除の監査文にkindとして挿入する対象句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.exception.private_target` | connections to a private address | C | メールセキュリティの例外追加・削除の監査文にkindとして挿入する対象句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.export_csv` | Export CSV | A | 現在の種類フィルターを反映して管理操作履歴をCSVでエクスポートする操作。  |
| `admin.audit.export_jsonl` | Export JSON Lines | A | 現在の種類フィルターを反映して管理操作履歴をJSON Linesでエクスポートする操作。  |
| `admin.audit.filter.access` | Refused attempts | A | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。  |
| `admin.audit.filter.all` | All changes | A | 管理操作履歴の種類フィルターを解除して全変更を表示。  |
| `admin.audit.filter.audit` | Audit log | A | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。  |
| `admin.audit.filter.group` | Groups | A | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。  |
| `admin.audit.filter.instance` | Instance | A | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。  |
| `admin.audit.filter.invitation` | Invitations | A | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。  |
| `admin.audit.filter.security` | Mail security | A | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。  |
| `admin.audit.filter.user` | People | A | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。  |
| `admin.audit.filter_label` | Kind of change | A | 管理操作履歴の種類フィルター群のアクセシブル名。  |
| `admin.audit.heading` | Administrative changes | A | 管理操作履歴の一覧見出しと表のアクセシブル名。個別ユーザー画面でも表を共用。  |
| `admin.audit.mfa_policy.administrators` | administrators | C | インスタンスの2段階認証ポリシー変更の監査文に変更前・後の対象として挿入する句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.mfa_policy.all_users` | everyone | C | インスタンスの2段階認証ポリシー変更の監査文に変更前・後の対象として挿入する句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.newest` | Newest changes | A | 管理操作履歴の先頭ページに戻るリンク。  |
| `admin.audit.older` | Older changes | A | 管理操作履歴のより古いページを開くリンク。  |
| `admin.audit.permission.activity.export` | exporting the administration log | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.activity.read` | viewing activity | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.activity.retention` | how long activity is kept | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.admins.manage` | inviting and managing administrators | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.diagnostics.read` | viewing diagnostics | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.groups.manage` | managing groups | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.groups.read` | viewing groups | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.instance.policy` | instance-wide sign-in rules | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.security.change` | changing mail security | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.security.read` | viewing mail security | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.users.access` | enabling or disabling people | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.users.delete` | deleting people | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.users.export` | exporting the Users list | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.users.invite` | inviting people | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.permission.users.read` | viewing people | C | 権限不足や本人確認不足で拒否された操作の監査文にpermissionとして挿入する操作・権限の句。 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 |
| `admin.audit.retention.title` | Administration record settings | A | 管理操作履歴の保存期間設定ダイアログの見出し。  |
| `admin.audit.system` | Gofer | A | 管理操作履歴で主体がシステムの場合のGofer表示。  |

## 調査済み：管理画面ナビゲーション

同じナビ定義をサイドバーとモバイルで使用し、一部の診断画面は選択したGoferユーザーの範囲を引き継ぐ。管理者自身のアカウントセキュリティ、インスタンスのサインイン方針、メールセキュリティは別画面。Activityは二種類の履歴を含む。

| キー | 原文 | 分類 | 用途 |
| --- | --- | --- | --- |
| `admin.nav.account_security` | Account security | A | 管理者自身のサインイン方法とセッションのセキュリティ画面。サイドバーとモバイルナビ、画面見出しに共用。 |
| `admin.nav.activity_short` | Activity | A | サインイン・セキュリティ履歴と管理操作履歴を含む履歴ページのナビ・見出し。 |
| `admin.nav.administrators` | Administrators | A | 管理者一覧のナビ・画面見出し・個別ユーザー画面の戻り先。 |
| `admin.nav.avatars` | Avatar checks | A | アバターチェック画面のナビ・見出しと所有者診断タブ。 |
| `admin.nav.avatars_short` | Avatars | A | アバター診断へのモバイル用の短縮ナビ。 |
| `admin.nav.contacts` | Contacts | A | 連絡先診断のナビ・見出しと所有者診断タブ。一般の連絡先一覧とは役割が異なる。 |
| `admin.nav.group.people` | People | A | 管理画面ナビのユーザー・グループ・管理者をまとめる区分見出し。 |
| `admin.nav.group.security` | Security | A | 管理画面ナビのサインイン・メールセキュリティ・履歴をまとめる区分見出し。 |
| `admin.nav.group.system` | System | A | 管理画面ナビの診断機能をまとめる区分見出し。 |
| `admin.nav.groups` | Groups | A | Goferユーザーのグループ管理ナビ・画面見出しと関連操作。 |
| `admin.nav.labels` | Labels | A | ラベル診断のナビ・見出しと所有者診断タブ。 |
| `admin.nav.operations` | Mail operations | A | 管理対象のメール処理の診断ナビ・画面見出し。 |
| `admin.nav.operations_short` | Operations | A | メール処理診断へのモバイル用の短縮ナビ。 |
| `admin.nav.overview` | Overview | A | 管理画面の概要ナビと画面見出し。 |
| `admin.nav.security` | Mail security | A | メール接続に関するセキュリティ設定のナビと画面見出し。管理者本人のアカウントセキュリティとは別。 |
| `admin.nav.sign_in` | Sign-in | A | Goferサインインのポリシー設定のナビと画面見出し。 |
| `admin.nav.users` | Users | A | Goferユーザー一覧のナビと画面見出し。外部メールアカウント一覧ではない。 |

## 調査済み：アバターチェック診断

チェックの中止要求と中止済み、再チェック時期到来分と全件再チェックを区別する。初期描画とJS更新の対応キー、および送信者・プロバイダー・イベントの状態を同時に確認する。Details、Error、Providerは連絡先等の診断にも共用される。

| キー | 原文 | 分類 | 用途 |
| --- | --- | --- | --- |
| `admin.avatars.all_outcomes` | All outcomes | A | イベント結果の全種類フィルター。 |
| `admin.avatars.all_providers` | All providers | A | 送信者・イベントのプロバイダー条件を解除する選択肢。JS更新でも同じ機能。 |
| `admin.avatars.all_statuses` | All statuses | A | 送信者の最終状態の全種類フィルター。 |
| `admin.avatars.cancel` | Cancel run | A | 進行中のインスタンス全体のアバターチェックに中止を要求する操作。 |
| `admin.avatars.checked` | Checked | A | チェック実行・プロバイダー統計の確認済み数。 |
| `admin.avatars.col.details` | Details | A | アバターイベントと連絡先診断イベントに共用する詳細列。 |
| `admin.avatars.col.in_use` | In use | A | 送信者表の現在使用中のアバターとプロバイダー別使用数。 |
| `admin.avatars.col.sender` | Sender | A | 送信者一覧とイベント一覧の送信者列。 |
| `admin.avatars.error` | Error | A | アバター結果のエラーフィルターと連絡先・ラベル診断のエラー状態で共用。 |
| `admin.avatars.final_status` | Final status | A | 送信者の最終チェック結果を選ぶフィルター名。 |
| `admin.avatars.force` | Force instance recheck | A | インスタンス全体の再チェックを強制する操作。 |
| `admin.avatars.found` | Found | A | 送信者最終状態・イベント結果の検出済みフィルター選択肢。 |
| `admin.avatars.found_rate` | Found rate | A | プロバイダーごとの検出率の指標名。 |
| `admin.avatars.metric.assigned` | Assigned avatars | A | プロバイダーの使用中アバター割当数。 |
| `admin.avatars.metric.checked` | Checked senders | A | 未処理を除いた確認済み送信者数。 |
| `admin.avatars.metric.due` | Ready to recheck | A | 再チェック時期に達した送信者数。 |
| `admin.avatars.metric.found` | Found avatars | A | 検出されたアバター数。 |
| `admin.avatars.metric.found_short` | Found | A | プロバイダーごとの検出済み数の短い指標名。 |
| `admin.avatars.metric.missing` | Missing avatars | A | 見つからなかったアバター数。 |
| `admin.avatars.metric.missing_short` | Missing | A | プロバイダーごとの未検出数の短い指標名。 |
| `admin.avatars.metric.other` | Other sources | A | プロバイダー以外のソースから検出された数。 |
| `admin.avatars.metric.pending` | Pending checks | A | チェック待ちの送信者数。 |
| `admin.avatars.metric.total` | Total senders | A | 送信者の総数。 |
| `admin.avatars.missing` | Missing | A | 送信者最終状態・イベント結果の未検出フィルター選択肢。 |
| `admin.avatars.outcome` | Outcome | A | アバターイベントの結果フィルターおよび一覧の結果列。 |
| `admin.avatars.outcomes` | Avatar outcomes | A | アバターチェック結果の指標セクション見出し。 |
| `admin.avatars.provider` | Provider | A | アバターイベントのプロバイダーフィルター・列と、連絡先同期のプロバイダー詳細名で共用。 |
| `admin.avatars.provider_activity` | Current run provider activity | A | 実行中のチェックのプロバイダー別状況セクション見出し。 |
| `admin.avatars.provider_checked` | Provider checked | A | 送信者一覧でチェック対象プロバイダーを絞り込むフィルター名。 |
| `admin.avatars.run_title` | Instance check run | A | インスタンス全体のアバターチェック実行状況見出し。 |
| `admin.avatars.sender_search` | Sender search | A | 送信者一覧・イベント一覧で送信者を検索する入力欄ラベル。 |
| `admin.avatars.skipped` | Skipped | A | 送信者最終状態・イベント結果のスキップされた状態のフィルター。 |
| `admin.avatars.source_mix` | Avatar source mix | A | 使用中のアバターのソース別内訳セクション見出し。 |
| `admin.avatars.state.canceled` | Canceled | A | インスタンスのチェック中止済み状態。初期描画とJS更新で対応する。 |
| `admin.avatars.state.canceling` | Canceling | A | インスタンスのチェック中止要求後の処理中状態。初期描画とJS更新で対応する。 |
| `admin.avatars.state.due` | Due check | A | 再チェック時期に達した項目のチェック実行中の種別表示。初期描画とJS更新で対応する。 |
| `admin.avatars.state.full` | Full recheck | A | 全件再チェック実行中の種別表示。初期描画とJS更新で対応する。 |
| `admin.avatars.tab.providers` | Providers | A | プロバイダー別タブ、送信者表の見出し、プロバイダー数の指標。 |
| `admin.avatars.tab.senders` | Sender registry | A | 送信者登録一覧タブと一覧見出し。 |
| `admin.avatars.usage` | Usage per provider | A | プロバイダー別のアバター使用数の見出し。 |
| `js.admin.avatars.all_providers` | All providers | A | 送信者・イベントのプロバイダー条件を解除する選択肢。JS更新でも同じ機能。 |
| `js.admin.avatars.column.in_use` | In use | A | JSで更新される送信者一覧の使用中アバター列。 |
| `js.admin.avatars.column.sender` | Sender | A | JSで更新される送信者一覧の送信者列。 |
| `js.admin.avatars.more_events` | Scroll for more events | A | イベント一覧で追加取得できる際のスクロール案内。 |
| `js.admin.avatars.more_senders` | Scroll for more senders | A | 送信者一覧で追加取得できる際のスクロール案内。 |
| `js.admin.avatars.not_attempted` | not attempted | A | プロバイダーへの確認が試行されていない場合の状態。 |
| `js.admin.avatars.provider` | Provider | A | JSでプロバイダー名がない場合の代替表示。 |
| `js.admin.avatars.state.canceled` | Canceled | A | インスタンスのチェック中止済み状態。初期描画とJS更新で対応する。 |
| `js.admin.avatars.state.canceling` | Canceling | A | インスタンスのチェック中止要求後の処理中状態。初期描画とJS更新で対応する。 |
| `js.admin.avatars.state.due` | Due check | A | 再チェック時期に達した項目のチェック実行中の種別表示。初期描画とJS更新で対応する。 |
| `js.admin.avatars.state.full` | Full recheck | A | 全件再チェック実行中の種別表示。初期描画とJS更新で対応する。 |
| `js.admin.avatars.status.error` | error | A | アバタープロバイダー確認結果がエラーの状態。 |
| `js.admin.avatars.status.found` | found | A | アバタープロバイダー確認結果が検出済みの状態。 |
| `js.admin.avatars.status.missing` | missing | A | アバタープロバイダー確認結果が未検出の状態。 |
| `js.admin.avatars.status.pending` | pending | A | アバタープロバイダー確認が待機中の状態。 |
| `js.admin.avatars.status.skipped` | skipped | A | アバタープロバイダー確認がスキップされた状態。 |
| `js.admin.avatars.status.unchecked` | unchecked | A | アバタープロバイダーをまだ確認していない状態。 |

## 調査済み：連絡先診断

履歴の種別名と保存済み詳細文は別。詳細文はi18n.Storedで原文から解決し、SSEでも同じ接頭辞を使用する。バックフィル要求・開始、同期の待ち・開始・完了、ゴミ箱移動・復元・削除、自動発見の抑制を区別する。

| キー | 原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `admin.contacts.account_sync` | Account sync | A | 連絡先診断でメールアカウントごとの同期状況の見出し。  |
| `admin.contacts.backfill_selected` | Backfill selected account | A | 選択したメールアカウントに連絡先のバックフィルを要求する操作。  |
| `admin.contacts.col.count` | Count | A | 連絡先履歴の件数列。  |
| `admin.contacts.col.user` | User / contact | A | 連絡先履歴のGoferユーザーまたは連絡先の列。  |
| `admin.contacts.event.backfill_forced` | Backfill requested | A | 連絡先診断の履歴イベント種別名。原文：Backfill requested  |
| `admin.contacts.event.backfill_started` | Backfill started | A | 連絡先診断の履歴イベント種別名。原文：Backfill started  |
| `admin.contacts.event.contact_deleted` | Contact deleted | A | 連絡先診断の履歴イベント種別名。原文：Contact deleted  |
| `admin.contacts.event.contact_sync_queued` | Contact Sync Queued | A | 連絡先診断の履歴イベント種別名。原文：Contact Sync Queued  |
| `admin.contacts.event.contact_sync_started` | Contact Sync Started | A | 連絡先診断の履歴イベント種別名。原文：Contact Sync Started  |
| `admin.contacts.event.contact_synced` | Contact Synced | A | 連絡先診断の履歴イベント種別名。原文：Contact Synced  |
| `admin.contacts.event.contacts_restored` | Contacts restored | A | 連絡先診断の履歴イベント種別名。原文：Contacts restored  |
| `admin.contacts.event.contacts_unresolved` | Contacts to resolve | A | 連絡先診断の履歴イベント種別名。原文：Contacts to resolve  |
| `admin.contacts.event.contacts_trashed` | Contacts moved to Trash | A | 連絡先診断の履歴イベント種別名。原文：Contacts moved to Trash  |
| `admin.contacts.event.manual_contact_added` | Manual contact added | A | 連絡先診断の履歴イベント種別名。原文：Manual contact added  |
| `admin.contacts.event.observed_contact_added` | Observed contact added | A | 連絡先診断の履歴イベント種別名。原文：Observed contact added  |
| `admin.contacts.event.observed_contacts_deleted` | Discovered contacts deleted | A | 連絡先診断の履歴イベント種別名。原文：Discovered contacts deleted  |
| `admin.contacts.event.provider_contacts_synced` | Provider Contacts Synced | A | 連絡先診断の履歴イベント種別名。原文：Provider Contacts Synced  |
| `admin.contacts.force` | Force instance backfill | A | インスタンス全体に連絡先バックフィルを要求する操作。  |
| `admin.contacts.message.account_backfill` | Webmail account contact backfill requested | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Webmail account contact backfill requested 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.account_synced` | Account contacts synced | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Account contacts synced 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.backfill_account` | Webmail account contact backfill requested | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Webmail account contact backfill requested 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.backfill_instance` | Instance contact backfill requested | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Instance contact backfill requested 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.backfill_started` | Observed contact backfill started | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Observed contact backfill started 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.deleted` | Contact deleted | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Contact deleted 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.discovered_deleted` | Discovered contacts deleted | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Discovered contacts deleted 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.discovered_suppressed` | Discovered contacts deleted and suppressed | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Discovered contacts deleted and suppressed 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.instance_backfill` | Instance contact backfill requested | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Instance contact backfill requested 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.manual_added` | Manual contact added | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Manual contact added 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.observed_added` | Observed contact added | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Observed contact added 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.provider_synced` | Account contacts synced | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Account contacts synced 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.restored` | Contacts restored from Trash | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Contacts restored from Trash 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.sync_complete` | Gofer Sync complete | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Gofer Sync complete 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.sync_queued` | Gofer Sync queued | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Gofer Sync queued 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.sync_started` | Gofer Sync started | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Gofer Sync started 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.message.trashed` | Contacts moved to Trash | B | 連絡先診断の履歴詳細とSSEで保存済み英語メッセージから解決する結果文。原文：Contacts moved to Trash 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 |
| `admin.contacts.metric.active` | Active contacts | A | 有効な連絡先数。  |
| `admin.contacts.metric.added_24h` | Added in 24h | A | 過去24時間に追加された連絡先数。  |
| `admin.contacts.metric.deleted_24h` | Deleted in 24h | A | 過去24時間に削除された連絡先数。  |
| `admin.contacts.metric.manual` | Manual contacts | A | 手動追加の連絡先数。  |
| `admin.contacts.metric.observed` | Observed contacts | A | メール等から自動発見した連絡先数。  |
| `admin.contacts.metric.provider` | Provider-synced contacts | A | 外部プロバイダーと同期した連絡先数。  |
| `admin.contacts.metric.suppressed` | Suppressed contacts | A | 自動発見を抑制された連絡先数。  |
| `admin.contacts.registry` | Contact registry | A | 連絡先登録状況の指標群の見出し。  |
| `admin.contacts.run_title` | Backfill run | A | 連絡先バックフィルの実行状況の見出し。  |
| `admin.contacts.state.running` | Backfilling | A | 連絡先バックフィル実行中の状態。  |

## 調査済み：ラベル診断

診断値はGoferユーザーが所有するメールアカウント別の状態。Gmail API／Outlook GraphとIMAPの件数・IDの対応、Message-IDの有無、ラベル変更の実行待ちを区別する。

| キー | 原文 | 分類 | 用途 |
| --- | --- | --- | --- |
| `admin.labels.any_label` | Messages with any label | A | ラベルを1つ以上持つメールの割合。 |
| `admin.labels.backfillable` | Backfillable | A | Graph／Gmail IDが欠けるがInternet Message-IDを持つメールの数。 |
| `admin.labels.coverage` | Current coverage | A | ラベル付与率の概要見出し。 |
| `admin.labels.gmail_ids` | Gmail IDs | A | Gmail API IDを持つメール数。 |
| `admin.labels.gmail_parity` | Gmail API parity | A | Gmail APIとIMAPの対応状況の見出し。 |
| `admin.labels.graph_ids` | Graph IDs | A | Graph IDを持つメール数。 |
| `admin.labels.graph_parity` | Outlook Graph parity | A | Outlook GraphとIMAPの対応状況の見出し。 |
| `admin.labels.history_cursor` | History cursor | A | Gmail同期の履歴カーソル値。 |
| `admin.labels.imap_rows` | IMAP rows | A | IMAP由来のメール行数。GmailとGraphの双方の対応状況に使用。 |
| `admin.labels.known` | Known labels | A | 既知のラベル数。全体とメールアカウント別の双方。 |
| `admin.labels.label_coverage` | Label coverage | A | メールアカウント別のラベル付与率。 |
| `admin.labels.last_run` | Last provider run | A | 直近のプロバイダー処理結果の指標見出し。 |
| `admin.labels.last_sync` | Last sync run | A | メールアカウント別の直近同期結果の見出し。 |
| `admin.labels.missing_gmail` | Missing Gmail IDs | A | Gmail IDを持たないメール数。 |
| `admin.labels.missing_graph` | Missing Graph IDs | A | Graph IDを持たないメール数。 |
| `admin.labels.missing_message_id` | Missing Message-ID | A | Message-IDが欠けるメール数。全体とメールアカウント別。 |
| `admin.labels.missing_provider` | Missing provider IDs | A | プロバイダーIDが欠けるメール数。全体とメールアカウント別。 |
| `admin.labels.no_gmail_label` | No Gmail label | A | Gmail IDがなくGmailラベルもないメール数。 |
| `admin.labels.no_graph_folder` | No Graph folder | A | Graph IDがなくGraphフォルダーもないメール数。 |
| `admin.labels.no_message_id` | No Message-ID | A | Graph／Gmail IDとInternet Message-IDがともに欠けるメール数。 |
| `admin.labels.not_found` | Not found | A | 直近同期でプロバイダーに見つからなかったメール数。 |
| `admin.labels.not_found_remote` | Not found remotely | A | 直近プロバイダー処理でリモートに見つからなかった数。 |
| `admin.labels.parity_delta` | Parity delta | A | GraphまたはGmail APIとIMAPのメール件数差。 |
| `admin.labels.parity_status` | Parity status | A | GraphまたはGmail APIとIMAPの対応状態。 |
| `admin.labels.provider.gmail` | Gmail labels | A | ラベル提供元種別がGmailの場合の表示名。 |
| `admin.labels.provider.keywords` | Keywords | A | ラベル提供元種別がIMAPキーワードの場合の表示名。 |
| `admin.labels.provider.local` | Local labels | A | ラベル提供元種別がローカルの場合の表示名。 |
| `admin.labels.provider.outlook` | Outlook categories | A | ラベル提供元種別がOutlookの場合の表示名。 |
| `admin.labels.provider_backed` | Provider-backed | A | プロバイダーに対応するメール数。 |
| `admin.labels.queue` | Mutation queue | A | ラベル変更キューの指標群の見出し。 |
| `admin.labels.queued` | Queued mutations | A | 実行待ちのラベル変更数。 |
| `admin.labels.scanned` | Scanned | A | 直近同期で走査されたメール数。 |
| `admin.labels.skipped_identity` | Skipped identity | A | 直近処理で識別子の問題によりスキップされた件数。 |
| `admin.labels.synced` | Synced | A | 直近同期で同期されたメール数。 |
| `admin.labels.top` | Top labels | A | メールアカウントで使用数が多いラベルの一覧見出し。 |
| `admin.labels.visible` | Visible messages | A | 対象範囲で表示可能なメール数。 |
| `admin.labels.without` | Without labels | A | ラベルのないメール数。 |

## 調査済み：メール処理診断

送信と送信済みコピー保存を区別し、待機＋実行中の合算、結果不明、次回再試行を別の指標として表示する。保持期間整理の対象にはフォルダーに属さないメールも含まれる。処理状態は他の表示文へ挿入されるためC。

| キー | 原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `admin.ops.attention` | Need attention | A | 対応が必要な保持済みメール処理の件数。  |
| `admin.ops.avg_connect` | Avg connect + auth | A | SMTP接続と認証の平均所要時間。  |
| `admin.ops.avg_queue` | Avg queue wait | A | SMTP処理の平均キュー待ち時間。  |
| `admin.ops.avg_total` | Avg total | A | SMTP処理の平均総所要時間。  |
| `admin.ops.avg_transaction` | Avg SMTP transaction | A | SMTPトランザクションの平均所要時間。  |
| `admin.ops.card.connections` | Connections | A | SMTPプロセス統計の接続数。  |
| `admin.ops.card.copy_active` | Sent-copy active | A | 送信済みコピー保存の待機中とコピー中の合計数。  |
| `admin.ops.card.copy_ambiguous` | Sent-copy ambiguous | A | 送信済みコピー保存の結果不明数。  |
| `admin.ops.card.messages` | Messages | A | SMTPプロセス統計のメール数。  |
| `admin.ops.card.out_active` | Outgoing active | A | 送信処理の待機中と送信中の合計数。  |
| `admin.ops.card.out_ambiguous` | Outgoing ambiguous | A | 送信処理の結果不明数。  |
| `admin.ops.card.smtp_ambiguous` | SMTP ambiguous | A | SMTP試行で結果不明となった件数。  |
| `admin.ops.card.smtp_attempts` | SMTP attempts | A | SMTP試行のサンプル数。  |
| `admin.ops.card.smtp_successes` | SMTP successes | A | SMTP成功数。  |
| `admin.ops.folder_sync` | Folder sync | A | フォルダー同期の完了・一部・失敗の件数欄。  |
| `admin.ops.kind.delete` | Delete | A | メール変更種別が削除であることを示す表示。  |
| `admin.ops.kind.move` | Move | A | メール変更種別が移動であることを示す表示。  |
| `admin.ops.kind.read` | Read state | A | メール変更種別が既読状態変更であることを示す表示。  |
| `admin.ops.kind.starred` | Starred state | A | メール変更種別がスター状態変更であることを示す表示。  |
| `admin.ops.labels_drafts` | Labels and drafts | A | ラベル変更とIMAP下書き処理の状態別件数の見出し。  |
| `admin.ops.mailbox_health` | Mailbox health | A | メールボックスの同期と再試行の状況見出し。  |
| `admin.ops.mutations` | Message mutations | A | メール変更の種別と状態別件数の見出し。  |
| `admin.ops.next_retry` | Next retry | A | 次回再試行時刻の欄。  |
| `admin.ops.oldest` | Oldest pending | A | 最も古い待機処理の経過時間。日時そのものではない。  |
| `admin.ops.origin.rule` | Started by a mail rule | A | 処理の起点がメールルールである表示。  |
| `admin.ops.origin.you` | Started by a person | A | 処理の起点が人である表示。管理者本人とは限らない。  |
| `admin.ops.pruned.drafts` | Draft ops pruned | A | 保持期間整理で削除されたIMAP下書き処理記録数。  |
| `admin.ops.pruned.folders` | Deleted folder entries pruned | A | 保持期間整理で削除されたフォルダー状態記録数。  |
| `admin.ops.pruned.labels` | Label ops pruned | A | 保持期間整理で削除されたラベル変更記録数。  |
| `admin.ops.pruned.mutations` | Mutations pruned | A | 保持期間整理で削除されたメール変更記録数。  |
| `admin.ops.pruned.orphans` | Messages in no folder pruned | A | 保持期間整理で削除された、どのフォルダーにも属さないメール数。  |
| `admin.ops.pruned.threads` | Empty threads pruned | A | 保持期間整理で削除された空のスレッド数。  |
| `admin.ops.queue` | Queue health | A | メール処理のキュー状況の見出し。  |
| `admin.ops.retained` | Retained operations | A | 保持中のメール処理件数。  |
| `admin.ops.retention` | Retention cleanup | A | 保持期間に基づく整理の見出し。  |
| `admin.ops.smtp` | SMTP baseline | A | SMTP処理統計の見出し。  |
| `admin.ops.smtp_lifetime` | Process lifetime | A | SMTP統計がプロセス稼働期間の値であることを示すラベル。  |
| `admin.ops.state.ambiguous` | Needs review | C | メール変更状態が結果不明で確認を要することを示す値。 状態値がラベル・下書き処理の文に挿入され、メール変更種別とも連結されるため文全体と同時に判断する。 |
| `admin.ops.state.applied` | Applied | C | メール変更が適用済みであることを示す値。 状態値がラベル・下書き処理の文に挿入され、メール変更種別とも連結されるため文全体と同時に判断する。 |
| `admin.ops.state.pending` | Pending | C | メール変更が待機中であることを示す値。 状態値がラベル・下書き処理の文に挿入され、メール変更種別とも連結されるため文全体と同時に判断する。 |
| `admin.ops.state.running` | In progress | C | 処理・同期・コピー・送信の進行中状態に共用する値。 状態値がラベル・下書き処理の文に挿入され、メール変更種別とも連結されるため文全体と同時に判断する。 |

## 調査済み：グループ管理

グループ削除は所属を解除するがユーザーアカウントを変更しない。削除画面、確認ダイアログとメンバー数を含む説明は対象外の関連文言と照合する。メンバーの削除は所属解除でありユーザー削除ではない。

| キー | 原文 | 分類 | 用途 |
| --- | --- | --- | --- |
| `admin.group.add` | Add people | A | グループへ追加する人を選ぶ画面を開く操作。 |
| `admin.group.add_submit` | Add chosen people | A | 選択した人をグループに追加する確定操作。 |
| `admin.group.added` | Added | A | グループメンバーの追加日時列。ハンドラーの同名プレフィックスは別の複数形キーを参照。 |
| `admin.group.changed` | Last changed | A | グループの最終変更日時と主体の詳細欄。 |
| `admin.group.created` | Created | A | グループの作成日時と主体の詳細欄。 |
| `admin.group.delete` | Delete group | A | グループ削除の確認画面を開く操作。 |
| `admin.group.delete_heading` | Delete group | A | グループ設定の削除セクション見出し。 |
| `admin.group.delete_submit` | Delete group | A | グループ削除の確認ダイアログ内の確定操作。 |
| `admin.group.details` | Details | A | グループの作成・変更情報の見出し。 |
| `admin.group.members` | Members | A | グループのメンバー一覧の見出し。 |
| `admin.group.remove_selected` | Remove selected | A | 選択した人のグループ所属を解除する操作。ユーザーアカウント自体は削除しない。 |
| `admin.group.select_all` | Select everyone | A | グループメンバー全選択チェックボックスのアクセシブル名。 |
| `admin.group.settings` | Name and description | A | グループの名前と説明を変更する設定欄の見出し。 |
| `admin.group.tab.members` | Members | A | グループ詳細のメンバータブ。 |
| `admin.group.tab.settings` | Settings | A | グループ詳細の設定タブ。 |
| `admin.group.tabs` | Group | A | グループ詳細のタブ群のアクセシブル名。 |
| `admin.groups.col.changed` | Last changed | A | グループ一覧の最終変更日時列。 |
| `admin.groups.col.group` | Group | A | グループ一覧のグループ名列。 |
| `admin.groups.col.members` | Members | A | グループ一覧のメンバー数列。 |
| `admin.groups.col.person` | Person | A | グループメンバー一覧の人物列。 |
| `admin.groups.create` | New group | A | グループ作成ダイアログを開く操作。 |
| `admin.groups.create_submit` | Create group | A | 新しいグループを作成する確定操作。 |
| `admin.groups.create_title` | New group | A | グループ作成ダイアログ見出し。 |
| `admin.groups.description_label` | Description | A | グループの説明入力欄。作成・編集で共用。 |
| `admin.groups.heading` | All groups | A | グループ一覧の見出し。 |
| `admin.groups.name` | Name | A | グループ名の入力欄。作成・編集で共用。 |
| `admin.groups.search` | Search groups | A | グループ検索のプレースホルダーとアクセシブル名。 |

## 調査済み：メールセキュリティ・接続制限

メールサーバー／メールアドレスドメインの許可、特定Gofer一般ユーザーへの例外、プロバイダーごとの許可、外向きプロキシの利用範囲は別の設定。プロキシ削除後は利用中アカウントが既定経路または直接接続に移る。

| キー | 原文 | 分類 | 用途 |
| --- | --- | --- | --- |
| `admin.allowlist.add_domain` | Add domain | A | 許可するメールアドレスのドメインを追加する操作。 |
| `admin.allowlist.add_server` | Add server | A | 許可するメールサーバーを追加する操作。 |
| `admin.allowlist.allow` | Allow | A | GmailまたはOutlookのプロバイダー接続を許可する操作。 |
| `admin.allowlist.allowed` | Allowed | A | GmailまたはOutlookが許可されている状態。 |
| `admin.allowlist.apply` | Apply the lists | A | 選択したGoferユーザーへの許可リスト適用を戻す操作。 |
| `admin.allowlist.choose_user` | Choose a webmail user | A | 例外対象のGofer一般ユーザー選択欄の案内。 |
| `admin.allowlist.domains` | Mailbox address domains | A | 許可するメールボックスアドレスのドメイン一覧の見出し。 |
| `admin.allowlist.dont_apply` | Don't apply the lists | A | 選択したGoferユーザーを許可リストの適用から除外する操作。 |
| `admin.allowlist.providers` | Gmail and Outlook | A | Gmail・Outlook接続の許可を管理する欄の見出し。 |
| `admin.allowlist.refused` | Mailboxes outside the lists | A | 許可リスト外として拒否されたメールボックスの一覧見出し。 |
| `admin.allowlist.refused_state` | Refused | A | プロバイダー接続が拒否される設定の状態。 |
| `admin.allowlist.search_users` | Search webmail users… | A | Gofer一般ユーザー選択リストの検索案内。 |
| `admin.allowlist.servers` | Mail servers | A | 許可するメールサーバー一覧の見出し。 |
| `admin.allowlist.stop_allowing` | Stop allowing | A | GmailまたはOutlookへの許可を取り消す操作。 |
| `admin.allowlist.tab` | Allowed servers | A | 許可サーバー設定のタブ。 |
| `admin.allowlist.title` | Allowed mail servers and domains | A | 許可サーバーとドメインの設定見出し。 |
| `admin.allowlist.user` | Webmail user | A | 例外対象に指定するGofer一般ユーザーの選択欄のアクセシブル名。 |
| `admin.proxies.add` | Add proxy | A | 新しい送信先接続用プロキシを追加する操作。 |
| `admin.proxies.add_title` | Add a proxy | A | 新しい送信先接続用プロキシ入力欄の見出し。 |
| `admin.proxies.clear_password` | Remove the saved password | A | 保存済みプロキシパスワードを削除するチェック欄。Goferサインインのパスワードではない。 |
| `admin.proxies.delete` | Delete | A | プロキシ削除ボタンと確認操作名。利用中のアカウントは既定プロキシまたは直接接続へ移る。 |
| `admin.proxies.edit` | Edit | A | 登録済みプロキシの編集画面を開く操作。 |
| `admin.proxies.everyone` | Make it for everyone | A | このプロキシを全Gofer一般ユーザーに利用可能にする操作。 |
| `admin.proxies.limit_people` | Limit to chosen people | A | このプロキシを選択した人のみに制限する操作。 |
| `admin.proxies.make_default` | Use as the default proxy | A | プロキシを既定の接続経路にする設定。 |
| `admin.proxies.name` | Name | A | プロキシ名の入力ラベル。 |
| `admin.proxies.name_placeholder` | Office proxy | A | プロキシ名の入力例。 |
| `admin.proxies.optional` | Optional | A | プロキシのユーザー名・パスワードの任意入力欄に共用するプレースホルダー。 |
| `admin.proxies.password` | Password | A | プロキシ認証用パスワード入力欄。 |
| `admin.proxies.people_add` | Add | A | 選択したGofer一般ユーザーにプロキシの利用対象を追加する操作。 |
| `admin.proxies.policy_disable` | Stop people adding their own | A | 一般ユーザーが自分のプロキシを追加することを禁止する操作。 |
| `admin.proxies.policy_enable` | Let people add their own | A | 一般ユーザーが自分のプロキシを追加することを許可する操作。 |
| `admin.proxies.policy_title` | People's own proxies | A | 一般ユーザー自身のプロキシ追加可否の設定見出し。 |
| `admin.proxies.save` | Save proxy | A | 編集したプロキシ設定を保存する操作。 |
| `admin.proxies.tab` | Proxies | A | メールセキュリティのプロキシタブ。 |
| `admin.proxies.title` | Outbound proxies | A | 外向き接続用プロキシの設定見出し。 |
| `admin.proxies.type` | Type | A | プロキシ種別のラベルと選択欄のアクセシブル名。 |
| `admin.proxies.username` | Username | A | プロキシ認証用ユーザー名入力欄。 |

## 調査済み：サインイン方針・メールセキュリティ例外

全体の2段階認証要件と一般ユーザー個別の要件を区別する。全員への適用時には認証アプリ未設定者と終了するセッションを確認画面に示す。HTTP自動検出、暗号化しないメール通信、プライベート接続先の例外は別であり、確認文と合わせてレビューする。

| キー | 原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `admin.login.page_title` | Gofer Admin - Sign In | A | 管理コンソールへのサインイン画面の文書タイトル。  |
| `admin.login.submit` | Sign in to Admin | A | 管理者のローカル認証情報を送信して管理画面にサインインする操作。  |
| `admin.login.title` | Sign in to Gofer Admin | A | 管理コンソールへのサインイン画面見出し。  |
| `admin.login.webmail` | Use webmail sign-in | A | 一般ユーザー向けGoferサインイン画面へ移動するリンク。外部メール事業者へのサインインではない。  |
| `admin.mfa.clear` | Remove requirement | A | 特定の一般ユーザーに個別設定された2段階認証要件を解除する操作。全体の最低要件は別。  |
| `admin.mfa.code` | Authenticator code | A | 管理者サインインの認証アプリコード入力欄。  |
| `admin.mfa.page_title` | Gofer Admin - Verify | A | 管理者サインインの認証コード確認画面の文書タイトル。  |
| `admin.mfa.require` | Require two-factor | A | 特定の一般ユーザーに2段階認証を要求する操作。  |
| `admin.mfa.restart` | Restart sign-in | A | 管理者サインインを初めからやり直す操作。  |
| `admin.mfa.submit` | Verify and sign in | A | 認証アプリのコードを確認し管理者としてサインインする操作。  |
| `admin.mfa.change` | Change | B | 静的な完全キー呼び出しが見つからないため、動的利用・未使用を要確認。 静的呼び出しが見つからず、動的参照や利用箇所を確定できない。 |
| `admin.mfa.change_menu` | Change two-factor requirement | A | 個別ユーザーの2段階認証要件変更を開く操作。  |
| `admin.mfa.preview_provider_result` | Provider sign-in + app code | A | 外部サービスによるサインインと認証アプリコードを組み合わせるプレビュー値。  |
| `admin.mfa.preview_provider` | Google, Microsoft or organization | A | 外部サービスまたは組織のサインイン方法を示すプレビュー欄。  |
| `admin.mfa.preview_passkey_code` | Passkey + app code | A | パスキーに加えてアプリコードを必要とするプレビュー値。  |
| `admin.mfa.preview_passkey_alone` | Passkey alone | A | パスキー単独を認めるプレビュー値。  |
| `admin.mfa.preview_passkey` | Passkey | A | パスキーによるGoferサインイン方法を示すプレビュー欄。  |
| `admin.mfa.preview_password_result` | Password + app code | A | パスワードと認証アプリコードの組合せを示すプレビュー値。  |
| `admin.mfa.preview_password` | Password | A | パスワードによるGoferサインイン方法を示すプレビュー欄。  |
| `admin.mfa.save` | Save | A | 個別ユーザーの2段階認証要件変更を保存する操作。  |
| `admin.security.approved` | Approved exceptions | A | 承認済みメール接続例外の一覧見出し。  |
| `admin.security.email_domain` | Email domain | A | HTTP自動検出の例外対象メールドメインの入力欄。  |
| `admin.security.exceptions_tab` | Security exceptions | A | メール接続のセキュリティ例外を管理するタブ。  |
| `admin.security.host` | Exact host | A | 例外および外向きプロキシの完全一致ホスト入力欄。  |
| `admin.security.http_add` | Add HTTP exception | A | HTTPによる自動検出を許可する例外を追加する操作。  |
| `admin.security.http_confirm_action` | Allow HTTP discovery | A | HTTP自動検出例外追加の確認操作名。  |
| `admin.security.kind.http` | HTTP discovery | A | HTTP自動検出の例外種別および設定見出し。  |
| `admin.security.kind.plaintext` | Plaintext transport | A | 暗号化しないメール通信の例外種別。  |
| `admin.security.kind.private` | Private target | A | プライベートアドレスへの接続の例外種別。  |
| `admin.security.outside_allowlist` | Not on the allowed list | A | 例外に指定された対象がメール接続許可リストに含まれないことを示す状態。  |
| `admin.security.plaintext_add` | Add plaintext exception | A | 暗号化しない通信の例外を追加する操作。  |
| `admin.security.plaintext_confirm_action` | Allow without encryption | A | 暗号化しないメール通信を許可する確認操作名。  |
| `admin.security.plaintext_title` | Plaintext mail transport | A | 暗号化しないメール通信例外の設定見出し。  |
| `admin.security.port` | Port | A | メール接続例外およびプロキシのポート入力欄。  |
| `admin.security.private_add` | Add private-target exception | A | プライベート接続先に対する例外を追加する操作。  |
| `admin.security.private_confirm_action` | Allow private target | A | プライベート接続先への接続を許可する確認操作名。  |
| `admin.security.private_title` | Private discovery or mail target | A | プライベート接続先への自動検出またはメール接続例外の見出し。  |
| `admin.security.protocol` | Protocol | A | メール接続例外の対象プロトコル選択欄。  |
| `admin.security.protocol_proxy` | Proxy | A | 接続例外のプロトコル表示がプロキシの場合の表示。  |
| `admin.security.revoke_action` | Revoke exception | A | メール接続に関する例外を取り消す確認操作名。  |
| `admin.sign_in.two_factor.administrators` | Administrators | A | 全体の2段階サインイン要件が管理者に適用される状態表示。個別の一般ユーザーにも別途要件を設定できる。  |
| `admin.sign_in.two_factor.changed` | Last changed | A | 全体の2段階認証方針の最終変更欄。  |
| `admin.sign_in.two_factor.everyone` | Everyone | A | 全体の2段階サインイン要件が全ユーザーに適用される状態表示。  |
| `admin.sign_in.two_factor.heading` | Two-factor sign-in | A | Gofer全体の2段階サインイン方針の見出し。  |
| `admin.sign_in.two_factor.never_changed` | Never | A | 全体の2段階認証方針が変更されたことがない状態。  |
| `admin.sign_in.two_factor.require_everyone` | Require of everyone | A | 全ユーザーに2段階認証を要求する確認画面の起動・確定操作。  |
| `admin.sign_in.two_factor.required_of` | Required of | A | 全体の2段階認証要件が誰に適用されるかを示す項目名。  |
| `admin.sign_in.two_factor.without_app` | Without an authenticator app | A | 認証アプリ未設定者の件数または一覧へ進む項目名。  |
| `admin.sign_in.two_factor.without_app_none` | Nobody | A | 認証アプリ未設定者がいない場合の表示。  |
| `admin.verify.go_sign_in` | Go to administrator sign-in | A | 管理者サインイン画面へ移動するリンク。  |
| `admin.verify.now` | Verify now | A | 管理者の最近の本人確認を始める操作。複数の履歴・個別ユーザー画面に共用。  |
| `admin.verify.required` | Recent administrator verification required | A | 重要な管理操作の前に最近の管理者本人確認が必要な状態の見出し。  |
| `admin.verify.sign_in_again` | Sign in again | A | パスキーもTOTPもない場合に再サインインを促す見出し。  |
| `admin.verify.title` | Verify administrator session | A | 管理者セッションの追加本人確認ダイアログ見出し。  |

## 調査済み：ユーザー一括操作

選択されたGoferユーザーについて事前に変更対象と除外理由を示し、実行後には結果を表示する。グループ所属の追加・解除、アカウント無効化、セッション終了、個別の2段階認証要件変更は別操作。理由と変更不要の表示は操作との関係を確認するためBに延期。

| キー | 原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `admin.users.bulk.action.add-to-group` | Add to group | A | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Add to group  |
| `admin.users.bulk.action.clear-mfa` | Remove two-factor requirement | A | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Remove two-factor requirement  |
| `admin.users.bulk.action.disable` | Disable | A | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Disable  |
| `admin.users.bulk.action.enable` | Enable | A | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Enable  |
| `admin.users.bulk.action.remove-from-group` | Remove from group | A | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Remove from group  |
| `admin.users.bulk.action.require-mfa` | Require two-factor | A | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Require two-factor  |
| `admin.users.bulk.action.require-password-change` | Require a password change | A | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Require a password change  |
| `admin.users.bulk.action.sign-out` | Sign out everywhere | A | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Sign out everywhere  |
| `admin.users.bulk.change` | Change | A | 選択したGoferユーザーへの一括操作メニューを開くボタン。  |
| `admin.users.bulk.changed` | Changed | A | 一括処理後に変更された人の一覧見出し。  |
| `admin.users.bulk.clear` | Clear selection | A | 選択したユーザーの選択解除。ユーザーの削除ではない。  |
| `admin.users.bulk.done_nothing` | No one was changed | A | 一括処理後、変更された人がいない場合のダイアログ見出し。  |
| `admin.users.bulk.group` | Group | A | 一括追加・除外の対象グループ選択欄。  |
| `admin.users.bulk.group_placeholder` | Choose a group | A | 一括追加・除外の対象グループを選択する案内。  |
| `admin.users.bulk.left_out` | Left out | A | 一括処理の対象から除外された人の一覧見出し。  |
| `admin.users.bulk.no_groups_link` | Create one | A | グループが存在しない場合に新規作成画面へ進むリンク。  |
| `admin.users.bulk.reason.administrator` | Not for administrators | B | 一括変更からその人を除外した理由または失敗理由。理由：Not for administrators 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.reason.deleting` | Being deleted | B | 一括変更からその人を除外した理由または失敗理由。理由：Being deleted 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.reason.gone` | No longer exists | B | 一括変更からその人を除外した理由または失敗理由。理由：No longer exists 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.reason.last_administrator` | Would leave no active administrator | B | 一括変更からその人を除外した理由または失敗理由。理由：Would leave no active administrator 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.reason.pending` | Hasn't accepted the invitation yet | B | 一括変更からその人を除外した理由または失敗理由。理由：Hasn't accepted the invitation yet 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.region` | Selected people | A | 選択したGoferユーザーに対する一括操作領域のアクセシブル名。  |
| `admin.users.bulk.title_nothing` | Nothing to change | A | 一括変更前のプレビューで変更対象者がいない場合の見出し。  |
| `admin.users.bulk.title_too_many` | Too many people | A | 一度に変更できるユーザー数を超えた場合の見出し。  |
| `admin.users.bulk.unchanged.add-to-group` | Already in the group | B | 一括変更でその人が変更不要だった理由。理由：Already in the group 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.unchanged.clear-mfa` | Not required of them | B | 一括変更でその人が変更不要だった理由。理由：Not required of them 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.unchanged.disable` | Already disabled | B | 一括変更でその人が変更不要だった理由。理由：Already disabled 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.unchanged.enable` | Already active | B | 一括変更でその人が変更不要だった理由。理由：Already active 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.unchanged.remove-from-group` | Wasn't in the group | B | 一括変更でその人が変更不要だった理由。理由：Wasn't in the group 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.unchanged.require-mfa` | Already required | B | 一括変更でその人が変更不要だった理由。理由：Already required 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.unchanged.require-password-change` | Already has to change it | B | 一括変更でその人が変更不要だった理由。理由：Already has to change it 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.unchanged.sign-out` | Not signed in anywhere | B | 一括変更でその人が変更不要だった理由。理由：Not signed in anywhere 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 |
| `admin.users.bulk.will_change` | Will change | A | 一括変更前のプレビューで変更対象となる人の一覧見出し。  |

## 調査済み：招待・認証情報リセット・ユーザー削除

一般ユーザーのパスワード再設定と管理者のサインイン再設定ではトークン使用時の影響が異なる。トークン発行は直ちにパスワードを変更しない。招待の更新は従前のトークンを置き換え、無効化は期限切れと区別する。ユーザー削除の確認文はローカルデータと外部のメールを区別する。`admin.invite.revoke` は名前に反しメール接続例外にも使われる。

| キー | 原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `admin.delete.backup_title` | Back up or export first | A | Goferユーザーを永久削除する前のバックアップ・エクスポート案内見出し。  |
| `admin.delete.button` | Delete permanently | A | ユーザー永久削除の確認画面を開く操作。  |
| `admin.delete.confirm_before` | Type | C | 削除確認でユーザー名の前に置く文の断片。 ユーザー名または削除対象の一覧と組み立てる文の断片。 |
| `admin.delete.removes` | Gofer will permanently remove | C | ユーザー永久削除の影響一覧の前に置く文の断片。 ユーザー名または削除対象の一覧と組み立てる文の断片。 |
| `admin.delete.retry` | Retry deletion | A | 失敗または中断したユーザー削除の再試行画面を開く操作。  |
| `admin.delete.retry_button` | Retry permanent deletion | A | ユーザー永久削除の再試行を確定する操作。  |
| `admin.delete.submit` | Delete user and local data | A | Goferユーザーとローカルデータの永久削除を確定する操作。  |
| `admin.invite.copy_label` | Copy invitation details | A | 招待詳細のコピー操作のアクセシブル名。  |
| `admin.invite.create` | Create invitation | A | Goferユーザーまたは管理者を招待する情報を作成する操作。  |
| `admin.invite.created` | Invitation created | A | 新規招待が作成された結果画面の見出し。  |
| `admin.invite.details` | Invitation details | A | 作成済み招待トークン等の詳細欄。  |
| `admin.invite.issue` | Issue invitation | A | 未発行のユーザー登録招待を発行する画面を開く操作。  |
| `admin.invite.issue_button` | Issue and show token | A | 登録招待トークンを発行して表示する確定操作。  |
| `admin.invite.revoke` | Revoke | A | メール接続のセキュリティ例外を取り消すボタン。キー名は招待だが画面上の対象は例外。  |
| `admin.invite.revoke_button` | Revoke invitation | A | ユーザー登録招待を無効化する操作と確認画面の確定ボタン。  |
| `admin.invite.role` | Invite as | A | 招待するGoferユーザーの役割選択欄の見出し。  |
| `admin.invite.role_administrator` | Administrator | A | 管理者として招待する役割の選択肢。  |
| `admin.invite.role_user` | Mail user | A | Goferの一般ユーザーとして招待する役割の選択肢。外部メールアカウントではない。  |
| `admin.invite.rotate_button` | Rotate and show token | A | 既存の有効な登録招待トークンを更新し新しいトークンを表示する確定操作。  |
| `admin.invite.rotate_menu` | Rotate invitation | A | ユーザー登録招待の更新画面を開く操作。  |
| `admin.invite.rotated` | Invitation rotated | A | 登録招待の更新が完了した結果画面の見出し。  |
| `admin.invite.saved` | I saved the invitation | A | 表示された登録招待を保存したことを利用者が確認するチェック項目。  |
| `admin.invite.state.active` | Active | A | 未使用の有効なユーザー登録招待の状態。  |
| `admin.invite.state.none` | Not issued | A | 登録招待が発行されていない状態。  |
| `admin.invite.state.revoked` | Revoked | A | 登録招待が意図的に無効化された状態。期限切れとは異なる。  |
| `admin.invite.title` | Invite a Gofer user | A | Goferユーザー招待ダイアログの見出し。  |
| `admin.invite.username` | Gofer username | A | 招待するGoferユーザー名の入力欄。  |
| `admin.reset.copy_label` | Copy password-reset details | A | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Copy password-reset details。  |
| `admin.reset.created` | Password-reset token created | A | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Password-reset token created。  |
| `admin.reset.details` | Password-reset details | A | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Password-reset details。  |
| `admin.reset.generate` | Generate password-reset token | A | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Generate password-reset token。  |
| `admin.reset.saved` | I saved the reset token | A | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：I saved the reset token。  |
| `admin.reset.submit` | Generate reset token | A | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Generate reset token。  |
| `admin.reset_admin.copy_label` | Copy sign-in reset details | A | 管理者のサインイン再設定のトークン発行フロー：Copy sign-in reset details。  |
| `admin.reset_admin.created` | Sign-in reset token created | A | 管理者のサインイン再設定のトークン発行フロー：Sign-in reset token created。  |
| `admin.reset_admin.details` | Sign-in reset details | A | 管理者のサインイン再設定のトークン発行フロー：Sign-in reset details。  |
| `admin.reset_admin.generate` | Reset sign-in | A | 管理者のサインイン再設定のトークン発行フロー：Reset sign-in。  |
| `admin.reset_admin.saved` | I saved the reset token | A | 管理者のサインイン再設定のトークン発行フロー：I saved the reset token。  |
| `admin.reset_admin.submit` | Create reset token | A | 管理者のサインイン再設定のトークン発行フロー：Create reset token。  |

## 調査済み：ユーザー詳細・セッション

Goferサインイン用の外部IDとメールアカウント接続は別。管理者が他ユーザーの個別セッションを終了する操作は自発的なサインアウトと区別する。Signed inはセッション一覧では開始日時、概要では現在のセッションを表す。

| キー | 原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `admin.user.account` | Account | A | 個別Goferユーザーのアカウント情報の見出し。  |
| `admin.user.activity_all` | All activity | A | そのGoferユーザーに関連する全履歴へのリンク。  |
| `admin.user.authenticator_app` | Authenticator app | A | Goferサインインに使う認証アプリの状態欄と管理者一覧の認証方法バッジ。  |
| `admin.user.back` | Users | A | 個別ユーザー画面からユーザー一覧へ戻るリンク。  |
| `admin.user.changes` | Changes made to them | A | そのユーザーを対象に行われた管理変更の履歴タブ。  |
| `admin.user.changes_made` | Changes they made | A | そのユーザーが主体として行った管理変更の履歴タブ。  |
| `admin.user.created` | Created | A | Goferユーザーアカウントの作成日時欄。  |
| `admin.user.last_used` | Last used | A | サインインIDとセッション各一覧の最終利用日時列。  |
| `admin.user.linked` | Linked | A | 外部サインインIDが関連付けられた日時列。  |
| `admin.user.mailbox_allowed` | Allowed | A | 当該メールアカウントへの接続が許可されている状態。  |
| `admin.user.mailbox_allowlist` | Allowed servers | A | メールアカウントへのサーバー許可リスト適用状態欄。  |
| `admin.user.mailbox_dav` | Contacts and calendars | A | メールアカウントで利用する連絡先・カレンダーのサービス名。  |
| `admin.user.mailbox_failing` | Failing | A | 当該メールアカウントの接続または同期が失敗している状態。  |
| `admin.user.mailbox_hidden` | Hidden | A | 当該メールアカウントが表示対象から隠されている状態。  |
| `admin.user.mailbox_paused` | Mail sync off | A | 当該メールアカウントのメール同期がオフの状態。  |
| `admin.user.mailbox_proxy` | Proxy | A | 当該メールアカウントの接続経路に使うプロキシ欄。  |
| `admin.user.mailbox_refused` | Refused | A | 当該メールアカウントの接続が許可リストにより拒否された状態。  |
| `admin.user.mailbox_service` | Mail | A | GoogleまたはMicrosoftのメールサービス名。  |
| `admin.user.mailbox_unencrypted` | unencrypted | C | メールサーバーのアドレスに区切りを挟んで連結する暗号化なしの表示。 メールサーバーのアドレスと区切りで連結される状態句。 |
| `admin.user.mailbox_working` | Working | A | 当該メールアカウントの接続または同期が正常な状態。  |
| `admin.user.mailboxes_heading` | Mail accounts | A | そのGoferユーザーに接続されたメールアカウントの一覧見出し。  |
| `admin.user.methods` | How they sign in | A | そのGoferユーザーのサインイン方法の見出しと管理者一覧の列。  |
| `admin.user.never_used` | Never used | A | サインインIDまたはセッションの最終利用日時がない場合の代替値。  |
| `admin.user.no_requests` | Nothing | A | ユーザーについて待機中のリクエストがない場合の値。  |
| `admin.user.no_sessions` | Nowhere right now | A | 現在有効なセッションがない場合の値。管理者一覧でも共用。  |
| `admin.user.not_set_up` | Not set up | A | そのユーザーの認証アプリが未設定の状態。  |
| `admin.user.passkeys` | Passkeys | A | そのユーザーの登録済みパスキーに関する項目名。  |
| `admin.user.password` | Password | A | そのユーザーのGoferサインイン用パスワードの項目名。  |
| `admin.user.password_set` | Set | A | Goferサインイン用パスワードが設定済みの状態。  |
| `admin.user.provider` | Provider | A | 外部サインインIDプロバイダーの列見出し。  |
| `admin.user.provider_email` | Email address | A | 外部サインインIDに対応するメールアドレス列。メールボックス設定とは別。  |
| `admin.user.provider_oidc` | Single sign-on | A | 外部サインインIDのプロバイダーがOIDCの場合の表示名。  |
| `admin.user.providers` | Linked sign-in accounts | A | そのGoferユーザーに関連付けられた外部サインインIDの一覧見出し。  |
| `admin.user.recovery_codes` | Recovery codes | A | そのユーザーのリカバリーコードの状態欄。  |
| `admin.user.requests` | Waiting on | A | そのユーザーについて処理待ちのリクエスト欄。  |
| `admin.user.session_client` | Browser or device | A | そのユーザーのセッションを利用するブラウザーまたは端末の列。  |
| `admin.user.session_ends` | Ends | A | そのユーザーのセッションの有効期限の日時列。  |
| `admin.user.session_method` | Signed in with | A | そのユーザーがセッションにサインインした方法の列。  |
| `admin.user.session_sign_out` | Sign out | A | 管理者が対象ユーザーの個別セッションを終了する操作と確認ボタン。  |
| `admin.user.session_started` | Signed in | A | そのユーザーがセッションにサインインした日時の列。  |
| `admin.user.sessions` | Signed in | A | そのユーザーの現在の有効セッション数を示す欄と管理者一覧の列。  |
| `admin.user.sessions_heading` | Where they're signed in | A | そのユーザーのセッション一覧の見出し。  |
| `admin.user.tab.activity` | Activity | A | そのユーザーに関係する履歴画面のタブ。  |
| `admin.user.tab.mailboxes` | Mailboxes | A | そのユーザーに接続されたメールアカウント画面のタブ。  |
| `admin.user.tab.overview` | Overview | A | そのユーザーの概要画面のタブ。  |
| `admin.user.tab.sessions` | Sessions | A | そのユーザーのセッション一覧画面のタブ。  |
| `admin.user.tab.sign_in` | Sign-in methods | A | そのユーザーのGoferサインイン方法画面のタブ。  |

## 調査済み：ユーザー一覧

対象はGoferユーザーでありメールプロバイダーのアカウントではない。無効化と永久削除、管理者による全セッション終了を区別する。概要と一覧は統計キーを共用し、ユーザー名検索はグループメンバー追加にも使う。

| キー | 原文 | 分類 | 用途 |
| --- | --- | --- | --- |
| `admin.users.clear_filters` | Clear the search and filters | A | ユーザー一覧の検索と絞り込みを解除するリンク。 |
| `admin.users.deleting` | Deleting | A | Goferユーザーの削除処理が進行中の状態。 |
| `admin.users.disable` | Disable | A | 対象Goferユーザーを無効にする操作メニュー。 |
| `admin.users.disable_button` | Disable user | A | 対象Goferユーザーの無効化を確定するボタン。 |
| `admin.users.enable` | Enable | A | 無効なGoferユーザーを有効にする操作メニュー。 |
| `admin.users.enable_button` | Enable user | A | 対象Goferユーザーの有効化を確定するボタン。 |
| `admin.users.export_csv` | Export CSV | A | 現在のユーザー一覧をCSV形式でエクスポートする操作。 |
| `admin.users.filter.any_group` | All groups | A | グループ条件を指定しないフィルター選択肢。 |
| `admin.users.filter.any_status` | Any status | A | 状態を限定しないフィルター選択肢。 |
| `admin.users.filter.attention` | Needs attention | A | 対応が必要なユーザーの条件を選ぶフィルター。 |
| `admin.users.filter.deleting` | Being deleted | A | 削除処理中のユーザーを選ぶフィルター。 |
| `admin.users.filter.everyone` | Everyone | A | 対応要否を限定しないフィルター選択肢。 |
| `admin.users.filter.group` | Group | A | 所属グループで絞り込むフィルター。 |
| `admin.users.filter.invitation_expired` | Invitation expired | A | 招待が期限切れのユーザーを選ぶフィルター。 |
| `admin.users.filter.mfa_setup` | Still to set up two-factor | A | 2段階認証の設定をまだ完了していないユーザーを選ぶフィルター。 |
| `admin.users.filter.sort` | Order | A | ユーザー一覧の並べ替え方法を選ぶ欄。 |
| `admin.users.filter.status` | Status | A | ユーザーの状態で絞り込む欄。 |
| `admin.users.heading` | Application users | A | Goferアプリケーションユーザー一覧の見出し。外部メールアカウント一覧ではない。 |
| `admin.users.heading_detail` | Application identity and invitation state | A | GoferユーザーのサインインIDと招待状態を示す一覧の補足見出し。 |
| `admin.users.invite` | Invite user | A | Goferユーザー招待ダイアログを開く操作。 |
| `admin.users.mfa_not_set_up` | Not set up yet | A | 当該ユーザーの2段階認証がまだ設定されていない状態。 |
| `admin.users.never_signed_in` | Never | A | ユーザーがサインインしていない、または外部サインインIDが未使用の場合の日時代替値。 |
| `admin.users.no_username` | No username | A | ユーザー名がないときの代替表示。 |
| `admin.users.pages` | Pages | A | ユーザー一覧ページ送りのアクセシブル名。 |
| `admin.users.password_change_required` | Password change required | A | Goferサインイン用パスワードの変更が必要なユーザーの状態。 |
| `admin.users.reset_requested` | Password reset requested | A | パスワード再設定のリクエストがあるユーザーの状態。リセット完了ではない。 |
| `admin.users.search` | Search usernames | A | ユーザー名検索欄のプレースホルダー・アクセシブル名。グループへの追加候補検索でも共用。 |
| `admin.users.sign_out` | Sign out everywhere | A | 管理者が他ユーザーの全セッションを終了する操作とその確認ボタン。 |
| `admin.users.sort.last_sign_in` | Last signed in first | A | 最終サインイン日時が新しい順の並び替え。 |
| `admin.users.sort.newest` | Newest first | A | 新しいユーザーを先に並べる選択肢。 |
| `admin.users.stat.active` | Active | A | 有効なGoferユーザー数。概要と一覧で共用。 |
| `admin.users.stat.admins` | Administrators | A | 管理者数。概要と一覧で共用。 |
| `admin.users.stat.pending` | Pending | A | 招待が未完了のGoferユーザー数。概要と一覧で共用。 |
| `admin.users.summary` | User summary | A | ユーザー件数の概要指標群のアクセシブル名。概要と一覧で共用。 |

## 調査済み：共通列・状態・管理画面

共通列はセキュリティ履歴、管理操作履歴、ユーザー一覧、診断にまたがる。診断対象セレクターの実際の値はGoferユーザーIDであり、外部メールアカウントそのものではない。開始・終了は日時の項目、直近インポートは件数である。

| キー | 原文 | 分類 | 用途・延期理由 |
| --- | --- | --- | --- |
| `admin.account.eyebrow` | Management account | A | 管理者本人のアカウントセキュリティ画面の小見出し。  |
| `admin.accounts` | Accounts | A | ラベル診断に表示されるメールアカウント一覧の見出し。  |
| `admin.administrators.col.administrator` | Administrator | A | 管理者一覧の管理者名の列。  |
| `admin.administrators.heading` | Administrators | A | 管理者一覧セクション見出し。  |
| `admin.administrators.invite` | Invite administrator | A | 管理者として招待するダイアログを開く操作。  |
| `admin.administrators.no_second_factor` | No authenticator app yet | A | 管理者が認証アプリをまだ設定していない場合の状態。  |
| `admin.col.actions` | Actions | A | ユーザー・管理者・セッションの操作列。セッション表では視覚的に隠された見出し。  |
| `admin.col.actor` | Actor | A | セキュリティ・管理操作履歴と概要でイベントの主体を示す列。  |
| `admin.col.client` | Client | A | セキュリティ・管理操作履歴と概要で端末やブラウザーを示す列。  |
| `admin.col.event` | Event | A | セキュリティ・管理操作・連絡先診断履歴のイベント列。  |
| `admin.col.groups` | Groups | A | Goferユーザーの所属グループの列・項目。  |
| `admin.col.invitation` | Invitation | A | Goferユーザーの登録招待状態の列・項目。  |
| `admin.col.last_sign_in` | Last sign-in | A | ユーザー・管理者の最終サインイン日時の列・項目。  |
| `admin.col.mfa` | Two-factor | A | Goferユーザーの2段階認証要件・状態の列・項目。  |
| `admin.col.role` | Role | A | Goferユーザーの役割の列・項目。  |
| `admin.col.status` | Status | A | Goferユーザー状態とセキュリティ・管理操作履歴の結果に共用する列。  |
| `admin.col.subject` | Affected account | A | セキュリティイベントの対象Goferアカウントの列。主体とは異なる。  |
| `admin.col.time` | Time | A | 履歴・連絡先診断・アバター診断のイベント時刻列。  |
| `admin.col.user` | User | A | Goferユーザー一覧のユーザー列。  |
| `admin.col.user_id` | User ID | A | Goferユーザーの固定IDの列・項目。  |
| `admin.errors` | Errors | A | アバターチェックのエラー件数。  |
| `admin.finished` | Finished | A | アバター・連絡先バックフィル、ラベル同期の終了日時欄。成功とは限らない。  |
| `admin.last_import` | Last import | A | 連絡先アカウント同期の直近インポート件数。日時ではない。  |
| `admin.latest_error` | Latest error | A | アバターまたは連絡先バックフィルの直近エラー詳細欄。  |
| `admin.live_updates` | Live updates | A | 診断一覧のライブ更新切替のラベル。  |
| `admin.management` | Management | A | 管理者サインイン画面上部の管理領域小見出し。  |
| `admin.manual_refresh` | Manual refresh | A | 診断一覧を手動更新する操作。  |
| `admin.never` | Never | A | 診断画面で日時が未設定の場合の代替値。adminTimeを使う複数箇所で共用。  |
| `admin.overview.all_changes` | All changes | A | 管理概要からすべての管理操作履歴へ移動するリンク。  |
| `admin.overview.attention` | Needs attention | A | 管理概要の要対応事項セクション見出し。  |
| `admin.overview.recent` | Latest administrative changes | A | 管理概要の最近の管理操作履歴の見出しと表のアクセシブル名。  |
| `admin.owner.blocked` | Owner setup needs local repair | A | 管理所有者の初期設定がローカル復旧を必要とする場合の見出し。  |
| `admin.owner.page_title` | Gofer - Create Management Owner | A | 管理所有者の作成画面の文書タイトル。  |
| `admin.owner.ready` | Management owner profile ready | A | 管理所有者のプロフィールの準備ができた状態。  |
| `admin.owner.submit` | Save management owner and continue | A | 管理所有者情報を保存して次に進む操作。  |
| `admin.owner.title` | Create the management owner | A | 管理所有者の作成画面の見出し。  |
| `admin.owner.verified` | Setup access verified | A | セットアップアクセスが検証済みの状態。  |
| `admin.page_title` | Gofer - Admin | A | 管理コンソールの文書タイトル。  |
| `admin.parity.ready` | Ready | A | ラベル診断におけるGmail API・GraphとIMAPの対応準備済み状態。  |
| `admin.parity.repair` | Needs repair | A | ラベル診断におけるGmail API・GraphとIMAPの対応に修復が必要な状態。  |
| `admin.pending` | Pending | A | ラベル変更キューで実行待ちの件数。  |
| `admin.provider.domain_icon` | Domain icon | A | アバタープロバイダー種別がドメインアイコンの場合の表示。  |
| `admin.provider.role.bimi` | Domain brand fallback | A | BIMIによるドメインブランドの代替ソースを説明する役割名。  |
| `admin.provider.role.custom` | Custom provider | A | カスタムアバタープロバイダーの役割名。  |
| `admin.provider.role.domain_icon` | Website icon fallback | A | Webサイトアイコンを代替ソースとするアバタープロバイダーの役割名。  |
| `admin.provider.role.gravatar` | Primary hash lookup | A | ハッシュによる第一候補のアバター検索プロバイダーの役割名。  |
| `admin.provider.role.libravatar` | Open hash fallback | A | ハッシュによる代替アバター検索プロバイダーの役割名。  |
| `admin.raw_json` | Raw JSON | A | アバター・連絡先・ラベル診断のJSONデータを開くリンク。  |
| `admin.required_change.submit` | Require password change | A | 他ユーザーにGoferパスワード変更を要求する確定操作。  |
| `admin.retention.label` | Retention period (days) | A | セキュリティ履歴と管理操作履歴に共用する保存期間の日数入力ラベル。  |
| `admin.retention.save` | Save retention | A | 両種類の履歴に共用する保存期間の保存操作。  |
| `admin.retention.title` | Security activity settings | A | セキュリティ履歴の保存期間設定ダイアログ見出し。  |
| `admin.run_status` | Run status | A | アバターと連絡先のバックフィル実行状況の指標見出し。  |
| `admin.scope.all_accounts` | All webmail accounts | A | 診断対象のGofer一般ユーザーを限定しない選択肢。外部メールアカウントそのものの選択ではない。  |
| `admin.scope.label` | Webmail account | A | 診断対象のGofer一般ユーザー選択欄のラベル。  |
| `admin.scope.search` | Search webmail accounts… | A | 診断対象のGofer一般ユーザーを検索する入力案内。  |
| `admin.sections` | Admin sections | A | 管理画面のサイドバー・モバイルナビのアクセシブル名。  |
| `admin.security_page_title` | Gofer Admin - Account security | A | 管理者本人のアカウントセキュリティ画面の文書タイトル。  |
| `admin.sign_out` | Sign out of Admin | A | 管理者自身が管理コンソールからサインアウトするボタンとアクセシブル名。  |
| `admin.skipped` | Skipped | A | ラベル同期とアバターチェックでスキップされた項目数。  |
| `admin.started` | Started | A | アバター・連絡先バックフィルおよび連絡先同期の開始日時欄。  |
| `admin.state.idle` | Idle | A | アバター・連絡先バックフィルが実行中でない状態。  |
| `admin.sync.configured` | Configured | A | 連絡先同期の設定済み状態。  |
| `admin.sync.synced` | Synced | A | ラベル同期にエラーがなく最終実行が終了した状態。  |
| `admin.sync.waiting` | Waiting | A | ラベル同期がまだ終了していない場合の待機状態。  |
| `admin.system_event` | System event | A | 連絡先イベントにメールアドレスがない場合の代替表示。  |
| `admin.tab.events` | Event log | A | アバター・連絡先診断のイベント履歴タブと見出し。  |
| `admin.tab.overview` | Overview | A | アバター・連絡先診断の概要タブ。  |
| `admin.title` | Admin | B | 静的な完全キーの参照は見つからず、動的参照や未使用の可能性を要確認。 静的な完全キー参照が見つからず、利用実態を確認できていない。 |
| `admin.token.copy_details` | Copy details | A | 招待または認証情報リセットの詳細をコピーする操作のツールチップ。  |
| `admin.unknown_user` | Unknown user | A | 連絡先イベントにユーザー名がない場合の代替表示。  |
| `admin.value.active` | Active | A | Goferユーザーが有効な状態。  |
| `admin.value.instance_policy` | Instance policy | A | Gofer全体の2段階認証方針が要件の根拠となる値。  |
| `admin.value.legacy` | Legacy mixed account | A | 旧形式の管理・一般利用が混在するGoferアカウントの役割値。  |
| `admin.value.management_admin` | Management administrator | A | 管理コンソールの管理者の役割値。  |
| `admin.value.management_policy` | Management policy | A | 管理者向け方針が2段階認証要件の根拠となる値。  |
| `admin.value.management_user` | Management user | A | 管理コンソール用ユーザーの役割値。  |
| `admin.value.optional` | Optional | A | 2段階認証要件が任意の状態。  |
| `admin.value.pending` | Pending | A | Goferユーザーの招待が未完了の状態。  |
| `admin.value.required` | Required | A | 2段階認証が要求される状態。  |
| `admin.value.user_choice` | User choice | A | 2段階認証がユーザー自身の選択による状態。  |
| `admin.value.webmail_user` | Webmail user | A | Goferの一般ユーザーを示す役割値。外部メールアカウントではない。  |

## 調査済み：診断のJavaScript更新

サーバー初期描画に対応するイベント名と状態名のほか、日時・送信者・ユーザーの代替表示を確認する。

| キー | 原文 | 分類 | 用途 |
| --- | --- | --- | --- |
| `js.admin.contacts.event.backfill_forced` | Backfill requested | A | 連絡先診断のJS更新でバックフィル要求を示すイベント種別。 |
| `js.admin.contacts.event.backfill_started` | Backfill started | A | 連絡先診断のJS更新でバックフィル開始を示すイベント種別。 |
| `js.admin.contacts.event.contact_deleted` | Contact deleted | A | 連絡先診断のJS更新で連絡先削除を示すイベント種別。 |
| `js.admin.contacts.event.manual_contact_added` | Manual contact added | A | 連絡先診断のJS更新で手動連絡先追加を示すイベント種別。 |
| `js.admin.contacts.event.observed_contact_added` | Observed contact added | A | 連絡先診断のJS更新で自動発見連絡先の追加を示すイベント種別。 |
| `js.admin.contacts.event.observed_contacts_deleted` | Discovered contacts deleted | A | 連絡先診断のJS更新で自動発見連絡先の削除を示すイベント種別。 |
| `js.admin.contacts.state.error` | Error | A | 連絡先バックフィルのJS更新で直近エラーがある場合の状態。 |
| `js.admin.contacts.state.running` | Backfilling | A | 連絡先バックフィルのJS更新で実行中の状態。 |
| `js.admin.never` | Never | A | 診断画面のJS更新で日時がないか無効な場合の代替値。 |
| `js.admin.state.idle` | Idle | A | アバター・連絡先バックフィルのJS更新で実行中でない状態。 |
| `js.admin.system_event` | System event | A | 連絡先イベントのJS更新でメールアドレスがない場合の代替表示。 |
| `js.admin.unknown_sender` | Unknown sender | A | アバター送信者・イベント一覧のJS更新でメールアドレスがない場合の代替表示。 |
| `js.admin.unknown_user` | Unknown user | A | 連絡先イベントのJS更新でユーザー名がない場合の代替表示。 |
| `js.admin.verify.verifying` | Verifying… | A | 管理者の追加本人確認を送信している間のJS状態表示。 |

## 再分類・固定Aグループ・バッチ暫定案

ChatGPT独立監査とユーザー承認前の暫定案。原文一致だけでは訳を流用せず、同一用途のサーバー・JS対等キーなどをグループ化した。固定Aに対する訳文は決めていない。

| 機能領域 | 元候補 | A | B | C | D | Aグループ数 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 共通画面・診断 | 57 | 56 | 1 | 0 | 0 | 53 |
| 管理・セキュリティ履歴 | 55 | 34 | 1 | 20 | 0 | 34 |
| メールセキュリティ・接続制限 | 38 | 38 | 0 | 0 | 0 | 38 |
| アバターチェック診断 | 57 | 57 | 0 | 0 | 0 | 50 |
| 管理画面の共通列 | 14 | 14 | 0 | 0 | 0 | 14 |
| 連絡先診断 | 53 | 36 | 17 | 0 | 0 | 29 |
| 招待・認証情報リセット・ユーザー削除 | 39 | 37 | 0 | 2 | 0 | 37 |
| グループ管理 | 27 | 27 | 0 | 0 | 0 | 22 |
| ラベル診断 | 37 | 37 | 0 | 0 | 0 | 37 |
| サインイン・本人確認方針 | 34 | 33 | 1 | 0 | 0 | 33 |
| 管理画面ナビゲーション | 17 | 17 | 0 | 0 | 0 | 17 |
| メール処理診断 | 41 | 37 | 0 | 4 | 0 | 37 |
| 管理所有者の初期設定 | 6 | 6 | 0 | 0 | 0 | 6 |
| メールセキュリティ例外 | 20 | 20 | 0 | 0 | 0 | 20 |
| ユーザー詳細・セッション | 47 | 46 | 0 | 1 | 0 | 46 |
| ユーザー一括操作 | 33 | 20 | 13 | 0 | 0 | 20 |
| ユーザー一覧 | 34 | 34 | 0 | 0 | 0 | 34 |
| ユーザー状態・役割 | 11 | 11 | 0 | 0 | 0 | 11 |
| 合計 | 620 | 560 | 33 | 27 | 0 | 538 |

固定Aは560キー、538グループ、異なる英語原文479種類。分類理由、関連キー、確定訳候補とグループ別キー一覧はJSONを参照。

| バッチ | 機能領域 | キー数 | グループ数 | 分割理由 |
| --- | --- | ---: | ---: | --- |
| P7-A11-1 | 管理画面・共通列・管理所有者 | 104 | 101 | 管理画面の共通列、ナビゲーション、役割と管理者本人の画面を先にそろえる。 |
| P7-A11-2 | ユーザー・グループ管理 | 127 | 122 | ユーザー単位と一括操作、グループ所属、セッションの関係をまとめてレビューする。 |
| P7-A11-3 | 招待・認証・履歴 | 104 | 104 | 招待、資格情報と認証方針、操作・セキュリティ履歴の安全上の区別を一体で確認する。 |
| P7-A11-4 | メールセキュリティ | 58 | 58 | メール接続の許可リスト、プロキシ、接続例外の対象と影響をまとめて確認する。 |
| P7-A11-5 | アバター・連絡先診断 | 93 | 79 | サーバー表示とJS更新を含むアバター・連絡先診断を合わせてレビューする。 |
| P7-A11-6 | ラベル・メール処理診断 | 74 | 74 | メールアカウント単位のラベルとバックグラウンド処理、同期・待機状態をまとめて確認する。 |

推奨順は表の順。共通画面・列を先に確認し、ユーザー操作と認証・履歴、メールセキュリティ、診断の順に進める。複数画面で共用されるキー、サーバー初期表示とJS更新、セッション・履歴・メールアカウントの用語はバッチ間で照合する。Bは説明・結果や未使用の可能性の確認、Cは文断片・連結を後続工程へ延期。

## 固定Aグループ一覧

| ID | 原文 | キー | 用途 |
| --- | --- | --- | --- |
| G001 | Management account | `admin.account.eyebrow` | 管理者本人のアカウントセキュリティ画面の小見出し。 |
| G002 | Accounts | `admin.accounts` | ラベル診断に表示されるメールアカウント一覧の見出し。 |
| G003 | Deleted | `admin.activity.deleted` | セキュリティ履歴表で対象ユーザーが削除済みの場合に対象名へ付く状態タグ。削除操作ではない。 |
| G004 | Instance events | `admin.activity.events_heading` | 管理画面のサインイン・セキュリティ履歴一覧の見出し。 |
| G005 | All activity | `admin.activity.filter.all` | インスタンスのセキュリティ履歴を全種類に絞り込み解除するフィルター。 |
| G006 | Failures | `admin.activity.filter.failures` | セキュリティ履歴から失敗を選ぶフィルター。 |
| G007 | Identities | `admin.activity.filter.identities` | セキュリティ履歴からサインインID関連を選ぶフィルター。メールの差出人情報とは異なる。 |
| G008 | Policy changes | `admin.activity.filter.policy` | セキュリティ履歴からポリシー変更を選ぶフィルター。 |
| G009 | Recovery | `admin.activity.filter.recovery` | セキュリティ履歴から復旧に関するイベントを選ぶフィルター。 |
| G010 | Sessions | `admin.activity.filter.sessions` | セキュリティ履歴からセッション関連イベントを選ぶフィルター。 |
| G011 | Filter administrator security activity | `admin.activity.filter_label` | セキュリティ履歴フィルター群のnavのアクセシブル名。 |
| G012 | next security activity page | `admin.activity.next_nav` | セキュリティ履歴の次ページリンクのナビゲーション通知用ラベル。 |
| G013 | previous security activity page | `admin.activity.previous_nav` | セキュリティ履歴の前ページリンクのナビゲーション通知用ラベル。 |
| G014 | Activity records | `admin.activity.records` | セキュリティ履歴と管理操作履歴のタブ群のアクセシブル名。 |
| G015 | Settings | `admin.activity.settings` | セキュリティ履歴と管理操作履歴それぞれの保存期間設定ダイアログを開くボタン。 |
| G016 | Administration | `admin.activity.tab.administration` | 管理操作履歴へ切り替えるタブ。 |
| G017 | Sign-in and security | `admin.activity.tab.security` | サインイン・セキュリティ履歴タブと、個別ユーザー画面の同名セクション見出しで共用。 |
| G018 | Instance security activity events | `admin.activity.table_label` | インスタンスのセキュリティイベント表のアクセシブル名。表は個別ユーザー画面でも共用される。 |
| G019 | Administrator | `admin.administrators.col.administrator` | 管理者一覧の管理者名の列。 |
| G020 | Administrators | `admin.administrators.heading` | 管理者一覧セクション見出し。 |
| G021 | Invite administrator | `admin.administrators.invite` | 管理者として招待するダイアログを開く操作。 |
| G022 | No authenticator app yet | `admin.administrators.no_second_factor` | 管理者が認証アプリをまだ設定していない場合の状態。 |
| G023 | Add domain | `admin.allowlist.add_domain` | 許可するメールアドレスのドメインを追加する操作。 |
| G024 | Add server | `admin.allowlist.add_server` | 許可するメールサーバーを追加する操作。 |
| G025 | Allow | `admin.allowlist.allow` | GmailまたはOutlookのプロバイダー接続を許可する操作。 |
| G026 | Allowed | `admin.allowlist.allowed` | GmailまたはOutlookが許可されている状態。 |
| G027 | Apply the lists | `admin.allowlist.apply` | 選択したGoferユーザーへの許可リスト適用を戻す操作。 |
| G028 | Choose a webmail user | `admin.allowlist.choose_user` | 例外対象のGofer一般ユーザー選択欄の案内。 |
| G029 | Mailbox address domains | `admin.allowlist.domains` | 許可するメールボックスアドレスのドメイン一覧の見出し。 |
| G030 | Don't apply the lists | `admin.allowlist.dont_apply` | 選択したGoferユーザーを許可リストの適用から除外する操作。 |
| G031 | Gmail and Outlook | `admin.allowlist.providers` | Gmail・Outlook接続の許可を管理する欄の見出し。 |
| G032 | Mailboxes outside the lists | `admin.allowlist.refused` | 許可リスト外として拒否されたメールボックスの一覧見出し。 |
| G033 | Refused | `admin.allowlist.refused_state` | プロバイダー接続が拒否される設定の状態。 |
| G034 | Search webmail users… | `admin.allowlist.search_users` | Gofer一般ユーザー選択リストの検索案内。 |
| G035 | Mail servers | `admin.allowlist.servers` | 許可するメールサーバー一覧の見出し。 |
| G036 | Stop allowing | `admin.allowlist.stop_allowing` | GmailまたはOutlookへの許可を取り消す操作。 |
| G037 | Allowed servers | `admin.allowlist.tab` | 許可サーバー設定のタブ。 |
| G038 | Allowed mail servers and domains | `admin.allowlist.title` | 許可サーバーとドメインの設定見出し。 |
| G039 | Webmail user | `admin.allowlist.user` | 例外対象に指定するGofer一般ユーザーの選択欄のアクセシブル名。 |
| G040 | Refused | `admin.audit.denied` | 管理操作履歴の表で拒否された操作につく結果バッジ。 |
| G041 | Done | `admin.audit.done` | 管理操作履歴の表で拒否以外につく結果バッジ。 |
| G042 | Export CSV | `admin.audit.export_csv` | 現在の種類フィルターを反映して管理操作履歴をCSVでエクスポートする操作。 |
| G043 | Export JSON Lines | `admin.audit.export_jsonl` | 現在の種類フィルターを反映して管理操作履歴をJSON Linesでエクスポートする操作。 |
| G044 | Refused attempts | `admin.audit.filter.access` | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。 |
| G045 | All changes | `admin.audit.filter.all` | 管理操作履歴の種類フィルターを解除して全変更を表示。 |
| G046 | Audit log | `admin.audit.filter.audit` | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。 |
| G047 | Groups | `admin.audit.filter.group` | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。 |
| G048 | Instance | `admin.audit.filter.instance` | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。 |
| G049 | Invitations | `admin.audit.filter.invitation` | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。 |
| G050 | Mail security | `admin.audit.filter.security` | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。 |
| G051 | People | `admin.audit.filter.user` | 管理操作履歴の変更種別フィルター。AdminAuditKindsの値から動的にキーを組み立てる。 |
| G052 | Kind of change | `admin.audit.filter_label` | 管理操作履歴の種類フィルター群のアクセシブル名。 |
| G053 | Administrative changes | `admin.audit.heading` | 管理操作履歴の一覧見出しと表のアクセシブル名。個別ユーザー画面でも表を共用。 |
| G054 | Newest changes | `admin.audit.newest` | 管理操作履歴の先頭ページに戻るリンク。 |
| G055 | Older changes | `admin.audit.older` | 管理操作履歴のより古いページを開くリンク。 |
| G056 | Administration record settings | `admin.audit.retention.title` | 管理操作履歴の保存期間設定ダイアログの見出し。 |
| G057 | Gofer | `admin.audit.system` | 管理操作履歴で主体がシステムの場合のGofer表示。 |
| G058 | All outcomes | `admin.avatars.all_outcomes` | イベント結果の全種類フィルター。 |
| G059 | All providers | `admin.avatars.all_providers`、`js.admin.avatars.all_providers` | 送信者・イベントのプロバイダー条件を解除する選択肢。JS更新でも同じ機能。 / 送信者・イベントのプロバイダー条件を解除する選択肢。JS更新でも同じ機能。 |
| G060 | All statuses | `admin.avatars.all_statuses` | 送信者の最終状態の全種類フィルター。 |
| G061 | Cancel run | `admin.avatars.cancel` | 進行中のインスタンス全体のアバターチェックに中止を要求する操作。 |
| G062 | Checked | `admin.avatars.checked` | チェック実行・プロバイダー統計の確認済み数。 |
| G063 | Details | `admin.avatars.col.details` | アバターイベントと連絡先診断イベントに共用する詳細列。 |
| G064 | In use | `admin.avatars.col.in_use`、`js.admin.avatars.column.in_use` | 送信者表の現在使用中のアバターとプロバイダー別使用数。 / JSで更新される送信者一覧の使用中アバター列。 |
| G065 | Sender | `admin.avatars.col.sender`、`js.admin.avatars.column.sender` | 送信者一覧とイベント一覧の送信者列。 / JSで更新される送信者一覧の送信者列。 |
| G066 | Error | `admin.avatars.error` | アバター結果のエラーフィルターと連絡先・ラベル診断のエラー状態で共用。 |
| G067 | Final status | `admin.avatars.final_status` | 送信者の最終チェック結果を選ぶフィルター名。 |
| G068 | Force instance recheck | `admin.avatars.force` | インスタンス全体の再チェックを強制する操作。 |
| G069 | Found | `admin.avatars.found` | 送信者最終状態・イベント結果の検出済みフィルター選択肢。 |
| G070 | Found rate | `admin.avatars.found_rate` | プロバイダーごとの検出率の指標名。 |
| G071 | Assigned avatars | `admin.avatars.metric.assigned` | プロバイダーの使用中アバター割当数。 |
| G072 | Checked senders | `admin.avatars.metric.checked` | 未処理を除いた確認済み送信者数。 |
| G073 | Ready to recheck | `admin.avatars.metric.due` | 再チェック時期に達した送信者数。 |
| G074 | Found avatars | `admin.avatars.metric.found` | 検出されたアバター数。 |
| G075 | Found | `admin.avatars.metric.found_short` | プロバイダーごとの検出済み数の短い指標名。 |
| G076 | Missing avatars | `admin.avatars.metric.missing` | 見つからなかったアバター数。 |
| G077 | Missing | `admin.avatars.metric.missing_short` | プロバイダーごとの未検出数の短い指標名。 |
| G078 | Other sources | `admin.avatars.metric.other` | プロバイダー以外のソースから検出された数。 |
| G079 | Pending checks | `admin.avatars.metric.pending` | チェック待ちの送信者数。 |
| G080 | Total senders | `admin.avatars.metric.total` | 送信者の総数。 |
| G081 | Missing | `admin.avatars.missing` | 送信者最終状態・イベント結果の未検出フィルター選択肢。 |
| G082 | Outcome | `admin.avatars.outcome` | アバターイベントの結果フィルターおよび一覧の結果列。 |
| G083 | Avatar outcomes | `admin.avatars.outcomes` | アバターチェック結果の指標セクション見出し。 |
| G084 | Provider | `admin.avatars.provider` | アバターイベントのプロバイダーフィルター・列と、連絡先同期のプロバイダー詳細名で共用。 |
| G085 | Current run provider activity | `admin.avatars.provider_activity` | 実行中のチェックのプロバイダー別状況セクション見出し。 |
| G086 | Provider checked | `admin.avatars.provider_checked` | 送信者一覧でチェック対象プロバイダーを絞り込むフィルター名。 |
| G087 | Instance check run | `admin.avatars.run_title` | インスタンス全体のアバターチェック実行状況見出し。 |
| G088 | Sender search | `admin.avatars.sender_search` | 送信者一覧・イベント一覧で送信者を検索する入力欄ラベル。 |
| G089 | Skipped | `admin.avatars.skipped` | 送信者最終状態・イベント結果のスキップされた状態のフィルター。 |
| G090 | Avatar source mix | `admin.avatars.source_mix` | 使用中のアバターのソース別内訳セクション見出し。 |
| G091 | Canceled | `admin.avatars.state.canceled`、`js.admin.avatars.state.canceled` | インスタンスのチェック中止済み状態。初期描画とJS更新で対応する。 / インスタンスのチェック中止済み状態。初期描画とJS更新で対応する。 |
| G092 | Canceling | `admin.avatars.state.canceling`、`js.admin.avatars.state.canceling` | インスタンスのチェック中止要求後の処理中状態。初期描画とJS更新で対応する。 / インスタンスのチェック中止要求後の処理中状態。初期描画とJS更新で対応する。 |
| G093 | Due check | `admin.avatars.state.due`、`js.admin.avatars.state.due` | 再チェック時期に達した項目のチェック実行中の種別表示。初期描画とJS更新で対応する。 / 再チェック時期に達した項目のチェック実行中の種別表示。初期描画とJS更新で対応する。 |
| G094 | Full recheck | `admin.avatars.state.full`、`js.admin.avatars.state.full` | 全件再チェック実行中の種別表示。初期描画とJS更新で対応する。 / 全件再チェック実行中の種別表示。初期描画とJS更新で対応する。 |
| G095 | Providers | `admin.avatars.tab.providers` | プロバイダー別タブ、送信者表の見出し、プロバイダー数の指標。 |
| G096 | Sender registry | `admin.avatars.tab.senders` | 送信者登録一覧タブと一覧見出し。 |
| G097 | Usage per provider | `admin.avatars.usage` | プロバイダー別のアバター使用数の見出し。 |
| G098 | Actions | `admin.col.actions` | ユーザー・管理者・セッションの操作列。セッション表では視覚的に隠された見出し。 |
| G099 | Actor | `admin.col.actor` | セキュリティ・管理操作履歴と概要でイベントの主体を示す列。 |
| G100 | Client | `admin.col.client` | セキュリティ・管理操作履歴と概要で端末やブラウザーを示す列。 |
| G101 | Event | `admin.col.event` | セキュリティ・管理操作・連絡先診断履歴のイベント列。 |
| G102 | Groups | `admin.col.groups` | Goferユーザーの所属グループの列・項目。 |
| G103 | Invitation | `admin.col.invitation` | Goferユーザーの登録招待状態の列・項目。 |
| G104 | Last sign-in | `admin.col.last_sign_in` | ユーザー・管理者の最終サインイン日時の列・項目。 |
| G105 | Two-factor | `admin.col.mfa` | Goferユーザーの2段階認証要件・状態の列・項目。 |
| G106 | Role | `admin.col.role` | Goferユーザーの役割の列・項目。 |
| G107 | Status | `admin.col.status` | Goferユーザー状態とセキュリティ・管理操作履歴の結果に共用する列。 |
| G108 | Affected account | `admin.col.subject` | セキュリティイベントの対象Goferアカウントの列。主体とは異なる。 |
| G109 | Time | `admin.col.time` | 履歴・連絡先診断・アバター診断のイベント時刻列。 |
| G110 | User | `admin.col.user` | Goferユーザー一覧のユーザー列。 |
| G111 | User ID | `admin.col.user_id` | Goferユーザーの固定IDの列・項目。 |
| G112 | Account sync | `admin.contacts.account_sync` | 連絡先診断でメールアカウントごとの同期状況の見出し。 |
| G113 | Backfill selected account | `admin.contacts.backfill_selected` | 選択したメールアカウントに連絡先のバックフィルを要求する操作。 |
| G114 | Count | `admin.contacts.col.count` | 連絡先履歴の件数列。 |
| G115 | User / contact | `admin.contacts.col.user` | 連絡先履歴のGoferユーザーまたは連絡先の列。 |
| G116 | Backfill requested | `admin.contacts.event.backfill_forced`、`js.admin.contacts.event.backfill_forced` | 連絡先診断の履歴イベント種別名。原文：Backfill requested / 連絡先診断のJS更新でバックフィル要求を示すイベント種別。 |
| G117 | Backfill started | `admin.contacts.event.backfill_started`、`js.admin.contacts.event.backfill_started` | 連絡先診断の履歴イベント種別名。原文：Backfill started / 連絡先診断のJS更新でバックフィル開始を示すイベント種別。 |
| G118 | Contact deleted | `admin.contacts.event.contact_deleted`、`js.admin.contacts.event.contact_deleted` | 連絡先診断の履歴イベント種別名。原文：Contact deleted / 連絡先診断のJS更新で連絡先削除を示すイベント種別。 |
| G119 | Contact Sync Queued | `admin.contacts.event.contact_sync_queued` | 連絡先診断の履歴イベント種別名。原文：Contact Sync Queued |
| G120 | Contact Sync Started | `admin.contacts.event.contact_sync_started` | 連絡先診断の履歴イベント種別名。原文：Contact Sync Started |
| G121 | Contact Synced | `admin.contacts.event.contact_synced` | 連絡先診断の履歴イベント種別名。原文：Contact Synced |
| G122 | Contacts restored | `admin.contacts.event.contacts_restored` | 連絡先診断の履歴イベント種別名。原文：Contacts restored |
| G123 | Contacts to resolve | `admin.contacts.event.contacts_unresolved` | 連絡先診断の履歴イベント種別名。原文：Contacts to resolve |
| G124 | Contacts moved to Trash | `admin.contacts.event.contacts_trashed` | 連絡先診断の履歴イベント種別名。原文：Contacts moved to Trash |
| G125 | Manual contact added | `admin.contacts.event.manual_contact_added`、`js.admin.contacts.event.manual_contact_added` | 連絡先診断の履歴イベント種別名。原文：Manual contact added / 連絡先診断のJS更新で手動連絡先追加を示すイベント種別。 |
| G126 | Observed contact added | `admin.contacts.event.observed_contact_added`、`js.admin.contacts.event.observed_contact_added` | 連絡先診断の履歴イベント種別名。原文：Observed contact added / 連絡先診断のJS更新で自動発見連絡先の追加を示すイベント種別。 |
| G127 | Discovered contacts deleted | `admin.contacts.event.observed_contacts_deleted`、`js.admin.contacts.event.observed_contacts_deleted` | 連絡先診断の履歴イベント種別名。原文：Discovered contacts deleted / 連絡先診断のJS更新で自動発見連絡先の削除を示すイベント種別。 |
| G128 | Provider Contacts Synced | `admin.contacts.event.provider_contacts_synced` | 連絡先診断の履歴イベント種別名。原文：Provider Contacts Synced |
| G129 | Force instance backfill | `admin.contacts.force` | インスタンス全体に連絡先バックフィルを要求する操作。 |
| G130 | Active contacts | `admin.contacts.metric.active` | 有効な連絡先数。 |
| G131 | Added in 24h | `admin.contacts.metric.added_24h` | 過去24時間に追加された連絡先数。 |
| G132 | Deleted in 24h | `admin.contacts.metric.deleted_24h` | 過去24時間に削除された連絡先数。 |
| G133 | Manual contacts | `admin.contacts.metric.manual` | 手動追加の連絡先数。 |
| G134 | Observed contacts | `admin.contacts.metric.observed` | メール等から自動発見した連絡先数。 |
| G135 | Provider-synced contacts | `admin.contacts.metric.provider` | 外部プロバイダーと同期した連絡先数。 |
| G136 | Suppressed contacts | `admin.contacts.metric.suppressed` | 自動発見を抑制された連絡先数。 |
| G137 | Contact registry | `admin.contacts.registry` | 連絡先登録状況の指標群の見出し。 |
| G138 | Backfill run | `admin.contacts.run_title` | 連絡先バックフィルの実行状況の見出し。 |
| G139 | Backfilling | `admin.contacts.state.running`、`js.admin.contacts.state.running` | 連絡先バックフィル実行中の状態。 / 連絡先バックフィルのJS更新で実行中の状態。 |
| G140 | Back up or export first | `admin.delete.backup_title` | Goferユーザーを永久削除する前のバックアップ・エクスポート案内見出し。 |
| G141 | Delete permanently | `admin.delete.button` | ユーザー永久削除の確認画面を開く操作。 |
| G142 | Retry deletion | `admin.delete.retry` | 失敗または中断したユーザー削除の再試行画面を開く操作。 |
| G143 | Retry permanent deletion | `admin.delete.retry_button` | ユーザー永久削除の再試行を確定する操作。 |
| G144 | Delete user and local data | `admin.delete.submit` | Goferユーザーとローカルデータの永久削除を確定する操作。 |
| G145 | Errors | `admin.errors` | アバターチェックのエラー件数。 |
| G146 | Finished | `admin.finished` | アバター・連絡先バックフィル、ラベル同期の終了日時欄。成功とは限らない。 |
| G147 | Add people | `admin.group.add` | グループへ追加する人を選ぶ画面を開く操作。 |
| G148 | Add chosen people | `admin.group.add_submit` | 選択した人をグループに追加する確定操作。 |
| G149 | Added | `admin.group.added` | グループメンバーの追加日時列。ハンドラーの同名プレフィックスは別の複数形キーを参照。 |
| G150 | Last changed | `admin.group.changed` | グループの最終変更日時と主体の詳細欄。 |
| G151 | Created | `admin.group.created` | グループの作成日時と主体の詳細欄。 |
| G152 | Delete group | `admin.group.delete`、`admin.group.delete_heading`、`admin.group.delete_submit` | グループ削除の確認画面を開く操作。 / グループ設定の削除セクション見出し。 / グループ削除の確認ダイアログ内の確定操作。 |
| G153 | Details | `admin.group.details` | グループの作成・変更情報の見出し。 |
| G154 | Members | `admin.group.members`、`admin.group.tab.members`、`admin.groups.col.members` | グループのメンバー一覧の見出し。 / グループ詳細のメンバータブ。 / グループ一覧のメンバー数列。 |
| G155 | Remove selected | `admin.group.remove_selected` | 選択した人のグループ所属を解除する操作。ユーザーアカウント自体は削除しない。 |
| G156 | Select everyone | `admin.group.select_all` | グループメンバー全選択チェックボックスのアクセシブル名。 |
| G157 | Name and description | `admin.group.settings` | グループの名前と説明を変更する設定欄の見出し。 |
| G158 | Settings | `admin.group.tab.settings` | グループ詳細の設定タブ。 |
| G159 | Group | `admin.group.tabs` | グループ詳細のタブ群のアクセシブル名。 |
| G160 | Last changed | `admin.groups.col.changed` | グループ一覧の最終変更日時列。 |
| G161 | Group | `admin.groups.col.group` | グループ一覧のグループ名列。 |
| G162 | Person | `admin.groups.col.person` | グループメンバー一覧の人物列。 |
| G163 | New group | `admin.groups.create`、`admin.groups.create_title` | グループ作成ダイアログを開く操作。 / グループ作成ダイアログ見出し。 |
| G164 | Create group | `admin.groups.create_submit` | 新しいグループを作成する確定操作。 |
| G165 | Description | `admin.groups.description_label` | グループの説明入力欄。作成・編集で共用。 |
| G166 | All groups | `admin.groups.heading` | グループ一覧の見出し。 |
| G167 | Name | `admin.groups.name` | グループ名の入力欄。作成・編集で共用。 |
| G168 | Search groups | `admin.groups.search` | グループ検索のプレースホルダーとアクセシブル名。 |
| G169 | Copy invitation details | `admin.invite.copy_label` | 招待詳細のコピー操作のアクセシブル名。 |
| G170 | Create invitation | `admin.invite.create` | Goferユーザーまたは管理者を招待する情報を作成する操作。 |
| G171 | Invitation created | `admin.invite.created` | 新規招待が作成された結果画面の見出し。 |
| G172 | Invitation details | `admin.invite.details` | 作成済み招待トークン等の詳細欄。 |
| G173 | Issue invitation | `admin.invite.issue` | 未発行のユーザー登録招待を発行する画面を開く操作。 |
| G174 | Issue and show token | `admin.invite.issue_button` | 登録招待トークンを発行して表示する確定操作。 |
| G175 | Revoke | `admin.invite.revoke` | メール接続のセキュリティ例外を取り消すボタン。キー名は招待だが画面上の対象は例外。 |
| G176 | Revoke invitation | `admin.invite.revoke_button` | ユーザー登録招待を無効化する操作と確認画面の確定ボタン。 |
| G177 | Invite as | `admin.invite.role` | 招待するGoferユーザーの役割選択欄の見出し。 |
| G178 | Administrator | `admin.invite.role_administrator` | 管理者として招待する役割の選択肢。 |
| G179 | Mail user | `admin.invite.role_user` | Goferの一般ユーザーとして招待する役割の選択肢。外部メールアカウントではない。 |
| G180 | Rotate and show token | `admin.invite.rotate_button` | 既存の有効な登録招待トークンを更新し新しいトークンを表示する確定操作。 |
| G181 | Rotate invitation | `admin.invite.rotate_menu` | ユーザー登録招待の更新画面を開く操作。 |
| G182 | Invitation rotated | `admin.invite.rotated` | 登録招待の更新が完了した結果画面の見出し。 |
| G183 | I saved the invitation | `admin.invite.saved` | 表示された登録招待を保存したことを利用者が確認するチェック項目。 |
| G184 | Active | `admin.invite.state.active` | 未使用の有効なユーザー登録招待の状態。 |
| G185 | Not issued | `admin.invite.state.none` | 登録招待が発行されていない状態。 |
| G186 | Revoked | `admin.invite.state.revoked` | 登録招待が意図的に無効化された状態。期限切れとは異なる。 |
| G187 | Invite a Gofer user | `admin.invite.title` | Goferユーザー招待ダイアログの見出し。 |
| G188 | Gofer username | `admin.invite.username` | 招待するGoferユーザー名の入力欄。 |
| G189 | Messages with any label | `admin.labels.any_label` | ラベルを1つ以上持つメールの割合。 |
| G190 | Backfillable | `admin.labels.backfillable` | Graph／Gmail IDが欠けるがInternet Message-IDを持つメールの数。 |
| G191 | Current coverage | `admin.labels.coverage` | ラベル付与率の概要見出し。 |
| G192 | Gmail IDs | `admin.labels.gmail_ids` | Gmail API IDを持つメール数。 |
| G193 | Gmail API parity | `admin.labels.gmail_parity` | Gmail APIとIMAPの対応状況の見出し。 |
| G194 | Graph IDs | `admin.labels.graph_ids` | Graph IDを持つメール数。 |
| G195 | Outlook Graph parity | `admin.labels.graph_parity` | Outlook GraphとIMAPの対応状況の見出し。 |
| G196 | History cursor | `admin.labels.history_cursor` | Gmail同期の履歴カーソル値。 |
| G197 | IMAP rows | `admin.labels.imap_rows` | IMAP由来のメール行数。GmailとGraphの双方の対応状況に使用。 |
| G198 | Known labels | `admin.labels.known` | 既知のラベル数。全体とメールアカウント別の双方。 |
| G199 | Label coverage | `admin.labels.label_coverage` | メールアカウント別のラベル付与率。 |
| G200 | Last provider run | `admin.labels.last_run` | 直近のプロバイダー処理結果の指標見出し。 |
| G201 | Last sync run | `admin.labels.last_sync` | メールアカウント別の直近同期結果の見出し。 |
| G202 | Missing Gmail IDs | `admin.labels.missing_gmail` | Gmail IDを持たないメール数。 |
| G203 | Missing Graph IDs | `admin.labels.missing_graph` | Graph IDを持たないメール数。 |
| G204 | Missing Message-ID | `admin.labels.missing_message_id` | Message-IDが欠けるメール数。全体とメールアカウント別。 |
| G205 | Missing provider IDs | `admin.labels.missing_provider` | プロバイダーIDが欠けるメール数。全体とメールアカウント別。 |
| G206 | No Gmail label | `admin.labels.no_gmail_label` | Gmail IDがなくGmailラベルもないメール数。 |
| G207 | No Graph folder | `admin.labels.no_graph_folder` | Graph IDがなくGraphフォルダーもないメール数。 |
| G208 | No Message-ID | `admin.labels.no_message_id` | Graph／Gmail IDとInternet Message-IDがともに欠けるメール数。 |
| G209 | Not found | `admin.labels.not_found` | 直近同期でプロバイダーに見つからなかったメール数。 |
| G210 | Not found remotely | `admin.labels.not_found_remote` | 直近プロバイダー処理でリモートに見つからなかった数。 |
| G211 | Parity delta | `admin.labels.parity_delta` | GraphまたはGmail APIとIMAPのメール件数差。 |
| G212 | Parity status | `admin.labels.parity_status` | GraphまたはGmail APIとIMAPの対応状態。 |
| G213 | Gmail labels | `admin.labels.provider.gmail` | ラベル提供元種別がGmailの場合の表示名。 |
| G214 | Keywords | `admin.labels.provider.keywords` | ラベル提供元種別がIMAPキーワードの場合の表示名。 |
| G215 | Local labels | `admin.labels.provider.local` | ラベル提供元種別がローカルの場合の表示名。 |
| G216 | Outlook categories | `admin.labels.provider.outlook` | ラベル提供元種別がOutlookの場合の表示名。 |
| G217 | Provider-backed | `admin.labels.provider_backed` | プロバイダーに対応するメール数。 |
| G218 | Mutation queue | `admin.labels.queue` | ラベル変更キューの指標群の見出し。 |
| G219 | Queued mutations | `admin.labels.queued` | 実行待ちのラベル変更数。 |
| G220 | Scanned | `admin.labels.scanned` | 直近同期で走査されたメール数。 |
| G221 | Skipped identity | `admin.labels.skipped_identity` | 直近処理で識別子の問題によりスキップされた件数。 |
| G222 | Synced | `admin.labels.synced` | 直近同期で同期されたメール数。 |
| G223 | Top labels | `admin.labels.top` | メールアカウントで使用数が多いラベルの一覧見出し。 |
| G224 | Visible messages | `admin.labels.visible` | 対象範囲で表示可能なメール数。 |
| G225 | Without labels | `admin.labels.without` | ラベルのないメール数。 |
| G226 | Last import | `admin.last_import` | 連絡先アカウント同期の直近インポート件数。日時ではない。 |
| G227 | Latest error | `admin.latest_error` | アバターまたは連絡先バックフィルの直近エラー詳細欄。 |
| G228 | Live updates | `admin.live_updates` | 診断一覧のライブ更新切替のラベル。 |
| G229 | Gofer Admin - Sign In | `admin.login.page_title` | 管理コンソールへのサインイン画面の文書タイトル。 |
| G230 | Sign in to Admin | `admin.login.submit` | 管理者のローカル認証情報を送信して管理画面にサインインする操作。 |
| G231 | Sign in to Gofer Admin | `admin.login.title` | 管理コンソールへのサインイン画面見出し。 |
| G232 | Use webmail sign-in | `admin.login.webmail` | 一般ユーザー向けGoferサインイン画面へ移動するリンク。外部メール事業者へのサインインではない。 |
| G233 | Management | `admin.management` | 管理者サインイン画面上部の管理領域小見出し。 |
| G234 | Manual refresh | `admin.manual_refresh` | 診断一覧を手動更新する操作。 |
| G235 | Remove requirement | `admin.mfa.clear` | 特定の一般ユーザーに個別設定された2段階認証要件を解除する操作。全体の最低要件は別。 |
| G236 | Authenticator code | `admin.mfa.code` | 管理者サインインの認証アプリコード入力欄。 |
| G237 | Gofer Admin - Verify | `admin.mfa.page_title` | 管理者サインインの認証コード確認画面の文書タイトル。 |
| G238 | Require two-factor | `admin.mfa.require` | 特定の一般ユーザーに2段階認証を要求する操作。 |
| G239 | Restart sign-in | `admin.mfa.restart` | 管理者サインインを初めからやり直す操作。 |
| G240 | Verify and sign in | `admin.mfa.submit` | 認証アプリのコードを確認し管理者としてサインインする操作。 |
| G241 | Change two-factor requirement | `admin.mfa.change_menu` | 個別ユーザーの2段階認証要件変更を開く操作。 |
| G242 | Provider sign-in + app code | `admin.mfa.preview_provider_result` | 外部サービスによるサインインと認証アプリコードを組み合わせるプレビュー値。 |
| G243 | Google, Microsoft or organization | `admin.mfa.preview_provider` | 外部サービスまたは組織のサインイン方法を示すプレビュー欄。 |
| G244 | Passkey + app code | `admin.mfa.preview_passkey_code` | パスキーに加えてアプリコードを必要とするプレビュー値。 |
| G245 | Passkey alone | `admin.mfa.preview_passkey_alone` | パスキー単独を認めるプレビュー値。 |
| G246 | Passkey | `admin.mfa.preview_passkey` | パスキーによるGoferサインイン方法を示すプレビュー欄。 |
| G247 | Password + app code | `admin.mfa.preview_password_result` | パスワードと認証アプリコードの組合せを示すプレビュー値。 |
| G248 | Password | `admin.mfa.preview_password` | パスワードによるGoferサインイン方法を示すプレビュー欄。 |
| G249 | Save | `admin.mfa.save` | 個別ユーザーの2段階認証要件変更を保存する操作。 |
| G250 | Account security | `admin.nav.account_security` | 管理者自身のサインイン方法とセッションのセキュリティ画面。サイドバーとモバイルナビ、画面見出しに共用。 |
| G251 | Activity | `admin.nav.activity_short` | サインイン・セキュリティ履歴と管理操作履歴を含む履歴ページのナビ・見出し。 |
| G252 | Administrators | `admin.nav.administrators` | 管理者一覧のナビ・画面見出し・個別ユーザー画面の戻り先。 |
| G253 | Avatar checks | `admin.nav.avatars` | アバターチェック画面のナビ・見出しと所有者診断タブ。 |
| G254 | Avatars | `admin.nav.avatars_short` | アバター診断へのモバイル用の短縮ナビ。 |
| G255 | Contacts | `admin.nav.contacts` | 連絡先診断のナビ・見出しと所有者診断タブ。一般の連絡先一覧とは役割が異なる。 |
| G256 | People | `admin.nav.group.people` | 管理画面ナビのユーザー・グループ・管理者をまとめる区分見出し。 |
| G257 | Security | `admin.nav.group.security` | 管理画面ナビのサインイン・メールセキュリティ・履歴をまとめる区分見出し。 |
| G258 | System | `admin.nav.group.system` | 管理画面ナビの診断機能をまとめる区分見出し。 |
| G259 | Groups | `admin.nav.groups` | Goferユーザーのグループ管理ナビ・画面見出しと関連操作。 |
| G260 | Labels | `admin.nav.labels` | ラベル診断のナビ・見出しと所有者診断タブ。 |
| G261 | Mail operations | `admin.nav.operations` | 管理対象のメール処理の診断ナビ・画面見出し。 |
| G262 | Operations | `admin.nav.operations_short` | メール処理診断へのモバイル用の短縮ナビ。 |
| G263 | Overview | `admin.nav.overview` | 管理画面の概要ナビと画面見出し。 |
| G264 | Mail security | `admin.nav.security` | メール接続に関するセキュリティ設定のナビと画面見出し。管理者本人のアカウントセキュリティとは別。 |
| G265 | Sign-in | `admin.nav.sign_in` | Goferサインインのポリシー設定のナビと画面見出し。 |
| G266 | Users | `admin.nav.users` | Goferユーザー一覧のナビと画面見出し。外部メールアカウント一覧ではない。 |
| G267 | Never | `admin.never` | 診断画面で日時が未設定の場合の代替値。adminTimeを使う複数箇所で共用。 |
| G268 | Need attention | `admin.ops.attention` | 対応が必要な保持済みメール処理の件数。 |
| G269 | Avg connect + auth | `admin.ops.avg_connect` | SMTP接続と認証の平均所要時間。 |
| G270 | Avg queue wait | `admin.ops.avg_queue` | SMTP処理の平均キュー待ち時間。 |
| G271 | Avg total | `admin.ops.avg_total` | SMTP処理の平均総所要時間。 |
| G272 | Avg SMTP transaction | `admin.ops.avg_transaction` | SMTPトランザクションの平均所要時間。 |
| G273 | Connections | `admin.ops.card.connections` | SMTPプロセス統計の接続数。 |
| G274 | Sent-copy active | `admin.ops.card.copy_active` | 送信済みコピー保存の待機中とコピー中の合計数。 |
| G275 | Sent-copy ambiguous | `admin.ops.card.copy_ambiguous` | 送信済みコピー保存の結果不明数。 |
| G276 | Messages | `admin.ops.card.messages` | SMTPプロセス統計のメール数。 |
| G277 | Outgoing active | `admin.ops.card.out_active` | 送信処理の待機中と送信中の合計数。 |
| G278 | Outgoing ambiguous | `admin.ops.card.out_ambiguous` | 送信処理の結果不明数。 |
| G279 | SMTP ambiguous | `admin.ops.card.smtp_ambiguous` | SMTP試行で結果不明となった件数。 |
| G280 | SMTP attempts | `admin.ops.card.smtp_attempts` | SMTP試行のサンプル数。 |
| G281 | SMTP successes | `admin.ops.card.smtp_successes` | SMTP成功数。 |
| G282 | Folder sync | `admin.ops.folder_sync` | フォルダー同期の完了・一部・失敗の件数欄。 |
| G283 | Delete | `admin.ops.kind.delete` | メール変更種別が削除であることを示す表示。 |
| G284 | Move | `admin.ops.kind.move` | メール変更種別が移動であることを示す表示。 |
| G285 | Read state | `admin.ops.kind.read` | メール変更種別が既読状態変更であることを示す表示。 |
| G286 | Starred state | `admin.ops.kind.starred` | メール変更種別がスター状態変更であることを示す表示。 |
| G287 | Labels and drafts | `admin.ops.labels_drafts` | ラベル変更とIMAP下書き処理の状態別件数の見出し。 |
| G288 | Mailbox health | `admin.ops.mailbox_health` | メールボックスの同期と再試行の状況見出し。 |
| G289 | Message mutations | `admin.ops.mutations` | メール変更の種別と状態別件数の見出し。 |
| G290 | Next retry | `admin.ops.next_retry` | 次回再試行時刻の欄。 |
| G291 | Oldest pending | `admin.ops.oldest` | 最も古い待機処理の経過時間。日時そのものではない。 |
| G292 | Started by a mail rule | `admin.ops.origin.rule` | 処理の起点がメールルールである表示。 |
| G293 | Started by a person | `admin.ops.origin.you` | 処理の起点が人である表示。管理者本人とは限らない。 |
| G294 | Draft ops pruned | `admin.ops.pruned.drafts` | 保持期間整理で削除されたIMAP下書き処理記録数。 |
| G295 | Deleted folder entries pruned | `admin.ops.pruned.folders` | 保持期間整理で削除されたフォルダー状態記録数。 |
| G296 | Label ops pruned | `admin.ops.pruned.labels` | 保持期間整理で削除されたラベル変更記録数。 |
| G297 | Mutations pruned | `admin.ops.pruned.mutations` | 保持期間整理で削除されたメール変更記録数。 |
| G298 | Messages in no folder pruned | `admin.ops.pruned.orphans` | 保持期間整理で削除された、どのフォルダーにも属さないメール数。 |
| G299 | Empty threads pruned | `admin.ops.pruned.threads` | 保持期間整理で削除された空のスレッド数。 |
| G300 | Queue health | `admin.ops.queue` | メール処理のキュー状況の見出し。 |
| G301 | Retained operations | `admin.ops.retained` | 保持中のメール処理件数。 |
| G302 | Retention cleanup | `admin.ops.retention` | 保持期間に基づく整理の見出し。 |
| G303 | SMTP baseline | `admin.ops.smtp` | SMTP処理統計の見出し。 |
| G304 | Process lifetime | `admin.ops.smtp_lifetime` | SMTP統計がプロセス稼働期間の値であることを示すラベル。 |
| G305 | All changes | `admin.overview.all_changes` | 管理概要からすべての管理操作履歴へ移動するリンク。 |
| G306 | Needs attention | `admin.overview.attention` | 管理概要の要対応事項セクション見出し。 |
| G307 | Latest administrative changes | `admin.overview.recent` | 管理概要の最近の管理操作履歴の見出しと表のアクセシブル名。 |
| G308 | Owner setup needs local repair | `admin.owner.blocked` | 管理所有者の初期設定がローカル復旧を必要とする場合の見出し。 |
| G309 | Gofer - Create Management Owner | `admin.owner.page_title` | 管理所有者の作成画面の文書タイトル。 |
| G310 | Management owner profile ready | `admin.owner.ready` | 管理所有者のプロフィールの準備ができた状態。 |
| G311 | Save management owner and continue | `admin.owner.submit` | 管理所有者情報を保存して次に進む操作。 |
| G312 | Create the management owner | `admin.owner.title` | 管理所有者の作成画面の見出し。 |
| G313 | Setup access verified | `admin.owner.verified` | セットアップアクセスが検証済みの状態。 |
| G314 | Gofer - Admin | `admin.page_title` | 管理コンソールの文書タイトル。 |
| G315 | Ready | `admin.parity.ready` | ラベル診断におけるGmail API・GraphとIMAPの対応準備済み状態。 |
| G316 | Needs repair | `admin.parity.repair` | ラベル診断におけるGmail API・GraphとIMAPの対応に修復が必要な状態。 |
| G317 | Pending | `admin.pending` | ラベル変更キューで実行待ちの件数。 |
| G318 | Domain icon | `admin.provider.domain_icon` | アバタープロバイダー種別がドメインアイコンの場合の表示。 |
| G319 | Domain brand fallback | `admin.provider.role.bimi` | BIMIによるドメインブランドの代替ソースを説明する役割名。 |
| G320 | Custom provider | `admin.provider.role.custom` | カスタムアバタープロバイダーの役割名。 |
| G321 | Website icon fallback | `admin.provider.role.domain_icon` | Webサイトアイコンを代替ソースとするアバタープロバイダーの役割名。 |
| G322 | Primary hash lookup | `admin.provider.role.gravatar` | ハッシュによる第一候補のアバター検索プロバイダーの役割名。 |
| G323 | Open hash fallback | `admin.provider.role.libravatar` | ハッシュによる代替アバター検索プロバイダーの役割名。 |
| G324 | Add proxy | `admin.proxies.add` | 新しい送信先接続用プロキシを追加する操作。 |
| G325 | Add a proxy | `admin.proxies.add_title` | 新しい送信先接続用プロキシ入力欄の見出し。 |
| G326 | Remove the saved password | `admin.proxies.clear_password` | 保存済みプロキシパスワードを削除するチェック欄。Goferサインインのパスワードではない。 |
| G327 | Delete | `admin.proxies.delete` | プロキシ削除ボタンと確認操作名。利用中のアカウントは既定プロキシまたは直接接続へ移る。 |
| G328 | Edit | `admin.proxies.edit` | 登録済みプロキシの編集画面を開く操作。 |
| G329 | Make it for everyone | `admin.proxies.everyone` | このプロキシを全Gofer一般ユーザーに利用可能にする操作。 |
| G330 | Limit to chosen people | `admin.proxies.limit_people` | このプロキシを選択した人のみに制限する操作。 |
| G331 | Use as the default proxy | `admin.proxies.make_default` | プロキシを既定の接続経路にする設定。 |
| G332 | Name | `admin.proxies.name` | プロキシ名の入力ラベル。 |
| G333 | Office proxy | `admin.proxies.name_placeholder` | プロキシ名の入力例。 |
| G334 | Optional | `admin.proxies.optional` | プロキシのユーザー名・パスワードの任意入力欄に共用するプレースホルダー。 |
| G335 | Password | `admin.proxies.password` | プロキシ認証用パスワード入力欄。 |
| G336 | Add | `admin.proxies.people_add` | 選択したGofer一般ユーザーにプロキシの利用対象を追加する操作。 |
| G337 | Stop people adding their own | `admin.proxies.policy_disable` | 一般ユーザーが自分のプロキシを追加することを禁止する操作。 |
| G338 | Let people add their own | `admin.proxies.policy_enable` | 一般ユーザーが自分のプロキシを追加することを許可する操作。 |
| G339 | People's own proxies | `admin.proxies.policy_title` | 一般ユーザー自身のプロキシ追加可否の設定見出し。 |
| G340 | Save proxy | `admin.proxies.save` | 編集したプロキシ設定を保存する操作。 |
| G341 | Proxies | `admin.proxies.tab` | メールセキュリティのプロキシタブ。 |
| G342 | Outbound proxies | `admin.proxies.title` | 外向き接続用プロキシの設定見出し。 |
| G343 | Type | `admin.proxies.type` | プロキシ種別のラベルと選択欄のアクセシブル名。 |
| G344 | Username | `admin.proxies.username` | プロキシ認証用ユーザー名入力欄。 |
| G345 | Raw JSON | `admin.raw_json` | アバター・連絡先・ラベル診断のJSONデータを開くリンク。 |
| G346 | Require password change | `admin.required_change.submit` | 他ユーザーにGoferパスワード変更を要求する確定操作。 |
| G347 | Copy password-reset details | `admin.reset.copy_label` | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Copy password-reset details。 |
| G348 | Password-reset token created | `admin.reset.created` | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Password-reset token created。 |
| G349 | Password-reset details | `admin.reset.details` | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Password-reset details。 |
| G350 | Generate password-reset token | `admin.reset.generate` | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Generate password-reset token。 |
| G351 | I saved the reset token | `admin.reset.saved` | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：I saved the reset token。 |
| G352 | Generate reset token | `admin.reset.submit` | 一般ユーザーのGoferパスワード再設定のトークン発行フロー：Generate reset token。 |
| G353 | Copy sign-in reset details | `admin.reset_admin.copy_label` | 管理者のサインイン再設定のトークン発行フロー：Copy sign-in reset details。 |
| G354 | Sign-in reset token created | `admin.reset_admin.created` | 管理者のサインイン再設定のトークン発行フロー：Sign-in reset token created。 |
| G355 | Sign-in reset details | `admin.reset_admin.details` | 管理者のサインイン再設定のトークン発行フロー：Sign-in reset details。 |
| G356 | Reset sign-in | `admin.reset_admin.generate` | 管理者のサインイン再設定のトークン発行フロー：Reset sign-in。 |
| G357 | I saved the reset token | `admin.reset_admin.saved` | 管理者のサインイン再設定のトークン発行フロー：I saved the reset token。 |
| G358 | Create reset token | `admin.reset_admin.submit` | 管理者のサインイン再設定のトークン発行フロー：Create reset token。 |
| G359 | Retention period (days) | `admin.retention.label` | セキュリティ履歴と管理操作履歴に共用する保存期間の日数入力ラベル。 |
| G360 | Save retention | `admin.retention.save` | 両種類の履歴に共用する保存期間の保存操作。 |
| G361 | Security activity settings | `admin.retention.title` | セキュリティ履歴の保存期間設定ダイアログ見出し。 |
| G362 | Run status | `admin.run_status` | アバターと連絡先のバックフィル実行状況の指標見出し。 |
| G363 | All webmail accounts | `admin.scope.all_accounts` | 診断対象のGofer一般ユーザーを限定しない選択肢。外部メールアカウントそのものの選択ではない。 |
| G364 | Webmail account | `admin.scope.label` | 診断対象のGofer一般ユーザー選択欄のラベル。 |
| G365 | Search webmail accounts… | `admin.scope.search` | 診断対象のGofer一般ユーザーを検索する入力案内。 |
| G366 | Admin sections | `admin.sections` | 管理画面のサイドバー・モバイルナビのアクセシブル名。 |
| G367 | Approved exceptions | `admin.security.approved` | 承認済みメール接続例外の一覧見出し。 |
| G368 | Email domain | `admin.security.email_domain` | HTTP自動検出の例外対象メールドメインの入力欄。 |
| G369 | Security exceptions | `admin.security.exceptions_tab` | メール接続のセキュリティ例外を管理するタブ。 |
| G370 | Exact host | `admin.security.host` | 例外および外向きプロキシの完全一致ホスト入力欄。 |
| G371 | Add HTTP exception | `admin.security.http_add` | HTTPによる自動検出を許可する例外を追加する操作。 |
| G372 | Allow HTTP discovery | `admin.security.http_confirm_action` | HTTP自動検出例外追加の確認操作名。 |
| G373 | HTTP discovery | `admin.security.kind.http` | HTTP自動検出の例外種別および設定見出し。 |
| G374 | Plaintext transport | `admin.security.kind.plaintext` | 暗号化しないメール通信の例外種別。 |
| G375 | Private target | `admin.security.kind.private` | プライベートアドレスへの接続の例外種別。 |
| G376 | Not on the allowed list | `admin.security.outside_allowlist` | 例外に指定された対象がメール接続許可リストに含まれないことを示す状態。 |
| G377 | Add plaintext exception | `admin.security.plaintext_add` | 暗号化しない通信の例外を追加する操作。 |
| G378 | Allow without encryption | `admin.security.plaintext_confirm_action` | 暗号化しないメール通信を許可する確認操作名。 |
| G379 | Plaintext mail transport | `admin.security.plaintext_title` | 暗号化しないメール通信例外の設定見出し。 |
| G380 | Port | `admin.security.port` | メール接続例外およびプロキシのポート入力欄。 |
| G381 | Add private-target exception | `admin.security.private_add` | プライベート接続先に対する例外を追加する操作。 |
| G382 | Allow private target | `admin.security.private_confirm_action` | プライベート接続先への接続を許可する確認操作名。 |
| G383 | Private discovery or mail target | `admin.security.private_title` | プライベート接続先への自動検出またはメール接続例外の見出し。 |
| G384 | Protocol | `admin.security.protocol` | メール接続例外の対象プロトコル選択欄。 |
| G385 | Proxy | `admin.security.protocol_proxy` | 接続例外のプロトコル表示がプロキシの場合の表示。 |
| G386 | Revoke exception | `admin.security.revoke_action` | メール接続に関する例外を取り消す確認操作名。 |
| G387 | Gofer Admin - Account security | `admin.security_page_title` | 管理者本人のアカウントセキュリティ画面の文書タイトル。 |
| G388 | Administrators | `admin.sign_in.two_factor.administrators` | 全体の2段階サインイン要件が管理者に適用される状態表示。個別の一般ユーザーにも別途要件を設定できる。 |
| G389 | Last changed | `admin.sign_in.two_factor.changed` | 全体の2段階認証方針の最終変更欄。 |
| G390 | Everyone | `admin.sign_in.two_factor.everyone` | 全体の2段階サインイン要件が全ユーザーに適用される状態表示。 |
| G391 | Two-factor sign-in | `admin.sign_in.two_factor.heading` | Gofer全体の2段階サインイン方針の見出し。 |
| G392 | Never | `admin.sign_in.two_factor.never_changed` | 全体の2段階認証方針が変更されたことがない状態。 |
| G393 | Require of everyone | `admin.sign_in.two_factor.require_everyone` | 全ユーザーに2段階認証を要求する確認画面の起動・確定操作。 |
| G394 | Required of | `admin.sign_in.two_factor.required_of` | 全体の2段階認証要件が誰に適用されるかを示す項目名。 |
| G395 | Without an authenticator app | `admin.sign_in.two_factor.without_app` | 認証アプリ未設定者の件数または一覧へ進む項目名。 |
| G396 | Nobody | `admin.sign_in.two_factor.without_app_none` | 認証アプリ未設定者がいない場合の表示。 |
| G397 | Sign out of Admin | `admin.sign_out` | 管理者自身が管理コンソールからサインアウトするボタンとアクセシブル名。 |
| G398 | Skipped | `admin.skipped` | ラベル同期とアバターチェックでスキップされた項目数。 |
| G399 | Started | `admin.started` | アバター・連絡先バックフィルおよび連絡先同期の開始日時欄。 |
| G400 | Idle | `admin.state.idle`、`js.admin.state.idle` | アバター・連絡先バックフィルが実行中でない状態。 / アバター・連絡先バックフィルのJS更新で実行中でない状態。 |
| G401 | Configured | `admin.sync.configured` | 連絡先同期の設定済み状態。 |
| G402 | Synced | `admin.sync.synced` | ラベル同期にエラーがなく最終実行が終了した状態。 |
| G403 | Waiting | `admin.sync.waiting` | ラベル同期がまだ終了していない場合の待機状態。 |
| G404 | System event | `admin.system_event`、`js.admin.system_event` | 連絡先イベントにメールアドレスがない場合の代替表示。 / 連絡先イベントのJS更新でメールアドレスがない場合の代替表示。 |
| G405 | Event log | `admin.tab.events` | アバター・連絡先診断のイベント履歴タブと見出し。 |
| G406 | Overview | `admin.tab.overview` | アバター・連絡先診断の概要タブ。 |
| G407 | Copy details | `admin.token.copy_details` | 招待または認証情報リセットの詳細をコピーする操作のツールチップ。 |
| G408 | Unknown user | `admin.unknown_user`、`js.admin.unknown_user` | 連絡先イベントにユーザー名がない場合の代替表示。 / 連絡先イベントのJS更新でユーザー名がない場合の代替表示。 |
| G409 | Account | `admin.user.account` | 個別Goferユーザーのアカウント情報の見出し。 |
| G410 | All activity | `admin.user.activity_all` | そのGoferユーザーに関連する全履歴へのリンク。 |
| G411 | Authenticator app | `admin.user.authenticator_app` | Goferサインインに使う認証アプリの状態欄と管理者一覧の認証方法バッジ。 |
| G412 | Users | `admin.user.back` | 個別ユーザー画面からユーザー一覧へ戻るリンク。 |
| G413 | Changes made to them | `admin.user.changes` | そのユーザーを対象に行われた管理変更の履歴タブ。 |
| G414 | Changes they made | `admin.user.changes_made` | そのユーザーが主体として行った管理変更の履歴タブ。 |
| G415 | Created | `admin.user.created` | Goferユーザーアカウントの作成日時欄。 |
| G416 | Last used | `admin.user.last_used` | サインインIDとセッション各一覧の最終利用日時列。 |
| G417 | Linked | `admin.user.linked` | 外部サインインIDが関連付けられた日時列。 |
| G418 | Allowed | `admin.user.mailbox_allowed` | 当該メールアカウントへの接続が許可されている状態。 |
| G419 | Allowed servers | `admin.user.mailbox_allowlist` | メールアカウントへのサーバー許可リスト適用状態欄。 |
| G420 | Contacts and calendars | `admin.user.mailbox_dav` | メールアカウントで利用する連絡先・カレンダーのサービス名。 |
| G421 | Failing | `admin.user.mailbox_failing` | 当該メールアカウントの接続または同期が失敗している状態。 |
| G422 | Hidden | `admin.user.mailbox_hidden` | 当該メールアカウントが表示対象から隠されている状態。 |
| G423 | Mail sync off | `admin.user.mailbox_paused` | 当該メールアカウントのメール同期がオフの状態。 |
| G424 | Proxy | `admin.user.mailbox_proxy` | 当該メールアカウントの接続経路に使うプロキシ欄。 |
| G425 | Refused | `admin.user.mailbox_refused` | 当該メールアカウントの接続が許可リストにより拒否された状態。 |
| G426 | Mail | `admin.user.mailbox_service` | GoogleまたはMicrosoftのメールサービス名。 |
| G427 | Working | `admin.user.mailbox_working` | 当該メールアカウントの接続または同期が正常な状態。 |
| G428 | Mail accounts | `admin.user.mailboxes_heading` | そのGoferユーザーに接続されたメールアカウントの一覧見出し。 |
| G429 | How they sign in | `admin.user.methods` | そのGoferユーザーのサインイン方法の見出しと管理者一覧の列。 |
| G430 | Never used | `admin.user.never_used` | サインインIDまたはセッションの最終利用日時がない場合の代替値。 |
| G431 | Nothing | `admin.user.no_requests` | ユーザーについて待機中のリクエストがない場合の値。 |
| G432 | Nowhere right now | `admin.user.no_sessions` | 現在有効なセッションがない場合の値。管理者一覧でも共用。 |
| G433 | Not set up | `admin.user.not_set_up` | そのユーザーの認証アプリが未設定の状態。 |
| G434 | Passkeys | `admin.user.passkeys` | そのユーザーの登録済みパスキーに関する項目名。 |
| G435 | Password | `admin.user.password` | そのユーザーのGoferサインイン用パスワードの項目名。 |
| G436 | Set | `admin.user.password_set` | Goferサインイン用パスワードが設定済みの状態。 |
| G437 | Provider | `admin.user.provider` | 外部サインインIDプロバイダーの列見出し。 |
| G438 | Email address | `admin.user.provider_email` | 外部サインインIDに対応するメールアドレス列。メールボックス設定とは別。 |
| G439 | Single sign-on | `admin.user.provider_oidc` | 外部サインインIDのプロバイダーがOIDCの場合の表示名。 |
| G440 | Linked sign-in accounts | `admin.user.providers` | そのGoferユーザーに関連付けられた外部サインインIDの一覧見出し。 |
| G441 | Recovery codes | `admin.user.recovery_codes` | そのユーザーのリカバリーコードの状態欄。 |
| G442 | Waiting on | `admin.user.requests` | そのユーザーについて処理待ちのリクエスト欄。 |
| G443 | Browser or device | `admin.user.session_client` | そのユーザーのセッションを利用するブラウザーまたは端末の列。 |
| G444 | Ends | `admin.user.session_ends` | そのユーザーのセッションの有効期限の日時列。 |
| G445 | Signed in with | `admin.user.session_method` | そのユーザーがセッションにサインインした方法の列。 |
| G446 | Sign out | `admin.user.session_sign_out` | 管理者が対象ユーザーの個別セッションを終了する操作と確認ボタン。 |
| G447 | Signed in | `admin.user.session_started` | そのユーザーがセッションにサインインした日時の列。 |
| G448 | Signed in | `admin.user.sessions` | そのユーザーの現在の有効セッション数を示す欄と管理者一覧の列。 |
| G449 | Where they're signed in | `admin.user.sessions_heading` | そのユーザーのセッション一覧の見出し。 |
| G450 | Activity | `admin.user.tab.activity` | そのユーザーに関係する履歴画面のタブ。 |
| G451 | Mailboxes | `admin.user.tab.mailboxes` | そのユーザーに接続されたメールアカウント画面のタブ。 |
| G452 | Overview | `admin.user.tab.overview` | そのユーザーの概要画面のタブ。 |
| G453 | Sessions | `admin.user.tab.sessions` | そのユーザーのセッション一覧画面のタブ。 |
| G454 | Sign-in methods | `admin.user.tab.sign_in` | そのユーザーのGoferサインイン方法画面のタブ。 |
| G455 | Add to group | `admin.users.bulk.action.add-to-group` | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Add to group |
| G456 | Remove two-factor requirement | `admin.users.bulk.action.clear-mfa` | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Remove two-factor requirement |
| G457 | Disable | `admin.users.bulk.action.disable` | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Disable |
| G458 | Enable | `admin.users.bulk.action.enable` | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Enable |
| G459 | Remove from group | `admin.users.bulk.action.remove-from-group` | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Remove from group |
| G460 | Require two-factor | `admin.users.bulk.action.require-mfa` | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Require two-factor |
| G461 | Require a password change | `admin.users.bulk.action.require-password-change` | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Require a password change |
| G462 | Sign out everywhere | `admin.users.bulk.action.sign-out` | 選択したGoferユーザーに対する一括操作メニュー項目。操作：Sign out everywhere |
| G463 | Change | `admin.users.bulk.change` | 選択したGoferユーザーへの一括操作メニューを開くボタン。 |
| G464 | Changed | `admin.users.bulk.changed` | 一括処理後に変更された人の一覧見出し。 |
| G465 | Clear selection | `admin.users.bulk.clear` | 選択したユーザーの選択解除。ユーザーの削除ではない。 |
| G466 | No one was changed | `admin.users.bulk.done_nothing` | 一括処理後、変更された人がいない場合のダイアログ見出し。 |
| G467 | Group | `admin.users.bulk.group` | 一括追加・除外の対象グループ選択欄。 |
| G468 | Choose a group | `admin.users.bulk.group_placeholder` | 一括追加・除外の対象グループを選択する案内。 |
| G469 | Left out | `admin.users.bulk.left_out` | 一括処理の対象から除外された人の一覧見出し。 |
| G470 | Create one | `admin.users.bulk.no_groups_link` | グループが存在しない場合に新規作成画面へ進むリンク。 |
| G471 | Selected people | `admin.users.bulk.region` | 選択したGoferユーザーに対する一括操作領域のアクセシブル名。 |
| G472 | Nothing to change | `admin.users.bulk.title_nothing` | 一括変更前のプレビューで変更対象者がいない場合の見出し。 |
| G473 | Too many people | `admin.users.bulk.title_too_many` | 一度に変更できるユーザー数を超えた場合の見出し。 |
| G474 | Will change | `admin.users.bulk.will_change` | 一括変更前のプレビューで変更対象となる人の一覧見出し。 |
| G475 | Clear the search and filters | `admin.users.clear_filters` | ユーザー一覧の検索と絞り込みを解除するリンク。 |
| G476 | Deleting | `admin.users.deleting` | Goferユーザーの削除処理が進行中の状態。 |
| G477 | Disable | `admin.users.disable` | 対象Goferユーザーを無効にする操作メニュー。 |
| G478 | Disable user | `admin.users.disable_button` | 対象Goferユーザーの無効化を確定するボタン。 |
| G479 | Enable | `admin.users.enable` | 無効なGoferユーザーを有効にする操作メニュー。 |
| G480 | Enable user | `admin.users.enable_button` | 対象Goferユーザーの有効化を確定するボタン。 |
| G481 | Export CSV | `admin.users.export_csv` | 現在のユーザー一覧をCSV形式でエクスポートする操作。 |
| G482 | All groups | `admin.users.filter.any_group` | グループ条件を指定しないフィルター選択肢。 |
| G483 | Any status | `admin.users.filter.any_status` | 状態を限定しないフィルター選択肢。 |
| G484 | Needs attention | `admin.users.filter.attention` | 対応が必要なユーザーの条件を選ぶフィルター。 |
| G485 | Being deleted | `admin.users.filter.deleting` | 削除処理中のユーザーを選ぶフィルター。 |
| G486 | Everyone | `admin.users.filter.everyone` | 対応要否を限定しないフィルター選択肢。 |
| G487 | Group | `admin.users.filter.group` | 所属グループで絞り込むフィルター。 |
| G488 | Invitation expired | `admin.users.filter.invitation_expired` | 招待が期限切れのユーザーを選ぶフィルター。 |
| G489 | Still to set up two-factor | `admin.users.filter.mfa_setup` | 2段階認証の設定をまだ完了していないユーザーを選ぶフィルター。 |
| G490 | Order | `admin.users.filter.sort` | ユーザー一覧の並べ替え方法を選ぶ欄。 |
| G491 | Status | `admin.users.filter.status` | ユーザーの状態で絞り込む欄。 |
| G492 | Application users | `admin.users.heading` | Goferアプリケーションユーザー一覧の見出し。外部メールアカウント一覧ではない。 |
| G493 | Application identity and invitation state | `admin.users.heading_detail` | GoferユーザーのサインインIDと招待状態を示す一覧の補足見出し。 |
| G494 | Invite user | `admin.users.invite` | Goferユーザー招待ダイアログを開く操作。 |
| G495 | Not set up yet | `admin.users.mfa_not_set_up` | 当該ユーザーの2段階認証がまだ設定されていない状態。 |
| G496 | Never | `admin.users.never_signed_in` | ユーザーがサインインしていない、または外部サインインIDが未使用の場合の日時代替値。 |
| G497 | No username | `admin.users.no_username` | ユーザー名がないときの代替表示。 |
| G498 | Pages | `admin.users.pages` | ユーザー一覧ページ送りのアクセシブル名。 |
| G499 | Password change required | `admin.users.password_change_required` | Goferサインイン用パスワードの変更が必要なユーザーの状態。 |
| G500 | Password reset requested | `admin.users.reset_requested` | パスワード再設定のリクエストがあるユーザーの状態。リセット完了ではない。 |
| G501 | Search usernames | `admin.users.search` | ユーザー名検索欄のプレースホルダー・アクセシブル名。グループへの追加候補検索でも共用。 |
| G502 | Sign out everywhere | `admin.users.sign_out` | 管理者が他ユーザーの全セッションを終了する操作とその確認ボタン。 |
| G503 | Last signed in first | `admin.users.sort.last_sign_in` | 最終サインイン日時が新しい順の並び替え。 |
| G504 | Newest first | `admin.users.sort.newest` | 新しいユーザーを先に並べる選択肢。 |
| G505 | Active | `admin.users.stat.active` | 有効なGoferユーザー数。概要と一覧で共用。 |
| G506 | Administrators | `admin.users.stat.admins` | 管理者数。概要と一覧で共用。 |
| G507 | Pending | `admin.users.stat.pending` | 招待が未完了のGoferユーザー数。概要と一覧で共用。 |
| G508 | User summary | `admin.users.summary` | ユーザー件数の概要指標群のアクセシブル名。概要と一覧で共用。 |
| G509 | Active | `admin.value.active` | Goferユーザーが有効な状態。 |
| G510 | Instance policy | `admin.value.instance_policy` | Gofer全体の2段階認証方針が要件の根拠となる値。 |
| G511 | Legacy mixed account | `admin.value.legacy` | 旧形式の管理・一般利用が混在するGoferアカウントの役割値。 |
| G512 | Management administrator | `admin.value.management_admin` | 管理コンソールの管理者の役割値。 |
| G513 | Management policy | `admin.value.management_policy` | 管理者向け方針が2段階認証要件の根拠となる値。 |
| G514 | Management user | `admin.value.management_user` | 管理コンソール用ユーザーの役割値。 |
| G515 | Optional | `admin.value.optional` | 2段階認証要件が任意の状態。 |
| G516 | Pending | `admin.value.pending` | Goferユーザーの招待が未完了の状態。 |
| G517 | Required | `admin.value.required` | 2段階認証が要求される状態。 |
| G518 | User choice | `admin.value.user_choice` | 2段階認証がユーザー自身の選択による状態。 |
| G519 | Webmail user | `admin.value.webmail_user` | Goferの一般ユーザーを示す役割値。外部メールアカウントではない。 |
| G520 | Go to administrator sign-in | `admin.verify.go_sign_in` | 管理者サインイン画面へ移動するリンク。 |
| G521 | Verify now | `admin.verify.now` | 管理者の最近の本人確認を始める操作。複数の履歴・個別ユーザー画面に共用。 |
| G522 | Recent administrator verification required | `admin.verify.required` | 重要な管理操作の前に最近の管理者本人確認が必要な状態の見出し。 |
| G523 | Sign in again | `admin.verify.sign_in_again` | パスキーもTOTPもない場合に再サインインを促す見出し。 |
| G524 | Verify administrator session | `admin.verify.title` | 管理者セッションの追加本人確認ダイアログ見出し。 |
| G525 | Scroll for more events | `js.admin.avatars.more_events` | イベント一覧で追加取得できる際のスクロール案内。 |
| G526 | Scroll for more senders | `js.admin.avatars.more_senders` | 送信者一覧で追加取得できる際のスクロール案内。 |
| G527 | not attempted | `js.admin.avatars.not_attempted` | プロバイダーへの確認が試行されていない場合の状態。 |
| G528 | Provider | `js.admin.avatars.provider` | JSでプロバイダー名がない場合の代替表示。 |
| G529 | error | `js.admin.avatars.status.error` | アバタープロバイダー確認結果がエラーの状態。 |
| G530 | found | `js.admin.avatars.status.found` | アバタープロバイダー確認結果が検出済みの状態。 |
| G531 | missing | `js.admin.avatars.status.missing` | アバタープロバイダー確認結果が未検出の状態。 |
| G532 | pending | `js.admin.avatars.status.pending` | アバタープロバイダー確認が待機中の状態。 |
| G533 | skipped | `js.admin.avatars.status.skipped` | アバタープロバイダー確認がスキップされた状態。 |
| G534 | unchecked | `js.admin.avatars.status.unchecked` | アバタープロバイダーをまだ確認していない状態。 |
| G535 | Error | `js.admin.contacts.state.error` | 連絡先バックフィルのJS更新で直近エラーがある場合の状態。 |
| G536 | Never | `js.admin.never` | 診断画面のJS更新で日時がないか無効な場合の代替値。 |
| G537 | Unknown sender | `js.admin.unknown_sender` | アバター送信者・イベント一覧のJS更新でメールアドレスがない場合の代替表示。 |
| G538 | Verifying… | `js.admin.verify.verifying` | 管理者の追加本人確認を送信している間のJS状態表示。 |

## 確定訳参照と後続確認

正本の用語集に従い、履歴用途のActivity、サインイン、パスキー、認証情報、セッションを用途に応じて確認する。確定訳の原文一致参照と意味的参照には用途・適用条件と原文・訳文のSHA-256をJSONに記録した。追加の同一原文候補は用途確認前の参考候補として扱う。既存確定訳を変更していない。

連絡先の保存済みメッセージを解決する `i18n.Stored` は原文パターンを照合し、同一原文はキー順で選ぶ。同原文の複数キーは機械的に独立して表示されるとは限らず、後続翻訳時に選択順と訳の整合を確認する。

- Webmail account contact backfill requested：`admin.contacts.message.account_backfill`、`admin.contacts.message.backfill_account`
- Account contacts synced：`admin.contacts.message.account_synced`、`admin.contacts.message.provider_synced`
- Instance contact backfill requested：`admin.contacts.message.backfill_instance`、`admin.contacts.message.instance_backfill`

`admin.activity.pagination` は管理操作履歴でもセキュリティ履歴と明示するアクセシブル名を共用する。`admin.scope.*` は原文のaccountに対し実際にはGoferユーザーIDを選ぶ。翻訳で解決できる表現と必要な実装対応の有無を独立監査で確認する。ブラウザー・実機確認は未実施。

## キー別分類理由と後続確認

| キー | 分類理由 | 延期・後続確認 |
| --- | --- | --- |
| `admin.account.eyebrow` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.accounts` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.activity.deleted` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.events_heading` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.filter.all` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.filter.failures` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.filter.identities` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | 同一原文の identities.title はメール差出人情報のため流用しない。 |
| `admin.activity.filter.policy` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.filter.recovery` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.filter.sessions` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.filter_label` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.next_nav` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.pagination` | セキュリティ履歴を特定する原文が管理操作履歴のページ送りでも共用されるため、両画面で成立する表現と実装上の制約を同時に判断する必要がある。 | 両タブのページ送りの読み上げと原文のsecurityの扱いを確認する。 |
| `admin.activity.previous_nav` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.records` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.settings` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.tab.administration` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.tab.security` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.activity.table_label` | 表示箇所・対象が明確な独立した見出し、状態、操作、フィルターまたはアクセシブル名。 | — |
| `admin.administrators.col.administrator` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.administrators.heading` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.administrators.invite` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.administrators.no_second_factor` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.allowlist.add_domain` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.add_server` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.allow` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.allowed` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.apply` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.choose_user` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.domains` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.dont_apply` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.providers` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.refused` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.refused_state` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.search_users` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.servers` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.stop_allowing` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.tab` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.title` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.allowlist.user` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.audit.denied` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.done` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.exception.http_discovery` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.exception.plaintext_transport` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.exception.private_target` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.export_csv` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.export_jsonl` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter.access` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter.all` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter.audit` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter.group` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter.instance` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter.invitation` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter.security` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter.user` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.filter_label` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.heading` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.mfa_policy.administrators` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.mfa_policy.all_users` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.newest` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.older` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.permission.activity.export` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.activity.read` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.activity.retention` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.admins.manage` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.diagnostics.read` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.groups.manage` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.groups.read` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.instance.policy` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.security.change` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.security.read` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.users.access` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.users.delete` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.users.export` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.users.invite` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.permission.users.read` | 監査イベント文のプレースホルダーへ挿入される句のため、文全体の語順と他の引数を合わせて判断する。 | 親となる監査文、対象と値の組合せ、日本語の語順を確認する。 |
| `admin.audit.retention.title` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.audit.system` | 表示対象と役割が明確な独立した履歴見出し、フィルター、結果、操作。 | — |
| `admin.avatars.all_outcomes` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.all_providers` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.all_statuses` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.cancel` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.checked` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.col.details` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.col.in_use` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.col.sender` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.error` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.final_status` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.force` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.found` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.found_rate` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.assigned` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.checked` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.due` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.found` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.found_short` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.missing` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.missing_short` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.other` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.pending` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.metric.total` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.missing` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.outcome` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.outcomes` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.provider` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.provider_activity` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.provider_checked` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.run_title` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.sender_search` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.skipped` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.source_mix` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.state.canceled` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.state.canceling` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.state.due` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.state.full` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.tab.providers` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.tab.senders` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.avatars.usage` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `admin.col.actions` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.actor` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.client` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.event` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.groups` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.invitation` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.last_sign_in` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.mfa` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.role` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.status` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.subject` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.time` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.user` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.col.user_id` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.contacts.account_sync` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.backfill_selected` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.col.count` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.col.user` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.backfill_forced` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.backfill_started` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.contact_deleted` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.contact_sync_queued` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.contact_sync_started` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.contact_synced` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.contacts_restored` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.contacts_unresolved` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.contacts_trashed` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.manual_contact_added` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.observed_contact_added` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.observed_contacts_deleted` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.event.provider_contacts_synced` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.force` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.message.account_backfill` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.account_synced` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.backfill_account` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.backfill_instance` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.backfill_started` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.deleted` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.discovered_deleted` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.discovered_suppressed` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.instance_backfill` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.manual_added` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.observed_added` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.provider_synced` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.restored` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.sync_complete` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.sync_queued` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.sync_started` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.message.trashed` | 保存済みの履歴詳細で、イベント種別・状態・件数と表示上の関係を合わせて判断する。 | 保存済みメッセージの選択条件、同名イベント種別、受付・開始・完了、SSEと初期表示を照合する。 |
| `admin.contacts.metric.active` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.metric.added_24h` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.metric.deleted_24h` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.metric.manual` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.metric.observed` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.metric.provider` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.metric.suppressed` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.registry` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.run_title` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.contacts.state.running` | 表示対象と役割が特定できる独立した連絡先診断の操作、指標、イベント種別または見出し。 | — |
| `admin.delete.backup_title` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.delete.button` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.delete.confirm_before` | ユーザー名または削除対象の一覧と組み立てる文の断片。 | 前後のユーザー名・一覧を含む文全体と読み上げを確認する。 |
| `admin.delete.removes` | ユーザー名または削除対象の一覧と組み立てる文の断片。 | 前後のユーザー名・一覧を含む文全体と読み上げを確認する。 |
| `admin.delete.retry` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.delete.retry_button` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.delete.submit` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.errors` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.finished` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.group.add` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.add_submit` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.added` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.changed` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.created` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.delete` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.delete_heading` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.delete_submit` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.details` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.members` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.remove_selected` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.select_all` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.settings` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.tab.members` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.tab.settings` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.group.tabs` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.col.changed` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.col.group` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.col.members` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.col.person` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.create` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.create_submit` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.create_title` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.description_label` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.heading` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.name` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.groups.search` | 対象と表示役割が明確なグループ管理の見出し、入力欄、状態または操作。 | — |
| `admin.invite.copy_label` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.create` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.created` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.details` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.issue` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.issue_button` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.revoke` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.revoke_button` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.role` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.role_administrator` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.role_user` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.rotate_button` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.rotate_menu` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.rotated` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.saved` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.state.active` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.state.none` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.state.revoked` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.title` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.invite.username` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.labels.any_label` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.backfillable` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.coverage` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.gmail_ids` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.gmail_parity` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.graph_ids` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.graph_parity` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.history_cursor` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.imap_rows` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.known` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.label_coverage` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.last_run` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.last_sync` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.missing_gmail` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.missing_graph` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.missing_message_id` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.missing_provider` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.no_gmail_label` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.no_graph_folder` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.no_message_id` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.not_found` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.not_found_remote` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.parity_delta` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.parity_status` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.provider.gmail` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.provider.keywords` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.provider.local` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.provider.outlook` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.provider_backed` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.queue` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.queued` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.scanned` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.skipped_identity` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.synced` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.top` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.visible` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.labels.without` | 表示される診断指標または見出しの対象と値を確認できる。 | — |
| `admin.last_import` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.latest_error` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.live_updates` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.login.page_title` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.login.submit` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.login.title` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.login.webmail` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.management` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.manual_refresh` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.mfa.clear` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.code` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.page_title` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.require` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.restart` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.submit` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.change` | 静的呼び出しが見つからず、動的参照や利用箇所を確定できない。 | キー組立てと未使用の可能性を調査する。 |
| `admin.mfa.change_menu` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.preview_provider_result` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.preview_provider` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.preview_passkey_code` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.preview_passkey_alone` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.preview_passkey` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.preview_password_result` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.preview_password` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.mfa.save` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.nav.account_security` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.activity_short` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.administrators` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.avatars` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.avatars_short` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.contacts` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.group.people` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.group.security` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.group.system` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.groups` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.labels` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.operations` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.operations_short` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.overview` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.security` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.sign_in` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.nav.users` | 表示対象と画面上の役割が明確な独立したナビゲーション名または見出し。 | — |
| `admin.never` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.ops.attention` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.avg_connect` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.avg_queue` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.avg_total` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.avg_transaction` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.connections` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.copy_active` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.copy_ambiguous` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.messages` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.out_active` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.out_ambiguous` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.smtp_ambiguous` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.smtp_attempts` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.card.smtp_successes` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.folder_sync` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.kind.delete` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.kind.move` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.kind.read` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.kind.starred` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.labels_drafts` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.mailbox_health` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.mutations` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.next_retry` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.oldest` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.origin.rule` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.origin.you` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.pruned.drafts` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.pruned.folders` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.pruned.labels` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.pruned.mutations` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.pruned.orphans` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.pruned.threads` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.queue` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.retained` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.retention` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.smtp` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.smtp_lifetime` | 表示される指標、対象、操作種別または見出しを確認できる。 | — |
| `admin.ops.state.ambiguous` | 状態値がラベル・下書き処理の文に挿入され、メール変更種別とも連結されるため文全体と同時に判断する。 | admin.ops.labels_state／drafts_stateと種別表示を含む全体の語順を確認する。 |
| `admin.ops.state.applied` | 状態値がラベル・下書き処理の文に挿入され、メール変更種別とも連結されるため文全体と同時に判断する。 | admin.ops.labels_state／drafts_stateと種別表示を含む全体の語順を確認する。 |
| `admin.ops.state.pending` | 状態値がラベル・下書き処理の文に挿入され、メール変更種別とも連結されるため文全体と同時に判断する。 | admin.ops.labels_state／drafts_stateと種別表示を含む全体の語順を確認する。 |
| `admin.ops.state.running` | 状態値がラベル・下書き処理の文に挿入され、メール変更種別とも連結されるため文全体と同時に判断する。 | admin.ops.labels_state／drafts_stateと種別表示を含む全体の語順を確認する。 |
| `admin.overview.all_changes` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.overview.attention` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.overview.recent` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.owner.blocked` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.owner.page_title` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.owner.ready` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.owner.submit` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.owner.title` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.owner.verified` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.page_title` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.parity.ready` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.parity.repair` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.pending` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.provider.domain_icon` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.provider.role.bimi` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.provider.role.custom` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.provider.role.domain_icon` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.provider.role.gravatar` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.provider.role.libravatar` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.proxies.add` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.add_title` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.clear_password` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.delete` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.edit` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.everyone` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.limit_people` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.make_default` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.name` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.name_placeholder` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.optional` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.password` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.people_add` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.policy_disable` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.policy_enable` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.policy_title` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.save` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.tab` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.title` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.type` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.proxies.username` | 対象と操作または状態が明確な短い設定文言。 | — |
| `admin.raw_json` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.required_change.submit` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.reset.copy_label` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset.created` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset.details` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset.generate` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset.saved` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset.submit` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset_admin.copy_label` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset_admin.created` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset_admin.details` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset_admin.generate` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset_admin.saved` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.reset_admin.submit` | 対象と役割が明確な見出し、状態、操作、入力欄または確認項目。 | — |
| `admin.retention.label` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.retention.save` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.retention.title` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.run_status` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.scope.all_accounts` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.scope.label` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.scope.search` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.sections` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.security.approved` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.email_domain` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.exceptions_tab` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.host` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.http_add` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.http_confirm_action` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.kind.http` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.kind.plaintext` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.kind.private` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.outside_allowlist` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.plaintext_add` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.plaintext_confirm_action` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.plaintext_title` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.port` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.private_add` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.private_confirm_action` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.private_title` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.protocol` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.protocol_proxy` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security.revoke_action` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.security_page_title` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.sign_in.two_factor.administrators` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_in.two_factor.changed` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_in.two_factor.everyone` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_in.two_factor.heading` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_in.two_factor.never_changed` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_in.two_factor.require_everyone` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_in.two_factor.required_of` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_in.two_factor.without_app` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_in.two_factor.without_app_none` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.sign_out` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.skipped` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.started` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.state.idle` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.sync.configured` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.sync.synced` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.sync.waiting` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.system_event` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.tab.events` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.tab.overview` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.title` | 静的な完全キー参照が見つからず、利用実態を確認できていない。 | 動的参照と未使用の可能性を追跡する。 |
| `admin.token.copy_details` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.unknown_user` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.user.account` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.activity_all` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.authenticator_app` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.back` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.changes` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.changes_made` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.created` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.last_used` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.linked` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_allowed` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_allowlist` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_dav` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_failing` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_hidden` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_paused` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_proxy` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_refused` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_service` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailbox_unencrypted` | メールサーバーのアドレスと区切りで連結される状態句。 | サーバーアドレス・区切りと合わせた表示および読み上げを確認する。 |
| `admin.user.mailbox_working` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.mailboxes_heading` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.methods` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.never_used` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.no_requests` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.no_sessions` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.not_set_up` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.passkeys` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.password` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.password_set` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.provider` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.provider_email` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.provider_oidc` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.providers` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.recovery_codes` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.requests` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.session_client` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.session_ends` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.session_method` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.session_sign_out` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.session_started` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.sessions` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.sessions_heading` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.tab.activity` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.tab.mailboxes` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.tab.overview` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.tab.sessions` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.user.tab.sign_in` | 個別ユーザー画面の対象と表示役割が明確な独立文言。 | — |
| `admin.users.bulk.action.add-to-group` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.action.clear-mfa` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.action.disable` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.action.enable` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.action.remove-from-group` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.action.require-mfa` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.action.require-password-change` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.action.sign-out` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.change` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.changed` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.clear` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.done_nothing` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.group` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.group_placeholder` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.left_out` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.no_groups_link` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.reason.administrator` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.reason.deleting` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.reason.gone` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.reason.last_administrator` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.reason.pending` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.region` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.title_nothing` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.title_too_many` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.bulk.unchanged.add-to-group` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.unchanged.clear-mfa` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.unchanged.disable` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.unchanged.enable` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.unchanged.remove-from-group` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.unchanged.require-mfa` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.unchanged.require-password-change` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.unchanged.sign-out` | 実行前の除外理由と実行後の結果として、対象操作や個別ユーザーの状態と合わせて判断する。 | 対象操作、変更前後、除外・変更不要・失敗の区別と説明を確認する。 |
| `admin.users.bulk.will_change` | 一括選択、対象、操作または結果一覧の独立した見出しとして役割を確認できる。 | — |
| `admin.users.clear_filters` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.deleting` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.disable` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.disable_button` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.enable` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.enable_button` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.export_csv` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.any_group` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.any_status` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.attention` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.deleting` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.everyone` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.group` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.invitation_expired` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.mfa_setup` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.sort` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.filter.status` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.heading` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.heading_detail` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.invite` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.mfa_not_set_up` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.never_signed_in` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.no_username` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.pages` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.password_change_required` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.reset_requested` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.search` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.sign_out` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.sort.last_sign_in` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.sort.newest` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.stat.active` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.stat.admins` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.stat.pending` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.users.summary` | Goferユーザー一覧の表示対象と役割が明確な操作、フィルター、状態または見出し。 | — |
| `admin.value.active` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.instance_policy` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.legacy` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.management_admin` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.management_policy` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.management_user` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.optional` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.pending` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.required` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.user_choice` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.value.webmail_user` | 対象と表示役割が特定できる独立した項目、見出し、状態または操作。 | — |
| `admin.verify.go_sign_in` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.verify.now` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.verify.required` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.verify.sign_in_again` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `admin.verify.title` | 実装上の対象と表示役割を確認できる独立した操作、状態、入力欄または見出し。 | — |
| `js.admin.avatars.all_providers` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.column.in_use` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.column.sender` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.more_events` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.more_senders` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.not_attempted` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.provider` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.state.canceled` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.state.canceling` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.state.due` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.state.full` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.status.error` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.status.found` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.status.missing` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.status.pending` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.status.skipped` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.avatars.status.unchecked` | 表示する対象と役割が特定できる独立した操作、状態、指標、フィルターまたは見出し。 | — |
| `js.admin.contacts.event.backfill_forced` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.contacts.event.backfill_started` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.contacts.event.contact_deleted` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.contacts.event.manual_contact_added` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.contacts.event.observed_contact_added` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.contacts.event.observed_contacts_deleted` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.contacts.state.error` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.contacts.state.running` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.never` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.state.idle` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.system_event` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.unknown_sender` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.unknown_user` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |
| `js.admin.verify.verifying` | JS更新時の表示対象と役割が明確な独立したイベント名または状態。 | — |

## 検証と残る確認

Node.jsによる独立照合で、P6元候補620キー、英日辞書・進捗、P7-A1〜A10固定対象との重複、分類・グループ・バッチの完全性、確定訳参照の原文・訳文・状態・SHA-256、関連キー、JSON重複キー、MD集計を確認した。正規進捗スクリプトのvalidate／reportも実施した。関連キーや確定訳は用途に応じた参照であり、後続の翻訳判断を確定するものではない。Go製品テスト、JS製品統合テスト、Dockerビルド、ブラウザー・実機確認は実施していない。

## P7-A11-1 最終翻訳・進捗確定

翻訳開始前 `77aa77b0fdecdffee867c701b712d6cb7d34569e`、対象調査 `585d4581b58866a393002ba0539cc7407fbf0163`、初回翻訳 `5b2345cbf2f979f3451b20eb16178824a1971b7b`、最終翻訳 `ebbcf0d9be1269f949f16408c8f38ba79a58a6ee`。ChatGPT最終独立監査PASS、追加修正要求0、ユーザー最終承認済み。

固定104キー／101グループを正規進捗スクリプトでreviewedに登録し、英語原文・最終日本語訳のSHA-256を照合。intentional_english・context_neededは各0。翻訳開始前からの累積辞書差分104キー、対象外差分0。初回翻訳からの変更27キー／26グループ、維持77キー／75グループ。維持率はキー単位74.04%、グループ単位74.26%。変更由来はユーザー直接提案4キー／4グループ、ユーザー指摘に基づくChatGPT提案3／3、ChatGPT独立レビュー20／19、Codex独立翻訳再レビュー0／0。G256 Peopleはユーザー指摘後に用途を照合し「ユーザー管理」を維持し、変更件数に含めない。

| ID | 英語原文 | 初回訳 | 最終訳 | 変更由来・理由 |
| --- | --- | --- | --- | --- |
| G001 | Management account | 管理用アカウント | 管理者アカウント | ChatGPT独立レビュー：管理者本人のアカウント |
| G099 | Actor | 操作主体 | 操作者 | ユーザー指摘に基づくChatGPT提案：履歴の列名 |
| G226 | Last import | 前回のインポート件数 | 最新のインポート件数 | ChatGPT独立レビュー：同期の直近インポート件数 |
| G227 | Latest error | 直近のエラー | 最新のエラー | ChatGPT独立レビュー：診断の最新エラー |
| G253 | Avatar checks | プロフィール画像の確認 | プロフィール画像のチェック | ChatGPT独立レビュー：プロフィール画像の診断名称 |
| G306 | Needs attention | 要確認 | 要対応 | ChatGPT独立レビュー：管理画面の要対応事項 |
| G307 | Latest administrative changes | 最近の管理操作 | 最新の管理操作履歴 | ChatGPT独立レビュー：管理操作の記録・履歴 |
| G308 | Owner setup needs local repair | 所有者の設定にはローカルでの復旧が必要です | 管理者の初期設定にはローカルでの復旧が必要です | ユーザー指摘に基づくChatGPT提案：管理専用IDの初期設定 |
| G309 | Gofer - Create Management Owner | Gofer - 管理用の所有者を作成 | Gofer - 管理者の作成 | ユーザー直接提案：初回セットアップで作成する管理専用ID |
| G310 | Management owner profile ready | 管理用の所有者情報の準備ができました | 管理者情報の準備ができました | ユーザー直接提案：管理専用IDの情報 |
| G311 | Save management owner and continue | 管理用の所有者情報を保存して続行 | 管理者情報を保存して続行 | ユーザー直接提案：管理専用IDの情報保存 |
| G312 | Create the management owner | 管理用の所有者を作成 | 管理者の作成 | ユーザー直接提案：管理専用IDの作成見出し |
| G319 | Domain brand fallback | 代替（ドメインブランド） | ドメインブランドによる代替 | ChatGPT独立レビュー：アバターの代替ソース |
| G321 | Website icon fallback | 代替（Webサイトのアイコン） | Webサイトのアイコンによる代替 | ChatGPT独立レビュー：アバターの代替ソース |
| G322 | Primary hash lookup | 優先（ハッシュ検索） | 優先ハッシュ検索 | ChatGPT独立レビュー：アバターの優先検索 |
| G323 | Open hash fallback | 代替（オープンなハッシュ検索） | オープンなハッシュ検索による代替 | ChatGPT独立レビュー：アバターの代替検索 |
| G345 | Raw JSON | JSONデータ | 未加工のJSONデータ | ChatGPT独立レビュー：診断の未加工データ |
| G346 | Require password change | パスワードの変更を必須にする | パスワードの変更を要求 | ChatGPT独立レビュー：他ユーザーへのパスワード変更要求 |
| G360 | Save retention | 保存期間を保存 | 保存 | ユーザー指摘に基づくChatGPT提案：保存期間設定の共通操作名 |
| G361 | Security activity settings | セキュリティ履歴の設定 | セキュリティの履歴設定 | ChatGPT独立レビュー：セキュリティ履歴の設定 |
| G400 | Idle | 待機中 | 停止中 | ChatGPT独立レビュー：稼働していない診断処理。サーバーとJSを統一 |
| G510 | Instance policy | 全体のポリシー | システム全体のポリシー | ChatGPT独立レビュー：システム全体の認証方針 |
| G512 | Management administrator | 管理用アカウントの管理者 | 管理者 | ChatGPT独立レビュー：管理コンソールの管理者役割 |
| G513 | Management policy | 管理者のポリシー | 管理者向けポリシー | ChatGPT独立レビュー：管理者向けの認証方針 |
| G516 | Pending | 招待待ち | 招待承認待ち | ChatGPT独立レビュー：登録未完了のユーザー状態 |
| G538 | Verifying… | 確認中… | 本人確認中… | ChatGPT独立レビュー：管理者の追加本人確認 |


## P7-A11-1 後続確認事項

- Management Ownerと通常のAdministratorの機能上の違いを後続説明文で確認する。データ・メールボックスのOwner「所有者」と区別する。
- Peopleは管理ナビ「ユーザー管理」、メール検索・フィルター「送受信者」、外観アイコン「人々」を用途別に維持し、外観アイコンの改善余地は別途検討する。
- 管理者、管理用ユーザー、一般ユーザー、外部メールアカウントを後続バッチでも区別する。
- Idle「停止中」、Waiting「待機中」、キューのPending「実行待ち」を用途別に維持する。
- アバタープロバイダーの役割名をP7-A11-5で照合する。
- 実機表示、画面幅、ARIAラベル、診断状態の切り替えは後続の実機確認へ引き継ぐ。今回はブラウザー・実機確認を実施していない。

## P7-A11-1 確定後の累積進捗

P7-A11固定Aは560キー／538グループ。P7-A11-1確定104キー／101グループ、残り456キー／437グループ、固定A確定率18.57%。初回翻訳維持77、変更27、維持率74.04%。P7-A11全体は未完了で、P7-A11-2以降には着手していない。

全体進捗：untranslated 4,685、translated 116、reviewed 2,832、intentional_english 27、context_needed 0、合計7,660。レビュー確定2,859（37.32%）、翻訳着手2,975（38.84%）。

P7-A全体：元候補2,433、調査済み2,225、固定A確定1,296、累積延期473、調査済み固定A未確定456、未調査208、暫定A対象1,960。暫定確定率66.12%、元候補調査完了率91.45%。累積初回翻訳維持1,059、変更237、維持率81.71%。P7-A11-1以外の固定Aは未確定であり、P7-A12は未調査。詳細と後続確認は [P7-A11対象調査](P7A11_SCOPE.md) を参照する。

## P7-A11-2 最終翻訳・進捗確定

翻訳開始前 `a81a35ec2dbaa29a4cd57ac121240e89147b0f7f`、初回翻訳 `062f4daefde51eda5c00a578d695ffd4a539328d`、最終翻訳 `ad75901932cc9f9cad92474a33cdcd8e648b85e0`。ChatGPT最終独立監査PASS、追加修正要求0、ユーザー最終承認済み。

固定127キー／122グループを正規進捗スクリプトでreviewedに登録し、英語原文・最終日本語訳のSHA-256を照合。intentional_english・context_neededは各0。翻訳開始前からの累積辞書差分127キー、対象外差分0。初回翻訳からの変更12キー／12グループ、維持115キー／110グループ。維持率はキー単位90.55%、グループ単位90.16%。変更由来はユーザー直接提案0、ユーザー指摘に基づくChatGPT提案0、ChatGPT独立レビュー12キー／12グループ、Codex独立翻訳再レビュー0。G507の候補「登録待ち」はCodexが初回翻訳報告で提示し、ChatGPTが独立検証して採用した。変更由来の集計はChatGPT独立レビューとする。

| ID | 英語原文 | 初回訳 | 最終訳 | 変更由来・理由 |
| --- | --- | --- | --- | --- |
| G419 | Allowed servers | 許可サーバー | サーバー許可リスト | ChatGPT独立レビュー：メール接続制限の適用状態 |
| G423 | Mail sync off | メールの同期はオフ | メール同期無効 | ChatGPT独立レビュー：メール同期の設定状態 |
| G430 | Never used | 利用履歴なし | 未使用 | ChatGPT独立レビュー：最終利用日時のない状態 |
| G440 | Linked sign-in accounts | 関連付けたサインインアカウント | 関連付け済みのサインインID | ChatGPT独立レビュー：外部サインインIDとメールアカウントを区別 |
| G448 | Signed in | サインイン中 | 有効なセッション数 | ChatGPT独立レビュー：有効なセッションの件数 |
| G456 | Remove two-factor requirement | 2段階認証の必須条件を解除 | 2段階認証の必須設定を解除 | ChatGPT独立レビュー：必須要件の解除と認証情報の削除を区別 |
| G464 | Changed | 変更したユーザー | 変更済みのユーザー | ChatGPT独立レビュー：一括操作の実行後 |
| G473 | Too many people | ユーザー数が上限を超えています | 一括操作の人数上限を超えています | ChatGPT独立レビュー：一括操作の人数制限 |
| G474 | Will change | 変更するユーザー | 変更対象のユーザー | ChatGPT独立レビュー：一括操作の実行前 |
| G489 | Still to set up two-factor | 2段階認証が未設定 | 2段階認証の設定待ち | ChatGPT独立レビュー：必須の認証設定が未完了 |
| G493 | Application identity and invitation state | ユーザーアカウントと招待の状態 | サインインIDと招待の状態 | ChatGPT独立レビュー：GoferサインインIDと招待状態 |
| G507 | Pending | 招待承認待ち | 登録待ち | ChatGPT独立レビュー：登録状態と招待トークンの状態を区別 |


## P7-A11-2 確定後の累積進捗

P7-A11固定Aは560キー／538グループ。A11-1・A11-2確定231キー／223グループ、残り329キー／315グループ、固定A確定率41.25%。初回維持192キー／185グループ、変更39キー／38グループ、維持率はキー単位83.12%、グループ単位82.96%。P7-A11全体は未完了で、A11-3以降には着手していない。

全体進捗：untranslated 4,558、translated 116、reviewed 2,959、intentional_english 27、context_needed 0、合計7,660。レビュー確定2,986（38.98%）、翻訳着手3,102（40.50%）。

P7-A全体：元候補2,433、調査済み2,225、固定A確定1,423、累積延期473、調査済み固定A未確定329、未調査208、暫定A対象1,960。暫定確定率72.60%、元候補調査完了率91.45%。累積初回翻訳維持1,174、変更249、維持率82.50%。

## P7-A11-2 後続確認事項

- G516 `admin.value.pending` はreviewedの「招待承認待ち」を維持。A11-2確定後の独立した個別修正工程で、承認済みの「登録待ち」に変更し、reviewed状態と原文SHA-256を維持して正規スクリプトで訳文ハッシュを更新する。用語集の移行状態を解消し、本資料に修正履歴を追記する。G516はA11-1初回から既に変更済みのため、その維持数・変更数・維持率は変わらない。今回の工程では実施しない。
- A11-3ではユーザー登録状態と招待トークン状態、管理者・一般ユーザー・外部サインインID・メールアカウント、認証要件の解除と認証情報の削除を区別する。
- 2段階認証、2要素認証、多要素認証の技術的意味を確認する。ユーザーID入力は識別であり認証要素ではない。利用者確認を伴うパスキーは1段階で2要素認証を成立させ得る。パスキーだけで要件を満たす方針と追加TOTP入力を求める方針を区別し、認証方式と認証段階数を混同しない。
- 既存確定訳の改善が必要な場合は別途ユーザー承認を得る。
- ユーザー・グループ一覧の表示幅、一括操作の確認・結果、セッション無効化の確認、登録・招待状態の組合せ、アクセシブル名、認証設定と実際のサインインフローは後続実機確認に引き継ぐ。今回はブラウザー・実機確認を実施していない。

## P7-A11 G516 登録状態の個別修正

P7-A11-1 G516 `admin.value.pending` の原文 Pending を、既存確定訳「招待承認待ち」から「登録待ち」へ個別修正した。ユーザーの登録状態は招待トークンの有効性と独立し、未発行・有効・期限切れ・失効を含み得る。P7-A11-2の初回翻訳報告でCodexが改善候補を提示し、ChatGPTが実装を独立照合して採用、ユーザーがレビュー時に承認した。P7-A11-2後続確認事項の個別修正を今回完了した。

reviewed状態と原文SHA-256 `331551b0de4157c9abc7b72b61b96a2a928fd6db3cdf029c1fc44b08ad633aa6` を維持。訳文SHA-256は `95bc0013d49b9c6ee1ad9596966d7ee4221c591415b10aea9221eb947b420ba4` から `c77350d76b44e54d6fdb70de1119a6d222196e11c6d6e2ed011dc2a64e9baf35` に正規進捗スクリプトで更新した。P7-A11-2 G507 `admin.users.stat.pending` と訳文・原文ハッシュ・訳文ハッシュはいずれも一致し、G507の進捗は不変。正本用語集のPending移行状態を解消し、処理キューの「実行待ち」は維持した。

既存reviewedキーの独立した訳文改善であり、新規確定数に加算しない。G516はA11-1の初回翻訳から既に変更済みのため、初回翻訳維持数・変更数・維持率および当時の変更由来別実績は変化しない。全体進捗はuntranslated 4,558、translated 116、reviewed 2,959、intentional_english 27、context_needed 0、合計7,660。レビュー確定2,986（38.98%）、翻訳着手3,102（40.50%）。

P7-A11は固定A 560キー／538グループ、確定231／223、残り329／315、確定率41.25%。初回維持192キー／185グループ、変更39／38、維持率83.12%／82.96%。P7-Aは固定A確定1,423、暫定A 1,960、確定率72.60%、初回維持1,174、変更249、維持率82.50%。

後続のP7-A11-3では、ユーザー登録状態と招待トークンの状態、管理者・一般ユーザー・外部サインインID・メールアカウントを区別する。認証段階と認証要素、パスキーと追加TOTPの要件も確認する。画面幅・アクセシブル名・実際の認証フローは後続実機確認に引き継ぎ、今回は実施していない。

## P7-A11-3 最終確定・進捗

ChatGPT独立監査PASS後、ユーザー最終承認を得て固定104キー／104グループを確定した。正規進捗スクリプトでreviewed 103キー、intentional_english 1キーを登録。G057 `admin.audit.system` はGofer製品名であり、管理者操作履歴におけるシステム主体を表す固有名称のため英語を維持した。原文・最終訳文のSHA-256全208件が一致し、対象外進捗・メタデータは不変。validate/reportは成功。

初回翻訳維持76キー／76グループ、変更28キー／28グループ、維持率73.08%。変更由来はユーザー直接9、ユーザー指摘に基づくChatGPT提案2、ChatGPT独立17、Codex独立0。

| グループ | 後続修正候補・確認 |
|---|---|
| G057 | `admin.audit.system` は今回intentional_englishとして確定。 |
| G489 | 「2段階認証の設定待ち」の既存確定訳との用語整合を後続確認する。 |
| G105 | 認証要件の共通列。現行訳「2段階認証」を一律に変更せず、個別認証要件と全体認証要件の実装用途に基づき後続レビューする。 |
| `admin.audit.verify` | translated。現行訳「管理操作の履歴を表示するには、パスキーまたは認証アプリで本人確認してください。確認後10分間表示できます。」の「管理操作の履歴」を「管理者操作履歴」に調整する候補として通常の後続レビューで扱う。 |
| 既存確定訳 | 本工程で見つかった個別修正候補は記録に留め、個別修正を行わない。 |
| ページ表記 | 既存確定訳の横断的修正は最終段階まで延期する。 |

後続実機確認事項として、認証フロー、画面幅と折り返し、招待・登録状態の組合せ、アクセシブル名を確認する。今回ブラウザー実機確認はしていない。

### 累積集計（P7-A11-3確定後）

- 全体：untranslated 4,454、translated 116、reviewed 3,062、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,090／40.34%、翻訳着手3,206／41.85%。
- P7-A11：確定335キー／327グループ、残り225キー／211グループ、固定A確定率59.82%。初回維持268キー／261グループ、変更67キー／66グループ、維持率80.00%／79.82%。
- P7-A：固定A確定1,527キー、暫定A対象1,960キー、暫定確定率77.91%。初回維持1,250、変更277、維持率81.86%。

### 変更した28グループの履歴・理由・由来

| 由来 | ID | 英語原文 | 初回訳 | 最終訳 | 変更理由 |
|---|---|---|---|---|---|
| ユーザー直接提案 | G016 | Administration | 管理操作 | 管理者操作 | 一般ユーザーの操作と区別された管理者向け機能を明示 |
| ユーザー直接提案 | G053 | Administrative changes | 管理操作履歴 | 管理者操作履歴 | 管理者向け操作履歴として名称を統一 |
| ユーザー直接提案 | G056 | Administration record settings | 管理操作履歴の設定 | 管理者操作履歴の設定 | 履歴名称との整合性 |
| ユーザー直接提案 | G174 | Issue and show token | トークンを発行して表示 | 招待トークンを発行して表示 | 発行するトークンの種類を明示 |
| ユーザー直接提案 | G180 | Rotate and show token | トークンを再発行して表示 | 招待トークンを再発行して表示 | 再発行するトークンの種類を明示 |
| ユーザー直接提案 | G230 | Sign in to Admin | 管理画面にサインイン | 管理者ページにサインイン | 管理者専用のサインイン先を明示 |
| ユーザー直接提案 | G231 | Sign in to Gofer Admin | Gofer管理画面にサインイン | Gofer管理者ページにサインイン | 管理者専用ページの名称を明示 |
| ユーザー直接提案 | G232 | Use webmail sign-in | 一般ユーザーのサインイン画面へ | 一般ユーザーのサインインページへ | 独立したWebページへの移動を明示 |
| ユーザー直接提案 | G237 | Gofer Admin - Verify | Gofer管理画面 - 本人確認 | Gofer管理者ページ - 本人確認 | 管理者専用認証ページの名称を統一 |
| ユーザー指摘に基づくChatGPT提案 | G229 | Gofer Admin - Sign In | Gofer管理画面 - サインイン | Gofer管理者ページ - サインイン | ユーザー提案の管理者専用ページ表記と整合 |
| ユーザー指摘に基づくChatGPT提案 | G520 | Go to administrator sign-in | 管理者のサインイン画面へ | 管理者のサインインページへ | サインイン先のページ表記を統一 |
| ChatGPT独立レビュー | G011 | Filter administrator security activity | 管理者のセキュリティ履歴を絞り込む | 管理者のセキュリティの履歴を絞り込む | 既存確定訳「セキュリティの履歴」と整合 |
| ChatGPT独立レビュー | G012 | next security activity page | セキュリティ履歴の次のページ | セキュリティの履歴の次のページ | 既存確定訳と整合 |
| ChatGPT独立レビュー | G013 | previous security activity page | セキュリティ履歴の前のページ | セキュリティの履歴の前のページ | 既存確定訳と整合 |
| ChatGPT独立レビュー | G018 | Instance security activity events | システムのセキュリティ履歴 | システムのセキュリティの履歴 | 既存確定訳と整合 |
| ChatGPT独立レビュー | G054 | Newest changes | 最新の変更 | 最新の履歴 | 変更操作ではなく履歴のページ移動を示す |
| ChatGPT独立レビュー | G055 | Older changes | 過去の変更 | 過去の履歴 | 変更操作ではなく履歴のページ移動を示す |
| ChatGPT独立レビュー | G143 | Retry permanent deletion | 完全削除を再試行 | 完全な削除を再試行 | 完全削除の再試行を自然な日本語で表現 |
| ChatGPT独立レビュー | G177 | Invite as | 招待する役割 | 招待時の役割 | 招待時に指定する役割であることを明確化 |
| ChatGPT独立レビュー | G183 | I saved the invitation | 招待を保存しました | 招待情報を保存しました | 実際に保存する対象を明示 |
| ChatGPT独立レビュー | G240 | Verify and sign in | 確認してサインイン | 本人確認してサインイン | 認証コードによる本人確認を明示 |
| ChatGPT独立レビュー | G348 | Password-reset token created | パスワード再設定トークンを作成しました | パスワード再設定トークンを発行しました | 利用者へ渡すトークンの発行結果として表現 |
| ChatGPT独立レビュー | G354 | Sign-in reset token created | サインイン再設定トークンを作成しました | サインイン再設定トークンを発行しました | 利用者へ渡すトークンの発行結果として表現 |
| ChatGPT独立レビュー | G358 | Create reset token | 再設定トークンを作成 | 再設定トークンを発行 | トークン取得操作の用語を統一 |
| ChatGPT独立レビュー | G391 | Two-factor sign-in | 2段階認証でのサインイン | サインイン時の2段階認証 | サインイン時の認証要件を設定する見出しとして自然な表現 |
| ChatGPT独立レビュー | G394 | Required of | 必須の対象 | 必須設定の対象 | 認証の必須設定が適用される対象を明示 |
| ChatGPT独立レビュー | G522 | Recent administrator verification required | 管理者の本人確認が必要です | 管理者の本人確認が改めて必要です | 最近の本人確認を再度要求する状態を明示 |
| ChatGPT独立レビュー | G524 | Verify administrator session | 管理者セッションの本人確認 | 管理者の本人確認 | セッションを使用する管理者本人の確認という操作目的を明示 |

変更由来別集計：ユーザー直接提案9キー／9グループ、ユーザー指摘に基づくChatGPT提案2／2、ChatGPT独立レビュー17／17、Codex独立翻訳再レビュー0／0、合計28／28。承認済み28キー以外の追加変更はない。

### 監査指摘による後続レビュー候補

現行状態を維持し、今回は候補の記録のみとする。

| キー | 状態 | 現行訳 | 改善候補 | 理由 |
|---|---|---|---|---|
| `admin.overview.recent` | reviewed | 最新の管理操作履歴 | 最新の管理者操作履歴 | 管理者操作関連用語との整合。 |
| `admin.user.changes` | reviewed | このユーザーへの管理操作 | このユーザーへの管理者操作 | 管理者操作関連用語との整合。 |
| `admin.user.changes_made` | reviewed | このユーザーによる管理操作 | このユーザーによる管理者操作 | 管理者操作関連用語との整合。 |
| `admin.users.bulk.action.clear-mfa` | reviewed | 2段階認証の必須設定を解除 | 2要素認証の必須設定を解除 | パスキー単独を許可し得る個別認証要件を正確に表す候補。 |
| `admin.users.bulk.action.require-mfa` | reviewed | 2段階認証を必須にする | 2要素認証を必須にする | パスキー単独を許可し得る個別認証要件を正確に表す候補。 |
| `admin.audit.verify` | translated | 管理操作の履歴を表示するには、パスキーまたは認証アプリで本人確認してください。確認後10分間表示できます。 | 「管理操作の履歴」を「管理者操作履歴」に調整する候補 | translated状態のため通常の後続レビューで扱う。 |

G105 `admin.col.mfa` は現行訳「2段階認証」。個別認証要件とシステム全体の認証要件の双方を扱う共通列であり、管理者専用認証ページではない。一律に「2要素認証」へ変更せず、実装用途に基づく後続レビューが必要。G489 `admin.users.filter.mfa_setup` も複数の認証要件を扱うため、後続確認する。

## P7-A11-3後の限定5キー修正・7キー調査確定

固定7キーの実装用途をCodexが調査し推奨訳を提示、ChatGPTが独立に実装を確認し、ユーザーが5キーの修正とG105・G489の現行訳維持を最終承認した。下記の過去の後続候補5キーは今回対応済み。既存の候補表・各工程の確定履歴は当時の記録として保持する。

| ID・キー | 原文 | 旧確定訳 | 新確定訳 | 変更理由 |
|---|---|---|---|---|
| G307 `admin.overview.recent` | Latest administrative changes | 最新の管理操作履歴 | 最新の管理者操作履歴 | 管理者操作履歴の最新記録。G016・G053・G056との整合。 |
| G413 `admin.user.changes` | Changes made to them | このユーザーへの管理操作 | このユーザーへの管理者操作 | 対象ユーザーIDによる管理者操作履歴。 |
| G414 `admin.user.changes_made` | Changes they made | このユーザーによる管理操作 | このユーザーによる管理者操作 | 操作主体IDによる履歴で、管理者の場合に表示。 |
| G456 `admin.users.bulk.action.clear-mfa` | Remove two-factor requirement | 2段階認証の必須設定を解除 | 2要素認証の必須設定を解除 | 個別認証要件の解除。登録済み認証情報は削除せず全体要件は残り得る。 |
| G460 `admin.users.bulk.action.require-mfa` | Require two-factor | 2段階認証を必須にする | 2要素認証を必須にする | 個別要件の一括設定はパスキー単独を認める既定値を使用し、G238・G241と整合。 |

管理者操作履歴の閲覧にはActivityRead権限が必要で、主体には管理者・CLIオペレーター・Gofer自身のシステム処理が含まれ得る。一括操作は個別操作と同じSetMFARequirementを使用する。

G105 `admin.col.mfa`「2段階認証」は一覧と個別ページの共通項目で、個別・管理者・全体要件と任意状態を表示する。G489 `admin.users.filter.mfa_setup`「2段階認証の設定待ち」は有効かつ削除処理中でなく、必須要件を満たす認証情報が未登録の人を抽出する。有効なTOTPまたは条件付きで許可されたパスキーを考慮し、認証アプリ未設定者だけには限定されない。両者は調査済み・現行訳維持承認済みであり、未判断の候補ではない。今後の認証関連説明文・周辺文言・実機確認でより適切な包括表現が見つかれば再検討する。

5キーはreviewedと原文SHA-256を維持し、正規進捗スクリプトで訳文SHA-256のみを更新した。G105・G489および対象外進捗・メタデータは不変。7キーの原文・訳文ハッシュ全14件一致。全体進捗はuntranslated 4,454、translated 116、reviewed 3,062、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,090／40.34%、翻訳着手3,206／41.85%。P7-A11固定A確定335／560、59.82%。P7-A暫定確定率77.91%。

初回翻訳コミットはP7-A11-1 `5b2345cbf2f979f3451b20eb16178824a1971b7b`、P7-A11-2 `062f4daefde51eda5c00a578d695ffd4a539328d`。G307・G456は初回訳との不一致が継続し、G413・G414・G460は一致から不一致になった。過去の確定時点の維持率・変更数・変更由来は変更しない。

| P7-A11累積指標 | 確定時点 | 限定修正後の現行辞書基準 |
|---|---:|---:|
| 確定キー数 | 335 | 335 |
| 初回維持キー／変更キー | 268／67 | 265／70 |
| キー単位維持率 | 80.00% | 79.10% |
| 初回維持グループ／変更グループ | 261／66 | 258／69 |
| グループ単位維持率 | 79.82% | 78.90% |

P7-Aの歴史的累積実績は確定1,527、初回維持1,250、変更277、維持率81.86%のまま。今回の修正は新規確定に加算しない。`admin.audit.verify` はtranslatedのまま通常の後続レビューへ引き継ぐ。ページ表記の横断修正は最終段階まで延期する。実機確認は未実施。

## P7-A11-4 メールセキュリティの最終確定

固定58キー／58グループを最終確定した。初回翻訳 `9e76dd440751537f736d9b304ee2e8c0296e076c`、最終翻訳 `eecedeb487536e9712e0631cbae126f23052cdad`。ユーザー最終承認済み、ChatGPTによるGitHub上の実差分監査PASS。Codex独立翻訳再レビューは58キー／58グループを対象とし、追加修正は0件。初回からの変更は5キー／5グループ、維持は53キー／53グループ（ともに91.38%）。

| ID | 英語原文 | 初回訳 | 最終訳 | 由来・変更理由 |
|---|---|---|---|---|
| G030 | Don't apply the lists | 許可リストを適用しない | 許可リストから除外 | ユーザー直接提案。一般ユーザーを適用対象から外す操作を簡潔に表現。 |
| G330 | Limit to chosen people | 選択したユーザーに限定 | 選択したユーザーのみ許可 | ユーザー直接提案。全一般ユーザーへの許可と対にする。 |
| G029 | Mailbox address domains | メールボックスのアドレスのドメイン | メールアドレスのドメイン | ChatGPT独立レビュー。簡潔にし、同一概念のG368と揃える。 |
| G026 | Allowed | 許可中 | 許可 | ChatGPT独立レビュー。設定状態を表し「拒否」と対にする。 |
| G383 | Private discovery or mail target | 自動検出またはメールのプライベート接続先 | 自動検出・メール接続のプライベート接続先 | ChatGPT独立レビュー。自動検出とメール接続の双方を自然に示す。 |

正規進捗スクリプトで58キーをreviewedに登録し、原文・訳文SHA-256全116件が現行辞書と一致。intentional_english・context_neededは各0。対象外の進捗・ハッシュ・理由・メタデータ、日本語辞書および対象外ファイルは不変。JSON・重複キー・空訳・キー集合・プレースホルダー、validate／report、両worktreeの差分チェックを確認した。実機確認は未実施。

| P7-A11累積指標 | 歴史的確定時点基準 | 現行辞書基準 |
|---|---:|---:|
| 確定キー数 | 393 | 393 |
| 初回維持／変更キー | 321／72 | 318／75 |
| キー単位維持率 | 81.68% | 80.92% |
| 確定グループ数 | 385 | 385 |
| 初回維持／変更グループ | 314／71 | 311／74 |
| グループ単位維持率 | 81.56% | 80.78% |

P7-A11固定Aは393／560キー（70.18%）確定。P7-A歴史的累積は確定1,585、初回維持1,303、変更282、維持率82.21%。P7-A固定Aの暫定対象1,960キーに対する確定率は1,585／1,960＝80.87%。過去の確定時点の実績と変更由来は遡及変更しない。

全体進捗はuntranslated 4,396、translated 116、reviewed 3,120、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,148（41.10%）、翻訳着手3,264（42.61%）。

後続では、許可リストの適用除外操作が周辺の説明・確認文と合わせて明確か実機確認する。プロキシの利用対象・既定指定・削除後の接続経路やセキュリティ例外の説明・警告・同意文は今回の用語と整合させる。長めのセキュリティ関連ラベルは統合実機確認時に文字切れ、折り返し、スマートフォン幅を確認する。新たな文脈確認待ち・既存確定訳の修正候補はない。次工程P7-A11-5は93キー／79グループであり、今回は未着手。

## P7-A11-5 アバター・連絡先診断の最終確定とレビュー工程の変更

固定93キー／79グループを最終確定。初回翻訳 `606d5128d4c824654a8153c0e9185377e6492b81`、最終翻訳 `d4d21d63a741ea35a7e76915422cf993886ccce2`。ユーザー最終承認済み、ChatGPTによるGitHub上の独立差分監査PASS、最終レビュー追加修正なし。Codexの機能的整合性監査は93キー／79グループを対象とし追加指摘なし。Codex独立翻訳再レビューは試行的に未実施。

| ID | 英語原文 | 初回訳 | 最終訳 | 変更由来・理由 |
|---|---|---|---|---|
| G058 | All outcomes | すべての結果 | すべて | ユーザー直接提案。独立した項目名のあるフィルターを簡潔化。 |
| G059 | All providers | すべてのプロバイダー | すべて | ユーザー直接提案。同上。サーバー描画・JS更新を統一。 |
| G060 | All statuses | すべての状態 | すべて | ユーザー直接提案。独立した項目名のあるフィルターを簡潔化。 |
| G113 | Backfill selected account | 選択したユーザーの連絡先を再収集 | 選択したユーザーの連絡先を再取得 | ユーザー直接提案。Gofer一般ユーザーを対象とするBackfillの訳語を統一。 |
| G116 | Backfill requested | 連絡先の再収集を要求 | 連絡先の再取得を要求 | ユーザー直接提案。Backfillの訳語を統一。 |
| G117 | Backfill started | 連絡先の再収集を開始 | 連絡先の再取得を開始 | ユーザー直接提案。Backfillの訳語を統一。 |
| G119 | Contact Sync Queued | 連絡先の同期が実行待ち | 連絡先の同期待ち | ユーザー直接提案。同期履歴のイベント名を簡潔化。 |
| G129 | Force instance backfill | 全ユーザーの連絡先を再収集 | 全ユーザーの連絡先を再取得 | ユーザー直接提案。全一般ユーザーを対象とするBackfillの訳語を統一。 |
| G138 | Backfill run | 連絡先の再収集状況 | 連絡先の再取得状況 | ユーザー直接提案。Backfillの訳語を統一。 |
| G076 | Missing avatars | 見つからなかったプロフィール画像 | 未検出のプロフィール画像 | ChatGPT独立レビュー。他の未検出表示と統一。 |
| G093 | Due check | 再チェック対象を確認中 | 定期チェック中 | ChatGPT独立レビュー。定期チェックと全件再チェックを区別。 |
| G139 | Backfilling | 連絡先を再収集中 | 連絡先を再取得中 | ユーザー指摘に基づくChatGPT提案。Backfillの訳語を統一。 |

ユーザー直接提案12キー／9グループ、ChatGPT独立レビュー3キー／2グループ、ユーザー指摘に基づくChatGPT提案2キー／1グループ。承認済み修正17キー／12グループは完全一致。初回維持76キー／67グループ（81.72%／84.81%）、変更17キー／12グループ。正規進捗スクリプトで93キーをreviewedに登録し、原文・訳文SHA-256全186件が一致。intentional_english・context_needed各0、対象外進捗・ハッシュ・理由・メタデータと日本語辞書は不変。静的整合性検証PASS、実機確認未実施。

| P7-A11累積指標 | 歴史的確定時点基準 | 現行辞書基準 |
|---|---:|---:|
| 確定キー数 | 486 | 486 |
| 初回維持／変更キー | 397／89 | 394／92 |
| キー単位維持率 | 81.69% | 81.07% |
| 確定グループ数 | 464 | 464 |
| 初回維持／変更グループ | 381／83 | 378／86 |
| グループ単位維持率 | 82.11% | 81.47% |

P7-A11固定Aは486／560キー（86.79%）確定。P7-A歴史的累積は確定1,678、初回維持1,379、変更299、維持率82.18%。暫定対象1,960キーに対する確定率85.61%。全体進捗はuntranslated 4,303、translated 116、reviewed 3,213、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,241（42.31%）、翻訳着手3,357（43.83%）。過去の確定時点実績・変更由来は遡及変更しない。

試行では独立翻訳再レビューを実施せず、承認済み修正の反映、機能的整合性監査、静的検証、ChatGPT最終レビュー・差分監査を維持し、問題は発見されなかった。ユーザーは作業時間の短縮を体感したが、定量的な時間計測は未実施。独立再レビューで追加改善が見つかった可能性は未検証であり、品質が完全に同等とは断定しない。以上を判断材料とし、ユーザー・ChatGPTの合意によりCodex独立翻訳再レビューを標準工程から廃止した。初回品質確認、実装調査、機能監査、静的検証、ユーザー・ChatGPTレビューと最終承認は維持し、P7-A11-6以降に新手順を適用する。

後続ではフィルターの「すべて」と対象名、定期・全件チェックのサーバー初期描画とJS更新の整合、長い診断ラベルの文字切れ・折り返し・スマートフォン幅を実機確認する。Backfillの後続説明・完了通知・エラー文は「再取得」を継承し、保存済みメールから不足連絡先を作る処理と明確にし、外部プロバイダーの連絡先同期と区別する。新たな文脈確認待ち・既存確定訳の修正候補なし。次工程P7-A11-6は74キー／74グループで、新標準手順を適用する。今回は未着手。

## P7-A11-6 最終確定・P7-A11固定A完了

固定74キー／74グループを最終確定。初回翻訳 `658740bce490ce2aa1202773568608f05f67be94`、最終翻訳 `661e7974e9914832cc878a38a1273dfdae39af0f`。ユーザー最終承認済み、ChatGPTによるGitHub上の独立差分監査PASS。固定対象全体の機能的整合性監査による追加指摘・修正は0件。Codex独立翻訳再レビューは新標準手順に従い未実施であり、P7-A11-5の試行とは異なる、新標準手順の最初の正式適用工程である。

| ID | 英語原文 | 初回訳 | 最終訳 | 変更由来・理由 |
|---|---|---|---|---|
| G219 | Queued mutations | 実行待ちのラベル変更 | ラベル変更の実行待ち | ユーザー直接提案。ラベル変更の待機数。 |
| G220 | Scanned | 走査済み | スキャン済み | ユーザー直接提案。同期で確認されたメール数。 |
| G196 | History cursor | 履歴カーソル | 同期履歴ID | ユーザー指摘に基づくChatGPT提案。Gmail historyIdによる同期位置。 |
| G291 | Oldest pending | 最も長い待機時間 | 未処理操作の最長経過時間 | ユーザー指摘に基づくChatGPT提案。処理中・失敗・結果不明等も含む最古の作成時刻からの経過。 |
| G197 | IMAP rows | IMAPのメール行数 | IMAPのメールレコード数 | ChatGPT独立レビュー。表示行でなくメールレコードを示す。 |
| G198 | Known labels | 既知のラベル数 | 把握済みのラベル数 | ChatGPT独立レビュー。把握済みラベル数。 |
| G209 | Not found | 検出されなかったメール | 見つからなかったメール | ChatGPT独立レビュー。直近同期で未検出のメール。 |
| G210 | Not found remotely | 接続先で未検出 | 接続先で見つからなかったメール | ChatGPT独立レビュー。接続先で未検出のメールを明示。 |
| G279 | SMTP ambiguous | SMTPの結果不明 | SMTP処理の結果不明 | ChatGPT独立レビュー。SMTP処理の結果不明を明示。 |
| G298 | Messages in no folder pruned | 削除されたフォルダーに属さないメール | フォルダー未所属メールの削除数 | ChatGPT独立レビュー。フォルダーではなく未所属メール自体の削除数を明示。 |

G221「スキップ数」は、識別子不足以外のスキップも含む実際の集計に合わせて初回訳を維持し、変更実績には加算しない。ユーザー直接提案2、ユーザー指摘に基づくChatGPT提案2、ChatGPT独立レビュー6キー。初回変更10キー／10グループ、維持64キー／64グループ（ともに86.49%）。正規進捗スクリプトで74キーをreviewedに登録し、原文・訳文SHA-256全148件が一致。intentional_english・context_needed各0。対象外進捗・ハッシュ・理由・メタデータ、日本語辞書・翻訳ガイドラインは不変。静的整合性検証PASS、実機確認未実施。

| 工程 | 確定キー | 確定グループ |
|---|---:|---:|
| P7-A11-1 | 104 | 101 |
| P7-A11-2 | 127 | 122 |
| P7-A11-3 | 104 | 104 |
| P7-A11-4 | 58 | 58 |
| P7-A11-5 | 93 | 79 |
| P7-A11-6 | 74 | 74 |
| 合計 | 560 | 538 |

| P7-A11累積指標 | 歴史的確定時点基準 | 現行辞書基準 |
|---|---:|---:|
| 確定キー | 560 | 560 |
| 初回維持／変更キー | 461／99 | 458／102 |
| キー単位維持率 | 82.32% | 81.79% |
| 確定グループ | 538 | 538 |
| 初回維持／変更グループ | 445／93 | 442／96 |
| グループ単位維持率 | 82.71% | 82.16% |

P7-A11固定Aの560キー／538グループはすべて確定、560／560キー（100%）。これはB・C等の延期対象や管理画面全体の日本語化完了を意味しない。限定5キー修正前後の歴史的確定時点基準と現行辞書基準を区別し、過去の実績・変更由来は遡及変更しない。

P7-A歴史的累積は確定1,752、初回維持1,443、変更309、維持率82.36%。暫定固定対象1,960キーに対する確定率89.39%。1,960は現時点の暫定対象数であり、後続調査で変動し得る。全体進捗はuntranslated 4,229、translated 116、reviewed 3,287、intentional_english 28、context_needed 0、合計7,660。レビュー確定3,315（43.28%）、翻訳着手3,431（44.79%）。

### P7-A完了後の中間統合検証・実機確認方針

ユーザーの意向により、P7-A全体の固定A対象完了後、後続翻訳工程に移る前に中間統合検証・実機確認を行う。予定項目は辞書全体・確定進捗と原文訳文ハッシュの静的整合性、Goテスト、JS統合テスト、既存 `ci/ja-build` と手動Workflowによる統合ビルド、GHCRへのDockerイメージ公開、Portainerでのユーザー環境更新・動作確認、PC・スマートフォンの日本語UI表示、文字切れ・折り返し・幅、サーバー初期描画とJS更新の整合、メール操作・同期・送信・外部SMTP・認証・管理機能等の翻訳起因の機能回帰、および各工程からの引き継ぎ事項である。

実機で発見した訳文問題は対象キー・表示箇所・原文・現行訳・修正案・理由を整理し、通常の合意・承認後に修正する。訳文で解決できる表示問題と製品実装・CSS等の修正が必要な問題を区別し、翻訳ブランチに実装・CSS修正を混在させない。未翻訳文言が残る前提であり、完全日本語化や上流提出の完了とは扱わない。具体的な統合ビルド・検証計画はP7-A完了時に別途策定する。今回は方針の記録のみで、CI統合、Dockerビルド、実機デプロイは未実施。

### 後続確認

P7-A11-1〜6の既存後続事項を維持する。G291の「未処理操作の最長経過時間」と「○分前」等の組み合わせ、長い診断ラベルの文字切れ・折り返し・スマートフォン幅を実機確認する。Gmail API・Outlook Graph・IMAPの対応状況と後続説明の整合を確認し、Backfillableと連絡先診断のBackfillを区別する。未完了操作、結果不明、保持期間整理の説明文には今回の確定訳を継承する。B・C等へ延期した対象は後続工程で扱う。新たな文脈確認待ち・対象外確定訳の修正候補はない。P7-A12には未着手。
