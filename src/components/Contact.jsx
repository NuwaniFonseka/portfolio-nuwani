import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const navLinks = [
  ['Main',     'main'],
  ['About',    'about'],
  ['Work',     'work'],
  ['Projects', 'projects'],
  ['Research', 'research'],
]

const socials = [
  { label: 'GitHub',   href: 'https://github.com/NuwaniFonseka' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/nuwani-fonseka-5a87ba234' },
  { label: 'E-mail',   href: 'mailto:nuwaniprasansa@gmail.com' },
]

const inputCls = `w-full bg-transparent border border-[#282828] rounded-xl px-4 py-3 text-[13px] text-white
  placeholder-[#444] focus:outline-none focus:border-[#555] transition-colors`

export default function Contact() {
  const formRef = useRef()
  const [status, setStatus]   = useState(null)
  const [sending, setSending] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => { setStatus('sent'); formRef.current.reset() })
      .catch(() => setStatus('error'))
      .finally(() => setSending(false))
  }

  return (
    <section id="contact" className="py-16 md:py-32 px-4 sm:px-6 border-t border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto">

        <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-12 md:mb-16 gap-2">
          <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Contact ...</p>
          <h2 className="text-[clamp(3.5rem,10vw,8rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">Contact</h2>
        </div>

        {/* nav repeat */}
        <div className="reveal flex gap-6 flex-wrap mb-16">
          {navLinks.map(([label, id]) => (
            <a key={label} href={`#${id}`}
              className="text-xs tracking-widest uppercase text-[#777] hover:text-white transition-colors">
              {label}
            </a>
          ))}
        </div>

        {/* two-col */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">

          {/* left */}
          <div className="reveal flex flex-col justify-between gap-10">
            <div>
              <h2 className="text-[clamp(2rem,6vw,4rem)] font-bold text-white leading-tight tracking-tight mb-6">
                Let's build<br />something great.
              </h2>
              <p className="text-[13px] text-[#999] leading-relaxed max-w-sm">
                Have a project in mind, a role to fill, or just want to connect?
                Drop a message — I'll get back to you.
              </p>
            </div>

            <div className="space-y-2">
              {socials.map(({ label, href }) => (
                <a key={label} href={href}
                  target={label !== 'E-mail' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="lift flex items-center justify-between border border-[#282828] rounded-xl px-5 py-3 text-xs text-[#aaa] hover:bg-white hover:border-white hover:text-black transition-all duration-200">
                  <span>{label}</span>
                  <span className="text-[#666] group-hover:text-black transition-colors duration-200">→</span>
                </a>
              ))}
            </div>
          </div>

          {/* right — form */}
          <form ref={formRef} onSubmit={handleSubmit} className="reveal flex flex-col gap-4">
            <div>
              <label className="text-[10px] tracking-[0.15em] uppercase text-[#555] block mb-2">Name *</label>
              <input name="name" type="text" placeholder="Your name" required className={inputCls} />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.15em] uppercase text-[#555] block mb-2">Email *</label>
              <input name="email" type="email" placeholder="you@email.com" required className={inputCls} />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.15em] uppercase text-[#555] block mb-2">Subject</label>
              <input name="title" type="text" placeholder="Project inquiry" className={inputCls} />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.15em] uppercase text-[#555] block mb-2">Message *</label>
              <textarea name="message" rows={5} placeholder="Tell me about your idea..." required
                className={`${inputCls} resize-none`} />
            </div>

            <button type="submit" disabled={sending}
              className="btn mt-2 w-full bg-white text-black text-[11px] tracking-[0.18em] uppercase py-3.5 rounded-full font-semibold hover:bg-black hover:text-white disabled:opacity-50 transition-all duration-200">
              {sending ? 'Sending…' : 'Send Message →'}
            </button>

            {status === 'sent'  && <p className="text-[12px] text-center text-[#aaa]">Message sent — I'll be in touch soon.</p>}
            {status === 'error' && <p className="text-[12px] text-center text-[#888]">Something went wrong. Try emailing me directly.</p>}
          </form>

        </div>

      </div>
    </section>
  )
}
