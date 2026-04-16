import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold">Satvik Tandon</h1>
          </div>
          <nav aria-label="Primary navigation" className="flex items-center">
            <ul className="flex flex-wrap gap-2">
              {['About', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="px-3 py-2 rounded-md text-sm md:text-base font-medium text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800/40 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-600"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-5xl font-bold mb-4">Hi, I'm Satvik 👋</h2>
            <p className="text-xl text-zinc-400 mb-6">
              Backend Engineer | Full Stack Developer | AI Enthusiast
            </p>
            <p className="text-lg text-zinc-300 mb-8 leading-relaxed">
              Backend-focused CSE student building scalable services, automation tools, and AI-powered developer utilities. 
              Previously worked as a Backend Engineering Intern at Syndie.io, contributing to APIs, system architecture, and debugging in production.
            </p>
            <div className="flex gap-4">
              <a
                href="/SatvikTandon_Resume.pdf?v=2026-04"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-zinc-100 text-zinc-900 rounded-lg font-medium hover:bg-zinc-200 transition-colors"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-zinc-700 rounded-lg font-medium hover:bg-zinc-800 transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-zinc-800">
              <Image
                src="/profile.jpg"
                alt="Satvik Tandon"
                width={256}
                height={256}
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-zinc-900/50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-8">About Me</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-zinc-300 leading-relaxed mb-4">
                I'm a final year Computer Science Engineering student, passionate about building scalable backend systems 
                and AI-powered tools. With hands-on experience in full-stack development, I specialize in creating efficient APIs, 
                automation workflows, and innovative developer utilities.
              </p>
              <p className="text-zinc-300 leading-relaxed mb-4">
                My internship at Syndie.io helped me gain production-level experience in API development, OAuth implementation, 
                and system architecture design. I'm particularly interested in RAG workflows, microservices, and building tools 
                that enhance developer productivity.
              </p>
              <p className="text-zinc-300 leading-relaxed">
                Contact me for developer roles or freelance gigs, I’m open to collaborations and impactful work.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4">Skills</h4>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-zinc-400 mb-2">Backend</p>
                  <div className="flex flex-wrap gap-2">
                    {['Node.js', 'Express.js', 'Hono', 'FastAPI', 'Prisma', 'PostgreSQL', 'MongoDB', 'Redis'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-zinc-800 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-zinc-400 mb-2">Frontend</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Next.js', 'TypeScript', 'Tailwind CSS'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-zinc-800 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-zinc-400 mb-2">DevOps & AI</p>
                  <div className="flex flex-wrap gap-2">
                    {['Docker', 'Vercel', 'Cloudflare Workers', 'GCP', 'RAG', 'Vector DBs', 'Gemini'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-zinc-800 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-8">Experience</h3>
          <div className="space-y-8">
            <div className="border-l-2 border-zinc-700 pl-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                <div>
                  <h4 className="text-xl font-semibold">Backend Engineer Intern</h4>
                  <p className="text-zinc-400">Syndie.io</p>
                </div>
                <span className="text-zinc-500">Jun 2025 - Sep 2025</span>
              </div>
              <ul className="text-zinc-300 leading-relaxed space-y-2 list-disc list-inside">
                <li>Developed and maintained backend APIs and data models for the company's admin platform using Next.js & NestJS, improving scalability and developer usability</li>
                <li>Built modular, testable backend components with clear technical documentation, ensuring maintainability across teams</li>
                <li>Designed and implemented OAuth authentication flows and integrated external automation tools (Zapier, n8n, Make.com) with in-house APIs</li>
                <li>Implemented core backend features such as global search and internal data workflows, enhancing user experience and improving overall system efficiency</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-zinc-900/50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-8">Projects</h3>
          <div className="space-y-6">
            {/* AI Animation Generator */}
            <div className="bg-zinc-800/50 p-6 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-xl font-semibold">AI-Powered 2D Animation Generator</h4>
                <span className="text-xs text-zinc-400">May 2025</span>
              </div>
              <div className="mb-4 overflow-hidden rounded-md border border-zinc-700">
                <Image
                  src="/test1.gif"
                  alt="AI Animation Generator preview"
                  width={800}
                  height={450}
                  className="h-auto w-full object-cover"
                  unoptimized
                />
              </div>
              <p className="text-zinc-300 mb-4">
                Developed a Python microservice using FastAPI to convert user prompts into executable Manim animation scripts. 
                Switched to a distributed async workflow with queues and workers, enabling parallel rendering and reducing animation generation time by 60%.
              </p>
              <div className="flex gap-2 flex-wrap mb-3">
                <span className="text-xs px-2 py-1 bg-zinc-700 rounded">FastAPI</span>
                <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Python</span>
                <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Manim</span>
                <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Docker</span>
                <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Redis</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://manimation.satviktandon.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md bg-zinc-100 text-zinc-900 text-sm font-medium hover:bg-zinc-200 transition-colors"
                >
                  Live Link
                </a>
                <a
                  href="https://github.com/satvik-tan/animation-generator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md border border-zinc-600 text-zinc-200 text-sm font-medium hover:bg-zinc-700/50 transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Tancode */}
              <div className="bg-zinc-800/50 p-6 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-xl font-semibold">Tancode - AI Coding Agent</h4>
                  <span className="text-xs text-zinc-400">Oct 2025 - Present</span>
                </div>
                <p className="text-zinc-300 mb-4">
                  Built a full-stack AI coding agent enabling one-shot web application generation using Retrieval-Augmented Generation (RAG). 
                  Integrated Qdrant for vector storage and Google Gemini for embeddings, and I’m currently working on a scalable architecture.
                </p>
                <div className="flex gap-2 flex-wrap mb-3">
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">React</span>
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">TypeScript</span>
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Node.js</span>
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">RAG</span>
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Gemini</span>
                </div>
                <a href="https://github.com/satvik-tan/tancoder/tree/working" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-zinc-200">
                  View on GitHub →
                </a>
              </div>

              {/* Shorty */}
              <div className="bg-zinc-800/50 p-6 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-xl font-semibold">Shorty — URL Shortener</h4>
                  <span className="text-xs text-zinc-400">Sep 2025</span>
                </div>
                <p className="text-zinc-300 mb-4">
                  Production-grade URL shortener built with Node.js, Express, React, PostgreSQL, Redis, and Clerk authentication.
                  Features include 7-character short codes, Redis caching for fast redirects, click tracking & analytics, and secure CRUD management with 200–400ms response times.
                </p>
                <div className="flex gap-2 flex-wrap mb-3">
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Node.js</span>
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Express</span>
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">PostgreSQL</span>
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Redis</span>
                  <span className="text-xs px-2 py-1 bg-zinc-700 rounded">Clerk</span>
                </div>
                <a href="https://github.com/satvik-tan/shorty" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-zinc-200">
                  View on GitHub →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-8">Education</h3>
          <div className="space-y-6">
            <div className="border-l-2 border-zinc-700 pl-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h4 className="text-xl font-semibold">Bachelor of Technology in Computer Science</h4>
                  <p className="text-zinc-400">Vivekananda Institute of Professional Studies</p>
                </div>
                <span className="text-zinc-500">2022 - 2026</span>
              </div>
              <p className="text-zinc-300">CGPA: 8.35 (till 7th semester)</p>
            </div>
            
            <div className="border-l-2 border-zinc-700 pl-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h4 className="text-xl font-semibold">Class 12th</h4>
                  <p className="text-zinc-400">Ryan International School</p>
                </div>
                <span className="text-zinc-500">2021 - 2022</span>
              </div>
              <p className="text-zinc-300">Percentage: 87%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">Let's Connect</h3>
          <p className="text-xl text-zinc-400 mb-8">
            I'm always open to discussing new projects, opportunities, and collaborations.
          </p>
          <div className="flex justify-center gap-8 flex-wrap">
            <a href="mailto:satviktandondev@gmail.com" className="flex items-center gap-2 text-zinc-300 hover:text-zinc-100 transition-colors">
              <span className="inline-flex items-center justify-center bg-white rounded-full p-1">
                <Image src="/icons/google-gmail.svg" alt="Gmail" width={20} height={20} className="h-5 w-5" />
              </span>
              <span>satviktandondev@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/satviktandon" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-300 hover:text-zinc-100 transition-colors">
              <span className="inline-flex items-center justify-center bg-white rounded-full p-1">
                <Image src="/icons/linkedin-awesome.svg" alt="LinkedIn" width={20} height={20} className="h-5 w-5" />
              </span>
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/satvik-tan" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-300 hover:text-zinc-100 transition-colors">
              <span className="inline-flex items-center justify-center bg-white rounded-full p-1">
                <Image src="/icons/mark-github.svg" alt="GitHub" width={20} height={20} className="h-5 w-5" />
              </span>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-zinc-500">
          <p>© 2026 Satvik Tandon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
