import { format, formatDistanceToNow, isPast, isToday, parseISO } from "date-fns";

export function formatDisplayDate(dateString) {
  if (!dateString) return "No due date";
  try {
    return format(parseISO(dateString), "MMM d, yyyy");
  } catch (e) {
    return dateString;
  }
}

export function formatRelativeDate(dateString) {
  if (!dateString) return "";
  try {
    const date = parseISO(dateString);
    if (isToday(date)) return "Today";
    return formatDistanceToNow(date, { addSuffix: true });
  } catch (e) {
    return "";
  }
}

export function isOverdue(dateString, complete = false) {
  if (!dateString || complete) return false;
  try {
    const date = parseISO(dateString);
    return isPast(date) && !isToday(date);
  } catch (e) {
    return false;
  }
}

export function todayISO() {
  return format(new Date(), "yyyy-MM-dd");
}
