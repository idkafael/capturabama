import { useState } from 'react'

const faqs = [
  {
    q: 'O que é o evento Saia da Síndrome?',
    a: 'É uma imersão com metodologia prática para empreendedores digitais que querem sair do ciclo de instabilidade, organizar tráfego, vendas e lucro de forma previsível.',
  },
  {
    q: 'Para quem é essa mentoria?',
    a: 'Para donos de agência, infoprodutores e negócios online que sentem que trabalham demais para pouco retorno, e para quem quer escalar com processo claro em tráfego pago e vendas.',
  },
  { q: 'Quanto tempo dura o acesso?', a: 'O acesso ao conteúdo é completo e você pode consumir no seu ritmo. São 2 dias de imersão ao vivo + material de apoio.' },
  {
    q: 'Eu já tenho uma empresa, mas estou estagnado. Essa mentoria serve para mim?',
    a: 'Sim. O foco é quebrar estagnação com diagnóstico de oferta, funil e tráfego, para você retomar crescimento com métricas e execução objetiva.',
  },
  { q: 'Tem garantia?', a: 'Sim, oferecemos garantia de satisfação. Entre em contato para mais detalhes.' },
]

function FAQItem({ pergunta, resposta, isOpen, onClick }) {
  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left rounded-xl border border-white/10 bg-black p-5 transition-colors duration-300 hover:border-gold/40 md:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-3">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold text-sm font-bold">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform ${isOpen ? 'rotate-45' : ''}`}
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </span>
            <span className="text-white font-semibold text-sm md:text-base">{pergunta}</span>
          </span>
        </div>
      </button>
      {isOpen && (
        <div className="mt-2 p-5 md:p-6 pt-0 text-muted text-sm md:text-base leading-relaxed">
          {resposta}
        </div>
      )}
    </div>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="relative py-20 md:py-28 bg-background overflow-hidden px-4">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold mb-12 text-center">
          Dúvidas <span className="italic gradient-text-gold">frequentes:</span>
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.q}
              pergunta={faq.q}
              resposta={faq.a}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
