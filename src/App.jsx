import "./App.css";
import { projects } from "./data/projects";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header / Navbar */}
      <header className="border-b border-slate-800/80">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a href="#" className="font-semibold tracking-tight text-white">
            hilmializa<span className="text-emerald-400">.</span>
          </a>
          <nav className="flex gap-5 text-sm text-slate-400">
            <a href="#about" className="hover:text-white transition">
              Tentang
            </a>
            <a href="#projects" className="hover:text-white transition">
              Proyek
            </a>
            <a href="#contact" className="hover:text-white transition">
              Kontak
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        {/* Hero Section */}
        <section className="py-20">
          <p className="text-xs font-medium uppercase tracking-widest text-emerald-400">
            Frontend &amp; DevOps Learner
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Halo, saya Hilmi.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
            Membangun antarmuka web modern dengan React sambil mendalami
            infrastruktur, Docker, otomatisasi alur kerja, dan CI/CD.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition"
            >
              Lihat Proyek
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 transition"
            >
              Hubungi Saya
            </a>
          </div>
        </section>

        {/* About & Skills */}
        <section id="about" className="border-t border-slate-800/80 py-14">
          <h2 className="text-xl font-semibold text-white">
            Fokus &amp; Stack
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
            Saat ini fokus menghubungkan kemampuan pengembangan web dengan
            deployment otomatis agar setiap perubahan kode bisa tayang cepat dan
            rapi.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "React",
              "Tailwind CSS",
              "Laravel",
              "Docker",
              "GitHub Actions",
              "Linux",
              "n8n",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-800 bg-slate-900 px-3.5 py-1 text-xs text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="border-t border-slate-800/80 py-14">
          <h2 className="text-xl font-semibold text-white">Proyek Pilihan</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-5"
              >
                <div>
                  <p className="text-xs font-medium text-emerald-400">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="mt-4 inline-block text-xs font-medium text-emerald-400 hover:underline"
                  >
                    Lihat detail →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="border-t border-slate-800/80 py-14">
          <h2 className="text-xl font-semibold text-white">Kontak</h2>
          <p className="mt-2 text-sm text-slate-400">
            Tertarik berdiskusi atau berkolaborasi? Kamu bisa terhubung lewat:
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-slate-200 underline decoration-slate-600 underline-offset-4 hover:text-emerald-400"
            >
              GitHub
            </a>
            <a
              href="mailto:emailkamu@example.com"
              className="text-slate-200 underline decoration-slate-600 underline-offset-4 hover:text-emerald-400"
            >
              Email
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Hilmi • Dibangun dengan React &amp;
        Tailwind CSS
      </footer>
    </div>
  );
}
