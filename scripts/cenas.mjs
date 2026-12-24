/*
  Prepara as artes de jogo que o site usa, a partir das folhas em scripts/.

    node scripts/cenas.mjs

  - capas (4x3) e cenários (2x3): cada bloco vai pra cor mais próxima da
    paleta do site, o que tira o ruído do JPEG e deixa os arquivos leves
  - passo, poses e acoes (4x2 cada, fundo azul): vira src/img/corpo.webp com transparência
  - máquina (3x2, fundo azul): vira src/img/maquina.webp, um estágio por célula
*/
import sharp from 'sharp'

const PALETA = ['#0d0d0d', '#0b7442', '#22c36b', '#9bd8b4', '#f4f1ea'].map((h) =>
  [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
)

async function recortar(folha, { colunas, linhas, largura, altura, topo = 0, tamanho, nomes, saida }) {
  for (let n = 0; n < Math.min(nomes.length, colunas * linhas); n++) {
    const recorte = { left: (n % colunas) * largura, top: topo + Math.floor(n / colunas) * altura, width: largura, height: altura }
    const lado = tamanho ?? largura
    const alto = Math.round((altura * lado) / largura)
    const data = await sharp(folha).extract(recorte).resize(lado, alto, { kernel: 'nearest' }).removeAlpha().raw().toBuffer()
    for (let i = 0; i < data.length; i += 3) {
      let melhor = PALETA[0]
      let menor = Infinity
      for (const cor of PALETA) {
        const d = (data[i] - cor[0]) ** 2 + (data[i + 1] - cor[1]) ** 2 + (data[i + 2] - cor[2]) ** 2
        if (d < menor) [menor, melhor] = [d, cor]
      }
      data.set(melhor, i)
    }
    await sharp(data, { raw: { width: lado, height: alto, channels: 3 } })
      .png({ palette: true, colours: 8, compressionLevel: 9 })
      .toFile(`${saida}/${nomes[n]}.png`)
  }
}

await recortar('scripts/folha-capas.jpg', {
  colunas: 4, linhas: 3, largura: 576, altura: 576, saida: 'src/img/capas',
  // A mesma ordem e os mesmos ids de src/data/projects.ts.
  nomes: ['mac-monstro', 'portal-monitoramento', 'autoatendimento-novo', 'monitoramento', 'admin-multiplataforma',
    'tokens', 'cofre', 'autoatendimento-legado', 'equipamento', 'videos'],
})

// A capa que veio na folha era um terminal; o legado é um cofre contador.
await recortar('scripts/folha-legado.jpg', {
  colunas: 1, linhas: 1, largura: 2048, altura: 2048, tamanho: 576,
  nomes: ['autoatendimento-legado'], saida: 'src/img/capas',
})

await recortar('scripts/folha-cenarios.jpg', {
  colunas: 2, linhas: 3, largura: 1152, altura: 576, saida: 'src/img/cenarios',
  nomes: ['fabrica', 'suporte', 'oficina', 'escritorio', 'terraco', 'rua'],
})

/** Tira o fundo azul e reduz a folha. */
async function semFundo(folha, saida, recorte, tamanho = 0.5) {
  const origem = recorte ? sharp(folha).extract(recorte) : sharp(folha)
  const { data, info } = await origem.ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    const resto = Math.max(data[i], data[i + 1])
    const sobra = data[i + 2] - resto
    if (sobra <= 45) continue
    data[i + 3] = Math.round(255 * (1 - Math.min(1, (sobra - 45) / 110)))
    data[i + 2] = resto
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .resize(Math.round(info.width * tamanho))
    .webp({ quality: 90 })
    .toFile(saida)
}

// O saguão da tela inicial. As sobras pretas de cima e de baixo saem, pra o
// piso ficar perto da borda; --piso no index.css depende desta altura.
await recortar('scripts/folha-saguao.jpg', {
  colunas: 1, linhas: 1, largura: 2688, topo: 76, altura: 1239, nomes: ['saguao'], saida: 'src/img/cenarios',
})

// A máquina de frente, aparada no contorno. As medidas da tela dela estão em
// src/components/Maquina.tsx, em porcentagem.
await semFundo('scripts/folha-totem.jpg', 'src/img/totem.webp', { left: 144, top: 144, width: 1439, height: 2046 })

/*
  O personagem de corpo inteiro. São três folhas: o passo, as poses e ser
  carregado, cair e levantar. Todas as células saem na mesma escala e com o
  mesmo ponto de apoio, senão ele pula ao trocar de quadro: quem está de pé ou
  no chão se apoia nos pés, quem está pendurado se apoia na cabeça.
  [coluna, linha, escala, centro x, apoio y na folha, apoio y na célula]
*/
const CELULA = { largura: 680, altura: 765 }
const ORIGEM = [672, 756]
const [CHAO, CABECA] = [736, 54]
const FOLHAS = [
  {
    arquivo: 'scripts/folha-passo.jpg',
    // Os quatro que fecham uma passada: apoia, solta, cruza e avança.
    quadros: [
      [0, 0, 1.045, 341, 710, CHAO],
      [1, 0, 1.045, 341, 710, CHAO],
      [3, 1, 1.045, 341, 713, CHAO],
      [2, 0, 1.045, 341, 708, CHAO],
    ],
  },
  {
    arquivo: 'scripts/folha-poses.jpg',
    quadros: [
      [0, 0, 1.012, 336, 728, CHAO],
      [1, 0, 1.012, 330, 728, CHAO],
      [2, 0, 1.012, 318, 726, CHAO],
      [3, 0, 1.012, 329, 728, CHAO],
      [0, 1, 1.012, 333, 728, CHAO],
      [1, 1, 1.012, 339, 728, CHAO],
      [2, 1, 1.012, 337, 730, CHAO],
      [3, 1, 1.012, 322, 728, CHAO],
    ],
  },
  {
    arquivo: 'scripts/folha-acoes.jpg',
    quadros: [
      [0, 0, 1.018, 358, 66, CABECA],
      [1, 0, 1.018, 363, 120, CABECA],
      [2, 0, 1.018, 309, 120, CABECA],
      [3, 0, 1.018, 300, 167, CABECA + 40],
      [0, 1, 1.018, 328, 726, CHAO],
      [1, 1, 1.018, 339, 734, CHAO],
      [2, 1, 1.018, 338, 718, CHAO],
      [3, 1, 1.018, 345, 726, CHAO],
    ],
  },
]
const quadros = []
for (const { arquivo, quadros: lista } of FOLHAS) {
  for (const [coluna, linha, escala, cx, apoio, destino] of lista) {
    // Um respiro na borda, pra não pegar pedaço da célula vizinha.
    const [w, h] = [ORIGEM[0] - 100, ORIGEM[1] - 24]
    const recorte = await sharp(arquivo)
      .extract({ left: coluna * ORIGEM[0] + 50, top: linha * ORIGEM[1] + 12, width: w, height: h })
      .resize(Math.round(w * escala))
      .toBuffer()
    // Cada quadro é montado sozinho, com sobra em volta, e cortado na célula.
    // Assim o fundo de um não apaga o pé do outro.
    const solto = await sharp({
      create: { width: 1280, height: 1365, channels: 3, background: '#0000ff' },
    })
      .composite([
        {
          input: recorte,
          left: Math.round(300 + CELULA.largura / 2 - (cx - 50) * escala),
          top: Math.round(300 + destino - (apoio - 12) * escala),
        },
      ])
      .png()
      .toBuffer()
    quadros.push({
      input: await sharp(solto)
        .extract({ left: 300, top: 300, width: CELULA.largura, height: CELULA.altura })
        .toBuffer(),
      // Na folha final entram em ordem, quatro por linha.
      left: (quadros.length % 4) * CELULA.largura,
      top: Math.floor(quadros.length / 4) * CELULA.altura,
    })
  }
}
const personagem = await sharp({
  create: {
    width: CELULA.largura * 4,
    height: CELULA.altura * 5,
    channels: 3,
    background: '#0000ff',
  },
})
  .composite(quadros)
  .png()
  .toBuffer()

await semFundo(personagem, 'src/img/corpo.webp', undefined, 0.7)
await semFundo('scripts/folha-maquina.jpg', 'src/img/maquina.webp')
