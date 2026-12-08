/**
 * Product Hunt's "featured" badge for vournal, exactly as Product Hunt's embed code gives it (owner,
 * 2026-12-08). A plain <img>: it's Product Hunt's own SVG, served and sized by them.
 */
export function ProductHuntBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://www.producthunt.com/products/vournal?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-vournal"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Product Hunt's embed, used as given */}
      <img
        alt="vournal - A self-structuring voice journal | Product Hunt"
        width="250"
        height="54"
        src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1338533&theme=neutral&t=1796765681494"
      />
    </a>
  );
}
