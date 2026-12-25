import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, semMovimento, SplitText } from '../lib/gsap'
import { abertura, useIrPara } from '../lib/cenas'
import { useAgarrar, type Acao } from '../lib/useAgarrar'
import { useGesto } from '../lib/useGesto'
import type { Copy } from '../i18n/dictionary'
import { useT } from '../i18n/useT'
import totem from '../img/totem.webp'
import chao from '../img/sombra.svg?no-inline'
import aberta from '../img/cursores/pega.png'
import fechada from '../img/cursores/fechada.png'
import Corpo, { type PoseCorpo } from './Corpo'

/**
 * chegando: no celular ele entra andando pela esquerda.
 * espera: a máquina convida e ele aponta pra ela.
 * andando, apertando: ele vai até lá e abre a trajetória.
 * menu: já está ao lado da máquina, com as quatro opções na tela.
 */
type Estado = 'chegando' | 'espera' | 'andando' | 'apertando' | 'menu'

/* Parado ao lado da máquina ele só troca de postura, sem disputar atenção com
   o menu. As outras poses aparecem na trajetória e no contato. */
const DESCANSO: { pose: PoseCorpo; ms: number }[] = [
  { pose: 'parado', ms: 9000 },
  { pose: 'bracos', ms: 6000 },
]

/* Abaixado ele ocupa mais chão. */
const SOMBRA: Record<string, string> = {
  aterrissa: 'bottom-[2.5%] h-[7%] w-[66%] -ml-[33%]',
  levanta: 'bottom-[2.5%] h-[7%] w-[60%] -ml-[30%]',
  tonto: '-bottom-[5%] h-[13%] w-[80%] -ml-[41%]',
}

function falaDaAcao(acao: Acao, falas: Copy['machine']['toss']) {
  if (acao === 'caindo') return falas.falling
  if (acao === 'tonto') return falas.dizzy
  if (acao === 'limpa') return falas.fine
  return acao === 'aterrissa' || acao === 'levanta' ? null : falas.held
}

/**
 * A máquina de autoatendimento da abertura, que também é o menu do site.
 *
 * Quem chega vê um botão só. Ao tocar nele, o próprio Leandro anda até a
 * máquina e aperta "Trajetória". Quem não quer a cena vai direto ao menu.
 *
 * O corpo da máquina é um desenho; só o que está na tela dela é HTML.
 */
