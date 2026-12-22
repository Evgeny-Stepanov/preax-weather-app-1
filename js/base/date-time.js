export const intlDateLongZeroPaddedFormat = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
  weekday: "long",
  day: "2-digit",
  month: "long",
});

export const intlDateLongNumericFormat = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
  weekday: "long",
  day: "numeric",
  month: "long",
});

export const intlDateShortFormat = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
  weekday: "short",
  day: "2-digit",
  month: "short",
});

export const intlTimeZeroPaddedFormat = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export const intlTimeNumericHourFormat = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
  hour: "numeric",
  minute: "2-digit",
  hourCycle: "h23",
});

export const formatIsoDateTime = (isoDateTime, intlFormat) => {
  const utcOffsetMatch = isoDateTime.match(/([+-])(\d{2}):(\d{2})$/);

  const utcOffsetMinutes =
    (utcOffsetMatch[1] === "-" ? -1 : 1) *
    (Number(utcOffsetMatch[2]) * 60 + Number(utcOffsetMatch[3]));

  const wallTime = new Date(
    Date.parse(isoDateTime) + utcOffsetMinutes * 60_000,
  );

  const formattedWallTime = intlFormat.format(wallTime);

  return formattedWallTime;
};
