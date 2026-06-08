const highlights = [
  { title: 'Current Role',  body: 'Software Developer Intern\n7 Months Experience' },
  { title: 'Education',     body: 'BSc (Hons) Software\nEngineering · SLIIT' },
  { title: 'Languages',     body: 'Sinhala (Native)\nEnglish (Fluent)' },
  { title: 'Location',      body: 'Negombo, Sri Lanka' },
]

const skillGroups = [
  { title: 'Backend & Cloud',         items: 'ASP.NET Core (.NET 8) / Node.js / Express.js / FastAPI / JWT / Google Cloud Run' },
  { title: 'Frontend',                items: 'React.js / Next.js / React Native / Tailwind CSS / JavaScript / Vite' },
  { title: 'Databases',               items: 'PostgreSQL / Supabase / MongoDB / MySQL / SQLite / Firebase' },
  { title: 'DevOps & CI/CD',          items: 'Docker / Kubernetes / GitHub Actions / Cloud Deployment' },
  { title: 'AI & ML',                 items: 'LangGraph / Ollama / XLM-RoBERTa / Hugging Face / PyTorch / NLP' },
  { title: 'Programming & Research',  items: 'Java / C# / Python / Machine Learning / Fairness-Aware AI' },
  { title: 'Mobile Development',      items: 'Kotlin / Android Studio / SQLite / MVVM Architecture' },
  { title: 'Testing & QA',            items: 'JUnit / Selenium / Jest / pytest / Snyk / Manual Testing' },
]

export default function About() {
  return (
    <section id="about" className="py-16 md:py-28 px-4 sm:px-6 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">

        <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-12 gap-2">
          <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / About me ...</p>
          <h2 className="text-[clamp(3rem,9vw,7rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">About Me</h2>
        </div>

        <p className="reveal text-base md:text-lg text-[#aaa] leading-relaxed max-w-2xl mb-12 text-center sm:text-left">
          Detail-oriented and self-driven undergraduate. Known for strong{' '}
          <span className="text-[#ccc] font-semibold">attention to detail</span>,{' '}
          <span className="text-[#ccc] font-semibold">adaptability</span>, and initiative
          in both academic and production environments.
        </p>

        {/* highlight cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {highlights.map(({ title, body }, i) => (
            <div key={title}
              className="reveal lift group border border-[#282828] rounded-xl px-5 py-5 hover:bg-white hover:border-white transition-all duration-200 cursor-default"
              style={{ '--stagger': `${i * 70}ms` }}>
              <p className="text-[11px] tracking-[0.15em] uppercase text-[#777] group-hover:text-black mb-3 transition-colors duration-200">{title}</p>
              <p className="text-[13px] text-[#ddd] group-hover:text-black leading-relaxed whitespace-pre-line transition-colors duration-200">{body}</p>
            </div>
          ))}
        </div>

        <div className="reveal mb-16 md:mb-20 flex justify-center sm:justify-start">
          <a href="/Nuwani_cv.pdf" download
            className="btn inline-flex items-center gap-3 bg-white text-black text-[11px] tracking-[0.18em] uppercase px-6 py-3 rounded-full hover:bg-black hover:text-white transition-all duration-200 font-semibold">
            Download CV →
          </a>
        </div>

        <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-8 gap-2">
          <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Skills ...</p>
          <h3 className="text-[clamp(2rem,6vw,4.5rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">Tech Stack</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {skillGroups.map(({ title, items }, i) => (
            <div key={title}
              className="reveal lift group border border-[#282828] rounded-xl px-4 py-4 hover:bg-white hover:border-white transition-all duration-200 cursor-default"
              style={{ '--stagger': `${i * 55}ms` }}>
              <p className="text-[11px] tracking-[0.15em] uppercase text-[#888] group-hover:text-black mb-2 transition-colors duration-200">{title}</p>
              <p className="text-[12px] text-[#aaa] group-hover:text-black leading-relaxed transition-colors duration-200">{items}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
