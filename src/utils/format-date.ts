/** "Nov 3rd" */
export const formatMonthDay = (date: string | Date): string => {
  const dateObj = new Date(date);

  const month = dateObj.toLocaleDateString('en-US', { month: 'short' });
  const day = dateObj.getDate();
  const suffix = getOrdinalSuffix(day);

  return `${month} ${day}${suffix}`;
};

/** "Nov 3rd, 2026" */
export const formatDate = (date: string | Date): string =>
  `${formatMonthDay(date)}, ${new Date(date).getFullYear()}`;

const getOrdinalSuffix = (day: number): string => {
  if (day > 3 && day < 21) return 'th';

  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
};

/** 같은 날 쓴 기록을 묶기 위한 키: "2026-11-03" (서울 기준) */
export const toDateKey = (date: string | Date): string =>
  new Date(date).toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });
