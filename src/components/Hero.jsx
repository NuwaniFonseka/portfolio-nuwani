import HeroBg from './HeroBg'
import TechTicker from './TechTicker'

export default function Hero() {
  return (
    <section id="main" className="min-h-screen flex flex-col relative overflow-hidden" style={{ paddingTop: '80px' }}>
      <HeroBg />

      {/* mobile text contrast overlay */}
      <div className="absolute inset-0 sm:hidden pointer-events-none z-[1]"
        style={{ background: 'rgba(13,13,13,0.55)' }} />

      <div className="flex-1 flex items-center px-4 sm:px-6 py-8 lg:py-0">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <p className="hero-1 hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777] mb-8 lg:mb-10 text-center sm:text-left">... / Main ...</p>

          <div className="flex flex-col lg:flex-row lg:items-stretch justify-between gap-8 lg:gap-12">

            {/* LEFT */}
            <div className="flex flex-col justify-between gap-8 lg:gap-10 lg:py-8">
              <div>
                <p className="hero-2 text-[11px] sm:text-[12px] tracking-[0.2em] uppercase text-[#999] mb-5 sm:mb-8">
                  Full-stack Developer
                </p>
                <h1 className="hero-3 text-[clamp(3rem,10vw,8.5rem)] font-bold leading-[0.88] text-white tracking-tight">
                  Nuwani<br />Fonseka
                </h1>
              </div>

              <div className="hero-4">
                <p className="text-[14px] sm:text-[15px] text-[#bbb] sm:text-[#999] max-w-sm leading-relaxed mb-5 sm:mb-6">
                  Detail-oriented and self-driven undergraduate. Known for strong{' '}
                  <em className="text-white not-italic font-semibold">attention to detail</em>,{' '}
                  <em className="text-white not-italic font-semibold">adaptability</em>, and initiative
                  in both academic and production environments.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Github',   href: 'https://github.com/NuwaniFonseka' },
                    { label: 'LinkedIn', href: 'https://linkedin.com/in/nuwani-fonseka-5a87ba234' },
                    { label: 'E-mail',   href: 'mailto:nuwaniprasansa@gmail.com' },
                  ].map(({ label, href }) => (
                    <a key={label} href={href}
                      target={label !== 'E-mail' ? '_blank' : undefined}
                      rel="noreferrer"
                      className="btn text-[12px] tracking-wider border border-[#666] text-[#ccc] px-5 py-2.5 rounded-full hover:bg-white hover:border-white hover:text-black transition-all duration-200">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="hero-5 flex flex-col items-center lg:items-end justify-between lg:min-h-[480px] lg:py-8 shrink-0">
              <div className="flex flex-col items-center gap-3">
                <div className="relative rounded-full overflow-hidden shrink-0 w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[400px] lg:h-[400px]">
                  <img
                    src="/profile.png"
                    alt="Nuwani Fonseka"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 rounded-full pointer-events-none" style={{
                    background: 'radial-gradient(circle, transparent 52%, rgba(13,13,13,0.45) 70%, rgba(13,13,13,0.88) 84%, #0d0d0d 96%)'
                  }} />
                </div>
                <p className="text-[10px] tracking-[0.15em] text-[#555]">Negombo, Sri Lanka</p>
              </div>
              <a href="#projects"
                className="btn mt-4 lg:mt-0 inline-flex items-center gap-3 bg-white text-black text-[11px] tracking-[0.18em] uppercase px-7 py-3 rounded-full hover:bg-black hover:text-white transition-all duration-200 shrink-0 font-semibold">
                Projects <span>→</span>
              </a>
            </div>

          </div>
        </div>
      </div>

      <div className="relative z-10">
        <TechTicker />
      </div>
    </section>
  )
}
