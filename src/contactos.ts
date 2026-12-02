// ============================================================
//  Contactos (src/contactos.ts): substitui pelos teus dados reais.
//  cv: o PDF está em public/CV_Leonor.pdf.
//  photo: coloca a tua foto em public/ (ex.: public/foto.jpg) e escreve
//         "foto.jpg". Enquanto estiver vazio aparece um monograma.
//  availability: frase curta no rodapé, em pt e en (deixa "" para esconder).
// ============================================================

import type { Localized } from "./i18n"

type ContactDetails = {
  whatsapp?: string
  email: string
  linkedin: string
  cv: string
  photo: string
  availability: Localized
}

export const contact: ContactDetails = {
  email: "leonorteixeirapinto4@gmail.com",
  linkedin: "https://www.linkedin.com/in/leonor-pinto040",
  cv: "CV_Leonor.pdf",
  photo: "foto.jpeg",
  availability: {
    pt: "disponível para novos projetos",
    en: "open to new projects",
  },
}
