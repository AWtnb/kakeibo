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

/** 金額の文字列（四則演算も可）を整数に変換する */
const parsePrice = (text) => {
  const expression = String(text).normalize("NFKC").replace(/[\s,]/g, "");
  if (!/^-?\d+([-+*/]\d+)*$/.test(expression)) {
    throw new Error("金額は数字か計算式のみ入力可能");
  }

  // 先頭の0は8進数と解釈されるため除去する
  // 上の正規表現で数字と演算子のみに限定しているので eval を使える
  const price = Math.round(eval(expression.replace(/\b0+(?=\d)/g, "")));
  if (!Number.isFinite(price)) {
    throw new Error("金額を計算できない");
  }
  return price;
};
