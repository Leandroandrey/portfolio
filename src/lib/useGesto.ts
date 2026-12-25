import { useEffect, useRef } from 'react'

/**
 * Roda do mouse, dedo e setas avançam ou voltam de tela, no lugar da rolagem.
 *
 * Tela mais alta que o aparelho continua rolando normalmente: o gesto
 * vertical só conta quando ela já está encostada no fim (ou no topo).
 */
export function useGesto(avancar?: () => void, voltar?: () => void) {
  const acoes = useRef({ avancar, voltar })
  useEffect(() => {
    acoes.current = { avancar, voltar }
  })

  useEffect(() => {
    const abriuEm = performance.now()
    let ultimaRoda = abriuEm
    let ultimaAcao = abriuEm
    // Infinito: a inércia que sobrou da tela anterior não conta como empurrão.
    let ultimoDelta = Infinity
    // A roda que trouxe a pessoa até aqui precisa parar antes de valer de novo,
    // senão um giro só atravessa várias telas.
    let parou = false
    let toque: { x: number; y: number; fim: boolean; topo: boolean } | null = null

    const noFim = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    const noTopo = () => window.scrollY <= 4

    const aoRodar = (e: WheelEvent) => {
      // Ctrl + roda é zoom.
      if (e.ctrlKey || Math.abs(e.deltaY) < 4) return
      const agora = performance.now()
      const forca = Math.abs(e.deltaY)
      // A inércia do trackpad só perde força. Evento que mantém ou aumenta é a
      // roda do mouse girando sem parar, e continua valendo.
      const empurrou = forca >= 80 && forca >= ultimoDelta
      if (agora - ultimaRoda > 220) parou = true
      const gestoNovo = agora - ultimaRoda > 220 || empurrou
      ultimaRoda = agora
      ultimoDelta = forca
      // Um passo por vez, com tempo da animação anterior aparecer.
      if (!parou || !gestoNovo || agora - abriuEm < 600 || agora - ultimaAcao < 450) return
      const acao =
        e.deltaY > 0 ? noFim() && acoes.current.avancar : noTopo() && acoes.current.voltar
      if (!acao) return
      ultimaAcao = agora
      acao()
    }
    const aoTocar = (e: TouchEvent) => {
      const p = e.touches[0]
      toque = e.touches.length === 1 ? { x: p.clientX, y: p.clientY, fim: noFim(), topo: noTopo() } : null
    }
    const aoSoltar = (e: TouchEvent) => {
      if (!toque) return
      const dx = e.changedTouches[0].clientX - toque.x
      const dy = e.changedTouches[0].clientY - toque.y
      const { fim, topo } = toque
      toque = null
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) acoes.current.avancar?.()
        else acoes.current.voltar?.()
      } else if (dy < -80 && fim) acoes.current.avancar?.()
      else if (dy > 80 && topo) acoes.current.voltar?.()
    }
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') acoes.current.avancar?.()
      if (e.key === 'ArrowLeft') acoes.current.voltar?.()
    }

    window.addEventListener('wheel', aoRodar, { passive: true })
    window.addEventListener('touchstart', aoTocar, { passive: true })
    window.addEventListener('touchend', aoSoltar, { passive: true })
    window.addEventListener('keydown', aoTeclar)
    return () => {
      window.removeEventListener('wheel', aoRodar)
      window.removeEventListener('touchstart', aoTocar)
      window.removeEventListener('touchend', aoSoltar)
      window.removeEventListener('keydown', aoTeclar)
    }
  }, [])
}
