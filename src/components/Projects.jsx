import useEmblaCarousel from 'embla-carousel-react'
import { useCallback } from 'react'

const projects = [
  {
    name: 'Akura',
    subtitle: 'Dyslexia-Aware Sinhala Essay Grader',
    label: 'Research · IEEE',
    year: '2025–2026',
    image: '/projects/project8.jpg',
    imageFit: 'contain',
    tags: ['Python', 'FastAPI', 'PyTorch', 'XLM-RoBERTa', 'Docker', 'GCP'],
    description: 'IEEE ICHORA 2026 publication. Fairness-aware semantic evaluation using fine-tuned XLM-RoBERTa with SPD/DIR bias metrics. <1.2s warm latency on Cloud Run.',
    github: 'https://github.com/25-26J-433-RP',
    live: 'https://akura-qa.vercel.app',
  },
  {
    name: 'CV Matcher MAS',
    subtitle: 'Multi-Agent Resume & Job Match Assistant',
    label: 'AI · Multi-Agent',
    year: '2025',
    image: '/projects/cv-matcher.png',
    tags: ['Python', 'LangGraph', 'Ollama', 'Streamlit', 'pytest'],
    description: 'Locally hosted multi-agent system using LangGraph and Ollama. Fully offline at zero API cost. 4-node pipeline with quality-guard validation.',
    github: 'https://github.com/y4-systems/cv-matcher-mas',
  },
  {
    name: 'EV Charging Station',
    subtitle: 'Booking & Management System',
    label: 'Enterprise · Mobile',
    year: '2025',
    image: '/projects/project1.jpg',
    tags: ['React.js', 'ASP.NET Core', 'MongoDB', 'Kotlin', 'SQLite'],
    description: 'Station management, real-time slot availability, backoffice UI, JWT auth. Native Android app with offline SQLite caching.',
    github: 'https://github.com/y4-systems/ev-station-booking-system-web',
    live: 'https://ev-station-booking-system-web.vercel.app',
  },
  {
    name: 'LeaveFlow',
    subtitle: 'Leave Management System',
    label: 'Full-Stack · Cloud',
    year: '2026',
    image: '/projects/project2.jpg',
    tags: ['React.js', 'ASP.NET Core', 'PostgreSQL', 'Supabase', 'Docker'],
    description: 'Production-ready cloud-native leave management with role-based workflows, audit logging, JWT auth, and CI/CD on Google Cloud Run.',
    github: 'https://github.com/NuwaniFonseka/leaveflow-dotnet-api',
    live: 'https://leaveflow-dotnet-api.vercel.app',
  },
  {
    name: 'FoodFlix',
    subtitle: 'Cloud-Native Food Ordering Platform',
    label: 'Microservices · K8s',
    year: 'May 2025',
    image: '/projects/project3.jpg',
    tags: ['Node.js', 'React.js', 'MongoDB', 'Stripe', 'Docker', 'Kubernetes'],
    description: 'Scalable food ordering via microservices. Stripe payments, SendGrid email notifications. Containerized with Docker on Kubernetes.',
    github: 'https://github.com/NuwaniFonseka/FoodFlix',
  },
  {
    name: 'Shopping Eye',
    subtitle: 'Smart Shopping Mall Navigation',
    label: 'MERN · RBAC',
    year: '2024',
    image: '/projects/project6.jpg',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    description: 'CRUD for mall stores with role-based access control (admin, store owner, user). Smart navigation and store discovery.',
    github: 'https://github.com/NuwaniFonseka/Shopping-Eye-Extended_Shopping-Mall-Application',
  },
  {
    name: 'Zero Waste',
    subtitle: 'Smart Garbage Management System',
    label: 'MERN · IoT',
    year: '2024',
    image: '/projects/project7.jpg',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    description: 'Waste collection tracking with backend controllers for collection centres and collectors. Smart routing and reporting dashboard.',
    github: 'https://github.com/NuwaniFonseka/Zero-Waste_Garbage-Management-System',
  },
  {
    name: 'Donate Path',
    subtitle: 'Charity & Donation Mobile App',
    label: 'Mobile · Flutter',
    year: '2024',
    image: '/projects/project5.jpg',
    tags: ['Flutter', 'Firebase', 'Android'],
    description: 'Charity and donation mobile platform built with Flutter and Firebase, facilitating seamless contributions and real-time updates.',
    github: 'https://github.com/NuwaniFonseka/Donate-Path_Charity-Donation-Mobile-Application',
  },
  {
    name: 'IELTS Master App',
    subtitle: 'IELTS Preparation Mobile App',
    label: 'Mobile · Education',
    year: '2024',
    image: '/projects/ielts.png',
    tags: ['Kotlin', 'Android Studio', 'Firebase'],
    description: 'Mobile app for IELTS preparation covering all four skills — Listening, Reading, Writing, and Speaking — with practice modules and progress tracking.',
    github: 'https://github.com/NuwaniFonseka/IELTS_Mastet_App',
  },
  {
    name: 'Tasky',
    subtitle: 'Task Management Mobile App',
    label: 'Mobile · Android',
    year: '2024',
    image: '/projects/tasky.jpg',
    tags: ['Kotlin', 'Android Studio', 'SQLite'],
    description: 'Android task management app with task creation, completion tracking, and local SQLite persistence. Built as a mobile lab assignment.',
    github: 'https://github.com/NuwaniFonseka/Mad_lab_test_04_todoapp',
  },
  {
    name: 'Car Game',
    subtitle: '2D Obstacle Avoidance Car Game',
    label: 'Game · Android',
    year: '2024',
    image: '/projects/race.jpg',
    tags: ['Kotlin', 'Android Studio'],
    description: 'A 2D car game featuring obstacle avoidance, speed progression, and score tracking. Built natively for Android.',
    github: 'https://github.com/NuwaniFonseka/car_game',
  },
  {
    name: 'Protons Security System',
    subtitle: 'Camera Installation Management Platform',
    label: 'Full-Stack · Chatbot',
    year: '2024',
    image: '/projects/security.png',
    tags: ['React.js', 'Node.js', 'MongoDB'],
    description: 'Contributed the Feedback Management module and AI Chatbot to a security camera installation and management system for Protons.',
    github: 'https://github.com/NuwaniFonseka/Protons-Security-Camera-Installation-System',
  },
  {
    name: 'Vehicle Rental System',
    subtitle: 'Vehicle Rental Management System',
    label: 'OOP · Java',
    year: '2023',
    image: '/projects/car.png',
    tags: ['Java', 'OOP'],
    description: 'Object-oriented vehicle rental management system covering booking, vehicle availability, customer records, and rental history.',
    github: 'https://github.com/NuwaniFonseka/Y2S1_OOP_PROJECT',
  },
]

