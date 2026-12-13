export interface CountdownSnapshot {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  launched: boolean;
}

const padTwo = (value: number): string => String(Math.max(0, value)).padStart(2, '0');

export function computeCountdown(targetIso: string, nowMs: number = Date.now()): CountdownSnapshot {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs) || nowMs >= targetMs) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      launched: true,
    };
  }

  const totalSeconds = Math.floor((targetMs - nowMs) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: padTwo(days),
    hours: padTwo(hours),
    minutes: padTwo(minutes),
    seconds: padTwo(seconds),
    launched: false,
  };
}
