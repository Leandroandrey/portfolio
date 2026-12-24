import { useEffect, useState } from 'react'
import folha from '../img/corpo.webp'

/* Quadros da folha 4x5: a primeira linha é o passo, as outras são poses. */
const POSE = {
  parado: 4,
  convida: 5,
  aperta: 6,
  bracos: 7,
  ferramenta: 8,
  notebook: 9,
  jogando: 10,
  comemora: 11,
  pendurado: 12,
  chutaEsquerda: 13,
  chutaDireita: 14,
  caindo: 15,
  aterrissa: 16,
  tonto: 17,
  levanta: 18,
  limpa: 19,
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
        backgroundSize: '400% 500%',
        backgroundPosition: `${((n % 4) / 3) * 100}% ${Math.floor(n / 4) * 25}%`,
        transform: paraTras ? 'scaleX(-1)' : undefined,
      }}
    />
  )
}
