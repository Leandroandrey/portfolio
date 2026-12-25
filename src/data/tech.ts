import { ICONS, type Icone } from './icons'

/*
  Registro de tecnologia -> logo, com a chave sendo o rótulo EXATO que aparece
  na tela. Angular 13, 15 e 19 são três entradas apontando pro mesmo desenho —
  parece repetição, mas é de propósito: assim `TechName` é um tipo fechado e
  um erro de digitação em qualquer lista de projeto quebra o `tsc` em vez de
  virar um círculo vazio que ninguém percebe.

  Quem não tem logo oficial ganha sigla. C# está aqui de novo pelo mesmo
  motivo de sempre: o ícone que as bibliotecas chamam de "C#" é o logo da
  linguagem C, que é outra coisa.
*/
export const TECH = {
  Angular: { icon: 'angular' },
  'Angular 13': { icon: 'angular' },
  'Angular 15': { icon: 'angular' },
  'Angular 19': { icon: 'angular' },
  React: { icon: 'react' },
  'React 19': { icon: 'react' },
  TypeScript: { icon: 'typescript' },
  'C#': { mono: 'C#' },
  '.NET 6': { icon: 'dotnet' },
  '.NET 8': { icon: 'dotnet' },
  '.NET 10': { icon: 'dotnet' },
  'EF Core': { mono: 'EF' },
  'ASP.NET Core': { mono: 'ASP' },
  '.NET MAUI': { mono: 'MAUI' },
  'SQL Server': { mono: 'SQL' },
  PostgreSQL: { icon: 'postgresql' },
  XState: { icon: 'xstate' },
  Playwright: { icon: 'playwright' },
  JavaScript: { icon: 'javascript' },
  'APIs REST': { mono: 'API' },
  WinForms: { mono: 'WF' },
  Git: { icon: 'git' },
  'Nano Banana (Gemini)': { icon: 'gemini' },
  SignalR: { mono: 'SR' },
  'Chart.js': { mono: 'CH' },
  SNMP: { mono: 'SNMP' },
  'Entra ID': { mono: 'ID' },
  'Active Directory': { mono: 'AD' },
  Linux: { icon: 'linux' },
  WebView2: { mono: 'WV2' },
  Cloudflare: { icon: 'cloudflare' },
  'Cloudflare Pages': { icon: 'cloudflare' },
  'Cloudflare D1': { icon: 'cloudflare' },
  Docker: { icon: 'docker' },
  'Tailwind CSS': { icon: 'tailwind' },
  Remotion: { mono: 'RM' },
  'Claude Code': { icon: 'claude' },
  Codex: { mono: 'CX' },
  Higgsfield: { mono: 'HF' },
  Kling: { mono: 'KL' },
  Seedance: { mono: 'SD' },
} as const satisfies Record<string, { icon?: string; mono?: string }>

export type TechName = keyof typeof TECH

export function iconeDe(name: TechName): Icone | undefined {
  const t: { icon?: string; mono?: string } = TECH[name]
  return t.icon ? ICONS[t.icon] : undefined
}

export function siglaDe(name: TechName): string | undefined {
  const t: { icon?: string; mono?: string } = TECH[name]
  return t.mono
}
