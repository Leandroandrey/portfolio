import { useState } from 'react'
import Tela from '../components/Tela'
import Corpo from '../components/Corpo'
import TechBloco from '../components/TechBloco'
import { STACK, type Grupo } from '../data/contact'
import { PROJECTS } from '../data/projects'
import type { TechName } from '../data/tech'
import oficina from '../img/cenarios/oficina.webp'
import { useT } from '../i18n/useT'

/** Nos projetos o nome vem com a versão da época: Angular 13, .NET 8. */
const familia = (nome: string) => nome.replace(/ \d+$/, '')

const projetosCom = (nome: TechName) =>
  PROJECTS.filter((p) =>
    p.techs.some((t) => familia(t) === familia(nome) || t.startsWith(`${nome} `)),
  ).length

/*
  Em tela larga são oito vagas por linha: um grupo grande e um par lado a
  lado. O de quatro ocupa a linha inteira, com vagas duplas.
*/
const LARGURA: Record<number, { grupo: string; itens: string }> = {
  2: { grupo: 'lg:col-span-2', itens: 'grid-cols-2' },
  4: { grupo: 'lg:col-span-8', itens: 'grid-cols-2 lg:grid-cols-4' },
  5: { grupo: 'lg:col-span-6', itens: 'grid-cols-3 lg:grid-cols-6' },
  6: { grupo: 'lg:col-span-6', itens: 'grid-cols-3 lg:grid-cols-6' },
}

/**
 * As tecnologias como inventário de jogo, separadas por tipo. O item escolhido
 * faz o personagem contar em quantos projetos do site ele aparece.
 */
export default function Tecnologias() {
  const [item, setItem] = useState<{ nome: TechName; grupo: Grupo } | null>(null)
  const { t } = useT()

  const vezes = item ? projetosCom(item.nome) : 0
  const fala = !item
    ? t.stack.hint
    : vezes === 0
      ? `${item.nome}: ${t.stack.groups[item.grupo]}.`
      : (vezes === 1 ? t.stack.usedOnce : t.stack.used)
          .replace('{tech}', familia(item.nome))
          .replace('{n}', String(vezes))

  return (
    <Tela cena="stack" titulo={t.stack.title} className="bg-paper">
      <div className="flex-1 flex flex-col lg:grid lg:grid-cols-[minmax(14rem,0.36fr)_1fr] gap-4 lg:gap-6 px-5 md:px-12 pt-5 lg:pt-2">
        {/* No celular ele para logo abaixo do Menu, senão a fala sai da vista. O
            papel em volta esconde os itens que passam por baixo. */}
        <div className="painel max-lg:sticky top-2 max-md:top-[4.5rem] z-20 max-lg:bg-paper max-lg:-mx-5 max-lg:px-5 lg:contents">
        <div className="entra relative overflow-hidden h-36 md:h-40 shrink-0 lg:h-auto border-[3px] border-ink rounded-xl bg-verde">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-no-repeat [background-size:auto_190%] lg:[background-size:auto_100%] [background-position:6%_72%] lg:[background-position:4%_bottom]"
            style={{ backgroundImage: `url(${oficina})` }}
          />
          <p
            aria-live="polite"
            className="absolute z-10 top-3 right-3 max-lg:left-[42%] lg:top-4 lg:inset-x-4 bg-white border-[3px] border-ink px-3 py-2 font-mono font-bold text-xs lg:text-sm leading-snug lg:min-h-[4.2rem]"
          >
            {fala}
          </p>
          <Corpo
            andando={false}
            pose="notebook"
            className="absolute -left-[4.5rem] top-2 h-[19rem] lg:top-auto lg:left-1/2 lg:-translate-x-1/2 lg:bottom-[9%] lg:h-[min(72%,34rem)]"
          />
        </div>
        </div>

        <div className="grid lg:grid-cols-8 content-between gap-x-2 gap-y-3 lg:gap-y-1.5 lg:gap-x-2.5">
          {STACK.map(({ grupo, itens }) => (
            <section
              key={grupo}
              aria-labelledby={`grupo-${grupo}`}
              className={`entra ${LARGURA[itens.length].grupo}`}
            >
              <h2 id={`grupo-${grupo}`} className="font-mono font-bold text-xs 2xl:text-sm mb-1">
                {t.stack.groups[grupo]}
              </h2>
              <ul
                className={`grid gap-2 lg:gap-x-2.5 ${LARGURA[itens.length].itens}`}
              >
                {itens.map((tech) => {
                  const escolher = () => setItem({ nome: tech.nome, grupo })
                  return (
                    <li key={tech.nome}>
                      <button
                        type="button"
                        onClick={escolher}
                        onFocus={escolher}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && escolher()}
                        className={`w-full h-22 lg:h-[clamp(3.6rem,11svh,8rem)] flex flex-col items-center justify-center gap-1.5 border-[3px] border-ink rounded-lg px-1 cursor-pointer active:translate-y-0.5 ${item?.nome === tech.nome ? 'bg-verde' : 'bg-white'}`}
                      >
                        <TechBloco {...tech} />
                        <span className="font-bold text-[0.7rem] lg:text-[clamp(0.7rem,1.6svh,0.95rem)] tracking-tight leading-[1.1] text-balance">
                          {tech.nome}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Tela>
  )
}
