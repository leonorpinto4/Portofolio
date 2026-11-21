import { Fragment, useEffect, useRef } from "react"
import { contact } from "./contactos"
import { useLang } from "./i18n"
import { sobre } from "./sobre"

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const { lang, t } = useLang()
  const statement = t.contact.statement
  const s = sobre[lang]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && el.classList.add("is-in"),
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const words = statement.split(" ")

  return (
    <section className="contact" id="contacto" ref={ref}>
      <h2 className="contact__statement" aria-label={statement}>
        {words.map((word, i) => (
          <Fragment key={i}>
            <span className="word" aria-hidden="true">
              <span style={{ "--w": i } as React.CSSProperties}>{word}</span>
            </span>{" "}
          </Fragment>
        ))}
      </h2>

      <footer className="site-footer">
        <div className="site-footer__card">
          {/* foto estilo polaroid, presa com fita-cola */}
          <figure className="footer-photo">
            <div className="footer-photo__frame">
              {contact.photo ? (
                <img src={contact.photo} alt="Leonor Pinto" />
              ) : (
                <span className="footer-photo__placeholder" aria-hidden="true">
                  LP
                </span>
              )}
            </div>
            <figcaption>{t.contact.polaroid}</figcaption>
          </figure>

          <div className="site-footer__about">
            <p className="site-footer__name">Leonor Pinto</p>
            <p className="site-footer__role">{t.contact.role}</p>
            <p className="site-footer__study">
              {s.degree} - {s.university}
            </p>
            {contact.availability[lang] && (
              <p className="site-footer__status">{contact.availability[lang]}</p>
            )}
          </div>

          <div className="site-footer__contact">
            <h3>{t.contact.heading}</h3>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </li>
              {contact.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp <span aria-hidden="true">↗</span>
                  </a>
                </li>
              )}
              <li>
                <a href={contact.cv} target="_blank" rel="noreferrer" download>
                  {t.contact.cv} <span aria-hidden="true">↓</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Leonor Pinto</span>
          <span className="site-footer__made">{t.contact.made}</span>
        </div>
      </footer>
    </section>
  )
}
