import type { TechName } from './tech'

/*
  Dados que NÃO se traduzem ficam fora do dicionário — repetir isso em pt e en
  seria só uma chance a mais de um dos dois ficar desatualizado.
*/
export const CONTACT = {
  email: 'leandro.andrey81@hotmail.com',
  phone: '(51) 99202-7682',
  // Formato pro href tel:, que não aceita parêntese nem espaço.
  phoneHref: '+5551992027682',
  linkedin: 'https://www.linkedin.com/in/leandroandrey/',
  github: 'https://github.com/Leandroandrey',
} as const

/*
  A tela de Tecnologias. O logo (ou a sigla) mora em data/tech.ts, o mesmo
  registro dos projetos; como a chave é TechName, nome que não exista lá quebra
  o build. Aqui fica a cor da marca que preenche o bloco de cada uma. `escuro`
  é o desenho em preto, pras cores claras em que o branco sumiria.
*/
export type Item = { nome: TechName; cor: string; escuro?: true }
export type Grupo = 'back' | 'front' | 'infra' | 'apps' | 'dados' | 'ia' | 'video'

export const STACK: { grupo: Grupo; itens: Item[] }[] = [
  {
    grupo: 'back',
    itens: [
      { nome: 'C#', cor: '#68217A' },
      { nome: '.NET 10', cor: '#512BD4' },
      { nome: 'ASP.NET Core', cor: '#0B6CBD' },
      { nome: 'EF Core', cor: '#8A3FA0' },
      { nome: 'APIs REST', cor: '#0F7A5A' },
      { nome: 'SignalR', cor: '#0A7E8C' },
    ],
  },
  {
    grupo: 'dados',
    itens: [
      { nome: 'PostgreSQL', cor: '#4169E1' },
      { nome: 'SQL Server', cor: '#CC2927' },
    ],
  },
  {
    grupo: 'front',
    itens: [
      { nome: 'Angular', cor: '#DD0031' },
      { nome: 'React', cor: '#61DAFB', escuro: true },
      { nome: 'TypeScript', cor: '#3178C6' },
      { nome: 'JavaScript', cor: '#F7DF1E', escuro: true },
      { nome: 'Tailwind CSS', cor: '#22C3DD', escuro: true },
    ],
  },
  {
    grupo: 'apps',
    itens: [
      { nome: '.NET MAUI', cor: '#7B45E0' },
      { nome: 'WinForms', cor: '#1F5FA8' },
    ],
  },
  {
    grupo: 'infra',
    itens: [
      { nome: 'Docker', cor: '#1D74D6' },
      { nome: 'Cloudflare', cor: '#F38020', escuro: true },
      { nome: 'Linux', cor: '#FCC624', escuro: true },
      { nome: 'Entra ID', cor: '#0078D4' },
      { nome: 'Git', cor: '#F05032', escuro: true },
      { nome: 'Playwright', cor: '#23862A' },
    ],
  },
  {
    grupo: 'ia',
    itens: [
      { nome: 'Claude Code', cor: '#D97757', escuro: true },
      { nome: 'Codex', cor: '#0D0D0D' },
    ],
  },
  {
    grupo: 'video',
    itens: [
      { nome: 'Nano Banana (Gemini)', cor: '#FFD23F', escuro: true },
      { nome: 'Higgsfield', cor: '#C8F31D', escuro: true },
      { nome: 'Kling', cor: '#1677D2' },
      { nome: 'Seedance', cor: '#7A3FF2' },
    ],
  },
]

/*
  As especialidades que giram no badge do hero. Ficam aqui, e não no
  dicionário, porque a lista é IDÊNTICA nos dois idiomas — o que muda é só de
  que lado entra a palavra fixa: "DESENVOLVEDOR full stack" em português,
  "full stack DEVELOPER" em inglês. Essa palavra sim está no dicionário.
*/
export const ROLES = ['FULL STACK', 'ANGULAR', 'REACT', '.NET'] as const
