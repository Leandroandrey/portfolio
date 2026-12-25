import { useEffect, useRef, useState, type PointerEvent, type RefObject, type TouchEvent } from 'react'
import { gsap, semMovimento } from './gsap'

const JA_PEGOU = 'ja-pegou'

// Navegador que bloqueia o armazenamento só perde a memória da dica.
function lembrarQuePegou() {
  try {
    localStorage.setItem(JA_PEGOU, '1')
  } catch {
    /* sem armazenamento */
  }
}

function jaPegou() {
  // Em desenvolvimento a dica volta a cada recarga, pra dar pra conferir.
  if (import.meta.env.DEV) return false
  try {
    return localStorage.getItem(JA_PEGOU) === '1'
  } catch {
    return false
  }
}

const GRAVIDADE = 0.0034 // px por ms²

/** O que o personagem está fazendo enquanto é carregado, cai e se recompõe. */
export type Acao =
  | 'pendurado'
  | 'chutaEsquerda'
  | 'chutaDireita'
  | 'caindo'
  | 'aterrissa'
  | 'tonto'
  | 'levanta'
  | 'limpa'

/* Carregado, ele alterna entre desistir e espernear. */
const NO_AR: [Acao, number][] = [
  ['pendurado', 750],
  ['chutaEsquerda', 190],
  ['chutaDireita', 190],
  ['chutaEsquerda', 190],
  ['chutaDireita', 190],
  ['pendurado', 1300],
  ['chutaDireita', 220],
  ['chutaEsquerda', 220],
]

type Pega = {
  id: number
  /** Distância do dedo até a posição do personagem. */
  dx: number
  dy: number
  centro: number
  metade: number
  x: number
  y: number
  t: number
  vx: number
  vy: number
}

/**
 * Deixa segurar o personagem pela gola, arrastar e jogar. Ele cai no chão e
 * fica onde caiu, menos na frente da máquina, porque ali taparia os botões.
 *
 * `corpo` é quem se move; `obstaculo` é a máquina.
 */
