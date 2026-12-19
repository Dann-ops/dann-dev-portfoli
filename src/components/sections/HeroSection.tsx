import { ArrowDownRight, Mail, Terminal } from 'lucide-react';

const FOCUS_AREAS = ['Desarrollo Web', 'Python', 'APIs', 'IA', 'n8n'] as const;

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-purple-500/15 py-20 sm:py-28 lg:py-32"
    >
      {/* Cuadrícula sutil con máscara radial */}
      <div
        aria-hidden="true"
        className="bg-tech-grid-masked pointer-events-none absolute inset-0"
      />

      {/* Iluminación ambiental morada */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-purple-600/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-fuchsia-600/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-24 h-64 w-64 rounded-full bg-indigo-600/15 blur-[95px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Columna principal */}
          <div className="animate-fade-in-up lg:col-span-7">
            {/* Indicador de disponibilidad */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-purple-400/25 bg-purple-950/50 px-3.5 py-1.5 text-xs font-medium text-purple-200 shadow-sm shadow-purple-950/50 backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Disponible para proyectos de aprendizaje y colaboración</span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Hola, soy{' '}
              <span className="animate-gradient-x bg-gradient-to-r from-purple-300 via-fuchsia-400 to-indigo-400 bg-[length:200%_auto] bg-clip-text text-transparent">
                Dann
              </span>
            </h1>

            <p className="mt-3 text-xl font-semibold tracking-tight text-purple-200/90 sm:text-2xl">
              Desarrollador de Software
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Diseño y construyo soluciones digitales enfocadas en{' '}
              <span className="text-slate-100">desarrollo web</span>,{' '}
              <span className="text-slate-100">Python</span>,{' '}
              <span className="text-slate-100">APIs</span>,{' '}
              <span className="text-slate-100">inteligencia artificial</span> y{' '}
              <span className="text-slate-100">automatización</span> de flujos con arquitecturas
              limpias y escalables.
            </p>

            {/* Botones de acción */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#proyectos"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-600 bg-[length:200%_auto] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-purple-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                <span>Ver proyectos</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-6 py-3 text-sm font-medium text-purple-100 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/60 hover:bg-purple-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                <Mail className="h-4 w-4 text-purple-300" aria-hidden="true" />
                <span>Contactarme</span>
              </a>
            </div>

            {/* Etiquetas de stack */}
            <ul
              aria-label="Áreas técnicas principales"
              className="mt-9 flex flex-wrap gap-2"
            >
              {FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="rounded-lg border border-purple-500/20 bg-[#110c1f]/80 px-3 py-1 font-mono text-xs text-purple-200/85"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Tarjeta visual decorativa */}
          <div
            aria-hidden="true"
            className="animate-float-slow hidden lg:col-span-5 lg:block"
          >
            <div className="relative rounded-2xl border border-purple-500/25 bg-[#0d0919]/85 p-6 shadow-2xl shadow-purple-950/60 backdrop-blur-md">
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-purple-500/20 via-transparent to-fuchsia-500/15 opacity-75" />

              <div className="relative">
                <div className="mb-4 flex items-center justify-between border-b border-purple-500/15 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-purple-400/50" />
                    <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400/50" />
                    <span className="h-2.5 w-2.5 rounded-full bg-indigo-400/50" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-purple-300/80">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>profile.ts</span>
                  </div>
                </div>

                <pre className="overflow-x-auto font-mono text-xs leading-6 text-slate-300">
                  <code>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-fuchsia-300">developer</span> = {'{\n'}
                    {'  '}name: <span className="text-emerald-300">'Dann'</span>,{'\n'}
                    {'  '}role: <span className="text-emerald-300">'Software Developer'</span>,{'\n'}
                    {'  '}focus: [
                    <span className="text-purple-200">'Web'</span>,{' '}
                    <span className="text-purple-200">'Python'</span>,{' '}
                    <span className="text-purple-200">'APIs'</span>,{' '}
                    <span className="text-purple-200">'IA'</span>,{' '}
                    <span className="text-purple-200">'n8n'</span>],{'\n'}
                    {'  '}status:{' '}
                    <span className="text-emerald-300">'learning & collaborating'</span>,{'\n'}
                    {'};'}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
