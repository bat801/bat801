const dayMonthYear = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const dayMonth = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});

const monthYear = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function parse(value: string) {
  return new Date(`${value}T00:00:00Z`);
}

export function formatDateRange(start: string, end?: string) {
  const from = parse(start);
  if (!end) return dayMonthYear.format(from);

  const to = parse(end);
  const sameMonth =
    from.getUTCFullYear() === to.getUTCFullYear() && from.getUTCMonth() === to.getUTCMonth();

  if (sameMonth) {
    return `${from.getUTCDate()}–${dayMonthYear.format(to)}`;
  }

  if (from.getUTCFullYear() === to.getUTCFullYear()) {
    return `${dayMonth.format(from)} – ${dayMonthYear.format(to)}`;
  }

  return `${monthYear.format(from)} – ${monthYear.format(to)}`;
}
