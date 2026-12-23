const MINUTE = 60_000;
const MINUTES_PER_DAY = 1440;

export type TimeRemaining = {
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
};

export function getTimeRemaining(
  targetDate: string,
  now: number,
): TimeRemaining {
  const diff = new Date(targetDate).getTime() - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, isPast: true };
  }

  const totalMinutes = Math.ceil(diff / MINUTE);

  return {
    days: Math.floor(totalMinutes / MINUTES_PER_DAY),
    hours: Math.floor((totalMinutes % MINUTES_PER_DAY) / 60),
    minutes: totalMinutes % 60,
    isPast: false,
  };
}

export const pad = (n: number) => String(n).padStart(2, "0");

export function formatDDHHMM({ days, hours, minutes }: TimeRemaining) {
  return `${pad(days)}:${pad(hours)}:${pad(minutes)}`;
}

export function formatTargetDate(targetDate: string) {
  return new Date(targetDate).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function isPast(targetDate: string, now: number) {
  return new Date(targetDate).getTime() <= now;
}
