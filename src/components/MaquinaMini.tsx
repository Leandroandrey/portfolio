import folha from '../img/maquina.webp'
import chao from '../img/sombra.svg?no-inline'

/**
 * A máquina que ele leva pela trajetória, em pixel como os cenários. Cada fase
 * mostra um estágio da montagem: da estrutura vazia até ela pronta e ligada.
 */
export default function MaquinaMini({ nivel, className }: { nivel: number; className: string }) {
  const n = nivel - 1
  return (
    <div
      aria-hidden="true"
      className={`mm-nova aspect-square bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(${folha}), url(${chao})`,
        backgroundSize: '300% 200%, 62% 9%',
        backgroundPosition: `${((n % 3) / 2) * 100}% ${Math.floor(n / 3) * 100}%, 50% 95%`,
      }}
    />
  )
}
