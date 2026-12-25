import { createContext, useContext } from 'react'

// A ordem é a de quem segue pelo botão "próximo". O nome vira o #hash.
/**
 * A abertura (máquina se montando, nome subindo) roda uma vez por visita.
 * Vira true quando ela termina ou quando a pessoa sai antes do fim: voltar ao
 * menu tem que mostrar o menu pronto.
 */
export const abertura = { feita: false }

/**
 * Onde a pessoa parou nas telas que têm etapas. Voltando da tela seguinte, ela
 * reencontra a mesma etapa; entrando pelo menu, começa do início.
 */
export const parou = { trajetoria: 0, projetos: 0 }
export const etapaInicial = (cena: keyof typeof parou) =>
  document.documentElement.dataset.direcao === 'volta' ? parou[cena] : 0

export const CENAS = ['inicio', 'trajetoria', 'projetos', 'stack', 'contato'] as const
export type Cena = (typeof CENAS)[number]

export function cenaDoEndereco(): Cena {
  const h = window.location.hash.slice(1)
  return CENAS.find((c) => c === h) ?? 'inicio'
}

export const NavegacaoContext = createContext<(cena: Cena) => void>(() => {})
export const useIrPara = () => useContext(NavegacaoContext)
