import { useRef } from 'react'
import { gsap, useGSAP, semMovimento } from '../lib/gsap'
import Tela from '../components/Tela'
import { useT } from '../i18n/useT'
import rua from '../img/cenarios/rua.png'
import { CONTACT } from '../data/contact'
import Corpo from '../components/Corpo'

/**
 * O fim do site é o fim de toda operação numa máquina dessas: o comprovante
 * saindo impresso. Os quatro contatos são as linhas dele.
 */
export default function Contato() {
  const root = useRef<HTMLDivElement>(null)
  const { t } = useT()

  useGSAP(
    () => {
      if (semMovimento()) return
      // steps() em vez de curva suave: impressora térmica anda aos trancos.
      gsap.from('.comprovante', { yPercent: -101, duration: 1.3, delay: 0.45, ease: 'steps(16)' })
    },
    { scope: root },
  )

  const linhas = [
    { rotulo: t.contact.email, valor: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { rotulo: 'LinkedIn', valor: '/in/leandroandrey', href: CONTACT.linkedin },
    { rotulo: 'GitHub', valor: '/Leandroandrey', href: CONTACT.github },
    { rotulo: t.contact.phoneNote, valor: CONTACT.phone, href: `tel:${CONTACT.phoneHref}` },
  ]

  return (
    <Tela cena="contato" titulo={t.contact.title} className="bg-verde relative overflow-clip" placa>
      <div
        aria-hidden="true"
        className="cenario absolute inset-0 max-lg:-bottom-[150px] -z-10"
        style={{ backgroundImage: `url(${rua})` }}
      />
      <div
        ref={root}
        className="flex-1 grid lg:grid-cols-[1fr_auto] gap-x-16 gap-y-8 px-5 md:px-12 pt-4"
      >
        <p className="entra self-start justify-self-start bg-paper border-4 border-ink rounded-xl px-4 py-2.5 text-base md:text-xl max-w-xl">{t.contact.lead}</p>

        <div className="lg:row-span-2 w-full max-w-md justify-self-center lg:justify-self-end lg:-mt-14 lg:pb-10">
          <div aria-hidden="true" className="relative z-10 h-4 rounded-full bg-ink" />
          <div className="mx-4 -mt-2 overflow-hidden">
            <div className="comprovante picote bg-white px-5 md:px-8 pt-9 pb-9 font-mono">
              <h2 className="text-center font-bold tracking-[0.05em]">{t.contact.receipt}</h2>
              <p className="text-center text-xs mt-1 text-ink/60">LEANDRO GASPAR</p>

              <dl className="mt-6 border-t-2 border-dashed border-ink">
                {linhas.map((l) => (
                  <div key={l.rotulo} className="border-b-2 border-dashed border-ink">
                    <dt className="text-xs text-ink/60 pt-3">{l.rotulo}</dt>
                    <dd>
                      <a
                        href={l.href}
                        {...(l.href.startsWith('http')
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                        className="block -mx-2 px-2 pt-1 pb-3 text-[0.82rem] md:text-base font-bold underline underline-offset-4 break-all hover:bg-verde"
                      >
                        {l.valor}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>

              <div aria-hidden="true" className="codigo-barras h-12 mt-6" />
              <p className="text-center text-xs mt-3">{t.contact.thanks}</p>
            </div>
          </div>
        </div>

        <div className="self-end justify-self-center lg:justify-self-start flex flex-col sm:flex-row sm:items-center gap-x-8">
          <Corpo andando={false} pose="jogando" className="h-[48svh] lg:h-[52svh] mb-[11svh] lg:mb-[13svh] shrink-0" />
        </div>
      </div>
    </Tela>
  )
}
