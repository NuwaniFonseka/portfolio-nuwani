const jobs = [
  {
    company:  'Kode Tech (Pvt) Ltd',
    role:     'Software Engineer Intern',
    period:   'Jul 2024 – Feb 2025',
    location: 'Sri Lanka · Full-time, Hybrid',
    stack:    'Node.js · Laravel · React · PostgreSQL · HTML/CSS',
    points: [
      'Worked in a fast-paced, client-driven environment delivering production-ready features across multiple real-world projects.',
      'Contributed to 11+ client projects across e-commerce and banking domains with hands-on full-stack exposure.',
      'Backend: Developed user management systems using Node.js and Laravel; implemented CRUD operations and database migrations.',
      'Frontend: Built responsive interfaces using HTML, CSS, and JavaScript for WordPress, Shopify, and custom apps.',
      'Quality Assurance: Conducted functional, UI/UX, and exploratory testing ensuring release readiness.',
      'Data Integration: Migrated a multi-channel banking chatbot database between SQL and PostgreSQL.',
    ],
  },
]

export default function Work() {
  return (
    <section id="work" className="py-16 md:py-28 px-4 sm:px-6 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">

        <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-12 md:mb-16 gap-2">
          <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Work ...</p>
          <h2 className="text-[clamp(4rem,13vw,10rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">Work</h2>
        </div>

        <div className="space-y-6">
          {jobs.map((job, i) => (
            <div key={i}
              className="reveal lift group border border-[#282828] rounded-2xl p-5 md:p-8 hover:bg-white hover:border-white transition-all duration-200">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-black mb-1 transition-colors duration-200">{job.role}</h3>
                  <p className="text-[13px] text-[#aaa] group-hover:text-black transition-colors duration-200">{job.company}</p>
                </div>
                <div className="md:text-right shrink-0">
                  <p className="text-[11px] tracking-[0.12em] border border-[#333] group-hover:border-black text-[#aaa] group-hover:text-black px-4 py-1.5 rounded-full inline-block transition-all duration-200">
                    {job.period}
                  </p>
                  <p className="text-[11px] text-[#777] group-hover:text-black mt-2 italic transition-colors duration-200">{job.location}</p>
                </div>
              </div>

              <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3 mb-8">
                {job.points.map((p, j) => (
                  <li key={j} className="flex gap-3 text-[13px] text-[#aaa] group-hover:text-black leading-relaxed transition-colors duration-200">
                    <span className="text-[#666] group-hover:text-black shrink-0 mt-1 transition-colors duration-200">○</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {job.stack.split(' · ').map(t => (
                  <span key={t} className="text-[11px] px-3 py-1 rounded-full border border-[#333] group-hover:border-black text-[#888] group-hover:text-black transition-all duration-200">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
