import Tela from '../components/Tela'
import { useT } from '../i18n/useT'
import quarto from '../img/cenarios/quarto.webp'
import { CONTACT } from '../data/contact'
import Corpo from '../components/Corpo'

/**
 * O fim do site é o meu quarto, e os contatos são bilhetes no mural de cortiça
 * que fica na parede, em cima da cama.
 */
export default function Contato() {
  const { t } = useT()

  // Sem rótulo, o próprio nome é o link. Os dois do meio dividem a linha.
  const bilhetes = [
    { rotulo: t.contact.email, valor: CONTACT.email, href: `mailto:${CONTACT.email}`, papel: 'col-span-2 bg-white -rotate-1' },
    { valor: 'LinkedIn', href: CONTACT.linkedin, papel: 'bg-[#ffe9b0] rotate-1' },
    { valor: 'GitHub', href: CONTACT.github, papel: 'bg-[#c9ecd6] -rotate-2' },
    { rotulo: t.contact.phoneNote, valor: CONTACT.phone, href: `tel:${CONTACT.phoneHref}`, papel: 'col-span-2 bg-white rotate-[0.6deg]' },
  ]

  return (
    <Tela cena="contato" titulo={t.contact.title} className="bg-verde relative" placa>
      <div
        aria-hidden="true"
        className="cenario quarto absolute inset-0 max-lg:-bottom-[150px] -z-10"
        style={{ '--cena-quarto': `url(${quarto})` } as React.CSSProperties}
      />
      <div
        className="flex-1 grid max-md:content-start gap-y-8 px-5 md:px-12 pt-4"
      >
        <p className="entra self-start justify-self-start bg-paper border-4 border-ink rounded-xl px-4 py-2.5 text-base md:text-xl max-w-xl">{t.contact.lead}</p>

        <ul className="mural cortica grid grid-cols-2 gap-x-[0.8em] gap-y-[0.95em] px-[0.7em] pt-[1.15em] pb-[0.95em] border-[0.5em] border-[#6e4526] rounded-md outline-[3px] outline-ink shadow-[inset_0_0_0_3px_var(--color-ink),0_0.5em_0_3px_rgb(0_0_0/0.22)]">
          {bilhetes.map((b) => (
            <li key={b.href} className={`relative border-[3px] border-ink ${b.papel}`}>
              {/* a tachinha */}
              <span
                aria-hidden="true"
                className="absolute z-10 -top-[0.55em] left-1/2 -translate-x-1/2 size-[0.9em] bg-verde border-[3px] border-ink rounded-full"
              />
              <a
                href={b.href}
                {...(b.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="block px-[0.6em] py-[0.6em] font-mono leading-tight hover:bg-verde focus-visible:bg-verde transition-colors"
              >
                {b.rotulo ? <span className="block text-[0.85em] text-ink/70 mb-[0.2em]">{b.rotulo}</span> : null}
                <span className="block text-[1.02em] font-bold underline underline-offset-4 whitespace-nowrap">
                  {b.valor}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="jogador self-end justify-self-center lg:justify-self-start flex flex-col sm:flex-row sm:items-center gap-x-8">
          <Corpo andando={false} pose="jogando" className="h-[48svh] lg:h-[52svh] mb-[11svh] lg:mb-[13svh] shrink-0" />
        </div>
      </div>
    </Tela>
  )
}
