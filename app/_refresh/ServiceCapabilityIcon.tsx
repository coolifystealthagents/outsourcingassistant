import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2m-8 3h2"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  plane: <><path d="M17 21v-8l4-4-1-2-5 2-5-6-2 1 3 7-5 3-3-1-1 2 5 3 3 5 2-1-1-3 3-5 1 7z"/></>,
};
const homeIcons: Record<string, string> = {
  "executive-calendar-management": "calendar",
  "inbox-triage": "mail",
  "travel-coordination": "plane",
  "meeting-administration": "calendar"
};
const capabilityIcons: Record<string, string> = {};
export function ServiceCapabilityIcon({ item, area }: { item: string; area: "home" | "scope" }) {
  const shape = shapes[(area === "home" ? homeIcons : capabilityIcons)[item]];
  if (!shape) return null;
  return <svg data-home-service-icon={area === "home" ? "" : undefined} data-native-scope-icon={area === "scope" ? "" : undefined}
    aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    style={{ flex: "0 0 24px", marginTop: 1 }}>{shape}</svg>;
}
