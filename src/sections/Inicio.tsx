import { useRef } from 'react'
import { gsap, useGSAP, semMovimento } from '../lib/gsap'
import { abertura } from '../lib/cenas'
import { useT } from '../i18n/useT'
import saguao from '../img/cenarios/saguao.webp'
import Maquina from '../components/Maquina'
import TextCarousel from '../components/originkit/ui/text-carousel'
import { ROLES } from '../data/contact'

/*
  O nome já está legível no primeiro quadro: quem abre no celular de outra
  pessoa vê quem é o Leandro antes de qualquer animação terminar. O resto da
  abertura acontece na máquina.
*/
export default function Inicio() {
  const root = useRef<HTMLElement>(null)
  const { t } = useT()

  useGSAP(
    () => {
      if (semMovimento() || abertura.feita) return
      gsap.from('.hero-line', {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      className="inicio relative isolate min-h-dvh lg:min-h-[max(100svh,40rem)] flex flex-col lg:flex-row lg:items-center bg-verde px-6 md:px-12 pt-16 pb-[var(--piso)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="cenario absolute inset-0 -z-10"
        style={{ backgroundImage: `url(${saguao})` }}
      />

      <div className="lg:pb-[13svh]">
        <p className="hero-line">
          <TextCarousel
            texts={[...ROLES]}
            prefix={t.hero.rolePrefix}
            suffix={t.hero.roleSuffix}
            font={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              lineHeight: 1.6,
            }}
            color="var(--color-paper)"
            affixColor="var(--color-ink)"
            badgeBackground="var(--color-ink)"
            // Troca rápida, pra etiqueta não ficar vazia entre as palavras.
            duration={0.2}
            stagger={0.008}
            intervalMs={3000}
          />
        </p>

        <h1
          tabIndex={-1}
          className="hero-line outline-none font-black leading-[0.84] tracking-tighter text-[clamp(2.75rem,16.5vw,8rem)] lg:text-[clamp(5.5rem,min(9vw,21svh),12rem)] mt-4 md:mt-6 -ml-[0.04em]"
        >
          <span className="block">LEANDRO</span>
          <span className="block">GASPAR</span>
        </h1>

        <p className="hero-line text-lg md:text-2xl lg:text-[clamp(1.125rem,2.5svh,1.4rem)] font-medium max-w-xl lg:max-w-[27rem] xl:max-w-[31rem] text-pretty mt-5 md:mt-8 leading-snug">
          {t.hero.lead}
        </p>

        <p className="hero-line hidden lg:[@media(min-height:47rem)]:block font-mono text-xs tracking-[0.15em] mt-6">
          {t.hero.place}
        </p>
      </div>

      {/* De pé no piso do saguão. */}
      <div className="mt-auto pt-14 lg:mt-0 lg:pt-0 lg:absolute lg:left-[82%] lg:-translate-x-1/2 lg:bottom-[var(--piso)]">
        <Maquina />
      </div>
    </section>
  )
}
