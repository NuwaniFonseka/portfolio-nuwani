import { useState, useEffect } from 'react'

const links = ['Main', 'About', 'Education', 'Work', 'Projects', 'Research', 'Extras', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(13,13,13,0.96)' : 'transparent',
        borderBottom: scrolled ? '1px solid #1e1e1e' : 'none',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#main" className="text-[13px] font-bold tracking-[0.2em] uppercase text-white">
          Portfolio
        </a>

        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-[13px] tracking-[0.12em] uppercase text-[#aaa] hover:text-black hover:bg-white px-3 py-1.5 rounded-full transition-all duration-200"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          <span className={`block w-5 h-px bg-white transition-all duration-200 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-200 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-200 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0d0d0d] border-t border-[#1e1e1e] px-6 py-5">
          <ul className="flex flex-col gap-5">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="text-[13px] tracking-[0.12em] uppercase text-[#aaa] hover:text-black hover:bg-white px-3 py-1.5 rounded-full transition-all duration-200"
                  onClick={() => setOpen(false)}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
