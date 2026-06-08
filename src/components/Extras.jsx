import { useState } from 'react'

const volunteering = [
  {
    title:    'Batch Representative',
    org:      'SLIIT',
    period:   'Oct 2022 – May 2026',
    duration: '3 yrs 8 mos',
    body:     'Serving as the batch representative from Year 1 to present, bridging the gap between students and faculty while organizing batch-wide events.',
    link:     null,
  },
  {
    title:    'Volunteer',
    org:      'SLIIT Women In FOSS Community',
    period:   'Jul 2025 – May 2026',
    duration: '11 mos',
    body:     'Contributed to open source (Portfolio Template), helped organize the Bashaway competition, and developed the official Women in FOSS website.',
    link:     'https://github.com/NuwaniFonseka/portfolio-template',
  },
]

const certifications = [
  {
    title: 'AI/ML Engineer — Stage 1',
    file:  '/certifications/AI ML Engineer Stage 1.png',
    type:  'image',
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    file:  '/certifications/Postmon badge.jpg',
    type:  'image',
  },
  {
    title: 'Introduction to Generative AI',
    file:  '/certifications/Intro to Gen AI.jpg',
    type:  'image',
  },
  {
    title: 'Research Methodology',
    file:  '/certifications/research methodology.jpg',
    type:  'image',
  },
  {
    title: 'Developing Front-End Apps with React',
    file:  '/certifications/Developing frontend apps using React.pdf',
    type:  'pdf',
  },
  {
    title: 'Foundations of User Experience (UX) Design',
    file:  '/certifications/Foundations of UX.pdf',
    type:  'pdf',
  },
  {
    title: 'International English Language Testing System (IELTS)',
    file:  '/certifications/Ielts certificate.pdf',
    type:  'pdf',
  },
]

function CertModal({ cert, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(0,0,0,0.85)' }}
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full border border-[#2a2a2a] rounded-2xl overflow-hidden bg-[#111]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#222] border border-[#333] text-[#aaa] hover:text-white hover:border-white transition-all flex items-center justify-center text-sm"
        >
          ✕
        </button>

        {/* certificate image */}
        <img
          src={cert.file}
          alt={cert.title}
          className="w-full object-contain"
          style={{ maxHeight: '70vh' }}
        />

        {/* footer */}
        <div className="px-6 py-4 flex items-center justify-between border-t border-[#1e1e1e]">
          <p className="text-[12px] text-[#888]">{cert.title}</p>
          <a
            href={cert.file}
            target="_blank"
            rel="noreferrer"
            className="text-[10px] tracking-[0.12em] uppercase text-[#aaa] border border-[#333] px-4 py-1.5 rounded-full hover:border-white hover:text-white transition-all"
          >
            View Full →
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Extras() {
  const [active, setActive] = useState(null)

  function open(cert) {
    if (cert.type === 'pdf') {
      window.open(cert.file, '_blank')
    } else {
      setActive(cert)
    }
  }

  return (
    <>
      <section id="extras" className="py-16 md:py-28 px-4 sm:px-6 border-t border-[#1e1e1e]">
        <div className="max-w-6xl mx-auto">

          {/* Volunteering */}
          <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-10 gap-2">
            <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Volunteering ...</p>
            <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">Volunteering</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16 md:mb-24">
            {volunteering.map(({ title, org, period, duration, body, link }, i) => (
              <div key={title}
                className="reveal lift group border border-[#282828] rounded-2xl px-6 py-6 hover:bg-white hover:border-white transition-all duration-200 flex flex-col gap-4"
                style={{ '--stagger': `${i * 100}ms` }}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[14px] font-semibold text-white group-hover:text-black transition-colors duration-200">{title}</p>
                    <p className="text-[13px] text-[#999] group-hover:text-black mt-0.5 transition-colors duration-200">{org}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[12px] text-[#888] group-hover:text-black transition-colors duration-200">{period}</p>
                    <p className="text-[11px] text-[#666] group-hover:text-black mt-0.5 italic transition-colors duration-200">{duration}</p>
                  </div>
                </div>
                <p className="text-[13px] text-[#aaa] group-hover:text-black leading-relaxed transition-colors duration-200">{body}</p>
                {link && (
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="self-start text-[10px] tracking-[0.12em] uppercase text-[#aaa] group-hover:text-black border border-[#333] group-hover:border-black px-4 py-1.5 rounded-full hover:bg-black hover:text-white hover:border-black transition-all duration-200"
                  >
                    View Repo →
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-10 gap-2">
            <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Certifications ...</p>
            <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">Certifications</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certifications.map((cert, i) => (
              <button
                key={cert.title}
                onClick={() => open(cert)}
                className="reveal flex items-center gap-3 border border-[#1e1e1e] rounded-xl px-5 py-4 hover:bg-white hover:border-white transition-all duration-200 text-left group"
                style={{ '--stagger': `${i * 60}ms` }}
              >
                <span className="text-[#666] text-xs shrink-0 group-hover:text-black transition-colors duration-200">○</span>
                <p className="text-[13px] text-[#bbb] group-hover:text-black transition-colors duration-200 flex-1 leading-relaxed">{cert.title}</p>
                <span className="text-[11px] text-[#555] group-hover:text-black transition-colors duration-200 shrink-0 ml-2">
                  {cert.type === 'pdf' ? '↗' : '→'}
                </span>
              </button>
            ))}
          </div>

        </div>
      </section>

      {active && <CertModal cert={active} onClose={() => setActive(null)} />}
    </>
  )
}
