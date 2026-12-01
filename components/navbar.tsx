import Link from "next/link";

const links = [
  { label: "How it works", href: "/#how", hover: "hover:text-cyan-400" },
  { label: "Your data", href: "/#google-data", hover: "hover:text-emerald-400" },
  { label: "Contact", href: "/contact", hover: "hover:text-yellow-400" },
];

export function Navbar({ active }: { active?: string }) {
  return (
    <nav
      aria-label="Primary"
      className="w-full border-b border-white/10 bg-black/50 backdrop-blur-sm shrink-0"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-3">
        <Link href="/" className="text-white hover:text-emerald-400 transition-colors text-sm font-bold tracking-widest uppercase">
          b2alpha
        </Link>
        <div className="flex gap-4 sm:gap-6 text-xs uppercase tracking-wider">
          {links.map(({ label, href, hover }) => (
            <Link
              key={label}
              href={href}
              className={label === active ? "text-white font-medium" : `text-white/50 ${hover} transition-colors`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
