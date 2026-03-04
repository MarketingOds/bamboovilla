import Link from "next/link";

/** Text + bamboo-stalk mark logo — clean, responsive, no image */
export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg"
      aria-label="BambuVilla Infratech LLP — Home"
    >
      <span className="flex shrink-0" aria-hidden>
        <svg
          width="36"
          height="40"
          viewBox="0 0 36 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-9 sm:w-9 sm:h-10 text-accent"
        >
          <path
            d="M10 34V6l4 4 4-4 4 4 4-4v28"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 14h16M10 22h16"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display font-bold text-foreground text-lg sm:text-xl tracking-tight">
          BambuVilla
        </span>
        <span className="font-sans text-[10px] sm:text-xs font-medium text-muted uppercase tracking-wider">
          Infratech LLP
        </span>
      </span>
    </Link>
  );
}
