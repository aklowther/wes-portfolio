export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center section-padding">
        <div className="container-custom text-center">
          <p className="text-emerald-600 dark:text-emerald-400 font-medium mb-4 tracking-wide uppercase text-sm">Software Engineering Manager</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Hey, I'm <span className="text-emerald-600 dark:text-emerald-400">Wes</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
            I build high-performing engineering teams and scale systems that impact millions of users.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <a
              href="#experience"
              className="px-6 py-3 bg-emerald-500 text-zinc-950 font-semibold rounded-lg hover:bg-emerald-400 transition-colors"
            >
              View Experience
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-zinc-300 text-zinc-800 font-semibold rounded-lg hover:bg-zinc-100 transition-colors dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-zinc-100 dark:bg-zinc-900/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">About Me</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <p>
                I'm a software engineering leader with over 10 years of experience building and scaling
                engineering teams. I've led organizations from 5 to 150+ engineers across multiple
                product areas.
              </p>
              <p>
                My approach to leadership centers on creating environments where engineers can do their
                best work—removing blockers, fostering psychological safety, and aligning teams around
                clear goals.
              </p>
              <p>
                I believe in leading by example, staying technically engaged, and making data-driven
                decisions. Before moving into management, I was a senior engineer specializing in
                distributed systems and backend architecture.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">What I Value</h3>
              <ul className="space-y-3 text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-600 dark:text-emerald-400">▸</span>
                  <span>Transparency and open communication</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-600 dark:text-emerald-400">▸</span>
                  <span>Continuous learning and growth</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-600 dark:text-emerald-400">▸</span>
                  <span>Balancing speed with technical excellence</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-600 dark:text-emerald-400">▸</span>
                  <span>Building diverse and inclusive teams</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Experience</h2>
          <div className="space-y-8">
            {/* Experience 1 */}
            <div className="border-l-2 border-zinc-200 dark:border-zinc-800 pl-6 pb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Senior Engineering Manager</h3>
                <span className="text-zinc-500 text-sm">2021 - Present</span>
              </div>
              <p className="text-emerald-600 dark:text-emerald-400 mb-3">TechCorp Inc.</p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Leading a platform team of 45 engineers building core infrastructure services serving
                10M+ daily active users. Grew team from 12 to 45, implemented new hiring framework,
                and reduced incident rate by 60% through improved on-call processes and blameless post-mortems.
              </p>
            </div>

            {/* Experience 2 */}
            <div className="border-l-2 border-zinc-200 dark:border-zinc-800 pl-6 pb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Engineering Manager</h3>
                <span className="text-zinc-500 text-sm">2018 - 2021</span>
              </div>
              <p className="text-emerald-600 dark:text-emerald-400 mb-3">StartupXYZ</p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Built and led a 15-person team developing customer-facing products. Transitioned from
                waterfall to agile/ Scrum, increased team velocity by 40%, and launched 3 major product
                features that drove $5M in additional revenue.
              </p>
            </div>

            {/* Experience 3 */}
            <div className="border-l-2 border-zinc-200 dark:border-zinc-800 pl-6 pb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Senior Software Engineer</h3>
                <span className="text-zinc-500 text-sm">2015 - 2018</span>
              </div>
              <p className="text-emerald-600 dark:text-emerald-400 mb-3">Enterprise Solutions Co.</p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Architected and implemented microservices migration from monolith, reducing deployment
                time from hours to minutes. Mentored junior engineers and served as technical lead on
                critical infrastructure projects.
              </p>
            </div>

            {/* Experience 4 */}
            <div className="border-l-2 border-zinc-200 dark:border-zinc-800 pl-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Software Engineer</h3>
                <span className="text-zinc-500 text-sm">2012 - 2015</span>
              </div>
              <p className="text-emerald-600 dark:text-emerald-400 mb-3">WebAgency</p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Built responsive web applications for various clients using modern JavaScript frameworks.
                Collaborated with design teams to implement pixel-perfect UIs and optimized performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding bg-zinc-100 dark:bg-zinc-900/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Skills & Expertise</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Technical Skills */}
            <div>
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="text-emerald-600 dark:text-emerald-400">◉</span> Technical
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "System Design",
                  "Distributed Systems",
                  "Microservices",
                  "Cloud Architecture",
                  "AWS / GCP",
                  "Kubernetes",
                  "Python",
                  "Go",
                  "Node.js",
                  "PostgreSQL",
                  "Redis",
                  "Kafka",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Leadership Skills */}
            <div>
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="text-emerald-600 dark:text-emerald-400">◉</span> Leadership
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Team Building",
                  "Hiring & Recruiting",
                  "Performance Management",
                  "Strategic Planning",
                  "Agile / Scrum",
                  "Cross-functional Collaboration",
                  "Executive Communication",
                  "Mentorship",
                  "Conflict Resolution",
                  "Change Management",
                  "OKR Framework",
                  "Stakeholder Management",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-xl mx-auto mb-10">
            I'm always open to discussing new opportunities, leadership challenges, or just chatting about
            engineering and tech.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:wes@example.com"
              className="px-6 py-3 bg-zinc-900 text-zinc-50 font-semibold rounded-lg hover:bg-zinc-700 transition-colors inline-flex items-center justify-center gap-2 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Me
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-zinc-300 text-zinc-700 font-semibold rounded-lg hover:bg-zinc-100 transition-colors inline-flex items-center justify-center gap-2 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-zinc-300 text-zinc-700 font-semibold rounded-lg hover:bg-zinc-100 transition-colors inline-flex items-center justify-center gap-2 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-zinc-200 dark:border-zinc-800">
        <div className="container-custom text-center text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} Wes. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
