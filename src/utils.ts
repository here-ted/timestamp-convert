import { startOfDay, endOfDay, format, isValid, parse } from "date-fns";

export interface DateResult {
  title: string;
  value: string;
  subtitle?: string;
}

const TIMESTAMP_REGEX = /^\d{10,13}$/;
const DATE_TIME_DASH_REGEX = /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}$/;
const DATE_DASH_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const DATE_COMPACT_REGEX = /^\d{8}$/;
const DATE_TIME_SLASH_REGEX = /^\d{4}\/\d{2}\/\d{2}\s\d{2}:\d{2}:\d{2}$/;
const DATE_SLASH_REGEX = /^\d{4}\/\d{2}\/\d{2}$/;

export const formatTimestamp = (date: Date): string => {
  return date.getTime().toString();
};

export const formatDate = (date: Date): string => {
  return format(date, "yyyy-MM-dd HH:mm:ss");
};

export const parseInput = (input: string): DateResult[] => {
  const trimmedInput = input.trim();

  if (!trimmedInput) {
    return generateDateResults(new Date());
  }

  // 1. Try to parse as timestamp (digits only, length >= 10)
  // Assuming milliseconds for length 13, seconds for length 10.
  // The example 1768293260000 is 13 digits (ms).
  if (TIMESTAMP_REGEX.test(trimmedInput)) {
    let timestamp = parseInt(trimmedInput, 10);
    // If 10 digits, probably seconds, convert to ms
    if (trimmedInput.length === 10) {
      timestamp *= 1000;
    }
    const date = new Date(timestamp);
    if (isValid(date)) {
      return [
        {
          title: formatDate(date),
          subtitle: trimmedInput,
          value: formatDate(date),
        },
      ];
    }
  }

  // 2. Try to parse as date string
  let date: Date | null = null;
  const now = new Date();

  // Try standard format yyyy-MM-dd HH:mm:ss
  if (DATE_TIME_DASH_REGEX.test(trimmedInput)) {
    date = parse(trimmedInput, "yyyy-MM-dd HH:mm:ss", now);
  }
  // Try yyyy-MM-dd
  else if (DATE_DASH_REGEX.test(trimmedInput)) {
    date = parse(trimmedInput, "yyyy-MM-dd", now);
  }
  // Try yyyyMMdd
  else if (DATE_COMPACT_REGEX.test(trimmedInput)) {
    date = parse(trimmedInput, "yyyyMMdd", now);
  }
  // Try yyyy/MM/dd HH:mm:ss
  else if (DATE_TIME_SLASH_REGEX.test(trimmedInput)) {
    date = parse(trimmedInput, "yyyy/MM/dd HH:mm:ss", now);
  }
  // Try yyyy/MM/dd
  else if (DATE_SLASH_REGEX.test(trimmedInput)) {
    date = parse(trimmedInput, "yyyy/MM/dd", now);
  }

  // Fallback to generic Date parse if simple parse failed but it might be valid
  if (!date || !isValid(date)) {
    const attemptedDate = new Date(trimmedInput);
    if (isValid(attemptedDate)) {
      date = attemptedDate;
    }
  }

  if (date && isValid(date)) {
    return generateDateResults(date);
  }

  return [];
};

const generateDateResults = (date: Date): DateResult[] => {
  const nowTimestamp = formatTimestamp(date);

  // Cache the start and end of day dates to avoid recalculating them
  const startOfDayDate = startOfDay(date);
  const endOfDayDate = endOfDay(date);

  const startTimestamp = formatTimestamp(startOfDayDate);
  const endTimestamp = formatTimestamp(endOfDayDate);

  return [
    {
      title: nowTimestamp,
      subtitle: formatDate(date),
      value: nowTimestamp,
    },
    {
      title: startTimestamp,
      subtitle: formatDate(startOfDayDate),
      value: startTimestamp,
    },
    {
      title: endTimestamp,
      subtitle: formatDate(endOfDayDate),
      value: endTimestamp,
    },
  ];
};
