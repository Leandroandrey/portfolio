/*
  Monta src/img/retrato.webp a partir das duas folhas de poses.

    node scripts/retrato.mjs

  As folhas têm 3x2 poses em fundo chapado (verde e azul). O script troca o
  fundo por transparência e junta as usadas numa folha de 5x2, na ordem de
  POSE em src/components/Retrato.tsx.
*/
import sharp from 'sharp'
import { camisaBranca } from './camisa.mjs'

const LADO = 400
const CELULA = 832
const COLUNAS = 5

const FOLHAS = [
  { arquivo: 'scripts/folha-expressoes.jpg', canal: 1, usadas: [0, 1, 2, 3, 4, 5] },
  { arquivo: 'scripts/folha-jogos.jpg', canal: 2, usadas: [2, 3, 4, 5] },
]

const poses = []
for (const { arquivo, canal, usadas } of FOLHAS) {
  for (const n of usadas) {
    const data = await sharp(arquivo)
      .extract({ left: (n % 3) * CELULA, top: Math.floor(n / 3) * CELULA, width: CELULA, height: CELULA })
      .ensureAlpha()
      .raw()
      .toBuffer()
    const [a, b] = [0, 1, 2].filter((c) => c !== canal)
    for (let i = 0; i < data.length; i += 4) {
      const resto = Math.max(data[i + a], data[i + b])
      const sobra = data[i + canal] - resto
      if (sobra <= 45) continue
      // Quanto mais a cor do fundo domina, mais transparente. A borda perde a
      // tinta do fundo, senão fica um contorno verde ou azul.
      data[i + 3] = Math.round(255 * (1 - Math.min(1, (sobra - 45) / 110)))
      data[i + canal] = resto
    }
    camisaBranca(data)
    poses.push(
      await sharp(data, { raw: { width: CELULA, height: CELULA, channels: 4 } })
        .resize(LADO, LADO)
        .png()
        .toBuffer(),
    )
  }
}

await sharp({
  create: { width: LADO * COLUNAS, height: LADO * 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite(poses.map((input, i) => ({ input, left: (i % COLUNAS) * LADO, top: Math.floor(i / COLUNAS) * LADO })))
  .webp({ quality: 88 })
  .toFile('src/img/retrato.webp')
