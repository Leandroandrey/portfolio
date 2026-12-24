import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'

/*
  registerPlugin roda UMA vez, aqui. Importe gsap DESTE arquivo, não do 'gsap'
  direto: se cada componente registrasse por conta, daria pra esquecer num
  deles e o plugin sumiria só naquela tela.
*/
gsap.registerPlugin(useGSAP, SplitText)

export const semMovimento = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, useGSAP, SplitText }
