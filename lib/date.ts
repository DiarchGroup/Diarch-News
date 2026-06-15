import { format } from 'date-fns';

// IST is UTC+5:30; India does not observe DST so the offset is constant
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

export function formatIST(isoString: string, formatStr: string): string {
  const utcMs = new Date(isoString).getTime();
  return format(new Date(utcMs + IST_OFFSET_MS), formatStr);
}
