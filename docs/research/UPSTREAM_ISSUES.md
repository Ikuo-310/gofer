# 上流 Issue 報告台帳

更新日: 2026-12-14

## 管理方針

- 本家 [cristianadrielbraun/gofer](https://github.com/cristianadrielbraun/gofer) に Ikuo-310 が提出した不具合報告を GitHub Issue 番号で管理する。
- 日本語化・実装調査中の問題は [I18N_IMPLEMENTATION_ISSUES.md](I18N_IMPLEMENTATION_ISSUES.md) で引き続き管理する。上流へ報告した場合は必要に応じて相互参照し、既存の記録を移動・削除しない。
- GitHub の Open/Closed、上流の修正、修正版での実機確認は別々に記録する。Closed のみをもって実機確認完了とはしない。
- 未投稿の問題は個別の調査資料で管理し、投稿後に本台帳へ登録する。詳細な再現手順・原因調査は Issue 本文または個別報告書を参照する。
- 修正確認・再報告・再オープン等があった場合は、確認日と対象バージョン、結果を追記する。

## 報告一覧

GitHub の状態は 2026-12-14 確認時点。日付は日本時間。

| Issue | 報告日 | 概要 | 報告版 | GitHub | 上流修正版 | 実機確認 |
| --- | --- | --- | --- | --- | --- | --- |
| [#181](https://github.com/cristianadrielbraun/gofer/issues/181) | 2026-11-30 | 複数行のプレーンテキスト下書きが送信後も残る | v0.26.0 | Closed | v0.27.0 | 下書き残存を再観察・同一原因か未確定 |
| [#182](https://github.com/cristianadrielbraun/gofer/issues/182) | 2026-11-30 | Gmail API での返信が返信側 Gmail Web の元スレッドに入らない | v0.26.0 | Closed | v0.27.0 | Gmail API 直接返信で PASS |
| [#183](https://github.com/cristianadrielbraun/gofer/issues/183) | 2026-11-30 | Gmail Web で破棄した下書きが Gofer に残る | v0.26.0 | Closed | v0.27.0 | 未確認 |
| [#185](https://github.com/cristianadrielbraun/gofer/issues/185) | 2026-11-30 | クエリに未エンコードの空白を含む URL の外部画像が表示されない | v0.26.0 | Closed | v0.27.0 | 未確認 |
| [#219](https://github.com/cristianadrielbraun/gofer/issues/219) | 2026-12-14 | Gmail の非英語メールボックス名で Sent の IMAP IDLE が失敗する | v0.27.0 | Open | 未確認 | 公式版で再現済み・修正待ち |
| [#220](https://github.com/cristianadrielbraun/gofer/issues/220) | 2026-12-14 | 外部 SMTP 返信の送信済みコピーが返信側 Gmail Web の元スレッドから分離する | v0.27.0 | Open | 未確認 | 公式版で再現済み・修正待ち |

## 修正・実機確認の記録

### #181

上流は本文比較で CRLF と LF を同等に扱う修正を行ったと回答。2026-12-14、v0.27.0 日本語化版（c20b87e）で複数行の Gmail API 返信後に Gofer と Gmail Web の双方で下書き残存を確認した。以前の `keeping draft changed during delivery` ログは提示ログに存在しない。保存済み下書きからの送信など元の再現条件との厳密な照合、同一原因かの判定、公式版での再検証は未完了。

### #182

上流は Gmail API の直接送信・下書き保存で返信元の `threadId` を指定する修正を行ったと回答（[修正コミット](https://github.com/cristianadrielbraun/gofer/commit/1e51ac10)）。2026-12-14、v0.27.0 日本語化版で Gmail API 直接返信が Gmail Web の元スレッドに入ることを確認した。下書き残存は #181 関連として別に扱う。外部 SMTP 送信後の Gmail API 送信済み保存ではスレッド分離が残るが、元の Issue の直接送信経路とは別であり、別件 [#220](https://github.com/cristianadrielbraun/gofer/issues/220) として報告済み。

### #183

上流は Gmail Web での下書き破棄により DRAFT と TRASH が併存する場合、TRASH/SPAM のフォルダーを優先するよう修正したと回答。修正版での実機確認は未実施。

### #185

上流は外部画像取得前に URL のクエリ中の空白等をパーセントエンコードし、既存のエスケープを維持する修正を行ったと回答。修正版での実機確認は未実施。

### #219

2026-12-14、公式 v0.27.0 Docker イメージで、同一 Gmail アカウントの表示言語を日本語→英語→日本語と変更し Sent の IDLE が失敗→成功→失敗となることを確認。固定名 `[Gmail]/Sent Mail` の使用と特殊用途属性による名前解決の未適用を調査し、上流へ報告した。実際の IMAP LIST 応答および日本語以外の非英語環境は未確認。

詳細: [v0.27.0-gmail-idle-report.md](v0.27.0-gmail-idle-report.md)

### #220

2026-12-14 12:55 JST、公式 v0.27.0 Docker イメージでの再現結果を上流へ報告した。Cloudflare Email Routing で受信し、SMTP2GO で返信すると、返信側 Gmail Web のみ別スレッドとなる。配送と送信済み保存は成功し、RAW の返信関連ヘッダーも整合する。両保存経路の `messages.insert` に親の `threadId` がないことを静的調査および ChatGPT 独立レビューで確認した。#182 の直接送信とは別経路。修正後の実機確認、実 API 要求・応答、他プロバイダーでの確認は未実施。INBOX 表示は観察事項であり独立した不具合とは断定しない。個人情報保護のためスクリーンショット・RAW 全文は投稿せず、修正版の実機検証への協力を申し出た。

詳細: [v0.27.0-gmail-smtp-thread-report.md](v0.27.0-gmail-smtp-thread-report.md)

## 確認範囲

初版は本家 GitHub の Ikuo-310 投稿 Issue 検索結果5件と各 Issue 本文・コメント、2026-12-14 のユーザー提供実機結果に基づく。上流修正版の記載は既知の v0.27.0 追従・修正情報に基づき、各修正コミットのタグ包含を本台帳作成時に個別再検証したものではない。
