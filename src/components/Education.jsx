const education = [
  {
    institution: 'Sri Lanka Institute of Information Technology',
    short:       'SLIIT',
    degree:      'BSc (Hons) Software Engineering',
    location:    'Malabe, Sri Lanka',
    period:      'Oct 2022 – Sep 2026 (Expected)',
    gpa:         '3.42 / 4.0',
    gpaNote:     'up to Year 4, Semester 1',
    achievements: ["Dean's List — Year 4, Semester 1  (Semester GPA: 3.7)"],
  },
  {
    institution: "St. Peter's College Colombo 04 – Negombo Branch",
    short:       "St. Peter's College",
    degree:      'Secondary Education',
    location:    'Negombo, Sri Lanka',
    period:      '2008 – 2022',
    gpa:         null,
    gpaNote:     null,
    achievements: ['G.C.E. Advanced Level (2022) — English Medium', 'Combined Mathematics (S) · Physics (S) · Chemistry (S)'],
  },
]

const softSkills = [
  { skill: 'Leadership',          detail: 'Batch Representative since Year 1; proactive in resolving blockers and maintaining team coordination.' },
  { skill: 'Communication',       detail: 'Maintained clear communication across research and project teams; coordinated effectively during the Akura research project and multiple collaborative development projects.' },
  { skill: 'Initiative',          detail: 'Took initiative in the Akura research project — guided and managed the team from ideation through IEEE publication, driving key technical and organizational decisions.' },
  { skill: 'Attention to Detail', detail: 'Assigned QA responsibilities during internship alongside active development work.' },
  { skill: 'Adaptability',        detail: 'Quickly adopted Docker, Kubernetes, LangGraph, and cloud platforms under tight timelines.' },
  { skill: 'Time Management',     detail: 'Balanced coursework, research, internship, and multiple projects with consistent performance.' },
]

export default function Education() {
  return (
    <section id="education" className="py-16 md:py-28 px-4 sm:px-6 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">

        {/* heading */}
        <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-12 md:mb-16 gap-2">
          <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Education ...</p>
          <h2 className="text-[clamp(3rem,9vw,7rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">Education</h2>
        </div>

        {/* education cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-16 md:mb-24">
          {education.map(({ institution, short, degree, location, period, gpa, gpaNote, achievements }, i) => (
            <div key={institution}
              className="reveal lift group border border-[#282828] rounded-2xl p-6 md:p-8 hover:bg-white hover:border-white transition-all duration-200 flex flex-col gap-5"
              style={{ '--stagger': `${i * 100}ms` }}>

              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] tracking-[0.15em] uppercase text-[#666] group-hover:text-black mb-1 transition-colors duration-200">
                    {location}
                  </p>
                  <h3 className="text-[15px] md:text-[16px] font-bold text-white group-hover:text-black leading-snug transition-colors duration-200">
                    {institution}
                  </h3>
                </div>
                <p className="text-[11px] text-[#666] group-hover:text-black shrink-0 text-right transition-colors duration-200 leading-relaxed">
                  {period}
                </p>
              </div>

              <div>
                <p className="text-[13px] text-[#ccc] group-hover:text-black font-medium transition-colors duration-200 mb-3">{degree}</p>

                {gpa && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[11px] tracking-[0.12em] uppercase text-[#777] group-hover:text-black transition-colors duration-200">
                      Weighted GPA
                    </span>
                    <span className="text-[13px] font-semibold text-white group-hover:text-black transition-colors duration-200">
                      {gpa}
                    </span>
                    {gpaNote && (
                      <span className="text-[11px] text-[#666] group-hover:text-black italic transition-colors duration-200">
                        ({gpaNote})
                      </span>
                    )}
                  </div>
                )}

                <ul className="space-y-1.5">
                  {achievements.map((a, j) => (
                    <li key={j} className="flex gap-2 text-[12px] text-[#aaa] group-hover:text-black leading-relaxed transition-colors duration-200">
                      <span className="text-[#555] group-hover:text-black shrink-0 transition-colors duration-200">○</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

        {/* soft skills */}
        <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-8 gap-2">
          <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Soft Skills ...</p>
          <h3 className="text-[clamp(3rem,9vw,7rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">Soft Skills</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {softSkills.map(({ skill, detail }, i) => (
            <div key={skill}
              className="reveal lift group border border-[#282828] rounded-xl px-5 py-5 hover:bg-white hover:border-white transition-all duration-200 cursor-default"
              style={{ '--stagger': `${i * 70}ms` }}>
              <p className="text-[11px] tracking-[0.15em] uppercase text-[#888] group-hover:text-black mb-2 transition-colors duration-200">
                {skill}
              </p>
              <p className="text-[12px] text-[#aaa] group-hover:text-black leading-relaxed transition-colors duration-200">
                {detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
