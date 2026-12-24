import { useEffect, useState } from 'react'
import { semMovimento } from '../lib/gsap'
import folha from '../img/retrato.webp'

/* Posição de cada pose na folha 5x2 gerada por scripts/retrato.mjs. */
const POSE = {
  serio: 0,
  piscando: 1,
  rindo: 2,
  susto: 3,
  codando: 4,
  sorriso: 5,
  cavaleiro: 6,
  cavaleiroTeclado: 7,
  tecnico: 8,
  jogando: 9,
} as const

type Passo = [keyof typeof POSE, number]

/*
  Cada humor é um ciclo de poses, em ms, e um balanço em CSS (retrato-*).
  A pose é um desenho parado; é o balanço que dá vida a ela.
*/
const HUMOR = {
  serio: { ciclo: [['serio', 2600], ['piscando', 140], ['serio', 1700], ['piscando', 120], ['serio', 160], ['piscando', 120]], balanco: 'respira' },
  codando: { ciclo: [['codando', 1000]], balanco: 'digita' },
  susto: { ciclo: [['susto', 1000]], balanco: 'treme' },
  rindo: { ciclo: [['rindo', 1000]], balanco: 'ri' },
  sorriso: { ciclo: [['sorriso', 1000]], balanco: 'respira' },
  tecnico: { ciclo: [['tecnico', 1000]], balanco: 'respira' },
  cavaleiro: { ciclo: [['cavaleiro', 1000]], balanco: 'respira' },
  cavaleiroTeclado: { ciclo: [['cavaleiroTeclado', 1000]], balanco: 'ri' },
  jogando: { ciclo: [['jogando', 1000]], balanco: 'digita' },
} satisfies Record<string, { ciclo: Passo[]; balanco: string }>

export type Humor = keyof typeof HUMOR

export default function Retrato({
  humor,
  className,
  rotulo,
}: {
  humor: Humor
  className: string
  /** Sem rótulo o retrato é decoração e some pro leitor de tela. */
  rotulo?: string
}) {
  const [passo, setPasso] = useState({ humor, i: 0 })
  const { ciclo, balanco }: { ciclo: Passo[]; balanco: string } = HUMOR[humor]
  // Trocou de humor: recomeça da primeira pose, sem esperar o relógio.
  const i = passo.humor === humor ? passo.i % ciclo.length : 0
  const [pose, duracao] = ciclo[i]

  useEffect(() => {
    if (ciclo.length < 2 || semMovimento()) return
    const id = setTimeout(() => setPasso({ humor, i: i + 1 }), duracao)
    return () => clearTimeout(id)
  }, [humor, i, duracao, ciclo.length])

  const n = POSE[pose]
  return (
    <div
      {...(rotulo ? { role: 'img', 'aria-label': rotulo } : { 'aria-hidden': true })}
      className={`aspect-square overflow-hidden ${className}`}
    >
      <div
        className={`retrato-${balanco} w-full h-full bg-no-repeat`}
        style={{
          backgroundImage: `url(${folha})`,
          backgroundSize: '500% 200%',
          backgroundPosition: `${(n % 5) * 25}% ${Math.floor(n / 5) * 100}%`,
        }}
      />
    </div>
  )
}
