import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { semMovimento } from './lib/gsap'
import { abertura, CENAS, cenaDoEndereco, NavegacaoContext, type Cena } from './lib/cenas'
import SpinCursor from './components/originkit/ui/spin-cursor'
import LangToggle from './components/LangToggle'
import Inicio from './sections/Inicio'
import Trajetoria from './sections/Trajetoria'
import Projetos from './sections/Projetos'
import Tecnologias from './sections/Tecnologias'
import Contato from './sections/Contato'

const TELAS: Record<Cena, () => React.JSX.Element> = {
  inicio: Inicio,
  trajetoria: Trajetoria,
  projetos: Projetos,
  stack: Tecnologias,
  contato: Contato,
}

/*
  O site é uma tela por vez, sem rolagem entre seções. Saindo do menu,
  a tela da máquina cresce até virar a página. Entre as outras, uma empurra a
  seguinte (veja ::view-transition no index.css).

  O endereço muda junto (#projetos), então o botão voltar do celular funciona
  e dá pra mandar o link de uma tela específica.
*/
export default function App() {
  const [cena, setCena] = useState<Cena>(cenaDoEndereco)
  const atual = useRef(cena)
  const ocupado = useRef(false)

  const trocar = useCallback(async function trocar(nova: Cena, gravar: boolean): Promise<void> {
    if (ocupado.current || nova === atual.current) return
    ocupado.current = true
    abertura.feita = true

    const avanca = CENAS.indexOf(nova) > CENAS.indexOf(atual.current)
    const mostrar = () => {
      atual.current = nova
      if (gravar) {
        const url = nova === 'inicio' ? window.location.pathname : `#${nova}`
        window.history.pushState(null, '', url)
      }
      flushSync(() => setCena(nova))
      window.scrollTo(0, 0)
      // Quem usa leitor de tela precisa saber que o conteúdo mudou.
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
    }

    // Navegador sem suporte só troca a tela, sem efeito.
    if (!document.startViewTransition || semMovimento()) {
      mostrar()
    } else {
      const peloMenu = nova === 'inicio' || atual.current === 'inicio'
      document.documentElement.dataset.direcao = peloMenu ? (avanca ? 'mergulha' : 'emerge') : avanca ? 'avanca' : 'volta'
      // finished rejeita se a aba for escondida no meio. A tela já trocou.
      await document.startViewTransition(mostrar).finished.catch(() => {})
    }

    ocupado.current = false
    // Voltar apertado no meio da troca: o endereço já mudou, a tela alcança.
    if (cenaDoEndereco() !== atual.current) void trocar(cenaDoEndereco(), false)
  }, [])

  useEffect(() => {
    const aoVoltar = () => void trocar(cenaDoEndereco(), false)
    window.addEventListener('popstate', aoVoltar)
    return () => window.removeEventListener('popstate', aoVoltar)
  }, [trocar])

  const irPara = useCallback((c: Cena) => void trocar(c, true), [trocar])
  const Tela = TELAS[cena]

  return (
    <NavegacaoContext.Provider value={irPara}>
      <LangToggle />
      <SpinCursor />
      <main data-cena={cena} className="font-display">
        <Tela key={cena} />
      </main>
    </NavegacaoContext.Provider>
  )
}
