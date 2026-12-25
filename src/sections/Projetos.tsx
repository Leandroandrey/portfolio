import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, semMovimento } from '../lib/gsap'
import { etapaInicial, parou, useIrPara } from '../lib/cenas'
import Tela from '../components/Tela'
import Cartucho from '../components/Cartucho'
import TechIcon from '../components/TechIcon'
import { PROJECTS, type ProjectId } from '../data/projects'
import { useT } from '../i18n/useT'

const CAPAS = import.meta.glob<string>('../img/capas/*.webp', { eager: true, import: 'default' })
const capaDe = (id: ProjectId) => CAPAS[`../img/capas/${id}.webp`]

/**
 * Cada projeto é um cartucho. Os do trabalho não podem ter print da tela, e a
 * capa ilustrada mostra do que se trata sem expor nada da empresa.
 */
export default function Projetos() {
  const root = useRef<HTMLDivElement>(null)
  const [atual, setAtual] = useState(() => etapaInicial('projetos'))
  const irPara = useIrPara()
  const { t } = useT()
  const projeto = PROJECTS[atual]
  const texto = t.projects.items[projeto.id]
  const total = PROJECTS.length

  useGSAP(
    () => {
      if (semMovimento()) return
      gsap.from('.ficha > *', { x: 40, autoAlpha: 0, duration: 0.35, stagger: 0.05, ease: 'power3.out' })
    },
    { scope: root, dependencies: [atual], revertOnUpdate: true },
  )

  useEffect(() => {
    parou.projetos = atual
  }, [atual])

  const seta =
    'grid place-items-center w-12 h-12 rounded-lg border-[3px] border-paper text-2xl leading-none cursor-pointer hover:bg-verde hover:text-ink disabled:opacity-30 disabled:pointer-events-none'

  return (
    <Tela
      cena="projetos"
      titulo={t.projects.title}
      className="bg-ink text-paper"
      avancar={() => (atual < total - 1 ? setAtual(atual + 1) : irPara('stack'))}
      voltar={() => (atual > 0 ? setAtual(atual - 1) : irPara('trajetoria'))}
    >
      <div
        ref={root}
        className="flex-1 grid lg:grid-cols-[1.15fr_1fr] items-center gap-x-8 gap-y-5 pt-5 lg:pt-0"
      >
        <ul className="relative h-[16.5rem] md:h-[min(30rem,56svh)] [perspective:1100px]">
          {PROJECTS.map((p, i) => {
            const d = i - atual
            const longe = Math.abs(d)
            return (
              <li
                key={p.id}
                className="absolute left-1/2 top-1/2 w-[11.5rem] md:w-[min(20rem,36svh)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.2,0.9,0.25,1.1)] motion-reduce:transition-none"
                style={{
                  zIndex: total - longe,
                  opacity: longe > 2 ? 0 : 1,
                  pointerEvents: longe > 2 ? 'none' : undefined,
                  transform: `translate(-50%, -50%) translateX(${d * 58}%) translateZ(${longe * -190}px) rotateY(${Math.max(-1, Math.min(1, d)) * -42}deg)`,
                }}
              >
                <button
                  type="button"
                  tabIndex={longe > 2 ? -1 : undefined}
                  aria-label={t.projects.items[p.id].name}
                  aria-current={d === 0 ? 'true' : undefined}
                  onClick={() => setAtual(i)}
                  className={`block w-full cursor-pointer transition-[filter] duration-500 ${d === 0 ? '' : 'brightness-50 hover:brightness-90'}`}
                >
                  <Cartucho capa={capaDe(p.id)} nome={t.projects.items[p.id].name} />
                </button>
              </li>
            )
          })}
        </ul>

        <div className="px-5 md:px-12 lg:pl-0">
          <div className="flex items-center gap-3">
            <button type="button" aria-label={t.projects.prev} disabled={atual === 0} onClick={() => setAtual(atual - 1)} className={seta}>
              &#8592;
            </button>
            <button type="button" aria-label={t.projects.next} disabled={atual === total - 1} onClick={() => setAtual(atual + 1)} className={seta}>
              &#8594;
            </button>
            <p className="font-mono text-sm ml-1">
              {atual + 1} / {total}
            </p>
          </div>

          <div key={projeto.id} aria-live="polite" className="ficha mt-4 md:mt-6 min-h-[17rem] md:min-h-[22rem]">
            <p className="font-mono text-xs md:text-sm text-verde">{texto.tag}</p>
            <h2 className="font-black text-3xl md:text-5xl tracking-tight leading-[0.98] mt-2">{texto.name}</h2>
            <p className="text-base md:text-xl leading-snug mt-3 md:mt-4 max-w-xl">{texto.body}</p>
            <ul className="flex flex-wrap gap-2 mt-4 md:mt-5">
              {projeto.techs.map((tech) => (
                <li
                  key={tech}
                  className="flex items-center gap-2 font-mono text-[0.7rem] border-2 border-paper/40 rounded-full pl-1 pr-3 py-1 whitespace-nowrap"
                >
                  <TechIcon name={tech} />
                  {tech}
                </li>
              ))}
            </ul>
            {/* Só o projeto próprio tem link. Os de trabalho são da empresa. */}
            {projeto.url ? (
              <a
                href={projeto.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-5 font-bold bg-verde text-ink rounded-lg px-5 py-3 hover:bg-paper"
              >
                {t.projects.cta} &#8599;
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </Tela>
  )
}
