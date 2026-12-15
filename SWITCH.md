# ルート切替と戻しの手順

まだ実行しない。所有者の確認後に行う。

## 前提
- 公開URLは `tutzuli.com/` の後ろにパスで伸ばす。サブドメインは増やさない（entryは退避として既存のまま）。
- プレビューは github.io 側のURLで確認する。
- メール（MX/SPF/DKIM）と www、entry には触らない。

## 切替
1. プレビューで表4ページ・月・札・404、スマホ幅、reduced-motion、キーボード到達を確認する。
2. 切替前に現在のDNSレコードを全部控える（値とTTL）。ルートAのTTLを300秒に下げる。
3. GitHub Pages側でカスタムドメイン `tutzuli.com` を登録し、所有確認（TXT）を行う。
4. お名前.com サーバーDNSでルートAだけをGitHub Pages公式の4本へ差し替える。必要ならAAAAも公式値へ。MX/SPF/DKIM/www/entryは変更しない。
5. 証明書が有効になったら Enforce HTTPS をオンにする。
6. 外から https://tutzuli.com/ と /window/ /works/ /archive/ 、entry、メール送受信を確認する。
7. ChatGPT Sites側の旧紐付けが応答し続ける場合は、Sites側の tutzuli.com 接続解除を検討する（entryは残す）。
8. 1〜2日様子を見てTTLを戻す。

## 戻し
- 控えた元のルートA（とTTL）に戻す。案内先は entry.tutzuli.com へ退避する。
- DNSキャッシュがあるため即時復旧とは見なさない。
