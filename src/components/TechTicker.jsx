import {
  SiReact, SiNodedotjs, SiPython, SiDocker, SiDotnet,
  SiPostgresql, SiMongodb, SiFlutter, SiKubernetes, SiFastapi,
  SiFirebase, SiLaravel, SiTailwindcss, SiPytorch, SiGooglecloud,
  SiVercel, SiKotlin, SiNextdotjs, SiSupabase, SiSpringboot,
  SiGithubactions, SiJest, SiExpress, SiJavascript, SiHuggingface, SiSelenium,
} from 'react-icons/si'

const techs = [
  { icon: SiReact,         label: 'React' },
  { icon: SiNodedotjs,     label: 'Node.js' },
  { icon: SiDotnet,        label: 'ASP.NET Core' },
  { icon: SiPython,        label: 'Python' },
  { icon: SiFastapi,       label: 'FastAPI' },
  { icon: SiExpress,       label: 'Express.js' },
  { icon: SiJavascript,    label: 'JavaScript' },
  { icon: SiNextdotjs,     label: 'Next.js' },
  { icon: SiTailwindcss,   label: 'Tailwind' },
  { icon: SiPostgresql,    label: 'PostgreSQL' },
  { icon: SiMongodb,       label: 'MongoDB' },
  { icon: SiFirebase,      label: 'Firebase' },
  { icon: SiSupabase,      label: 'Supabase' },
  { icon: SiDocker,        label: 'Docker' },
  { icon: SiKubernetes,    label: 'Kubernetes' },
  { icon: SiGithubactions, label: 'GitHub Actions' },
  { icon: SiGooglecloud,   label: 'Google Cloud' },
  { icon: SiPytorch,       label: 'PyTorch' },
  { icon: SiHuggingface,   label: 'Hugging Face' },
  { icon: SiFlutter,       label: 'Flutter' },
  { icon: SiKotlin,        label: 'Kotlin' },
  { icon: SiSpringboot,    label: 'Spring Boot' },
  { icon: SiLaravel,       label: 'Laravel' },
  { icon: SiJest,          label: 'Jest' },
  { icon: SiSelenium,      label: 'Selenium' },
  { icon: SiVercel,        label: 'Vercel' },
]

export default function TechTicker() {
  return (
    <div className="border-t border-b border-[#2a2a2a] py-5 overflow-hidden select-none">
      <div className="ticker-track flex items-center gap-10">
        {[...techs, ...techs].map(({ icon: Icon, label }, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 shrink-0 text-[#aaa] hover:text-white transition-colors duration-300 cursor-default"
          >
            <Icon size={18} />
            <span className="text-[12px] tracking-[0.15em] uppercase font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