export function useAgarrar(
  corpo: RefObject<HTMLElement | null>,
  obstaculo: RefObject<HTMLElement | null>,
  liberado: boolean,
) {
  const [acao, setAcao] = useState<Acao | null>(null)
  const [naDireita, setNaDireita] = useState(false)
  // Quem nunca pegou o personagem ainda não sabe que dá.
  const [novato, setNovato] = useState(() => !jaPegou())
  const pega = useRef<Pega | null>(null)
  const queda = useRef<gsap.core.Timeline | null>(null)
  const relogio = useRef(0)

  /** Interrompe o que ele estiver fazendo, sem tirar do lugar. */
  const cancelar = () => {
    clearTimeout(relogio.current)
    queda.current?.kill()
    gsap.killTweensOf(corpo.current)
    pega.current = null
    setAcao(null)
  }

  useEffect(() => {
    const el = corpo.current
    return () => {
      clearTimeout(relogio.current)
      queda.current?.kill()
      gsap.killTweensOf(el)
    }
  }, [corpo])

  // O lugar onde ele caiu é medido na largura da janela. Se ela muda (celular
  // virado, janela diminuída), ele poderia ficar fora da tela: volta pro lugar.
  useEffect(() => {
    let largura = window.innerWidth
    const aoMudar = () => {
      if (window.innerWidth === largura) return
      largura = window.innerWidth
      if (!liberado) return
      clearTimeout(relogio.current)
      queda.current?.kill()
      pega.current = null
      gsap.killTweensOf(corpo.current)
      gsap.set(corpo.current, { x: 0, y: 0, rotation: 0 })
      setAcao(null)
      setNaDireita(false)
    }
    window.addEventListener('resize', aoMudar)
    return () => window.removeEventListener('resize', aoMudar)
  }, [corpo, liberado])

  const aplicar = (p: Pega) =>
    gsap.set(corpo.current, {
      x: p.x - p.dx,
      // O chão segura: não dá pra enterrar o personagem.
      y: Math.min(0, p.y - p.dy),
    })

  const espernear = (i = 0) => {
    const [nome, ms] = NO_AR[i % NO_AR.length]
    setAcao(nome)
    if (!semMovimento()) relogio.current = window.setTimeout(() => espernear(i + 1), ms)
  }

  const agarrar = (e: PointerEvent<HTMLElement>) => {
    if (!liberado || pega.current || e.button !== 0) return
    const el = corpo.current!
    cancelar()
    setNovato(false)
    lembrarQuePegou()
    gsap.set(el, { rotation: 0 })
    const x = Number(gsap.getProperty(el, 'x'))
    const y = Number(gsap.getProperty(el, 'y'))
    const area = e.currentTarget.getBoundingClientRect()
    const centro = area.left + area.width / 2 - x
    e.currentTarget.setPointerCapture(e.pointerId)
    const p: Pega = {
      id: e.pointerId,
      dx: e.clientX - x,
      dy: e.clientY - y,
      centro,
      metade: area.width / 2,
      x: e.clientX,
      y: e.clientY,
      t: e.timeStamp,
      vx: 0,
      vy: 0,
    }
    pega.current = p
    // Onde quer que tenha clicado, a gola sobe até a mão.
    gsap.to(p, {
      dx: centro,
      dy: area.top - y + area.height * 0.16,
      duration: semMovimento() ? 0 : 0.2,
      ease: 'power2.out',
      onUpdate: () => {
        if (pega.current === p) aplicar(p)
      },
    })
    setNaDireita(false)
    espernear()
  }

  const mover = (e: PointerEvent) => {
    const p = pega.current
    if (!p || p.id !== e.pointerId) return
    const dt = Math.max(1, e.timeStamp - p.t)
    p.vx = p.vx * 0.6 + ((e.clientX - p.x) / dt) * 0.4
    p.vy = p.vy * 0.6 + ((e.clientY - p.y) / dt) * 0.4
    p.x = e.clientX
    p.y = e.clientY
    p.t = e.timeStamp
    aplicar(p)
    if (semMovimento()) return
    // As pernas ficam pra trás e depois balançam até parar, como um pêndulo.
    gsap
      .timeline({ overwrite: true })
      .to(corpo.current, {
        rotation: gsap.utils.clamp(-32, 32, p.vx * 22),
        duration: 0.12,
        overwrite: 'auto',
      })
      .to(corpo.current, { rotation: 0, duration: 1.6, ease: 'elastic.out(1.1, 0.3)' })
  }

  const soltar = (e: PointerEvent) => {
    const p = pega.current
    if (!p || p.id !== e.pointerId) return
    const el = corpo.current!
    cancelar()
    gsap.killTweensOf(p)
    // Parou a mão antes de soltar: cai reto.
    const parado = e.timeStamp - p.t > 90
    const vx = parado ? 0 : gsap.utils.clamp(-2.5, 2.5, p.vx)
    const vy = parado ? 0 : gsap.utils.clamp(-1.6, 0, p.vy)
    const y = Number(gsap.getProperty(el, 'y'))
    const altura = -y + (vy * vy) / (2 * GRAVIDADE)
    const subida = -vy / GRAVIDADE / 1000
    const descida = Math.max(0.05, Math.sqrt((2 * altura) / GRAVIDADE) / 1000)
    const voo = subida + descida

    const m = obstaculo.current!.getBoundingClientRect()
    let centro = gsap.utils.clamp(
      p.metade,
      window.innerWidth - p.metade,
      p.centro + p.x - p.dx + vx * voo * 1000,
    )
    if (centro + p.metade > m.left && centro - p.metade < m.right) {
      const cabeNaDireita = m.right + p.metade * 2 <= window.innerWidth
      centro =
        cabeNaDireita && centro > m.left + m.width / 2 ? m.right + p.metade : m.left - p.metade
    }
    const x = centro - p.centro
    setNaDireita(centro > m.left + m.width / 2)

    if (semMovimento()) {
      gsap.set(el, { x, y: 0, rotation: 0 })
      return
    }

    const tombo = altura > el.offsetHeight * 0.18
    setAcao(tombo ? 'caindo' : altura > 12 ? 'pendurado' : 'aterrissa')
    const tl = gsap.timeline({ onComplete: () => setAcao(null) })
    tl.to(el, { x, duration: voo, ease: 'none' }, 0)
      .to(el, { rotation: 0, duration: voo, ease: 'power1.in' }, 0)
      .to(el, { y: -altura, duration: subida, ease: 'power1.out' }, 0)
      .to(el, { y: 0, duration: descida, ease: 'power1.in' }, subida)
    // Caiu de alto: estatelado primeiro, e só depois se apoia e levanta.
    // De baixo é só dobrar o joelho.
    tl.call(() => setAcao(tombo ? 'tonto' : 'aterrissa'), [], voo)
    if (tombo) {
      // Um quique curto e o susto.
      tl.to(el, { y: -14, duration: 0.09, ease: 'power1.out' })
        .to(el, { y: 0, duration: 0.09, ease: 'power1.in' })
        .call(() => setAcao('levanta'), [], '+=1.5')
        .call(() => setAcao('limpa'), [], '+=0.55')
        .to(el, { y: 0, duration: 1.2 })
    } else {
      tl.call(() => setAcao('levanta'), [], '+=0.22').to(el, { y: 0, duration: 0.22 })
    }
    queda.current = tl
  }

  return {
    acao,
    novato,
    naDireita,
    setNaDireita,
    cancelar,
    area: {
      onPointerDown: agarrar,
      onPointerMove: mover,
      onPointerUp: soltar,
      onPointerCancel: soltar,
      // Arrastar o personagem não é o gesto de trocar de tela.
      onTouchStart: (e: TouchEvent) => e.stopPropagation(),
    },
  }
}
