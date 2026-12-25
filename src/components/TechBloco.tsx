import { iconeDe, siglaDe, type TechName } from '../data/tech'

/** O logo (ou a sigla) de uma tecnologia num bloco com a cor da marca. */
export default function TechBloco({
  nome,
  cor,
  escuro = false,
}: {
  nome: TechName
  cor: string
  escuro?: boolean
}) {
  const icone = iconeDe(nome)
  return (
    <span
      aria-hidden="true"
      className={`grid place-items-center w-11 h-11 lg:w-[clamp(2.1rem,5.6svh,4rem)] lg:h-[clamp(2.1rem,5.6svh,4rem)] rounded-lg border-[3px] border-ink ${escuro ? 'text-ink' : 'text-white'}`}
      style={{ backgroundColor: cor }}
    >
      {icone ? (
        <svg viewBox="0 0 24 24" className="w-[58%] h-[58%] fill-current">
          <path d={icone.path} />
        </svg>
      ) : (
        <span
          className={`font-black leading-none tracking-tight ${(siglaDe(nome)?.length ?? 0) > 3 ? 'text-[0.65rem]' : 'text-sm'}`}
        >
          {siglaDe(nome)}
        </span>
      )}
    </span>
  )
}
