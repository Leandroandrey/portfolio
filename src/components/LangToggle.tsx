import { LANGS } from '../i18n/dictionary'
import { useT } from '../i18n/useT'

const NOMES = { pt: 'Português', en: 'English', es: 'Español' }

export default function LangToggle() {
  const { lang, setLang, t } = useT()

  return (
    <div
      role="group"
      aria-label={t.toggle.label}
      /* No celular ele rola junto com a página: fixo, cobria o texto. */
      style={{ viewTransitionName: 'idioma' }}
      className="absolute md:fixed top-5 right-5 z-50 flex font-mono text-xs border-2 border-ink bg-paper rounded-full overflow-hidden"
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-label={NOMES[l]}
          aria-pressed={l === lang}
          onClick={() => setLang(l)}
          className={`min-h-9 px-3.5 cursor-pointer uppercase -outline-offset-2 ${l === lang ? 'bg-verde text-ink' : 'text-ink/65 hover:text-ink'}`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
