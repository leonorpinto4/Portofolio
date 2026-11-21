// ============================================================
//  Marcas / projetos: edita aqui.
//  logo: coloca a imagem em public/marcas/ e escreve o caminho,
//        ex.: "marcas/bila.png". Sem logo aparece um monograma.
//  site: link para o site (deixa "" enquanto não estiver online).
//  work e description: em português (pt) e inglês (en).
// ============================================================

import type { Localized } from "./i18n"

export type Brand = {
  name: string
  work: Localized
  description: Localized
  logo: string
  site: string
  color: string
  foreground?: string
  linkColor?: string
}

export const brands: Brand[] = [
  {
    name: "Bila d'Coração",
    work: { pt: "Loja de decoração · site", en: "Home décor shop · website" },
    description: {
      pt: "Site para uma loja de decoração com alma: mostrar as peças e aproximar a loja de quem ainda não a conhece.",
      en: "A website for a home décor shop with soul: showing its pieces and bringing it closer to people who don't know it yet.",
    },
    logo: "marcas/bila.webp",
    site: "https://biladcoracao.pt/",
    color: "#ddd4ef",
    foreground: "#2a2340",
    linkColor: "#3b2b96",
  },
  {
    name: "Romaria da Nossa Senhora da Pena",
    work: { pt: "Romaria · site", en: "Pilgrimage festival · website" },
    description: {
      pt: "Um site para guardar a fé, as memórias e a história da romaria, perto de quem a sente, mesmo longe.",
      en: "A website that keeps the faith, memories and history of the festival close to those who feel it, even from afar.",
    },
    logo: "marcas/romaria.jpeg",
    site: "",
    color: "#f2e7d2",
    foreground: "#30291f",
    linkColor: "#80603a",
  },
  {
    name: "VIGIA",
    work: { pt: "Deteção precoce de incêndios · site", en: "Early wildfire detection · website" },
    description: {
      pt: "Sensores térmicos de baixo custo que dão o alerta de incêndio ao primeiro sinal de calor. 1.º lugar num concurso de ideias da UTAD.",
      en: "Low-cost thermal sensors that raise a fire alert at the first sign of heat. 1st place in a UTAD ideas competition.",
    },
    logo: "marcas/vigia.png",
    site: "https://vigia-wildfire.com/",
    color: "#f4eee7",
    foreground: "#211c16",
    linkColor: "#c4380b",
  },
]
