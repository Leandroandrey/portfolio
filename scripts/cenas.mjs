/*
  Prepara as artes de jogo que o site usa, a partir das folhas em scripts/.

    node scripts/cenas.mjs

  - cenários (um por folha) e capas (3x2 e 2x2): viram webp no tamanho de uso
  - passo, poses e acoes (4x2 cada, fundo azul): vira src/img/corpo.webp com transparência
  - máquina (3x2, fundo azul): vira src/img/maquina.webp, um estágio por célula
*/
import sharp from 'sharp'

/**
 * Tira a prateleira da parede do quarto: o mural de contatos fica ali, e as
 * pontas dela sobravam pelos lados. Cada coluna vai da cor de cima à de baixo.
 */
async function semPrateleira(folha) {
  const [left, top, width, height] = [1990, 400, 630, 400]
  const { data, info } = await sharp(folha)
    .extract({ left, top, width, height })
    .blur(6)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const w = info.width * 3
  const fim = (info.height - 1) * w
  for (let y = 1; y < info.height - 1; y++)
    for (let i = 0; i < w; i++)
      data[y * w + i] = data[i] + ((data[fim + i] - data[i]) * y) / (info.height - 1)
  return [{ input: await sharp(data, { raw: info }).png().toBuffer(), left, top }]
}

/** O chão quase preto engolia o sapato: clareia perto da parede e some embaixo. */
const chao = () => [
  {
    input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2688" height="1512">
      <linearGradient id="c" x2="0" y2="1">
        <stop stop-color="#4c5f58"/><stop offset=".3" stop-color="#36453f"/><stop offset=".62" stop-color="#0d0d0d"/>
      </linearGradient>
      <rect y="1222" width="2688" height="290" fill="url(#c)"/>
    </svg>`),
  },
]

for (const nome of ['saguao', 'fabrica', 'suporte', 'oficina', 'escritorio', 'terraco', 'quarto']) {
  const folha = `scripts/folha-cena-${nome}.jpg`
  const retoque = nome === 'saguao' ? [] : nome === 'quarto' ? await semPrateleira(folha) : chao()
  const cena = await sharp(folha).composite(retoque).toBuffer()
  await sharp(cena)
    .resize({ height: nome === 'saguao' ? 1280 : 1260 })
    .webp({ quality: 82, effort: 6 })
    .toFile(`src/img/cenarios/${nome}.webp`)
}

/** As capas são quadrados colados; `borda` tira o filete da vizinha. */
async function capas(folha, colunas, lado, nomes) {
  const borda = 6
  for (const [n, nome] of nomes.entries()) {
    await sharp(folha)
      .extract({
        left: (n % colunas) * lado + borda,
        top: Math.floor(n / colunas) * lado + borda,
        width: lado - borda * 2,
        height: lado - borda * 2,
      })
      .resize(720)
      .webp({ quality: 84, effort: 6 })
      .toFile(`src/img/capas/${nome}.webp`)
  }
}

// Os nomes são os ids de src/data/projects.ts, na ordem das folhas.
await capas('scripts/folha-capas-1.jpg', 3, 832, [
  'mac-monstro', 'portal-monitoramento', 'autoatendimento-novo',
  'monitoramento', 'admin-multiplataforma', 'tokens',
])
await capas('scripts/folha-capas-2.jpg', 2, 1024, [
  'autoatendimento-legado', 'cofre', 'equipamento', 'videos',
])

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

/*
  A folha do passo só tem a passada com a perna de cá na frente, e andar com
  ela sozinha parece mancar. A passada oposta sai de duas células: o tronco da
  quarta, que tem o braço de cá na frente, com as pernas da primeira. Vistas de
  lado as duas passadas têm o mesmo contorno; muda qual perna está na sombra.
*/
async function passadaOposta() {
  const celula = async (coluna) =>
    (
      await sharp('scripts/folha-passo.jpg')
        .extract({ left: coluna * ORIGEM[0], top: 0, width: ORIGEM[0], height: ORIGEM[1] })
        .removeAlpha()
        .raw()
        .toBuffer()
    )
  const [pernas, tronco] = [await celula(0), await celula(3)]
  const [w, h] = ORIGEM
  const saida = Buffer.alloc(w * h * 3)
  const em = (x, y) => (y * w + x) * 3
  const azul = (b, i) => b[i + 2] - Math.max(b[i], b[i + 1]) > 45
  const pele = (b, i) => b[i] > 120 && b[i] - b[i + 2] > 45
  const [CINTO, DESCE] = [392, 5]
  // Onde a perna da frente começa, linha a linha, de cima pra baixo.
  const divisa = [[436, 374], [511, 324], [665, 408], [h, 408]]
  const naFrente = (x, y) => {
    if (y < divisa[0][0]) return false
    const n = divisa.findIndex(([linha]) => y < linha)
    const [[y0, x0], [y1, x1]] = [divisa[n - 1], divisa[n]]
    return x > x0 + ((x1 - x0) * (y - y0)) / (y1 - y0)
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = em(x, y)
      let cor = [0, 0, 255]
      if (y >= CINTO && !azul(pernas, i) && (y > 475 || (x > 262 && x < 398))) {
        // A sombra fica na perna de lá. Sapato (marrom) e contorno não mudam.
        const claro = pernas[i] + pernas[i + 1] + pernas[i + 2]
        const calca = pernas[i] <= pernas[i + 2] + 2 && claro > 60
        const atras = y >= 430 && x < (y < 511 ? 273 + (y - 430) * 0.63 : 340)
        const luz = !calca ? 1 : naFrente(x, y) ? 0.68 : atras ? 1.32 : 1
        cor = [0, 1, 2].map((c) => Math.min(255, pernas[i + c] * luz))
      }
      const t = em(x, Math.max(0, y - DESCE))
      if (!azul(tronco, t)) {
        let entra = y < CINTO
        // Abaixo do cinto, do tronco só passam as mãos e o contorno delas.
        for (let dy = -4; dy <= 4 && !entra; dy += 2)
          for (let dx = -4; dx <= 4 && !entra; dx += 2)
            entra = y - DESCE + dy < h && pele(tronco, em(x + dx, y - DESCE + dy)) && y < 470
        if (entra) cor = [tronco[t], tronco[t + 1], tronco[t + 2]]
      }
      saida.set(cor, i)
    }
  }
  return sharp(saida, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer()
}

const FOLHAS = [
  {
    arquivo: 'scripts/folha-passo.jpg',
    // Apoia, cruza, apoia com a outra perna, cruza.
    quadros: [
      [0, 0, 1.045, 341, 710, CHAO],
      [1, 0, 1.045, 341, 710, CHAO],
      [0, 0, 1.045, 341, 710, CHAO, await passadaOposta()],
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
  for (const [coluna, linha, escala, cx, apoio, destino, fonte = arquivo] of lista) {
    // Um respiro na borda, pra não pegar pedaço da célula vizinha.
    const [w, h] = [ORIGEM[0] - 100, ORIGEM[1] - 24]
    const recorte = await sharp(fonte)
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

await semFundo(personagem, 'src/img/corpo.webp', undefined, 1)
await semFundo('scripts/folha-maquina.jpg', 'src/img/maquina.webp')
