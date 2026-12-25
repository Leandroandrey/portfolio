import type { Cena } from '../lib/cenas'
import type { Grupo } from '../data/contact'
import type { ProjectId } from '../data/projects'

export const LANGS = ['pt', 'en', 'es'] as const
export type Lang = (typeof LANGS)[number]

/**
 * O tipo Copy é o contrato. Se você adicionar uma chave no `pt` e esquecer
 * num dos outros, o `tsc` quebra o build — é isso que impede os idiomas de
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
  stack: {
    title: string
    groups: Record<Grupo, string>
    hint: string
    /** {tech} e {n} são trocados na hora. */
    used: string
    usedOnce: string
  }
  projects: {
    title: string
    cta: string
    prev: string
    next: string
    items: Record<ProjectId, { name: string; tag: string; body: string }>
  }
  nav: { menu: string; more: string }
  machine: {
    hello: string
    intro: string[]
    /** Botão da tela de espera, que põe o personagem pra andar. */
    start: string
    skip: string
    /** Balão do personagem enquanto ninguém apertou nada. */
    invite: string
    /** Quando alguém carrega o personagem e solta. */
    toss: { held: string; falling: string; dizzy: string; fine: string }
    ops: { label: string; target: Cena; out: string[] }[]
  }
  contact: {
    title: string
    lead: string
    phoneNote: string
    email: string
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
    stack: {
      title: 'TECNOLOGIAS',
      groups: {
        back: 'Back-end',
        front: 'Front-end',
        infra: 'Infra e ferramentas',
        dados: 'Banco de dados',
        apps: 'Desktop e mobile',
        ia: 'IA pra código',
        video: 'IA pra imagem e vídeo',
      },
      hint: 'Esse é o meu inventário. Escolhe um item aí.',
      used: '{tech}: usei em {n} projetos daqui.',
      usedOnce: '{tech}: usei em 1 projeto daqui.',
    },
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
          body: "Corrigi erros críticos, melhorei o uso das telas e cuidei das traduções. Também mantive a parte em .NET 6 que roda no Linux.",
        },
        'autoatendimento-legado': {
          name: 'Autoatendimento: versão legada',
          tag: 'No trabalho',
          body: "Fiz de ponta a ponta: a modelagem dos dados em SQL Server, a WebAPI em .NET 8 e as telas em Angular 19.",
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
    nav: { menu: 'Menu', more: 'Ver mais embaixo' },
    machine: {
      hello: 'E aí!',
      intro: ['Eu sou o Leandro.', 'Por onde a gente começa?'],
      start: 'Começar',
      skip: 'Ir direto ao menu',
      invite: 'Bora, toca em Começar!',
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
    },
    toggle: { label: 'Idioma' },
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
    stack: {
      title: 'TECHNOLOGIES',
      groups: {
        back: 'Back end',
        front: 'Front end',
        infra: 'Infra and tools',
        dados: 'Databases',
        apps: 'Desktop and mobile',
        ia: 'AI for code',
        video: 'AI for images and video',
      },
      hint: "This is my inventory. Go on, pick an item.",
      used: '{tech}: used in {n} projects here.',
      usedOnce: '{tech}: used in 1 project here.',
    },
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
          body: "I fixed critical errors, made the screens easier to use and handled the translations. I also maintained the .NET 6 side running on Linux.",
        },
        'autoatendimento-legado': {
          name: 'Self-service terminal: legacy version',
          tag: 'At work',
          body: "I built it end to end: data modelling in SQL Server, the WebAPI in .NET 8 and the screens in Angular 19.",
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
    nav: { menu: 'Menu', more: 'See more below' },
    machine: {
      hello: 'Hey!',
      intro: ["I'm Leandro.", 'Where do we start?'],
      start: 'Start',
      skip: 'Go straight to the menu',
      invite: 'Come on, press Start!',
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
    },
    toggle: { label: 'Language' },
  },

  es: {
    hero: {
      rolePrefix: 'DESARROLLADOR',
      roleSuffix: '',
      place: 'GRAVATAÍ · BRASIL',
      lead: 'Empecé armando máquinas de automatización bancaria en la línea de producción. Hoy escribo el software que corre dentro de ellas.',
    },
    timeline: {
      title: 'CÓMO LLEGUÉ HASTA ACÁ',
      level: 'Nivel',
      next: 'Siguiente nivel',
      items: [
        {
          year: '2019',
          part: 'Estructura',
          role: 'Auxiliar de Montaje',
          body: 'Armaba y probaba equipos de automatización bancaria en la línea de producción. Ahí conocí las máquinas por dentro.',
        },
        {
          year: '2021',
          part: 'Diagnóstico',
          role: 'Asistente de Operaciones',
          body: 'Leía los logs para descubrir por qué había fallado una máquina. Así terminé en el desarrollo.',
        },
        {
          year: '2023',
          part: 'Periféricos',
          role: 'Analista de Soporte y Dev Back End',
          body: 'Escribí mis primeras APIs en .NET y pantallas en Windows Forms que hablaban con pinpad, impresora y escáner.',
        },
        {
          year: '2025',
          part: 'Interfaz',
          role: 'Desarrollador Full Stack',
          body: 'Pasé a hacer el sistema de punta a punta: pantallas en Angular y React, API en .NET y base de datos.',
        },
        {
          year: '2026',
          part: 'Arquitectura',
          role: 'Desarrollador de Software II',
          body: 'Hoy también ayudo a decidir cómo se va a armar el sistema, antes de escribir código. Y terminé el posgrado en Desarrollo Full Stack para la Nube, en la UNESC.',
        },
      ],
    },
    stack: {
      title: 'TECNOLOGÍAS',
      groups: {
        back: 'Back-end',
        front: 'Front-end',
        infra: 'Infra y herramientas',
        dados: 'Bases de datos',
        apps: 'Desktop y móvil',
        ia: 'IA para código',
        video: 'IA para imagen y video',
      },
      hint: 'Este es mi inventario. Dale, elige un ítem.',
      used: '{tech}: en {n} proyectos de acá.',
      usedOnce: '{tech}: en 1 proyecto de acá.',
    },
    projects: {
      title: 'LO QUE CONSTRUÍ',
      cta: 'Ver en línea',
      prev: 'Proyecto anterior',
      next: 'Proyecto siguiente',
      items: {
        'mac-monstro': {
          name: 'Mac Monstro',
          tag: 'Proyecto propio, cliente real',
          body: 'Sistema de pedidos y gestión de una hamburguesería: menú digital, Pix y tarjeta, stock, fidelidad y finanzas. Ya pasó los 220 pedidos finalizados.',
        },
        'portal-monitoramento': {
          name: 'Portal web de monitoreo',
          tag: 'En el trabajo',
          body: 'Definí la arquitectura junto con el liderazgo técnico: un solo portal, con los datos de cada cliente separados. Escribo desde la base de datos hasta la pantalla y preparo las imágenes Docker que publica el equipo de infraestructura.',
        },
        'autoatendimento-novo': {
          name: 'Autoservicio: nueva generación',
          tag: 'En el trabajo',
          body: 'Modelé el flujo de las pantallas como una máquina de estados. Cada paso tiene sus transiciones definidas, sin depender de condiciones anidadas.',
        },
        monitoramento: {
          name: 'Modernización de un sistema de monitoreo',
          tag: 'En el trabajo',
          body: 'Modernización de un sistema heredado: migración de base de datos, auditoría de operadores y panel en tiempo real con envío de comandos SNMP.',
        },
        'admin-multiplataforma': {
          name: 'Aplicaciones administrativas multiplataforma',
          tag: 'En el trabajo',
          body: 'Inicio de sesión corporativo, tres idiomas e informes en PDF. Separé el código común en bibliotecas que reutiliza todo el equipo.',
        },
        tokens: {
          name: 'Gestión y monitoreo de tokens',
          tag: 'En el trabajo',
          body: 'Generación y seguimiento de tokens, con gráficos interactivos e interfaz en tres idiomas.',
        },
        cofre: {
          name: 'Caja fuerte para gestión de efectivo',
          tag: 'En el trabajo',
          body: 'Corregí errores críticos, mejoré el uso de las pantallas y me encargué de las traducciones. También mantuve la parte en .NET 6 que corre en Linux.',
        },
        'autoatendimento-legado': {
          name: 'Autoservicio: versión heredada',
          tag: 'En el trabajo',
          body: 'Lo hice de punta a punta: el modelado de datos en SQL Server, la WebAPI en .NET 8 y las pantallas en Angular 19.',
        },
        equipamento: {
          name: 'Equipo de automatización bancaria',
          tag: 'En el trabajo',
          body: 'Front-end que corre dentro del equipo y habla con el software nativo por WebView2. Es el mismo tipo de máquina que yo armaba en 2019.',
        },
        videos: {
          name: 'Videos escritos en código',
          tag: 'Proyecto propio',
          body: 'Videos de promoción de la hamburguesería hechos en código. Cada escena es un componente React, y Remotion genera el archivo final.',
        },
      },
    },
    nav: { menu: 'Menú', more: 'Ver más abajo' },
    machine: {
      hello: '¡Buenas!',
      intro: ['Soy Leandro.', '¿Por dónde empezamos?'],
      start: 'Empezar',
      skip: 'Ir directo al menú',
      invite: '¡Dale, toca Empezar!',
      toss: { held: '¡Ey, suéltame!', falling: '¡Uuuy!', dizzy: 'Uf...', fine: 'Tranqui, sigo vivo.' },
      ops: [
        {
          label: 'Trayectoria',
          target: 'trajetoria',
          out: ['De la línea de montaje, en 2019, a Desarrollador de Software II.'],
        },
        {
          label: 'Proyectos',
          target: 'projetos',
          out: ['Autoservicio, monitoreo y un sistema propio en uso.'],
        },
        {
          label: 'Tecnologías',
          target: 'stack',
          out: ['C#, .NET, Angular, React, PostgreSQL y Docker.'],
        },
        {
          label: 'Contacto',
          target: 'contato',
          out: ['Lo mejor es el e-mail o LinkedIn.'],
        },
      ],
    },
    contact: {
      title: 'HABLEMOS',
      lead: 'Lo mejor es escribirme por e-mail o LinkedIn.',
      phoneNote: 'Teléfono',
      email: 'E-mail',
    },
    toggle: { label: 'Idioma' },
  },
}
