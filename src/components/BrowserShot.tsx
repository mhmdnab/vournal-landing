import Image from "next/image";

/** A screenshot in a simple browser frame (the home page and /life). */
export function BrowserShot({ src, alt, preload = false }: { src: string; alt: string; preload?: boolean }) {
  return (
    <div className="border-hairline bg-card overflow-hidden rounded-[18px] border-[1.5px] text-start shadow-[0_60px_110px_-50px_rgba(43,41,38,0.4)]">
      <div className="border-hairline bg-paper-2 flex h-[38px] items-center gap-[7px] border-b-[1.5px] px-4">
        <span className="size-2.5 rounded-full bg-[#d8cfbe]" />
        <span className="size-2.5 rounded-full bg-[#d8cfbe]" />
        <span className="size-2.5 rounded-full bg-[#d8cfbe]" />
        <span className="text-secondary flex-1 text-center text-xs">life.vournal.app</span>
        <span className="w-[44px]" aria-hidden />
      </div>
      <Image src={src} alt={alt} width={1440} height={900} preload={preload} sizes="(max-width: 1160px) 100vw, 1160px" className="block h-auto w-full" />
    </div>
  );
}
