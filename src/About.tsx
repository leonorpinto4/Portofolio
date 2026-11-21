import { useEffect, useRef } from "react"
import { useLang } from "./i18n"
import { sobre } from "./sobre"

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const { lang, t } = useLang()
  const s = sobre[lang]

  useEffect(() => {
    const items = ref.current?.querySelectorAll(".reveal")
    if (!items) return
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")),
      { threshold: 0.15 },
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])

  return (
    <section className="about" id="sobre" ref={ref}>
      <div className="about__grid">
        {/* esquerda: sobre mim + dissertação */}
        <div className="about__main">
          <p className="about__hello reveal">{t.about.hello}</p>
          <h2 className="reveal">
            {t.about.title[0]} <em>{t.about.title[1]}</em>
          </h2>
          <p className="about__degree reveal" style={delay(1)}>
            {s.degree} - {s.university}
          </p>
          <p className="about__intro reveal" style={delay(2)}>
            {s.intro}
          </p>

          <article className="thesis reveal" style={delay(3)}>
            <span className="thesis__label">
              {t.about.thesis} {s.thesis.status}
            </span>
            <h3>{s.thesis.title}</h3>
            <p>{s.thesis.summary}</p>
            {s.thesis.supervisor && <span className="thesis__meta">{s.thesis.supervisor}</span>}
          </article>
        </div>

        <span className="about__divider" aria-hidden="true" />

        {/* direita: competências + percurso */}
        <aside className="about__side">
          <div className="reveal" style={delay(1)}>
            <h3 className="about__label">{t.about.skills}</h3>
            <ul className="skills">
              {s.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="reveal" style={delay(2)}>
            <h3 className="about__label">{t.about.path}</h3>
            <ol className="path">
              {s.path.map((step) => (
                <li key={step.title}>
                  <span className="path__period">{step.period}</span>
                  <strong>{step.title}</strong>
                  <span className="path__place">{step.place}</span>
                  {step.text && <p className="path__text">{step.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </section>
  )
}
