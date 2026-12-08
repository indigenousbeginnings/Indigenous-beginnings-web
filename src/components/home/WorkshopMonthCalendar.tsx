import { parseISO } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";

const PACIFIC = "America/Los_Angeles";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

type Props = {
  /** ISO event dates for upcoming workshops */
  eventDates: string[];
};

function pacificParts(iso: string) {
  const date = parseISO(iso);
  return {
    year: Number(formatInTimeZone(date, PACIFIC, "yyyy")),
    month: Number(formatInTimeZone(date, PACIFIC, "M")), // 1-12
    day: Number(formatInTimeZone(date, PACIFIC, "d")),
  };
}

function buildCells(year: number, month: number) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const startWeekday = first.getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: Array<number | null> = [];

  for (let i = 0; i < startWeekday; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  return cells;
}

export function WorkshopMonthCalendar({ eventDates }: Props) {
  const parsed = eventDates
    .map((iso) => {
      try {
        return pacificParts(iso);
      } catch {
        return null;
      }
    })
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const anchor = parsed[0] ?? (() => {
    const now = new Date();
    return {
      year: Number(formatInTimeZone(now, PACIFIC, "yyyy")),
      month: Number(formatInTimeZone(now, PACIFIC, "M")),
      day: Number(formatInTimeZone(now, PACIFIC, "d")),
    };
  })();

  const activeDays = new Set(
    parsed
      .filter((p) => p.year === anchor.year && p.month === anchor.month)
      .map((p) => p.day),
  );

  const labelDate = new Date(Date.UTC(anchor.year, anchor.month - 1, 1));
  const monthLabel = formatInTimeZone(labelDate, "UTC", "MMMM yyyy");
  const cells = buildCells(anchor.year, anchor.month);

  return (
    <div aria-label={`Workshop calendar for ${monthLabel}`}>
      <p className="font-display text-2xl text-charcoal sm:text-3xl">{monthLabel}</p>
      <p className="mt-1 text-sm text-muted">
        Workshop dates highlighted in forest green and warm cedar.
      </p>

      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
        <div className="grid grid-cols-7 border-b border-line bg-sand/60 text-center text-xs font-semibold uppercase tracking-wide text-moss sm:text-sm">
          {WEEKDAYS.map((day) => (
            <div key={day} className="px-1 py-3">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((day, index) => {
            const active = day != null && activeDays.has(day);
            return (
              <div
                key={`${day ?? "empty"}-${index}`}
                className={`flex min-h-12 items-center justify-center border-b border-r border-line/70 text-sm sm:min-h-14 sm:text-base ${
                  index % 7 === 6 ? "border-r-0" : ""
                }`}
              >
                {day == null ? (
                  <span className="sr-only">Empty</span>
                ) : active ? (
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest text-sm font-semibold text-white ring-2 ring-ochre/80 sm:h-10 sm:w-10"
                    title="Workshop date"
                  >
                    {day}
                  </span>
                ) : (
                  <span className="text-charcoal/80">{day}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
