import type { Course } from "../types";
export const fmtDateRange = (startISO?: string, endISO?: string) => {
  if (!startISO || !endISO) return "";
  const start = new Date(startISO); const end = new Date(endISO);
  return `${start.toLocaleDateString()} ${start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
};
export const courseProgress = (c: Course): number => {
  const subs = c.subtopics ?? []; if (!subs.length) return 0; const done = subs.filter(s => s.done).length; return (done / subs.length) * 100;
};