export default function Maquina() {
  const root = useRef<HTMLDivElement>(null)
  const boneco = useRef<HTMLDivElement>(null)
  const figura = useRef<HTMLDivElement>(null)
  const caixa = useRef<HTMLDivElement>(null)
  const sombra = useRef<HTMLImageElement>(null)
  const [estado, setEstado] = useState<Estado>(() => (abertura.feita ? 'menu' : 'espera'))
  // Só o valor de partida: daí em diante quem mexe é o GSAP.
  const [falta] = useState(abertura.feita ? 0 : 1)
  const [apontada, setApontada] = useState<number | null>(null)
  const [passo, setPasso] = useState(0)
  const [ligou, setLigou] = useState(abertura.feita || semMovimento())
  const irPara = useIrPara()
  const agarre = useAgarrar(figura, caixa, ligou && (estado === 'espera' || estado === 'menu'))
  const { t } = useT()

  const espera = estado === 'espera' || estado === 'chegando'
  const op = apontada === null ? null : t.machine.ops[apontada]
  const titulo = op ? op.label : t.machine.hello
  const falas = op ? op.out : espera ? t.machine.intro.slice(0, 1) : t.machine.intro

  useEffect(() => {
    if (estado !== 'menu' || semMovimento()) return
    const id = setTimeout(() => setPasso((p) => (p + 1) % DESCANSO.length), DESCANSO[passo].ms)
    return () => clearTimeout(id)
  }, [estado, passo])

  // O aperto do botão, depois que ele chega.
  useEffect(() => {
    if (estado !== 'apertando') return
    const id = setTimeout(() => irPara('trajetoria'), 700)
    return () => clearTimeout(id)
  }, [estado, irPara])

  useEffect(() => {
    const el = boneco.current
    return () => gsap.killTweensOf(el)
  }, [])

  // A sombra fica no chão: acompanha ele de lado e encolhe quando ele sobe.
  useEffect(() => {
    const seguir = () => {
      const el = figura.current
      if (!el || !sombra.current) return
      const altura = Math.max(0, -Number(gsap.getProperty(el, 'y'))) / el.offsetHeight
      const perto = 1 - Math.min(0.55, altura * 0.7)
      gsap.set(sombra.current, {
        x: Number(gsap.getProperty(el, 'x')),
        scale: perto,
        opacity: Number(gsap.getProperty(el, 'opacity')) * perto,
      })
    }
    gsap.ticker.add(seguir)
    return () => gsap.ticker.remove(seguir)
  }, [])

  const andar = (chegada: Estado) => {
    if (semMovimento()) {
      gsap.set(boneco.current, { '--falta': 0 })
      if (chegada === 'menu') setEstado('menu')
      else irPara('trajetoria')
      return
    }
    // Ele pode ter sido jogado pra longe: anda de onde estiver, no mesmo ritmo.
    agarre.cancelar()
    gsap.set(figura.current, { y: 0, rotation: 0, autoAlpha: 1 })
    const { m41 } = new DOMMatrix(getComputedStyle(boneco.current!).transform)
    const distancia = m41 + Number(gsap.getProperty(figura.current, 'x'))
    // Já está do lado da máquina: é só esticar o braço.
    if (Math.abs(distancia) < 8) {
      setEstado(chegada)
      return
    }
    const duration = gsap.utils.clamp(
      0.35,
      2.2,
      Math.abs(distancia) / (boneco.current!.offsetHeight * 0.45),
    )
    agarre.setNaDireita(distancia > 0)
    setEstado('andando')
    gsap.to(figura.current, { x: 0, duration, ease: 'none' })
    gsap.to(boneco.current, {
      '--falta': 0,
      duration,
      ease: 'none',
      onComplete: () => {
        agarre.setNaDireita(false)
        setEstado(chegada)
      },
    })
  }

  // Rolar também começa a cena. Rolou de novo, pula direto.
  useGesto(() => (espera ? andar('apertando') : irPara('trajetoria')))

  useGSAP(
    () => {
      if (semMovimento() || abertura.feita) return
      // No celular ele já nasce do lado da máquina, então a caminhada é a
      // entrada. Em tela larga ela fica guardada pro botão.
      const estreita = !window.matchMedia('(min-width: 64rem)').matches
      const entrada = estreita
        ? gsap.from('.mq-boneco', {
            x: -260,
            duration: 1.4,
            ease: 'none',
            onStart: () => setEstado((e) => (e === 'espera' ? 'chegando' : e)),
            onComplete: () => setEstado((e) => (e === 'chegando' ? 'espera' : e)),
          })
        : gsap.from('.mq-boneco', { yPercent: 6, autoAlpha: 0 })
      gsap
        .timeline({ onComplete: () => setLigou(true), defaults: { ease: 'back.out(1.5)', duration: 0.42 } })
        .from('.mq-corpo', { y: -120, autoAlpha: 0, ease: 'bounce.out', duration: 0.7 })
        .add(entrada, '-=0.25')
        .to('.mq-apagada', { scaleY: 0, duration: 0.28, ease: 'power3.in' })
        .from('.mq-op', { scale: 0.6, autoAlpha: 0, stagger: 0.08 })
    },
    { scope: root },
  )

  // A fala entra letra por letra, como caixa de diálogo de RPG. Na primeira
  // vez espera a máquina ligar.
  useGSAP(
    () => {
      if (semMovimento()) return
      const fala = SplitText.create('.mq-fala', { type: 'words,chars', aria: 'none' })
      gsap.from(fala.chars, {
        autoAlpha: 0,
        duration: 0.01,
        stagger: 0.018,
        delay: ligou ? 0 : 1.2,
      })
      return () => fala.revert()
    },
    { scope: root, dependencies: [titulo, espera], revertOnUpdate: true },
  )

  const descanso = DESCANSO[passo]
  const { acao } = agarre
  const pose: PoseCorpo = acao
    ? acao
    : estado === 'menu' ? descanso.pose : estado === 'apertando' ? 'aperta' : espera ? 'convida' : 'parado'
  const balao = acao
    ? falaDaAcao(acao, t.machine.toss)
    : estado === 'espera'
    ? // Só convida depois que o botão aparece na tela da máquina.
      ligou ? t.machine.invite : null
    : null

  const dica = agarre.novato && ligou && !acao && (estado === 'espera' || estado === 'menu')
  const noChao = acao === 'aterrissa' || acao === 'tonto' || acao === 'levanta'

  return (
    <div
      ref={root}
      className="maquina relative select-none text-ink"
    >
      <div ref={caixa} className="mq-corpo relative">
        <img src={chao} alt="" draggable={false} className="absolute -left-[7%] w-[114%] max-w-none bottom-[-1.6%] h-[4%]" />
        <img src={totem} alt="" draggable={false} width={720} height={1024} className="relative block w-full h-auto" />

        {/* Exatamente em cima do vidro desenhado na imagem. */}
        <div className="mq-tela absolute left-[11.6%] top-[4.6%] w-[76.9%] h-[43%] overflow-hidden bg-ink text-paper flex flex-col p-2.5 lg:p-[clamp(0.6rem,1.6svh,0.9rem)]">
          <p className="font-black text-lg lg:text-xl leading-none tracking-tight text-verde">
            {titulo}
          </p>
          {/* No menu as teclas ficam em cima, na altura do dedo dele. */}
          <ul
            aria-live="polite"
            className={`space-y-0.5 text-xs lg:text-[clamp(0.76rem,1.6svh,0.9rem)] leading-snug ${espera ? 'mt-2' : 'order-2 mt-auto pt-1.5 max-sm:[&>li:not(:last-child)]:hidden'}`}
          >
            {falas.map((linha) => (
              <li key={linha} className="mq-fala">
                {linha}
              </li>
            ))}
          </ul>

          {espera ? (
            <div className="grid gap-1.5 mt-auto">
              <button
                type="button"
                onClick={() => andar('apertando')}
                className="mq-op comecar min-h-14 bg-verde text-ink font-black text-xl lg:text-2xl tracking-tight cursor-pointer hover:bg-paper focus-visible:bg-paper active:translate-y-0.5"
              >
                {t.machine.start} &#9654;
              </button>
              <button
                type="button"
                onClick={() => andar('menu')}
                className="mq-op min-h-9 text-[0.8rem] underline underline-offset-4 cursor-pointer hover:text-verde focus-visible:text-verde"
              >
                {t.machine.skip}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5 lg:gap-2 mt-2 order-1">
              {t.machine.ops.map((o, i) => (
                <button
                  key={o.target}
                  type="button"
                  // O dedo dele alcança a primeira tecla: nessa, é ele quem aperta.
                  // Clicou de novo no meio do caminho, vai direto.
                  onClick={() =>
                    o.target === 'trajetoria' && estado === 'menu'
                      ? andar('apertando')
                      : irPara(o.target)
                  }
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setApontada(i)}
                  onPointerLeave={() => setApontada(null)}
                  onFocus={() => setApontada(i)}
                  onBlur={() => setApontada(null)}
                  className={`min-h-10 lg:min-h-11 px-2 lg:px-2.5 text-left font-bold text-[0.8rem] lg:text-[0.9rem] text-ink cursor-pointer hover:bg-verde focus-visible:bg-verde active:translate-y-0.5 ${
                    estado === 'apertando' && o.target === 'trajetoria'
                      ? 'bg-verde translate-y-0.5 scale-95'
                      : 'bg-paper'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          )}

          {/* Só existe na abertura: quem volta ao menu encontra a tela ligada. */}
          {ligou ? null : (
            <div aria-hidden="true" className="mq-apagada absolute inset-0 bg-ink" />
          )}
        </div>
      </div>

      {/* --falta é quanto do caminho até a máquina ainda falta, de 1 a 0. */}
      <div
        ref={boneco}
        aria-hidden="true"
        className="boneco absolute pointer-events-none"
        style={{ '--falta': falta } as React.CSSProperties}
      >
        <img
          ref={sombra}
          src={chao}
          alt=""
          draggable={false}
          className={`absolute left-1/2 ${SOMBRA[acao ?? ''] ?? 'bottom-[3.2%] h-[5.4%] w-[44%] -ml-[22%]'}`}
        />
        <div ref={figura} className="mq-boneco relative h-full origin-[50%_16%]">
          <Corpo
            andando={estado === 'andando' || estado === 'chegando'}
            paraTras={agarre.naDireita}
            pose={pose}
            sombra={false}
            // Sentado, quem encosta no piso é o corpo, desenhado mais alto que o pé.
            className={`h-full ${dica ? 'dica-corpo' : ''} ${acao === 'tonto' ? 'translate-y-[8.5%]' : ''}`}
          />
          <div
            {...agarre.area}
            className="absolute inset-y-0 left-[33%] right-[34%] pointer-events-auto touch-none cursor-grab active:cursor-grabbing"
          />
          {/* Uma mão vem, puxa ele pela gola e solta: é assim que se brinca. Some
              pra sempre depois que a pessoa pega ele. */}
          {dica ? (
            <span className="dica-mao absolute left-[53.5%] top-[20.5%] size-8 [image-rendering:pixelated] pointer-events-none">
              <img src={aberta} alt="" draggable={false} className="dica-aberta absolute inset-0 size-full" />
              <img src={fechada} alt="" draggable={false} className="dica-fechada absolute inset-0 size-full" />
            </span>
          ) : null}
          {balao ? (
            <span
              key={balao}
              className={`balao absolute left-[41%] ${noChao ? 'bottom-[64%]' : 'bottom-[96%]'} whitespace-nowrap bg-white border-[3px] border-ink px-2 lg:px-3 py-1 font-mono font-bold text-xs lg:text-sm`}
            >
              {balao}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  )
}
