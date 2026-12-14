import type { TFunction } from "i18next";
import { parseISO } from "date-fns";
import type { Freq } from "@/lib/api";
import { activeLocale, isPersian } from "@/lib/i18n";
import { isoDate, monthLabel as dateMonthLabel } from "@/lib/dates";
import { JALALI_MONTHS, toJalali } from "@/lib/jalali";

export function freqLabel(t: TFunction, freq: Freq, interval: number): string {
  return interval <= 1 ? t(`freq.${freq}`) : t(`freq.every_${freq}`, { count: interval });
}

export function relativeDays(days: number): string {
  return new Intl.RelativeTimeFormat(activeLocale(), { numeric: "auto" }).format(days, "day");
}

export function daysFromToday(iso: string): number {
  const ms = parseISO(iso).getTime() - parseISO(isoDate()).getTime();
  return Math.round(ms / 86_400_000);
}

export function monthLabel(yyyymm: string, opts: Intl.DateTimeFormatOptions = { month: "long", year: "numeric" }) {
  const loc = activeLocale();
  const d = parseISO(`${yyyymm}-01`);
  if (isPersian(loc)) {
    if (!opts.year) {
      const mid = parseISO(`${yyyymm}-15`);
      return JALALI_MONTHS[toJalali(mid).jm - 1];
    }
    return dateMonthLabel(d, loc);
  }
  return new Intl.DateTimeFormat(loc, opts).format(d);
}

export function shortDate(iso: string) {
  const loc = activeLocale();
  const opts: Intl.DateTimeFormatOptions = isPersian(loc)
    ? { calendar: "persian", day: "numeric", month: "short" }
    : { day: "numeric", month: "short" };
  return new Intl.DateTimeFormat(loc, opts).format(parseISO(iso));
}

export function percent(v: number) {
  return new Intl.NumberFormat(activeLocale(), { style: "percent", maximumFractionDigits: 0 }).format(v);
}
