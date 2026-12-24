/**
 * A camisa saiu rosa nas folhas, mas é branca. Só o tecido tem vermelho e azul
 * acima do verde ao mesmo tempo (na pele o azul é sempre o menor), então dá pra
 * trocar a cor sem tocar no resto e mantendo as dobras.
 */
export function camisaBranca(data) {
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
    const tecido = r >= 70 && Math.min(r, b) - g >= 6
    // Os brilhos são um rosa quase branco, com azul e verde empatados.
    const brilho = r > 215 && g > 175 && b > 175 && r - g > 5 && g - b < 14
    if (!tecido && !brilho) continue
    const luz = brilho ? 1 : Math.min(1, r / 230) ** 1.4
    data[i] = 250 * luz
    data[i + 1] = 248 * luz
    data[i + 2] = 244 * luz
  }
}
