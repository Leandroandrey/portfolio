import { useEffect, useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP, semMovimento } from '../lib/gsap'
import { CENAS, useIrPara, type Cena } from '../lib/cenas'
import { useGesto } from '../lib/useGesto'
import { useT } from '../i18n/useT'

/* Quem volta a uma tela já viu ela se montar: encontra tudo no lugar. */
const vistas = new Set<Cena>()

/**
 * Moldura das telas internas: voltar ao menu em cima, próxima tela embaixo.
 * Tudo com a classe `entra` aparece em sequência quando a tela abre.
 */
export default function Tela({
  cena,
  titulo,
  className,
  avancar,
  voltar,
  rotuloAvancar,
  placa,
  rodapeNoCelular = true,
  children,
}: {
  cena: Cena
  titulo: string
  className: string
  /** Trajetória e projetos avançam dentro da tela antes de sair dela. */
  avancar?: () => void
  voltar?: () => void
  rotuloAvancar?: string
  /** Título em placa preta, pra ler por cima de um cenário. */
  placa?: boolean
  /** Falso quando a tela já tem o próprio botão de avançar no celular. */
  rodapeNoCelular?: boolean
  children: ReactNode
}) {
  const root = useRef<HTMLElement>(null)
  const irPara = useIrPara()
  const { t } = useT()
  const proxima = CENAS[CENAS.indexOf(cena) + 1] as Cena | undefined
  const nomeProxima = t.machine.ops.find((o) => o.target === proxima)?.label

  const seguir = avancar ?? (proxima ? () => irPara(proxima) : undefined)
  useGesto(seguir, voltar ?? (() => irPara(CENAS[CENAS.indexOf(cena) - 1])))

  useGSAP(
    () => {
      if (semMovimento() || vistas.has(cena)) return
      gsap.from('.entra', {
        y: 20,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.05,
        delay: 0.3,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity,visibility',
        onComplete: () => void vistas.add(cena),
      })
    },
    { scope: root },
  )

  // No celular, avisa enquanto ainda tem página embaixo.
  const [temMais, setTemMais] = useState(false)
  useEffect(() => {
    const medir = () =>
      setTemMais(document.documentElement.scrollHeight - window.innerHeight - window.scrollY > 48)
    medir()
    const observa = new ResizeObserver(medir)
    observa.observe(document.body)
    window.addEventListener('scroll', medir, { passive: true })
    window.addEventListener('resize', medir)
    return () => {
      observa.disconnect()
      window.removeEventListener('scroll', medir)
      window.removeEventListener('resize', medir)
    }
  }, [])

  return (
    <section
      ref={root}
      className={`min-h-dvh flex flex-col overflow-clip isolate ${className}`}
    >
      {/* No celular ela fica presa no alto, com os idiomas, e a página rola por baixo. */}
      <div className="barra max-md:sticky top-0 z-40 px-5 md:px-12 pt-5 max-md:pb-3">
        <button
          type="button"
          onClick={() => irPara('inicio')}
          className="min-h-10 font-bold border-[3px] border-ink bg-paper text-ink rounded-lg px-4 cursor-pointer hover:bg-verde"
        >
          &#8592; {t.nav.menu}
        </button>
      </div>

      <h1
        tabIndex={-1}
        className={`entra outline-none font-black leading-[0.9] tracking-tighter ${
          placa
            ? 'self-start mx-5 md:mx-12 mt-1 md:mt-4 bg-ink text-paper rounded-lg px-4 py-2.5 text-[clamp(1.35rem,3.4vw,2.75rem)]'
            : 'px-5 md:px-12 mt-3 md:mt-6 text-[clamp(2.4rem,7vw,5.5rem)]'
        }`}
      >
        {titulo}
      </h1>

      <div className="flex-1 flex flex-col">{children}</div>

      {temMais ? (
        <button
          type="button"
          aria-label={t.nav.more}
          onClick={() => window.scrollBy({ top: window.innerHeight * 0.6, behavior: semMovimento() ? 'auto' : 'smooth' })}
          className="tem-mais md:hidden fixed z-40 bottom-5 left-1/2 -ml-6 grid place-items-center size-12 border-[3px] border-ink bg-verde text-ink rounded-full text-2xl font-bold leading-none cursor-pointer shadow-[0_4px_0_var(--color-ink)]"
        >
          &#8595;
        </button>
      ) : null}

      {seguir ? (
        <div className={`px-5 md:px-12 py-4 md:py-6 flex justify-end ${rodapeNoCelular ? '' : 'max-md:hidden'}`}>
          <button
            type="button"
            // Sem rótulo próprio, o botão sai da tela mesmo que o gesto não saia.
            onClick={rotuloAvancar || !proxima ? seguir : () => irPara(proxima)}
            className="min-h-12 w-full sm:w-auto font-bold text-lg border-[3px] border-paper bg-ink text-paper rounded-lg px-6 cursor-pointer hover:bg-verde hover:text-ink"
          >
            {rotuloAvancar ?? nomeProxima} &#8594;
          </button>
        </div>
      ) : null}
    </section>
  )
}