function ProjectCard({ p }) {
  return (
    <article
      className="lift group rounded-2xl overflow-hidden border border-[#1c1c1c] hover:border-white flex flex-col transition-all duration-200"
      style={{ width: 'min(300px, 80vw)', background: '#111' }}
    >
      {/* image */}
      {p.image ? (
        <div
          className="overflow-hidden shrink-0 flex items-center justify-center"
          style={{ height: '160px', background: p.imageFit === 'contain' ? (p.imageBg || '#fff') : '#1a1a1a' }}
        >
          <img
            src={p.image}
            alt={p.name}
            className={`w-full h-full ${p.imageFit === 'contain' ? 'object-contain p-6' : 'object-cover object-center'}`}
          />
        </div>
      ) : (
        <div
          className="shrink-0 flex items-center justify-center"
          style={{ height: '160px', background: p.imageBanner || '#111' }}
        >
          <span className="text-[2rem] font-bold tracking-tight text-white opacity-20 select-none">
            {p.bannerText || p.name}
          </span>
        </div>
      )}

      {/* body */}
      <div className="flex flex-col flex-1 p-5 group-hover:bg-white transition-colors duration-200">
        <div className="w-5 h-px bg-[#444] group-hover:bg-black mb-4 transition-colors duration-200" />

        <p className="text-[11px] tracking-[0.15em] uppercase text-[#777] group-hover:text-black mb-1 transition-colors duration-200">{p.label}</p>
        <h3 className="text-base font-bold text-white group-hover:text-black leading-snug transition-colors duration-200">{p.name}</h3>
        <p className="text-[12px] text-[#777] group-hover:text-black mt-0.5 mb-4 italic transition-colors duration-200">{p.subtitle}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.tags.map((t) => (
            <span key={t} className="text-[11px] px-2.5 py-1 rounded-full border border-[#333] group-hover:border-black text-[#888] group-hover:text-black transition-all duration-200">
              {t}
            </span>
          ))}
        </div>

        <p className="text-[12px] text-[#aaa] group-hover:text-black leading-relaxed flex-1 mb-5 transition-colors duration-200">{p.description}</p>

        <div className="flex gap-5 pt-3 border-t border-[#222] group-hover:border-black transition-colors duration-200">
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer"
              className="text-[11px] tracking-[0.12em] uppercase text-[#777] group-hover:text-black hover:underline transition-colors duration-200">
              GitHub →
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer"
              className="text-[11px] tracking-[0.12em] uppercase text-[#777] group-hover:text-black hover:underline transition-colors duration-200">
              Live →
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start', dragFree: true })
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <section id="projects" className="py-16 md:py-28 border-t border-[#181818] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="reveal flex flex-col items-center sm:flex-row sm:items-end sm:justify-between mb-8 md:mb-12 gap-2">
          <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-[#777]">... / Projects ...</p>
          <h2 className="text-[clamp(3.5rem,10vw,8rem)] font-bold text-white leading-none tracking-tight text-center sm:text-right">Projects</h2>
        </div>

        <div className="reveal flex items-center justify-between mb-8">
          <span className="text-[11px] text-[#666]">{projects.length} projects · drag to explore</span>
          <div className="flex gap-2">
            <button onClick={scrollPrev}
              className="w-9 h-9 rounded-full border border-[#333] text-[#888] hover:border-white hover:text-white transition-all flex items-center justify-center text-sm">
              ←
            </button>
            <button onClick={scrollNext}
              className="w-9 h-9 rounded-full border border-[#333] text-[#888] hover:border-white hover:text-white transition-all flex items-center justify-center text-sm">
              →
            </button>
          </div>
        </div>

        <div className="embla" ref={emblaRef}>
          <div className="embla__container gap-4">
            {projects.map((p) => (
              <div key={p.name} className="embla__slide">
                <ProjectCard p={p} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
