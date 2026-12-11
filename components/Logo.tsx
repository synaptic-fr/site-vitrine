import Link from "next/link";

export function Logo({ href, className }: { href: string; className?: string }) {
  return (
    <Link href={href} aria-label="Synaptic, accueil" className={className}>
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 512 512">
        <rect width="512" height="512" rx="112" fill="#CC7C5E" />
        <path d="M150 108L206 196M206 196L338 158M206 196L124 290M206 196L300 316M338 158L396 238M300 316L396 238M300 316L208 404M300 316L380 410" stroke="#1C1917" strokeWidth="16" strokeLinecap="round" fill="none" />
        <g fill="#F7F1EC" stroke="#1C1917" strokeWidth="16">
          <circle cx="206" cy="196" r="52" /><circle cx="300" cy="316" r="52" /><circle cx="150" cy="108" r="26" /><circle cx="338" cy="158" r="32" />
          <circle cx="396" cy="238" r="26" /><circle cx="124" cy="290" r="26" /><circle cx="208" cy="404" r="30" /><circle cx="380" cy="410" r="26" />
        </g>
      </svg>
      <span className="wordmark">Synaptic</span>
    </Link>
  );
}
