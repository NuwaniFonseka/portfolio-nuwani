export default function Articles() {
  return (
    <section id="research" className="py-16 md:py-28 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* header row */}
        <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-12 md:mb-16 gap-2">
          <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Research ...</p>
          <h2 className="text-[clamp(3rem,9vw,7rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">
            Publications
          </h2>
        </div>

        {/* featured card */}
        <div className="reveal lift group border border-[#282828] rounded-2xl p-5 md:p-10 hover:bg-white hover:border-white transition-all duration-200">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">

            {/* left */}
            <div className="flex-1 min-w-0">

              {/* badges */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {['Conference Paper', 'Oral Presentation', 'IEEE Supported'].map((b, i) => (
                  <span key={b} className={`text-[11px] tracking-[0.15em] uppercase border px-3 py-1.5 rounded-full transition-all duration-200 ${i === 0 ? 'border-[#555] text-[#ddd] group-hover:border-black group-hover:text-black' : 'border-[#444] text-[#999] group-hover:border-black group-hover:text-black'}`}>
                    {b}
                  </span>
                ))}
              </div>

              {/* title */}
              <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-black leading-snug mb-2 transition-colors duration-200">
                Akura: Dyslexia-Aware Sinhala Essay Grading System
              </h3>
              <p className="text-[13px] text-[#999] group-hover:text-black mb-8 transition-colors duration-200">
                2026 8th International Congress on Human-Computer Interaction,
                Optimization and Robotic Applications (ICHORA) · IEEE Turkey Section · Ankara, Türkiye
              </p>

              {/* bullet points */}
              <ul className="space-y-2.5 mb-8">
                {[
                  'Co-authored and presented at ICHORA 2026, supported by IEEE Turkey Section.',
                  'Paper accepted for oral presentation and delivered live at the conference, May 21–23, 2026.',
                  'Responsible for the Bias-Aware Scoring Engine: fairness-aware semantic evaluation using fine-tuned XLM-RoBERTa Large with SPD and DIR metrics.',
                  'Deployed as a FastAPI microservice on Google Cloud Run — <1.2s warm latency for essays up to 1,000 words.',
                ].map((point, i) => (
                  <li key={i} className="flex gap-3 text-[13px] text-[#aaa] group-hover:text-black leading-relaxed transition-colors duration-200">
                    <span className="text-[#666] group-hover:text-black shrink-0 mt-0.5 transition-colors duration-200">○</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* tech tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {['Python', 'FastAPI', 'PyTorch', 'XLM-RoBERTa', 'Hugging Face', 'Docker', 'Google Cloud Run'].map((t) => (
                  <span key={t} className="text-[11px] px-3 py-1 rounded-full border border-[#333] group-hover:border-black text-[#888] group-hover:text-black transition-all duration-200">
                    {t}
                  </span>
                ))}
              </div>

              {/* authors */}
              <p className="text-[12px] text-[#888] group-hover:text-black italic transition-colors duration-200">
                Authors: Nuwani Fonseka, Tiny Handalage, Sadeesha Perera, Hasindu Rangika,
                Kalpani Manathunga, Aparna Jayawardena.
              </p>
            </div>

            {/* right — metadata */}
            <div className="shrink-0 flex flex-col gap-5 md:items-end md:text-right">

              {/* IEEE Xplore button */}
              <a
                href="https://ieeexplore.ieee.org/document/11537021"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white text-black text-[11px] tracking-[0.15em] uppercase px-5 py-2.5 rounded-full font-semibold hover:bg-black hover:text-white transition-all duration-200"
              >
                IEEE Xplore →
              </a>

              {/* meta info grid */}
              <div className="flex flex-col gap-3 md:items-end">
                {[
                  { label: 'Publisher',           value: 'IEEE' },
                  { label: 'Date of Conference',  value: '21–23 May 2026' },
                  { label: 'Added to IEEE Xplore',value: '03 June 2026' },
                  { label: 'Conference Location', value: 'Ankara, Türkiye' },
                ].map(({ label, value }) => (
                  <div key={label} className="md:text-right">
                    <p className="text-[11px] tracking-[0.12em] uppercase text-[#777] group-hover:text-black transition-colors duration-200">{label}</p>
                    <p className="text-[13px] text-[#ccc] group-hover:text-black mt-0.5 transition-colors duration-200">{value}</p>
                  </div>
                ))}

                {/* DOI */}
                <div className="md:text-right">
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#777] group-hover:text-black transition-colors duration-200">DOI</p>
                  <a
                    href="https://doi.org/10.1109/ICHORA69329.2026.11537021"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] text-[#aaa] group-hover:text-black hover:underline transition-colors duration-200 mt-0.5 block break-all"
                  >
                    10.1109/ICHORA69329.2026.11537021
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
