import { useEffect, useState } from "react"
import About from "./About"
import Brands from "./Brands"
import Contact from "./Contact"
import { LangContext, texts, useLangState } from "./i18n"

// stickers da página inicial (public/stickers/)
// drift: amplitude do movimento · duration: duração de cada ciclo (s)
const stickers = [
  { name: "gira-discos", drift: 1, duration: 13 },
  { name: "citacao-musica", drift: 0.8, duration: 11 },
  { name: "montanhas", drift: 0.9, duration: 15 },
  { name: "golfinho", drift: 1.2, duration: 10 },
  { name: "flores", drift: 0.8, duration: 14 },
  { name: "onda", drift: 1.1, duration: 12 },
  { name: "bilhete-leitura", drift: 0.9, duration: 13.5 },
  { name: "coracao-musica", drift: 1, duration: 11.5 },
  { name: "livros", drift: 0.8, duration: 16 },
]

export default function App() {
  const { lang, toggle } = useLangState()
  const t = texts[lang]

  // o menu fica fixo no topo; depois de começar a descer ganha um fundo de papel
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const name = <span className="hero__name">{t.title.name}</span>
  const word = <span className="hero__word">{t.title.word}</span>

  return (
    <LangContext.Provider value={lang}>
      <header className="nav" data-scrolled={scrolled}>
        <a className="nav__mark" href="#inicio" aria-label={t.backHome}>
          lp.
        </a>
        <div className="nav__links">
          <a href="#sobre">{t.nav.about}</a>
          <a href="#projetos">{t.nav.projects}</a>
          <a href="#contacto">{t.nav.contact}</a>
          <button
            type="button"
            className="lang-switch"
            onClick={toggle}
            aria-label={t.switchTo}
            title={t.switchTo}
          >
            <span className={lang === "pt" ? "is-active" : ""}>pt</span>
            <span className="lang-switch__slash" aria-hidden="true">/</span>
            <span className={lang === "en" ? "is-active" : ""}>en</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <h1 className={`hero__title hero__title--${lang}`}>
            {t.title.nameFirst ? (
              <>
                {name}
                {word}
              </>
            ) : (
              <>
                {word}
                {name}
              </>
            )}
          </h1>

          <p className="hero__intro">
            {t.intro[0]}
            <br />
            {t.intro[1]}
          </p>

          <div className="collage" aria-hidden="true">
            {stickers.map((sticker, i) => (
              <img
                key={sticker.name}
                className={`sticker sticker--${sticker.name}`}
                src={`stickers/${sticker.name}.webp`}
                alt=""
                decoding="async"
                style={
                  {
                    "--drift": sticker.drift,
                    "--duration": `${sticker.duration}s`,
                    "--delay": `${-(i * 1.7)}s`,
                    "--enter": `${0.15 + i * 0.07}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        </section>

        <About />
        <Brands />
        <Contact />
      </main>
    </LangContext.Provider>
  )
}
