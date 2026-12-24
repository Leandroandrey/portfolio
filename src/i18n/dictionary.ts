import type { Cena } from '../lib/cenas'
import type { ProjectId } from '../data/projects'

export type Lang = 'pt' | 'en'

/**
 * O tipo Copy é o contrato. Se você adicionar uma chave no `pt` e esquecer
 * no `en`, o `tsc` quebra o build — é isso que impede os dois idiomas de
 * saírem do lugar um do outro com o tempo.
 *
 * `projects.items` é um Record indexado por ProjectId, não uma lista. Com
 * lista, esquecer um projeto numa das línguas passaria despercebido; com
 * Record, falta uma chave e o build para.
 */
export type Copy = {
  hero: {
    /*
      O modificador troca de lado entre as línguas: em português vem depois do
      cargo, em inglês vem antes. Por isso são dois campos e não um — cada
      idioma preenche o que faz sentido e deixa o outro vazio.
    */
    rolePrefix: string
    roleSuffix: string
    place: string
    lead: string
  }
  timeline: {
    title: string
    level: string
    next: string
    // `part` é a peça que a máquina em miniatura ganha naquele ano.
    items: { year: string; part: string; role: string; body: string }[]
  }
  stack: { title: string }
  projects: {
    title: string
    cta: string
    prev: string
    next: string
    items: Record<ProjectId, { name: string; tag: string; body: string }>
  }
  nav: { menu: string }
  machine: {
    hello: string
    intro: string[]
    /** Botão da tela de espera, que põe o personagem pra andar. */
    start: string
    skip: string
    // Balões do personagem: convite, errou, funcionou, jogando.
    bubbles: [string, string, string, string]
    /** Quando alguém carrega o personagem e solta. */
    toss: { held: string; falling: string; dizzy: string; fine: string }
    ops: { label: string; target: Cena; out: string[] }[]
  }
  contact: {
    title: string
    lead: string
    phoneNote: string
    email: string
    receipt: string
    thanks: string
    photoAlt: string
  }
  toggle: { label: string }
}

