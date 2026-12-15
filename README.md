# README

Google Apps Script経由で家計簿スプレッドシートに記帳していく個人用家計簿アプリ。


## 準備

[clasp](https://github.com/google/clasp) を使用。

1. Google Apps Scriptを作成してスクリプトIDをコピー
1. `.clasp.json` を作成して以下の内容で保存

    ```json
    {
        "scriptId": "（スクリプトID）"
    }
    ```

1. `clasp pull` を実行
1. テンプレートシートのIDをスクリプトプロパティ `SHEET_ID` として保存


## 開発

1. ファイルを更新したら `clasp push` で Google Apps Script に変更を同期
1. `clasp open-script` でスクリプトエディタを開く
1. ウェブアプリとしてデプロイする

### デプロイ後のコード更新

`デプロイを管理` → 鉛筆アイコンから編集 → `バージョン` を `新バージョン` とすればURLを変更せず内容を更新できる。

### Google サイトへの埋め込み

`script.google.com/macros/.../exec` のデプロイ URL を直に開くと `このアプリケーションは Google Apps Script のユーザーによって作成されたものです` というヘッダが表示される。
機能的には問題ないが、Google サイトに埋め込むことで非表示にできる。
