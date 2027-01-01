export interface IstOpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentTimeLabel: string;
}

/**
 * Computes live open/closed status in Indian Standard Time (Asia/Kolkata)
 * based on verified timings: Mon–Sat 10:00 AM – 8:00 PM | Sunday Closed.
 */
export function getIstOpenStatus(now: Date = new Date()): IstOpenStatus {
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const timeFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const currentTimeLabel = `${timeFormatter.format(now)} IST`;

  const isSunday = weekday.toLowerCase().startsWith('sun');
  const isSaturday = weekday.toLowerCase().startsWith('sat');
  const minutesSinceMidnight = hour * 60 + minute;
  const openMinutes = 10 * 60;
  const closeMinutes = 20 * 60;

  if (!isSunday && minutesSinceMidnight >= openMinutes && minutesSinceMidnight < closeMinutes) {
    return {
      isOpen: true,
      label: 'Open Now',
      detail: 'Closes today at 8:00 PM IST',
      currentTimeLabel,
    };
  }

  if (isSunday) {
    return {
      isOpen: false,
      label: 'Closed Today (Sunday)',
      detail: 'Opens Monday at 10:00 AM IST',
      currentTimeLabel,
    };
  }

  if (minutesSinceMidnight < openMinutes) {
    return {
      isOpen: false,
      label: 'Closed Now',
      detail: 'Opens today at 10:00 AM IST',
      currentTimeLabel,
    };
  }

  return {
    isOpen: false,
    label: 'Closed Now',
    detail: isSaturday ? 'Opens Monday at 10:00 AM IST' : 'Opens tomorrow at 10:00 AM IST',
    currentTimeLabel,
  };
}