export const dict: Record<Lang, Copy> = {
  pt: {
    hero: {
      rolePrefix: 'DESENVOLVEDOR',
      roleSuffix: '',
      place: 'GRAVATAÍ · RS · BRASIL',
      lead: 'Comecei montando máquinas de automação bancária na linha de produção. Hoje escrevo o software que roda dentro delas.',
    },
    timeline: {
      title: 'COMO EU CHEGUEI AQUI',
      level: 'Nível',
      next: 'Próximo nível',
      items: [
        {
          year: '2019',
          part: 'Estrutura',
          role: 'Auxiliar de Montagem',
          body: "Eu montava e testava equipamentos de automação bancária na linha de produção. Foi ali que conheci as máquinas por dentro.",
        },
        {
          year: '2021',
          part: 'Diagnóstico',
          role: 'Assistente de Operações',
          body: "Eu lia os logs para descobrir por que uma máquina tinha falhado. Foi daí que fui parar no desenvolvimento.",
        },
        {
          year: '2023',
          part: 'Periféricos',
          role: 'Analista de Suporte e Dev Back End',
          body: "Escrevi minhas primeiras APIs em .NET e telas em Windows Forms que conversavam com pinpad, impressora e scanner.",
        },
        {
          year: '2025',
          part: 'Interface',
          role: 'Desenvolvedor Full Stack',
          body: "Passei a fazer o sistema de ponta a ponta: tela em Angular e React, API em .NET e banco de dados.",
        },
        {
          year: '2026',
          part: 'Arquitetura',
          role: 'Desenvolvedor de Software II',
          body: 'Hoje eu também ajudo a decidir como o sistema vai ser montado, antes de sair código. E terminei a pós em Desenvolvimento Fullstack para Nuvem, na UNESC.',
        },
      ],
    },
    stack: { title: 'TECNOLOGIAS' },
    projects: {
      title: 'O QUE EU CONSTRUÍ',
      cta: 'Ver no ar',
      prev: 'Projeto anterior',
      next: 'Próximo projeto',
      items: {
        'mac-monstro': {
          name: 'Mac Monstro',
          tag: 'Projeto próprio, cliente real',
          body: "Sistema de pedidos e gestão de uma hamburgueria: cardápio digital, Pix e cartão, estoque, fidelidade e financeiro. Já passou de 220 pedidos finalizados.",
        },
        'portal-monitoramento': {
          name: 'Portal web de monitoramento',
          tag: 'No trabalho',
          body: 'Defini a arquitetura junto com a liderança técnica: um portal só, com os dados de cada cliente separados. Escrevo do banco à tela e preparo as imagens Docker que a infraestrutura publica.',
        },
        'autoatendimento-novo': {
          name: 'Autoatendimento: nova geração',
          tag: 'No trabalho',
          body: "Modelei o fluxo das telas como uma máquina de estados. Cada passo tem as transições definidas, sem depender de condições aninhadas.",
        },
        monitoramento: {
          name: 'Modernização de sistema de monitoramento',
          tag: 'No trabalho',
          body: "Modernização de um sistema legado: migração de banco, auditoria de operadores e painel em tempo real com envio de comandos SNMP.",
        },
        'admin-multiplataforma': {
          name: 'Aplicações administrativas multiplataforma',
          tag: 'No trabalho',
          body: "Login corporativo, três idiomas e relatórios em PDF. Separei o código comum em bibliotecas que o time todo reaproveita.",
        },
        tokens: {
          name: 'Gestão e monitoramento de tokens',
          tag: 'No trabalho',
          body: "Geração e acompanhamento de tokens, com gráficos interativos e interface em três idiomas.",
        },
        cofre: {
          name: 'Cofre para gestão de numerário',
          tag: 'No trabalho',
          body: "Comecei corrigindo problemas em produção. Depois, refiz boa parte da interface e da experiência de uso.",
        },
        'autoatendimento-legado': {
          name: 'Autoatendimento: versão legada',
          tag: 'No trabalho',
          body: "Um cofre que conta as cédulas e deixa cair num malote. Fiz a modelagem dos dados, a WebAPI e o front-end.",
        },
        equipamento: {
          name: 'Equipamento de automação bancária',
          tag: 'No trabalho',
          body: "Front-end que roda dentro do equipamento e conversa com o software nativo por WebView2. É o mesmo tipo de máquina que eu montava em 2019.",
        },
        videos: {
          name: 'Vídeos escritos em código',
          tag: 'Projeto próprio',
          body: "Vídeos de divulgação da hamburgueria feitos em código. Cada cena é um componente React, e o Remotion gera o arquivo final.",
        },
      },
    },
    nav: { menu: 'Menu' },
    machine: {
      hello: 'E aí!',
      intro: ['Eu sou o Leandro.', 'Por onde a gente começa?'],
      start: 'Começar',
      skip: 'Ir direto ao menu',
      bubbles: ['Bora, toca em Começar!', 'Bah, bugou!', 'Aí sim!', 'Só mais uma partida!'],
      toss: { held: 'Ô, me larga!', falling: 'Eitaaa!', dizzy: 'Bah...', fine: 'Suave, tô vivo.' },
      ops: [
        {
          label: "Trajetória",
          target: 'trajetoria',
          out: ['Da linha de montagem, em 2019, a Desenvolvedor de Software II.'],
        },
        {
          label: "Projetos",
          target: 'projetos',
          out: ["Autoatendimento, monitoramento e um sistema próprio em uso."],
        },
        {
          label: "Tecnologias",
          target: 'stack',
          out: ["C#, .NET, Angular, React, PostgreSQL e Docker."],
        },
        {
          label: "Contato",
          target: 'contato',
          out: ["E-mail e LinkedIn são o melhor caminho."],
        },
      ],
    },
    contact: {
      title: 'VAMOS CONVERSAR',
      lead: 'O melhor caminho é o e-mail ou o LinkedIn.',
      phoneNote: 'Telefone',
      email: 'E-mail',
      receipt: 'COMPROVANTE DE CONTATO',
      thanks: 'Obrigado pela visita.',
      photoAlt: 'Retrato de Leandro Gaspar em pixel art.',
    },
    toggle: { label: 'Mudar idioma para inglês' },
  },

  en: {
    hero: {
      rolePrefix: '',
      roleSuffix: 'DEVELOPER',
      place: 'GRAVATAÍ · BRAZIL',
      lead: 'I started out assembling banking machines on the production line. Today I write the software that runs inside them.',
    },
    timeline: {
      title: 'HOW I GOT HERE',
      level: 'Level',
      next: 'Next level',
      items: [
        {
          year: '2019',
          part: 'Chassis',
          role: 'Assembly Technician',
          body: "I assembled and tested banking equipment on the production line. That's where I got to know the machines from the inside.",
        },
        {
          year: '2021',
          part: 'Diagnostics',
          role: 'Operations Assistant',
          body: "I read logs to find out why a machine had failed. That's how I ended up in software development.",
        },
        {
          year: '2023',
          part: 'Peripherals',
          role: 'Support Analyst & Back-End Developer',
          body: "I wrote my first .NET APIs, and Windows Forms screens that talked to pinpads, printers and scanners.",
        },
        {
          year: '2025',
          part: 'Interface',
          role: 'Full Stack Developer',
          body: "I started building systems end to end: screens in Angular and React, APIs in .NET, and the database.",
        },
        {
          year: '2026',
          part: 'Architecture',
          role: 'Software Developer II',
          body: 'These days I also help decide how a system will be put together before any code is written. And I finished a postgraduate degree in Full Stack Cloud Development at UNESC.',
        },
      ],
    },
    stack: { title: 'TECHNOLOGIES' },
    projects: {
      title: "WHAT I'VE BUILT",
      cta: 'See it live',
      prev: 'Previous project',
      next: 'Next project',
      items: {
        'mac-monstro': {
          name: 'Mac Monstro',
          tag: 'Own project, real client',
          body: "Ordering and management system for a burger shop: digital menu, Pix and card payments, inventory, loyalty and finances. Over 220 completed orders so far.",
        },
        'portal-monitoramento': {
          name: 'Web monitoring portal',
          tag: 'At work',
          body: "I defined the architecture together with the technical leadership: a single portal, with each client's data kept separate. I write it from database to screen and prepare the Docker images the infrastructure team deploys.",
        },
        'autoatendimento-novo': {
          name: 'Self-service terminal: new generation',
          tag: 'At work',
          body: "I modelled the screen flow as a state machine. Every step has its transitions defined, with no reliance on nested conditions.",
        },
        monitoramento: {
          name: 'Monitoring system modernization',
          tag: 'At work',
          body: "Modernization of a legacy system: database migration, operator audits and a real-time dashboard that sends SNMP commands.",
        },
        'admin-multiplataforma': {
          name: 'Cross-platform admin applications',
          tag: 'At work',
          body: "Corporate sign-in, three languages and PDF reports. I moved the shared code into libraries the whole team reuses.",
        },
        tokens: {
          name: 'Token management and monitoring',
          tag: 'At work',
          body: "Token generation and tracking, with interactive charts and an interface in three languages.",
        },
        cofre: {
          name: 'Cash management vault',
          tag: 'At work',
          body: "I started by fixing production issues, then redesigned much of the interface and user experience.",
        },
        'autoatendimento-legado': {
          name: 'Self-service terminal: legacy version',
          tag: 'At work',
          body: "A safe that counts banknotes and drops them into a cash bag. I did the data modelling, the WebAPI and the front end.",
        },
        equipamento: {
          name: 'Banking automation hardware',
          tag: 'At work',
          body: "A front end that runs inside the equipment and talks to the native software over WebView2. It is the same kind of machine I was assembling in 2019.",
        },
        videos: {
          name: 'Videos written in code',
          tag: 'Own project',
          body: "Promotional videos for the burger shop, made in code. Each scene is a React component, and Remotion renders the final file.",
        },
      },
    },
    nav: { menu: 'Menu' },
    machine: {
      hello: 'Hey!',
      intro: ["I'm Leandro.", 'Where do we start?'],
      start: 'Start',
      skip: 'Go straight to the menu',
      bubbles: ['Come on, press Start!', 'Ugh, a bug!', 'There we go!', 'Just one more match!'],
      toss: { held: 'Yo, let me go!', falling: 'Whoaaa!', dizzy: 'Oof...', fine: "All good, I'm alive." },
      ops: [
        {
          label: "My path",
          target: 'trajetoria',
          out: ['From the assembly line, in 2019, to Software Developer II.'],
        },
        {
          label: "Projects",
          target: 'projetos',
          out: ["Self-service, monitoring and a system of my own in daily use."],
        },
        {
          label: "Technologies",
          target: 'stack',
          out: ["C#, .NET, Angular, React, PostgreSQL and Docker."],
        },
        {
          label: "Contact",
          target: 'contato',
          out: ["Email and LinkedIn work best."],
        },
      ],
    },
    contact: {
      title: "LET'S TALK",
      lead: 'Email or LinkedIn are the best ways to reach me.',
      phoneNote: 'Phone',
      email: 'Email',
      receipt: 'CONTACT RECEIPT',
      thanks: 'Thanks for stopping by.',
      photoAlt: 'Pixel art portrait of Leandro Gaspar.',
    },
    toggle: { label: 'Switch language to Portuguese' },
  },
}
