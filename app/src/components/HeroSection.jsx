import { AnimatedCard } from './AnimatedCard'
import { AnimatedNumberBadge } from './AnimatedNumberBadge'

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div className="hidden lg:block relative w-full min-h-screen">
        <div className="absolute inset-0 z-0">
          <img
            alt="Diego Bama"
            className="object-cover object-[65%_top] w-full h-full"
            src="/images/desktophero.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 via-35% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent via-15% to-transparent" />
        </div>
        <div className="relative z-20 w-full max-w-7xl mx-auto px-8 min-h-screen flex items-center">
          <div className="w-[55%] xl:w-[50%]">
            <div className="text-left">
              <div className="mb-6">
                <div className="inline-block">
                  <p className="text-gold text-[10px] md:text-xs tracking-[0.25em] uppercase mb-2">
                    EVENTO
                  </p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wider">
                    <span className="text-white">Bama</span>{' '}
                    <span className="underline-gold"><span className="gradient-text-gold">Academy</span></span>
                  </h2>
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[3.2rem] leading-[1.15] mb-5">
                <span className="gradient-text-gold font-extrabold">Saia da Sindrome</span> da{' '}
                <span className="gradient-text-gold font-extrabold">Crise</span> e comece a{' '}
                <span className="gradient-text-gold font-extrabold">Lucrar</span> de maneira Estratégica em{' '}
                <span className="gradient-text-gold font-extrabold">2026</span>
              </h1>
              <div className="text-muted text-sm md:text-base mb-8 leading-relaxed max-w-lg space-y-4 font-medium">
                <p>Existe um tipo de empreendedor digital que vive preso em um ciclo:</p>
                <ul className="space-y-4 pl-0 list-none">
                  {[
                    'Trabalha o dia inteiro dentro do gerenciador de anúncios',
                    'Corre atrás de cliente todo mês',
                    'Precisa negociar preço constantemente.',
                    'Vive resolvendo problema de campanha, lead ruim e equipe',
                    'E no final do mês… o lucro continua baixo e imprevisível.',
                  ].map((texto, index) => (
                    <li key={texto} className="flex gap-4 items-start">
                      <AnimatedNumberBadge number={index + 1} />
                      <span className="pt-1">{texto}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  Mas existe outro tipo de profissional no mercado. Um que construiu algo completamente
                  diferente.
                </p>
              </div>
              <div className="flex max-w-md w-full flex-col items-start gap-4">
                <a
                  href="#oferta"
                  className="inline-flex w-full items-center justify-center rounded-full bg-gold px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-black/40 ring-2 ring-white/25 transition-all duration-200 hover:bg-gold-light hover:shadow-gold/50 hover:ring-white/40"
                >
                  Participar gratuitamente
                </a>
                <p className="text-muted text-[11px] uppercase tracking-wider md:text-xs">
                  Saia da Síndrome — Vagas limitadas
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[5] h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="lg:hidden relative w-full">
        <div className="relative w-full aspect-[3/4] max-h-[55vh]">
          <img
            alt="Bama Academy"
            className="object-cover object-top w-full h-full"
            src="https://imgur.com/OHb5JKO.png"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent via-20% to-transparent" />
        </div>
        <div className="relative z-10 px-4 pb-12 -mt-8">
          <AnimatedCard className="bg-background/80 backdrop-blur-md p-6 sm:p-8" innerBg="bg-background/90">
            <div className="text-center">
              <div className="mb-6">
                <div className="inline-block">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wider">
                    <span className="text-white">Bama</span>{' '}
                    <span className="underline-gold"><span className="gradient-text-gold">Academy</span></span>
                  </h2>
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl leading-[1.15] mb-5">
                <span className="gradient-text-gold font-extrabold">Saia da Sindrome</span> da{' '}
                <span className="gradient-text-gold font-extrabold">Crise</span> e comece a{' '}
                <span className="gradient-text-gold font-extrabold">Lucrar</span> de maneira Estratégica em{' '}
                <span className="gradient-text-gold font-extrabold">2026</span>
              </h1>
              <div className="flex flex-col gap-4 items-center w-full">
                <a
                  href="#oferta"
                  className="w-full max-w-sm inline-flex items-center justify-center px-6 py-4 rounded-lg font-semibold text-background bg-gold hover:opacity-90 transition-opacity"
                >
                  QUERO SER BAMA
                </a>
              </div>
            </div>
          </AnimatedCard>
          <div className="text-muted mt-8 max-w-md space-y-4 text-sm font-medium leading-relaxed md:text-base mx-auto">
            <p>Existe um tipo de empreendedor digital que vive preso em um ciclo:</p>
            <ul className="list-none space-y-4 pl-0">
              {[
                'Trabalha o dia inteiro dentro do gerenciador de anúncios',
                'Corre atrás de cliente todo mês',
                'Precisa negociar preço constantemente.',
                'Vive resolvendo problema de campanha, lead ruim e equipe',
                'E no final do mês… o lucro continua baixo e imprevisível.',
              ].map((texto, index) => (
                <li key={texto} className="flex items-start gap-4">
                  <AnimatedNumberBadge number={index + 1} />
                  <span className="pt-1">{texto}</span>
                </li>
              ))}
            </ul>
            <p>
              Mas existe outro tipo de profissional no mercado. Um que construiu algo completamente
              diferente.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-10" />
      </div>

    </section>
  )
}
