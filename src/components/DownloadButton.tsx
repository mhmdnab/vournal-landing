import { APP_STORE_URL, CTA_LABEL } from "@/lib/site";

/**
 * The one call to action, used in the header, hero, and bottom band: vournal on the App Store.
 * `dark`: the ink pill (the design system's "free on the App Store" pill); `outline`: beside another button.
 */
export function DownloadButton({
  variant = "dark",
  size = "md",
  className = "",
  compact = false,
}: {
  variant?: "dark" | "outline";
  size?: "sm" | "md";
  className?: string;
  /** The header on a phone: "Get the app", so it fits beside the wordmark. */
  compact?: boolean;
}) {
  const base = "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium transition-colors";
  const skin =
    variant === "dark" ? "bg-ink text-paper hover:bg-[#3a3733]" : "border-hairline bg-card text-ink hover:border-faint border-[1.5px]";
  const dims = size === "sm" ? "h-[42px] px-[18px] text-sm" : "h-[54px] px-6 text-[15.5px]";
  return (
    <a href={APP_STORE_URL} className={`${base} ${skin} ${dims} ${className}`}>
      {/* A phone mark (Apple's own logo belongs only in its official badge). */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={variant === "dark" ? "text-mint" : ""}
      >
        <rect x="6" y="2" width="12" height="20" rx="3" />
        <path d="M11 18h2" />
      </svg>
      {compact ? (
        <>
          <span className="sm:hidden">Get the app</span>
          <span className="hidden sm:inline">{CTA_LABEL}</span>
        </>
      ) : (
        CTA_LABEL
      )}
    </a>
  );
}
