import React from "react";

const skills = [
  "Java",
  "Spring Boot",
  "Microservices",
  "Kafka",
  "REST APIs",
  "React",
  "Angular",
  "TypeScript",
  "AWS",
  "GCP",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "OpenTelemetry",
  "LLM APIs",
];

const metrics = [
  ["10M+", "Transactions / Day"],
  ["99.95%", "Production Uptime"],
  ["120+", "CVEs Resolved"],
  ["40%", "Throughput Gain"],
  ["30%", "MTTR Reduction"],
  ["20+", "Major Releases"],
];

const experience = [
  {
    company: "American Express",
    role: "Senior Software Engineer",
    period: "Aug 2020 – Present",
    points: [
      "Built Spring Boot microservices processing millions of internal transactions.",
      "Modernized legacy Java platforms to Java 21 and Spring Boot 3.x.",
      "Designed Kafka event-driven integrations for scalable processing.",
      "Implemented OAuth2, JWT, Okta SSO and secure RBAC controls.",
      "Automated CI/CD with Jenkins, Docker and Kubernetes.",
      "Integrated AI / LLM APIs into internal tools.",
    ],
  },
  {
    company: "Zillow",
    role: "Software Engineer",
    period: "Feb 2018 – Jul 2020",
    points: [
      "Built scalable REST APIs supporting listing operations.",
      "Developed React customer workflows and reusable components.",
      "Implemented caching and validation rules to improve performance.",
    ],
  },
];

const projects = [
  {
    title: "Enterprise Audit Logging Platform",
    desc: "Spring Boot, Kafka, React, Kubernetes",
    impact: "10M+ transactions/day",
  },
  {
    title: "AI Operations Assistant",
    desc: "LLM APIs, React, workflow automation",
    impact: "30% productivity improvement",
  },
  {
    title: "Secure Identity Platform",
    desc: "OAuth2, JWT, Okta, Spring Security",
    impact: "Protected enterprise access",
  },
];

export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* HERO */}
      <section className="px-8 py-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-cyan-400 font-semibold tracking-wide">
              OPEN TO FULL-TIME OPPORTUNITIES
            </p>

            <h1 className="mt-5 text-6xl font-black leading-tight">
              Vidhyadhar <span className="text-cyan-400">Reddy</span>
            </h1>

            <p className="mt-5 text-2xl text-slate-200">
              Senior Software Engineer | Java Full Stack | AI Engineer
            </p>

            <p className="mt-6 text-lg text-slate-300 leading-8 max-w-2xl">
              Enterprise engineer with 8+ years of experience building scalable
              Java, Spring Boot, React, Angular, cloud-native and AI-enabled
              systems.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:vr.devinc@gmail.com"
                className="bg-cyan-400 text-slate-950 px-6 py-3 rounded-full font-bold hover:bg-cyan-300"
              >
                Contact Me
              </a>

              <a
                href="#"
                className="border border-slate-600 px-6 py-3 rounded-full hover:bg-slate-800"
              >
                Resume
              </a>

              <a
                href="#"
                className="border border-slate-600 px-6 py-3 rounded-full hover:bg-slate-800"
              >
                LinkedIn
              </a>

              <a
                href="#"
                className="border border-slate-600 px-6 py-3 rounded-full hover:bg-slate-800"
              >
                GitHub
              </a>
            </div>

            <div className="mt-6 text-slate-400 space-y-1">
              <p>Phoenix, AZ</p>
              <p>vr.devinc@gmail.com</p>
            </div>
          </div>

          {/* IMPACT */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-cyan-400">
              Engineering Impact
            </h2>

            <div className="grid grid-cols-2 gap-4 mt-6">
              {metrics.map(([num, label]) => (
                <div
                  key={label}
                  className="bg-slate-800 rounded-2xl p-5"
                >
                  <p className="text-3xl font-black">{num}</p>
                  <p className="text-slate-400 text-sm mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-8 py-16 bg-slate-900/60">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black">Technical Skills</h2>

          <div className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-8 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl font-black">Experience</h2>

        <div className="mt-10 space-y-8">
          {experience.map((job) => (
            <div
              key={job.company}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
            >
              <div className="flex flex-col md:flex-row md:justify-between gap-2">
                <div>
                  <h3 className="text-2xl font-bold text-cyan-400">
                    {job.company}
                  </h3>
                  <p className="text-slate-300">{job.role}</p>
                </div>

                <p className="text-slate-400">{job.period}</p>
              </div>

              <ul className="mt-6 space-y-4 text-slate-300 leading-7">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="border-l-4 border-cyan-400 pl-4"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-8 py-20 bg-slate-900/60">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black">Featured Projects</h2>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-slate-950 border border-slate-800 rounded-3xl p-6 hover:border-cyan-400 transition"
              >
                <h3 className="text-xl font-bold text-cyan-400">
                  {project.title}
                </h3>

                <p className="mt-4 text-slate-300">{project.desc}</p>

                <p className="mt-5 text-sm text-emerald-400 font-semibold">
                  {project.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-20 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-black">
          Let’s Build Scalable Systems
        </h2>

        <p className="mt-5 text-slate-300 text-lg">
          Open to Java Backend, Full Stack, Cloud, React, Angular and
          AI-enabled engineering roles.
        </p>

        <a
          href="mailto:vr.devinc@gmail.com"
          className="mt-8 inline-block bg-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold hover:bg-cyan-300"
        >
          Contact Me
        </a>
      </section>
    </main>
  );
}