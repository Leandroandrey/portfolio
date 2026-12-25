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
        className="flex-1 max-md:flex max-md:flex-col md:grid lg:grid-cols-[1.15fr_1fr] items-center gap-x-8 gap-y-3 md:gap-y-5 pt-3 md:pt-5 lg:pt-0"
      >
        {/* No celular o cartucho ocupa o que sobra da tela, pra nada precisar rolar. */}
        <div className="relative max-md:w-full max-md:flex-1 max-md:min-h-44 max-md:max-h-96">
        <ul className="max-md:absolute max-md:inset-0 md:relative md:h-[min(30rem,56svh)] [perspective:1100px]">
          {PROJECTS.map((p, i) => {
            const d = i - atual
            const longe = Math.abs(d)
            return (
              <li
                key={p.id}
                className="absolute left-1/2 top-1/2 w-[clamp(7.8rem,(100dvh-30.5rem)*0.72,58vw)] md:w-[min(20rem,36svh)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.2,0.9,0.25,1.1)] motion-reduce:transition-none"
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
        <button type="button" aria-label={t.projects.prev} disabled={atual === 0} onClick={() => setAtual(atual - 1)} className={`${seta} md:hidden absolute z-20 left-5 top-1/2 -translate-y-1/2 bg-ink`}>
          &#8592;
        </button>
        <button type="button" aria-label={t.projects.next} disabled={atual === total - 1} onClick={() => setAtual(atual + 1)} className={`${seta} md:hidden absolute z-20 right-5 top-1/2 -translate-y-1/2 bg-ink`}>
          &#8594;
        </button>
        </div>

        <div className="w-full px-5 md:px-12 lg:pl-0">
          <div className="max-md:hidden flex items-center gap-3">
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

          <div key={projeto.id} aria-live="polite" className="ficha md:mt-6 min-h-[16rem] md:min-h-[22rem]">
            <p className="flex justify-between font-mono text-xs md:text-sm text-verde">
              {texto.tag}
              <span className="md:hidden text-paper">
                {atual + 1} / {total}
              </span>
            </p>
            <h2 className="font-black text-2xl md:text-5xl tracking-tight leading-[0.98] mt-1.5 md:mt-2">{texto.name}</h2>
            <p className="text-[0.95rem] md:text-xl leading-snug mt-2 md:mt-4 max-w-xl">{texto.body}</p>
            <ul className="flex flex-wrap gap-1.5 md:gap-2 mt-3 md:mt-5">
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
                className="inline-block mt-3 md:mt-5 font-bold bg-verde text-ink rounded-lg px-5 py-2.5 md:py-3 hover:bg-paper"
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
