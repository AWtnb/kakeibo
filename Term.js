/**
 * 指定日時が属する集計期間を取得する
 * 期間は25日から翌月24日までで、名称は終了側の月を使う
 */
const getTerm = (now) => {
  const offset = now.getDate() < TERM_START_DAY ? -1 : 0;
  const start = new Date(
    now.getFullYear(),
    now.getMonth() + offset,
    TERM_START_DAY,
  );
  const end = new Date(
    now.getFullYear(),
    now.getMonth() + offset + 1,
    TERM_START_DAY,
  );
  const msPerDay = 1000 * 60 * 60 * 24;

  return {
    start: start,
    name: `${end.getMonth() + 1}月期`,
    leftDays: Math.floor((end - now) / msPerDay) + 1,
  };
};
