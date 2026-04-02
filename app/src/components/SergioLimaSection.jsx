const stats = [
  { value: '15+', label: 'Anos no mercado digital' },
  { value: 'R$ 100M+', label: 'Em faturamento estruturado' },
  { value: '50+', label: 'Empresários mentorados' },
]

export function SergioLimaSection() {
  return (
    <section className="relative py-20 md:py-28 bg-background overflow-hidden px-4">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-gold/20 via-gold-light/10 to-gold/20 blur-xl" />
              <div className="absolute -inset-3 rounded-full border border-gold/30" />
              <div className="absolute -inset-4 rounded-full border border-gold/10" />
              <div className="relative w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full overflow-hidden border-2 border-gold/40">
                <img
                  src="https://imgur.com/fzGDvS3.png"
                  alt="Diego José"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
              Diego <span className="gradient-text-gold">José</span>
            </h2>
            <div className="space-y-4 text-muted text-sm md:text-base leading-relaxed">
              <p>
                Empresário, estrategista digital e especialista em tráfego pago e marketing com mais de{' '}
                15 anos de experiência no mercado digital. Fundou e escalou projetos que já geraram mais de{' '}
                <span className="text-gold font-semibold">R$ 100 milhões</span> em faturamento estruturado
                para clientes e negócios.
              </p>
              <p>
                Ao longo da trajetória, desenvolveu métodos exclusivos de tráfego pago, vendas online e
                uso de inteligência artificial que já ajudaram dezenas de empresários a escalarem suas
                vendas de forma previsível e lucrativa.
              </p>
              <p>
                Hoje, através das suas mentorias, consultorias e conteúdos, Diego compartilha todo o
                conhecimento prático acumulado, entregando um passo a passo claro para quem quer construir{' '}
                <span className="text-gold font-semibold">funis de alta conversão</span> e transformar seu
                negócio em uma verdadeira máquina de faturamento.
              </p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center px-4 py-3 rounded-xl bg-black border border-white/10"
                >
                  <p className="text-2xl md:text-3xl font-extrabold gradient-text-gold">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
