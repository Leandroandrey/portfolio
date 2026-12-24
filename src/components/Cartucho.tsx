/** Um cartucho de jogo com a capa do projeto. Só desenho; o texto fica fora. */
export default function Cartucho({ capa, nome }: { capa: string; nome: string }) {
  return (
    <span aria-hidden="true" className="block text-ink">
      <span className="block bg-paper border-4 border-ink rounded-t-2xl rounded-b-md px-3 pt-2.5 pb-3 md:px-4 md:pb-4">
        <span className="flex gap-1.5 justify-center mb-2.5">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <span key={n} className="w-5 md:w-7 h-1.5 rounded-full bg-ink" />
          ))}
        </span>
        <span className="block border-4 border-ink rounded-lg overflow-hidden">
          <img src={capa} alt="" draggable={false} width={576} height={576} className="block w-full h-auto [image-rendering:pixelated]" />
          <span className="block bg-verde border-t-4 border-ink px-2 py-1.5 font-black text-xs md:text-sm leading-tight tracking-tight truncate text-center">
            {nome}
          </span>
        </span>
      </span>
      {/* os contatos que encaixam no console */}
      <span className="mx-auto flex justify-center gap-1 w-3/4 bg-paper border-4 border-t-0 border-ink rounded-b-md px-2 pb-1 pt-0.5">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
          <span key={n} className="flex-1 h-2.5 bg-verde-deep" />
        ))}
      </span>
    </span>
  )
}
