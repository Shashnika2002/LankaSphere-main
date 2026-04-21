import {
  format,
  differenceInDays,
  parseISO,
  isWithinInterval,
  eachDayOfInterval,
} from 'date-fns';

/**
 * Format a date string to display format
 */
export const formatDate = (dateStr: string): string => {
  return format(parseISO(dateStr), 'MMM d, yyyy');
};

/**
 * Format a date range
 */
export const formatDateRange = (start: string, end: string): string => {
  return `${format(parseISO(start), 'MMM d')} - ${format(parseISO(end), 'MMM d, yyyy')}`;
};

/**
 * Calculate number of days between two dates
 */
export const calculateDays = (start: string, end: string): number => {
  return Math.max(1, differenceInDays(parseISO(end), parseISO(start)));
};

/**
 * Check if a date range overlaps with blocked dates
 */
export const hasDateConflict = (
  startDate: string,
  endDate: string,
  blockedDates: string[],
): boolean => {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  const rangedays = eachDayOfInterval({ start, end });

  return rangedays.some((day) =>
    blockedDates.some((blocked) => {
      const blockedDate = parseISO(blocked);
      return day.getTime() === blockedDate.getTime();
    }),
  );
};

/**
 * Get an array of date strings for a range
 */
export const getDateRange = (start: string, end: string): string[] => {
  return eachDayOfInterval({
    start: parseISO(start),
    end: parseISO(end),
  }).map((d) => format(d, 'yyyy-MM-dd'));
};

/**
 * Convert a Date to ISO date string (yyyy-MM-dd)
 */
export const toDateString = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

/**
 * Get current timestamp as ISO string
 */
export const now = (): string => new Date().toISOString();
