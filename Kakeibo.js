/** 集計期間ごとの家計簿（1枚目のシートはログ） */
class Kakeibo {
  constructor() {
    this._book = openBook();
    this._logSheet = this._book.getSheets()[0];
    this._term = getTerm(new Date());
    this._summarySheet = this._book.getSheetByName(this._term.name);
    if (!this._summarySheet) {
      throw new Error(`集計シート「${this._term.name}」が用意されていない`);
    }
  }

  /** ログに1件追加して集計シートを更新する */
  add(genre, price, detail) {
    this._logSheet.appendRow([new Date(), genre, price, detail]);
    const totals = this._summarize(this._readRecords()).map((g) => [
      g.name,
      g.total,
    ]);
    this._summarySheet.getRange(2, 1, totals.length, 2).setValues(totals);
    SpreadsheetApp.flush(); // 数式の再計算を反映してから読み出すため
  }

  /** 画面表示用のデータを作成する */
  toDashboard() {
    return {
      termName: this._term.name,
      leftDays: this._term.leftDays,
      used: this._summarySheet.getRange("B20").getValue(),
      left: this._summarySheet.getRange("D21").getValue(),
      genres: this._summarize(this._readRecords()),
    };
  }

  /** 今期のログを読み込む */
  _readRecords() {
    const lastRow = this._logSheet.getLastRow();
    if (lastRow === 0) return [];

    return this._logSheet
      .getRange(1, 1, lastRow, 4)
      .getValues()
      .map(([time, genre, price, detail]) => ({
        time: new Date(time),
        genre,
        price,
        detail,
      }))
      .filter((record) => this._term.start <= record.time);
  }

  /** 品目ごとの合計と内訳（新しい順）を作成する */
  _summarize(records) {
    const timeZone = Session.getScriptTimeZone();

    return GENRE.map((name) => {
      const matched = records.filter((record) => record.genre === name);
      return {
        name: name,
        total: matched.reduce((sum, record) => sum + record.price, 0),
        records: matched.reverse().map((record) => ({
          date: Utilities.formatDate(record.time, timeZone, "M/d"),
          detail: String(record.detail),
          price: record.price,
        })),
      };
    });
  }
}
