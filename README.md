# README

[clasp](https://github.com/google/clasp) を使用。

## 準備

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
