import { useEffect, useState } from 'react'
import folha from '../img/corpo.webp'

/* Quadros da folha 4x4: a primeira linha é o passo, as outras são poses. */
const POSE = {
  parado: 4,
  convida: 5,
  aperta: 6,
  bracos: 7,
  pendurado: 8,
  chutaEsquerda: 9,
  chutaDireita: 10,
  caindo: 11,
  aterrissa: 12,
  tonto: 13,
  levanta: 14,
  limpa: 15,
} as const
export type PoseCorpo = keyof typeof POSE

/** O personagem de corpo inteiro. Andando, percorre os quatro quadros do passo. */
export default function Corpo({
  andando,
  paraTras = false,
  pose,
  className,
}: {
  andando: boolean
  paraTras?: boolean
  pose: PoseCorpo
  className: string
}) {
  const [quadro, setQuadro] = useState(0)

  useEffect(() => {
    if (!andando) return
    const id = setInterval(() => setQuadro((q) => (q + 1) % 4), 130)
    return () => clearInterval(id)
  }, [andando])

  const n = andando ? quadro : POSE[pose]
  return (
    <div
      aria-hidden="true"
      className={`aspect-[8/9] bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(${folha})`,
        backgroundSize: '400% 400%',
        backgroundPosition: `${((n % 4) / 3) * 100}% ${(Math.floor(n / 4) / 3) * 100}%`,
        transform: paraTras ? 'scaleX(-1)' : undefined,
      }}
    />
  )
}
