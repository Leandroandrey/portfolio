import Tela from '../components/Tela'
import Corpo from '../components/Corpo'
import TechIcon from '../components/TechIcon'
import { STACK } from '../data/contact'
import { useT } from '../i18n/useT'

/** As tecnologias como inventário de jogo: um item por espaço. */
export default function Tecnologias() {
  const { t } = useT()
  return (
    <Tela cena="stack" titulo={t.stack.title} className="bg-paper">
      <ul className="flex-1 content-center grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 px-5 md:px-12 pt-6">
        {STACK.map((tech) => (
          <li
            key={tech}
            className="entra flex flex-col items-center justify-center gap-2.5 md:gap-4 aspect-[1/0.92] md:aspect-[1.55/1] border-[3px] border-ink rounded-xl bg-white hover:bg-verde text-center px-1"
          >
            <TechIcon name={tech} tamanho="lg" />
            <span className="font-bold text-[0.78rem] md:text-base leading-tight">{tech}</span>
          </li>
        ))}
        {/* O 18º espaço fecha a grade. */}
        <li
          aria-hidden="true"
          className="relative overflow-hidden aspect-[1/0.92] md:aspect-[1.55/1] border-[3px] border-ink rounded-xl bg-verde"
        >
          <Corpo andando={false} pose="notebook" className="absolute left-[46%] -translate-x-1/2 top-[2%] h-[215%]" />
        </li>
      </ul>
    </Tela>
  )
}
