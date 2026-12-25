import { iconeDe, siglaDe, type TechName } from '../data/tech'

/*
  O círculo com o logo (ou a sigla) de uma tecnologia.

  O `fundo` de cada ícone não é escolha estética: veio do cálculo de contraste
  WCAG na geração do data/icons.ts. O Angular é quase preto e some no escuro;
  o React é ciano claro e some no claro. Cada logo ganha o fundo onde ele
  aparece, e é por isso que este componente existe em vez de a cor ser
  chumbada no CSS de quem chama.
*/
export default function TechIcon({ name }: { name: TechName }) {
  const icone = iconeDe(name)
  const sigla = siglaDe(name)

  return (
    <span
      aria-hidden="true"
      className={`grid place-items-center rounded-full shrink-0 w-7 h-7 ${
        icone && icone.fundo === 'escuro'
          ? 'bg-ink border border-paper/25'
          : 'bg-paper'
      }`}
    >
      {icone ? (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" style={{ fill: icone.cor }}>
          <path d={icone.path} />
        </svg>
      ) : (
        <span
          className={`text-ink font-bold leading-none ${
            (sigla?.length ?? 0) > 3 ? 'text-[0.32rem]' : 'text-[0.4rem]'
          }`}
        >
          {sigla}
        </span>
      )}
    </span>
  )
}
