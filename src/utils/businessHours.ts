export interface SaoPauloTimeParts {
  weekdayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  hours: number;
  minutes: number;
}

export interface LiveBusinessStatus {
  isOpen: boolean;
  label: string;
  shortLabel: string;
  compactLabel: string;
  heroLabel: string;
  currentDayIndex: number;
  nextOpenLabel: string;
}

const OPEN_DAYS = new Set([2, 3, 4, 5, 6]); // Tuesday to Saturday
const OPEN_MINUTE = 9 * 60; // 09:00
const CLOSE_MINUTE = 18 * 60 + 30; // 18:30

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const NEXT_DAY_NAME_PT: Record<number, string> = {
  2: 'Terça',
  3: 'Quarta',
  4: 'Quinta',
  5: 'Sexta',
  6: 'Sábado',
};

const NEXT_DAY_NAME_LOWER_PT: Record<number, string> = {
  2: 'terça',
  3: 'quarta',
  4: 'quinta',
  5: 'sexta',
  6: 'sábado',
};

export function getSaoPauloParts(now: Date = new Date()): SaoPauloTimeParts {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const parsedHour = Number(hourStr);
  const hours = parsedHour === 24 ? 0 : parsedHour;
  const minutes = Number(minuteStr);

  return {
    weekdayIndex: WEEKDAY_MAP[weekdayStr] ?? 1,
    hours,
    minutes,
  };
}

function getNextOpenDayLabel(weekdayIndex: number, totalMinutes: number): string {
  // If today is an open day (Tue–Sat) and before opening time, opens today at 09:00
  if (OPEN_DAYS.has(weekdayIndex) && totalMinutes < OPEN_MINUTE) {
    return 'hoje às 09:00';
  }

  // Otherwise find the next open weekday (Tue..Sat)
  for (let offset = 1; offset <= 7; offset += 1) {
    const candidate = (weekdayIndex + offset) % 7;
    if (OPEN_DAYS.has(candidate)) {
      return `${NEXT_DAY_NAME_PT[candidate]} às 09:00`;
    }
  }

  return 'Terça às 09:00';
}

function getHeroNextOpenDayLabel(weekdayIndex: number, totalMinutes: number): string {
  if (OPEN_DAYS.has(weekdayIndex) && totalMinutes < OPEN_MINUTE) {
    return 'hoje às 09:00';
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const candidate = (weekdayIndex + offset) % 7;
    if (OPEN_DAYS.has(candidate)) {
      if (offset === 1) {
        return 'amanhã às 09:00';
      }
      return `${NEXT_DAY_NAME_LOWER_PT[candidate]} às 09:00`;
    }
  }

  return 'terça às 09:00';
}

export function getLiveBusinessStatus(now: Date = new Date()): LiveBusinessStatus {
  const { weekdayIndex, hours, minutes } = getSaoPauloParts(now);
  const totalMinutes = hours * 60 + minutes;
  const isOpenDay = OPEN_DAYS.has(weekdayIndex);
  const isOpen = isOpenDay && totalMinutes >= OPEN_MINUTE && totalMinutes < CLOSE_MINUTE;

  if (isOpen) {
    return {
      isOpen: true,
      label: 'Aberto agora · fecha às 18:30',
      shortLabel: 'Aberto agora',
      compactLabel: 'Aberto',
      heroLabel: 'Aberto agora • Fecha às 18:30',
      currentDayIndex: weekdayIndex,
      nextOpenLabel: 'fecha às 18:30',
    };
  }

  const nextOpenLabel = getNextOpenDayLabel(weekdayIndex, totalMinutes);
  const heroNextOpenLabel = getHeroNextOpenDayLabel(weekdayIndex, totalMinutes);
  return {
    isOpen: false,
    label: `Fechado agora · abre ${nextOpenLabel}`,
    shortLabel: 'Fechado agora',
    compactLabel: 'Fechado',
    heroLabel: `Fechado agora • Abre ${heroNextOpenLabel}`,
    currentDayIndex: weekdayIndex,
    nextOpenLabel: `abre ${nextOpenLabel}`,
  };
}
