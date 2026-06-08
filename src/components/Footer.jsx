const navLinks = [
  ['Main',     '#main'],
  ['About',    '#about'],
  ['Work',     '#work'],
  ['Projects', '#projects'],
  ['Research', '#research'],
  ['Extras',   '#extras'],
  ['Contact',  '#contact'],
]

const socials = [
  { label: 'GitHub',   href: 'https://github.com/NuwaniFonseka' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/nuwani-fonseka-5a87ba234' },
  { label: 'E-mail',   href: 'mailto:nuwaniprasansa@gmail.com' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#1e1e1e] px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* top row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-12 mb-16">

          {/* brand */}
          <div className="max-w-xs">
            <a href="#main" className="text-[13px] font-bold tracking-[0.2em] uppercase text-white block mb-4">
              nuwani.dev
            </a>
            <p className="text-[12px] text-[#666] leading-relaxed">
              Software Engineering undergraduate · Full-Stack Developer based in Negombo, Sri Lanka.
            </p>
          </div>

          {/* nav */}
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#555] mb-5">Navigation</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map(([label, href]) => (
                <li key={label}>
                  <a href={href}
                    className="text-[12px] text-[#888] hover:text-white transition-colors tracking-wide">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#555] mb-5">Connect</p>
            <ul className="flex flex-col gap-3">
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}
                    target={label !== 'E-mail' ? '_blank' : undefined}
                    rel="noreferrer"
                    className="text-[12px] text-[#888] hover:text-white transition-colors tracking-wide">
                    {label} →
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* divider */}
        <div className="border-t border-[#1a1a1a] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#444]">
            © {year} Nuwani Fonseka. All rights reserved.
          </p>
          <p className="text-[11px] text-[#333]">
            Built with React · Vite · Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  )
}
