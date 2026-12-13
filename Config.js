// 品目
const GENRE = ["食費", "書籍", "娯楽", "日用", "交通", "臨時"];

// 集計期間が切り替わる日（給料日）
const TERM_START_DAY = 25;

/** 家計簿のスプレッドシートを開く */
const openBook = () => {
  const sheetId =
    PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  return SpreadsheetApp.openById(sheetId);
};
