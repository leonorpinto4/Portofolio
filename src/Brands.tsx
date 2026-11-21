import { useEffect, useRef, useState } from "react"
import { useLang } from "./i18n"
import { brands, type Brand } from "./projects"

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("")

// borda de correio aéreo do verso: duas cores por postal, alternando entre pares
const airmail = [
  ["#d8f3e4", "#f8f4c8"],
  ["#f7c4d8", "#c7dff9"],
  ["#d7e7ed", "#f9d9c3"],
]

const canHover = () => window.matchMedia("(hover: hover)").matches

function Postcard({ brand, index }: { brand: Brand; index: number }) {
  const [flipped, setFlipped] = useState(false)
  const { lang, t } = useLang()

  // em ecrãs táteis vira com um toque; com rato vira ao passar por cima (CSS)
  const toggle = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) return
    if (!canHover()) setFlipped((f) => !f)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      setFlipped((f) => !f)
    }
  }

  return (
    <article
      className="postcard reveal"
      data-flipped={flipped}
      style={{
        "--brand": brand.color,
        "--brand-foreground": brand.foreground ?? "#fffdf8",
        "--brand-link": brand.linkColor ?? brand.color,
        "--i": index,
        "--air-a": airmail[index % airmail.length][0],
        "--air-b": airmail[index % airmail.length][1],
      } as React.CSSProperties}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`${brand.name}: ${t.brands.details}`}
      onClick={toggle}
      onKeyDown={onKey}
    >
      <div className="postcard__inner">
        {/* frente */}
        <div className="postcard__face postcard__front">
          <div className="postcard__art">
            {brand.logo ? (
              <img src={brand.logo} alt={`${t.brands.logo} ${brand.name}`} />
            ) : (
              <span className="postcard__mono" aria-hidden="true">
                {initials(brand.name)}
              </span>
            )}
          </div>
          <div className="postcard__caption">
            <h3>{brand.name}</h3>
          </div>
        </div>

        {/* verso */}
        <div className="postcard__face postcard__back">
          <p className="postcard__message">{brand.description[lang]}</p>

          <div className="postcard__address">
            <div className="postcard__stamp">
              {brand.logo ? (
                <img src={brand.logo} alt={`${t.brands.logo} ${brand.name}`} />
              ) : (
                <span aria-hidden="true">{initials(brand.name)}</span>
              )}
            </div>
            <ul>
              <li>{brand.name}</li>
              <li>{brand.work[lang]}</li>
              <li>
                {brand.site ? (
                  <a href={brand.site} target="_blank" rel="noreferrer">
                    {t.brands.visit}
                  </a>
                ) : (
                  <span className="postcard__soon">{t.brands.soon}</span>
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Brands() {
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLang()
  const [title1, accent, title2] = t.brands.title

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll(".reveal")
    if (!items) return
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")),
      { threshold: 0.2 },
    )
    items.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  return (
    <section className="brands" id="projetos" ref={sectionRef}>
      <header className="brands__header reveal">
        <h2>
          {title1} <em>{accent}</em>{" "}
          <span className="nowrap">
            {title2}
            {/* cursor desenhado: aproxima-se, "clica" e o primeiro postal espreita o verso */}
            <svg className="cursor-hint" viewBox="0 0 40 40" aria-hidden="true">
              <g className="cursor-hint__burst">
                <path d="M9 7 L5 3" />
                <path d="M13 5.5 L13 0.5" />
                <path d="M7.5 11 L2.5 11" />
              </g>
              <path
                className="cursor-hint__arrow"
                d="M12 10 L12 25 L16 21.1 L18.6 26.9 L21.2 25.7 L18.6 20 L24 19.7 Z"
              />
            </svg>
          </span>
        </h2>
      </header>

      <div className="brands__grid">
        {brands.map((brand, i) => (
          <Postcard key={brand.name} brand={brand} index={i} />
        ))}
      </div>
    </section>
  )
}
