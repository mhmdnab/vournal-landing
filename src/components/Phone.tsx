import Image from "next/image";

/**
 * The phones from the vournal 1.2.1 App Store screenshots, each cropped exactly to the phone with its own
 * frame (1016 × 2160 from the 1320 × 2868 shots, kept at 640 wide in /public/phones).
 */
export const PHONES = {
  record: "vournal’s Record screen: today’s question and Tap to talk",
  recording: "vournal listening: answering today’s question, 0:19 of 5:00",
  review: "Check before saving: the entry, with to-dos, people and topics pulled out",
  actions: "vournal AI will: log lunch as an expense and start a project",
  streak: "Saved to your journal, 14 days in a row",
  ask: "Ask vournal: how has my week been?",
  life: "vournal’s Life tab: today’s schedule, to-dos and habits",
  insights: "vournal’s insights: how you felt this week",
  calendar: "vournal’s calendar: the month, coloured by how each day felt",
} as const;

export type PhoneName = keyof typeof PHONES;

/**
 * One phone, flat and upright (the brand's rule). The rounded corners follow the frame's own curve, so the
 * sliver of screenshot background outside it never shows.
 */
export function Phone({ name, width, preload = false, className = "" }: { name: PhoneName; width: number; preload?: boolean; className?: string }) {
  const height = Math.round((width * 2160) / 1016);
  return (
    <Image
      src={`/phones/${name}.jpg`}
      alt={PHONES[name]}
      width={width}
      height={height}
      preload={preload}
      sizes={`${width}px`}
      className={`block shrink-0 shadow-[0_60px_110px_-45px_rgba(43,41,38,0.5),0_20px_40px_-20px_rgba(43,41,38,0.22)] ${className}`}
      style={{ width, height, borderRadius: Math.round(width * 0.136) }}
    />
  );
}
