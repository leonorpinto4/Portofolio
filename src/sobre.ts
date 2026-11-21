// ============================================================
//  Sobre mim: textos em português (pt) e inglês (en).
//  Quando mudares algo numa língua, lembra-te de atualizar a outra.
// ============================================================

import type { Lang } from "./i18n"

type Step = { period: string; title: string; place: string; text?: string }

type Sobre = {
  intro: string
  degree: string
  university: string
  thesis: { status: string; title: string; summary: string; supervisor?: string }
  skills: string[]
  path: Step[] // experiência profissional e formação (a mais recente primeiro)
}

const skills = ["TypeScript", "React", "Java", "Python", "SQL", "Git", "Figma"]

export const sobre: Record<Lang, Sobre> = {
  pt: {
    intro:
      "Gosto de perceber como as coisas funcionam por dentro e de as tornar simples por fora. Interesso-me por desenvolvimento web, design de interfaces e projetos com impacto real nas pessoas e nos lugares. Estou a começar como freelancer: crio sites e soluções à medida para marcas, negócios locais e projetos com história.",
    degree: "Mestrado em Engenharia Informática",
    university: "UTAD",
    thesis: {
      status: "em curso",
      title: "Arquitetura Modular de Integração para Turismo Inteligente Regional",
      summary:
        "Conceção e avaliação de uma arquitetura modular para integrar serviços turísticos, culturais e de mobilidade. Explora passes digitais com validação offline, integração entre operadores e adaptação a diferentes regiões, através de uma prova de conceito.",
    },
    skills,
    path: [
      {
        period: "2026 — hoje",
        title: "Engenheira de Software · Freelancer",
        place: "Por conta própria",
        text: "Sites e soluções web à medida para marcas e projetos locais.",
      },
      {
        period: "dez 2025 — jun 2026", // TODO: datas do trabalho na ForestWISE
        title: "Engenheira Informática · Projeto RN21",
        place: "CoLAB ForestWISE",
        text: "Desenvolvimento de um site de rastreabilidade da resina.",
      },
      { period: "2024 — hoje", title: "Mestrado em Engenharia Informática", place: "UTAD" },
      { period: "2021 — 2024", title: "Licenciatura em Engenharia Informática", place: "Universidade" },
    ],
  },

  en: {
    intro:
      "I like understanding how things work on the inside and making them simple on the outside. I'm interested in web development, interface design and projects with a real impact on people and places. I'm starting out as a freelancer: I build websites and tailor-made solutions for brands, local businesses and projects with a story.",
    degree: "Master's in Computer Engineering",
    university: "UTAD",
    thesis: {
      status: "in progress",
      title: "Modular Integration Architecture for Regional Smart Tourism",
      summary:
        "Design and evaluation of a modular architecture to integrate tourism, cultural and mobility services. It explores digital passes with offline validation, integration between operators and adaptation to different regions, through a proof of concept.",
    },
    skills,
    path: [
      {
        period: "2026 — present",
        title: "Software Engineer · Freelancer",
        place: "Self-employed",
        text: "Tailor-made websites and web solutions for brands and local projects.",
      },
      {
        period: "Dec 2025 — Jun 2026",
        title: "Computer Engineer · RN21 Project",
        place: "CoLAB ForestWISE",
        text: "Development of a resin traceability website.",
      },
      { period: "2024 — present", title: "Master's in Computer Engineering", place: "UTAD" },
      { period: "2021 — 2024", title: "Bachelor's in Computer Engineering", place: "University" },
    ],
  },
}
