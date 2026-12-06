import { PerformanceItem } from "@/data/performances";

export type DatePrecision = "day" | "month" | "year";

export function getDatePrecision(iso: string): DatePrecision {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "day";
  if (/^\d{4}-\d{2}$/.test(iso)) return "month";
  return "year";
}

/**
 * Returns today's calendar date (YYYY-MM-DD) in Indian Standard Time (Asia/Kolkata).
 */
export function getTodayIST(referenceDate: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(referenceDate); // YYYY-MM-DD
}

/**
 * Determines whether a performance is upcoming in IST (Asia/Kolkata).
 * Prompt §08 Section 09 rules:
 * - An entry that has only a year ("2026") or year-month ("2026-11") is NEVER treated as upcoming.
 * - An event moves from Upcoming to Previous once its endDate (or start date if no endDate)
 *   has passed in IST.
 */
export function isUpcomingPerformance(
  item: PerformanceItem,
  todayIST: string = getTodayIST()
): boolean {
  if (getDatePrecision(item.date) !== "day") {
    return false;
  }
  const compareDate =
    item.endDate && getDatePrecision(item.endDate) === "day"
      ? item.endDate
      : item.date;
  return compareDate >= todayIST;
}

export function splitPerformances(
  items: PerformanceItem[],
  options: { includePlaceholders?: boolean; referenceDate?: Date } = {}
): {
  upcoming: PerformanceItem[];
  previous: PerformanceItem[];
} {
  const { includePlaceholders = false, referenceDate = new Date() } = options;
  const todayIST = getTodayIST(referenceDate);

  const visible = items.filter((item) =>
    includePlaceholders ? true : !item.isPlaceholder
  );

  const upcoming: PerformanceItem[] = [];
  const previous: PerformanceItem[] = [];

  for (const item of visible) {
    if (isUpcomingPerformance(item, todayIST)) {
      upcoming.push(item);
    } else {
      previous.push(item);
    }
  }

  // Upcoming: soonest first
  upcoming.sort((a, b) => a.date.localeCompare(b.date));

  // Previous: most recent year/date first, preserving original file order within same year
  previous.sort((a, b) => {
    const yearA = a.date.slice(0, 4);
    const yearB = b.date.slice(0, 4);
    if (yearA !== yearB) {
      return yearB.localeCompare(yearA);
    }
    const precA = getDatePrecision(a.date);
    const precB = getDatePrecision(b.date);
    if (precA !== "year" && precB !== "year") {
      return b.date.localeCompare(a.date);
    }
    return 0;
  });

  return { upcoming, previous };
}

/**
 * Formats an ISO 8601 date string strictly according to its known precision in en-IN style.
 * Never invents a month or day when only year or year-month is provided.
 */
export function formatPerformanceDate(iso: string): {
  primary: string;
  day?: string;
  monthYear?: string;
  year: string;
  precision: DatePrecision;
} {
  const precision = getDatePrecision(iso);
  const year = iso.slice(0, 4);

  if (precision === "day") {
    const [y, m, d] = iso.split("-").map(Number);
    const utcDate = new Date(Date.UTC(y, m - 1, d));
    const formatted = new Intl.DateTimeFormat("en-IN", {
      timeZone: "UTC",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(utcDate);
    const monthYear = new Intl.DateTimeFormat("en-IN", {
      timeZone: "UTC",
      month: "short",
      year: "numeric",
    }).format(utcDate);
    return {
      primary: formatted,
      day: String(d).padStart(2, "0"),
      monthYear,
      year,
      precision,
    };
  }

  if (precision === "month") {
    const [y, m] = iso.split("-").map(Number);
    const utcDate = new Date(Date.UTC(y, m - 1, 1));
    const formatted = new Intl.DateTimeFormat("en-IN", {
      timeZone: "UTC",
      month: "long",
      year: "numeric",
    }).format(utcDate);
    return {
      primary: formatted,
      year,
      precision,
    };
  }

  return {
    primary: year,
    year,
    precision: "year",
  };
}

/**
 * Generates an .ics calendar data URI for an upcoming full-date performance.
 */
export function buildPerformanceIcsDataUri(item: PerformanceItem): string | null {
  if (getDatePrecision(item.date) !== "day") return null;
  const startCompact = item.date.replace(/-/g, "");
  const endSource =
    item.endDate && getDatePrecision(item.endDate) === "day"
      ? item.endDate
      : item.date;
  const [ey, em, ed] = endSource.split("-").map(Number);
  const nextDay = new Date(Date.UTC(ey, em - 1, ed + 1));
  const endCompact = nextDay.toISOString().slice(0, 10).replace(/-/g, "");

  const locationStr = [item.venue, item.location].filter(Boolean).join(", ");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Brundavana Kalanikethana//Performance Schedule//EN",
    "BEGIN:VEVENT",
    `UID:${item.id}@brundavanakalanikethana.in`,
    `DTSTART;VALUE=DATE:${startCompact}`,
    `DTEND;VALUE=DATE:${endCompact}`,
    `SUMMARY:${item.title} — Brundavana Kalanikethana`,
    locationStr ? `LOCATION:${locationStr}` : "",
    item.description ? `DESCRIPTION:${item.description.replace(/\n/g, " ")}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);

  return `data:text/calendar;charset=utf8,${encodeURIComponent(lines.join("\r\n"))}`;
}
