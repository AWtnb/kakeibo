// doGet と google.script.run から呼ぶ関数は、GASに認識させるため function で宣言する

/** 入力画面を返す */
function doGet() {
  return HtmlService.createTemplateFromFile("Index")
    .evaluate()
    .setTitle("家計簿")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

/** 今期の集計を返す */
function getDashboard() {
  return new Kakeibo().toDashboard();
}

/** 入力内容を記録して、更新後の集計を返す */
function addRecord(input) {
  if (!GENRE.includes(input.genre)) {
    throw new Error("品目が不正");
  }

  const price = parsePrice(input.price);
  const detail = input.detail.trim() || "（未記入）";
  const kakeibo = new Kakeibo();
  kakeibo.add(input.genre, price, detail);
  return kakeibo.toDashboard();
}

/** HTMLファイルの内容をテンプレートに埋め込む */
const include = (fileName) =>
  HtmlService.createHtmlOutputFromFile(fileName).getContent();

/** 金額の文字列（全角・カンマ可）を整数に変換する */
const parsePrice = (text) => {
  const normalized = String(text).normalize("NFKC").replace(/[\s,]/g, "");
  if (!/^-?\d+$/.test(normalized)) {
    throw new Error("金額は整数のみ入力可能");
  }
  return Number(normalized);
};
