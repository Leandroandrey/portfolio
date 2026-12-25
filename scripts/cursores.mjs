/*
  Desenha os cursores do site. Cada letra é um pixel, ampliado 2x:
  # contorno, o preenchimento, espaço transparente.
  Até 32px de lado: acima disso o Chrome troca pelo cursor do sistema perto
  das bordas da janela.
*/
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const SETA = [
  '#           ',
  '##          ',
  '#o#         ',
  '#oo#        ',
  '#ooo#       ',
  '#oooo#      ',
  '#ooooo#     ',
  '#oooooo#    ',
  '#ooooooo#   ',
  '#oooo####   ',
  '#oo#oo#     ',
  '#o# #oo#    ',
  '##  #oo#    ',
  '#    ##     ',
]
const MAO = [
  '    ##        ',
  '   #oo#       ',
  '   #oo#       ',
  '   #oo#       ',
  '   #oo###     ',
  '   #oo#oo##   ',
  ' ###oo#oo#o#  ',
  '#oo#oooooooo# ',
  '#ooooooooooo# ',
  ' #oooooooooo# ',
  '  #ooooooooo# ',
  '  #oooooooo#  ',
  '   #oooooo#   ',
  '   ########   ',
]
const COR = { '#': [13, 13, 13, 255], o: [244, 241, 234, 255], ' ': [0, 0, 0, 0] }

async function gerar(nome, linhas, cores) {
  const width = linhas[0].length
  const height = linhas.length
  const pixels = Buffer.from(linhas.flatMap((l) => [...l].flatMap((c) => cores[c])))
  await sharp(pixels, { raw: { width, height, channels: 4 } })
    .resize(width * 2, height * 2, { kernel: 'nearest' })
    .png()
    .toFile(`src/img/cursores/${nome}.png`)
}

await mkdir('src/img/cursores', { recursive: true })
await gerar('seta', SETA, COR)
await gerar('mao', MAO, COR)
