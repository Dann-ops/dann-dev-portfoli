import { Code2, Cpu, GraduationCap } from 'lucide-react';

const ABOUT_HIGHLIGHTS = [
  {
    icon: <GraduationCap className="h-5 w-5 text-purple-300" aria-hidden="true" />,
    title: 'Formación actual',
    description: 'Estudiante de Análisis y Desarrollo de Software.',
  },
  {
    icon: <Cpu className="h-5 w-5 text-fuchsia-300" aria-hidden="true" />,
    title: 'Áreas de interés',
    description: 'Desarrollo web, Python, APIs, inteligencia artificial y automatización.',
  },
  {
    icon: <Code2 className="h-5 w-5 text-indigo-300" aria-hidden="true" />,
    title: 'Enfoque práctico',
    description: 'Aprendizaje continuo orientado a la construcción de proyectos reales.',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-purple-500/10 bg-[#07050d] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-24 h-72 w-72 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-purple-400">Perfil</p>
          <h2
            id="about-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Sobre mí
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Descripción principal */}
          <article className="group relative overflow-hidden rounded-2xl border border-purple-500/15 bg-[#0e0a1a]/80 p-6 transition-all duration-300 hover:border-purple-400/40 sm:p-8 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-purple-500/15 via-transparent to-fuchsia-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative flex h-full flex-col justify-between gap-6">
              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                <p>
                  Soy estudiante de{' '}
                  <span className="font-medium text-white">
                    Análisis y Desarrollo de Software
                  </span>
                  , apasionado por entender cómo funcionan los sistemas digitales de principio a
                  fin y transformarlos en soluciones claras y útiles.
                </p>
                <p>
                  Mi interés se centra en el{' '}
                  <span className="text-purple-200">desarrollo web</span>,{' '}
                  <span className="text-purple-200">Python</span>, el diseño de{' '}
                  <span className="text-purple-200">APIs</span>, la{' '}
                  <span className="text-purple-200">inteligencia artificial</span> y la{' '}
                  <span className="text-purple-200">automatización</span> de procesos.
                </p>
                <p className="text-slate-400">
                  Creo en aprender construyendo: cada proyecto es una oportunidad para aplicar
                  buenas prácticas, estructurar arquitecturas limpias y resolver problemas reales.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-purple-500/15 pt-5">
                {['Aprendizaje continuo', 'Código limpio', 'Proyectos reales'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1 font-mono text-xs text-purple-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Tarjetas resumen */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <article
                key={item.title}
                className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-purple-500/15 bg-[#0e0a1a]/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/40 hover:shadow-lg hover:shadow-purple-950/40"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10">
                  {item.icon}
                </div>
                <div className="relative">
                  <h3 className="text-sm font-semibold text-white sm:text-base">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
