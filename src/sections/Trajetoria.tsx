import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, semMovimento } from '../lib/gsap'
import { etapaInicial, parou, useIrPara } from '../lib/cenas'
import { useT } from '../i18n/useT'
import Tela from '../components/Tela'
import MaquinaMini from '../components/MaquinaMini'
import Corpo, { type PoseCorpo } from '../components/Corpo'
import fabrica from '../img/cenarios/fabrica.webp'
import suporte from '../img/cenarios/suporte.webp'
import oficina from '../img/cenarios/oficina.webp'
import escritorio from '../img/cenarios/escritorio.webp'
import terraco from '../img/cenarios/terraco.webp'

const CENARIOS = [fabrica, suporte, oficina, escritorio, terraco]
const POSES: PoseCorpo[] = ['ferramenta', 'parado', 'comemora', 'notebook', 'bracos']

/**
 * A carreira como fase de jogo. Rolar faz o personagem andar: ele fica no
 * lugar e o mundo passa por trás, um cenário por etapa. A máquina que ele
 * leva junto ganha uma peça em cada um.
 */
export default function Trajetoria() {
  const root = useRef<HTMLDivElement>(null)
  const mundo = useRef<HTMLDivElement>(null)
  const [fase, setFase] = useState(() => etapaInicial('trajetoria'))
  // Só o valor de partida da câmera: daí em diante quem mexe é o GSAP.
  const [passo] = useState(fase)
  const [andando, setAndando] = useState(false)
  const [paraTras, setParaTras] = useState(false)
  const irPara = useIrPara()
  const { t } = useT()
  const fases = t.timeline.items
  const item = fases[fase]
  const ultima = fase === fases.length - 1

  useGSAP(
    () => {
      if (semMovimento()) return
      gsap.from('.fase-texto', { scale: 0.92, y: 16, autoAlpha: 0, duration: 0.3, ease: 'back.out(2)' })
      // A peça nova encaixa: a máquina achata e volta, apoiada no carrinho.
      gsap.from('.mm-nova', {
        scaleY: 0.8,
        scaleX: 1.12,
        transformOrigin: '50% 95%',
        duration: 0.6,
        ease: 'elastic.out(1, 0.45)',
      })
    },
    { scope: root, dependencies: [fase], revertOnUpdate: true },
  )

  // Fora do useGSAP de propósito: ele desfaz as animações a cada fase, e a
  // caminhada precisa sobreviver à troca.
  useEffect(() => {
    const el = mundo.current
    return () => gsap.killTweensOf(el)
  }, [])

  useEffect(() => {
    parou.trajetoria = fase
  }, [fase])

  const andarAte = (nova: number) => {
    if (nova === fase) return
    setParaTras(nova < fase)
    setFase(nova)
    setAndando(true)
    gsap.to(mundo.current, {
      '--passo': nova,
      duration: semMovimento() ? 0 : Math.min(2.6, 1.3 * Math.abs(nova - fase)),
      ease: 'power1.inOut',
      // Rolou de novo no meio do caminho: segue andando pro destino novo.
      overwrite: true,
      onComplete: () => {
        setAndando(false)
        setParaTras(false)
      },
    })
  }

  const avancar = () => (ultima ? irPara('projetos') : andarAte(fase + 1))

  return (
    <Tela
      cena="trajetoria"
      titulo={t.timeline.title}
      className="bg-verde relative"
      placa
      avancar={avancar}
      rodapeNoCelular={false}
      voltar={() => (fase === 0 ? irPara('inicio') : andarAte(fase - 1))}
      rotuloAvancar={ultima ? undefined : t.timeline.next}
    >
      <div ref={root} className="flex-1 flex flex-col">
        {/* --passo é a fase em que a câmera está; entre duas, é fração. */}
        <div
          ref={mundo}
          aria-hidden="true"
          className="mundo absolute inset-y-0 left-0 flex -z-10"
          style={{ '--passo': passo } as React.CSSProperties}
        >
          {CENARIOS.map((c) => (
            <div key={c} className="mundo-cena shrink-0" style={{ backgroundImage: `url(${c})` }} />
          ))}
        </div>

        <div aria-live="polite" className="px-5 md:px-12 pt-4 md:pt-6">
          <div className="fase-texto max-w-[36rem] bg-paper border-4 border-ink rounded-xl px-4 md:px-6 py-3.5 md:py-5">
            <p className="flex justify-between gap-4 font-mono text-xs md:text-sm">
              <span>
                {t.timeline.level} {fase + 1}, {item.year}
              </span>
              <span className="bg-verde px-2 -my-0.5 py-0.5 rounded">+ {item.part}</span>
            </p>
            <h2 className="font-black text-2xl md:text-4xl tracking-tight leading-none mt-2.5 text-balance">
              {item.role}
            </h2>
            <p className="text-[0.95rem] md:text-lg leading-snug mt-2.5">{item.body}</p>
          </div>
        </div>

        {/* 16svh é a altura do chão desenhado nos cenários. */}
        <div className="dupla absolute bottom-[5.4rem] md:bottom-[16svh] md:left-[44vw] flex items-end md:gap-3">
          <Corpo
            andando={andando}
            paraTras={paraTras}
            pose={POSES[fase]}
            className="h-[1em] md:h-[42svh] -mb-[0.03em] md:-mb-[1.6svh]"
          />
          <MaquinaMini nivel={fase + 1} className="w-[0.95em] md:w-[40svh] -ml-[0.41em] md:-ml-[18svh] -mb-[0.05em] md:-mb-[2.6svh]" />
        </div>

        {/* Barra de experiência que também é o seletor de fase. */}
        <div className="relative mt-auto flex gap-2 px-5 pb-4 md:contents">
        <ol className="relative grid grid-cols-5 max-md:flex-1 md:ml-12 md:w-[min(40rem,60vw)] md:mt-auto md:-mb-[4.6rem] border-[3px] border-paper rounded-lg overflow-hidden bg-ink text-paper">
          {fases.map((f, i) => (
            <li key={f.year} className="border-r-[3px] border-paper last:border-r-0">
              <button
                type="button"
                aria-current={i === fase ? 'step' : undefined}
                aria-label={`${t.timeline.level} ${i + 1}: ${f.role}`}
                onClick={() => andarAte(i)}
                className={`w-full min-h-11 font-mono text-sm cursor-pointer transition-colors duration-300 ${i <= fase ? 'bg-verde text-ink' : 'hover:bg-verde-deep'} ${i === fase ? 'font-bold' : ''}`}
              >
                {f.year}
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          aria-label={ultima ? t.projects.title : t.timeline.next}
          onClick={avancar}
          className="md:hidden w-16 font-bold text-2xl border-[3px] border-paper bg-verde text-ink rounded-lg cursor-pointer active:bg-paper"
        >
          &#8594;
        </button>
        </div>
      </div>
    </Tela>
  )
}
