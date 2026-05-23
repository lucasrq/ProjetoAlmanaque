import styles from './Contact.module.css'
import { CONTACT_EMAIL } from '../data'

export function Contact() {
  return (
    <section className={styles.section} id="contato">
      <span className={`${styles.label} reveal`}>04 — Contato</span>

      <h2 className={`${styles.title} reveal`}>
        Vamos criar<br />
        algo <em>incrível</em>.
      </h2>

      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className={`${styles.email} reveal`}
      >
        {CONTACT_EMAIL}
      </a>

      <div className={`${styles.cta} reveal`}>
        <a href={`mailto:${CONTACT_EMAIL}`} className={styles.btn}>
          Iniciar um projeto <span className={styles.arrow}>→</span>
        </a>
      </div>
    </section>
  )
}
