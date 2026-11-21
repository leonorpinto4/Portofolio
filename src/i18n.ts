// ============================================================
//  Idiomas (src/i18n.ts): textos fixos do site em português e inglês.
//  Os textos sobre ti, as marcas e os contactos estão nos respetivos
//  ficheiros (sobre.ts, projects.ts, contactos.ts), também nas duas línguas.
// ============================================================

import { createContext, useContext, useEffect, useState } from "react"

export type Lang = "pt" | "en"

// um texto nas duas línguas
export type Localized = Record<Lang, string>

export const texts = {
  pt: {
    pageTitle: "Portefólio de Leonor Pinto",
    description: "Leonor Pinto, engenheira de software freelancer. Sites e soluções web à medida.",
    backHome: "Voltar ao início",
    nav: { about: "sobre", projects: "projetos", contact: "contacto" },
    switchTo: "Change language to English",
    // título: "word" em grande, "name" em pequeno
    title: { word: "Portefólio", name: "de Leonor Pinto", nameFirst: false },
    intro: ["Um pequeno universo de ideias,", "imagens e histórias."],
    about: {
      hello: "Olá, sou a Leonor",
      title: ["O meu", "percurso"],
      thesis: "Dissertação",
      skills: "Competências:",
      path: "Percurso:",
    },
    brands: {
      title: ["Marcas que", "confiaram", "no meu trabalho"],
      details: "ver detalhes",
      logo: "Logótipo",
      visit: "visitar site ↗",
      soon: "site em breve",
    },
    contact: {
      statement: "Gosto de criar coisas com cuidado, atenta a cada detalhe e à alma de cada lugar",
      polaroid: "até breve!",
      role: "Engenheira de Software · Freelancer",
      heading: "Contacto:",
      cv: "Currículo (PDF)",
      made: "Feito com cuidado",
    },
  },
  en: {
    pageTitle: "Leonor Pinto's Portfolio",
    description: "Leonor Pinto, freelance software engineer. Tailor-made websites and web solutions.",
    backHome: "Back to top",
    nav: { about: "about", projects: "projects", contact: "contact" },
    switchTo: "Mudar idioma para português",
    title: { word: "Portfolio", name: "Leonor Pinto's", nameFirst: true },
    intro: ["A small universe of ideas,", "images and stories."],
    about: {
      hello: "Hi, I'm Leonor",
      title: ["My", "journey"],
      thesis: "Master's thesis",
      skills: "Skills:",
      path: "Journey:",
    },
    brands: {
      title: ["Brands that", "trusted", "my work"],
      details: "see details",
      logo: "Logo",
      visit: "visit site ↗",
      soon: "site coming soon",
    },
    contact: {
      statement: "I like making things with care, paying attention to every detail and to the soul of every place",
      polaroid: "see you soon!",
      role: "Software Engineer · Freelancer",
      heading: "Contact:",
      cv: "CV (PDF)",
      made: "Made with care",
    },
  },
} as const

const STORAGE_KEY = "lang"

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === "pt" || saved === "en") return saved
  } catch {
    // sem acesso ao armazenamento: fica em português
  }
  return "pt"
}

// estado do idioma (usado uma vez, no App): guardado no browser e
// refletido no <html lang>, no título e na descrição da página
export function useLangState() {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = texts[lang].pageTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", texts[lang].description)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignorar
    }
  }, [lang])

  const toggle = () => setLang((l) => (l === "pt" ? "en" : "pt"))
  return { lang, toggle }
}

export const LangContext = createContext<Lang>("pt")

// em qualquer componente: idioma atual + textos fixos
export function useLang() {
  const lang = useContext(LangContext)
  return { lang, t: texts[lang] }
}
