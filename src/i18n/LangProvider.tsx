import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LangContext } from './context'
import { LANGS, type Lang } from './dictionary'

const STORAGE_KEY = 'lg.lang'

const conhecido = (codigo: string | null) => LANGS.find((l) => l === codigo)

function detectLang(): Lang {
  try {
    const saved = conhecido(localStorage.getItem(STORAGE_KEY))
    if (saved) return saved
  } catch {
    // localStorage pode lançar em aba anônima ou com cookies bloqueados.
    // Não é erro: só cai na detecção pelo navegador.
  }
  return conhecido(navigator.language.slice(0, 2).toLowerCase()) ?? 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // idem: se não dá pra salvar, a escolha vale só nesta visita.
    }
  }, [])

  // Mantém o <html lang> em dia — leitor de tela usa isso pra escolher a voz.
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
