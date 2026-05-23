import styles from './About.module.css'
import { ABOUT_DETAILS } from '../data'

export function About() {
  return (
    <section className={styles.section} id="sobre">
      <p className={`${styles.label} reveal`}>03 — Sobre</p>

      <div className={styles.inner}>
        <p className={`${styles.text} reveal`}>
          Somos um estúdio de tecnologia que acredita que{' '}
          <em>forma e função</em> são inseparáveis. Cada projeto que
          tocamos carrega nossa obsessão por qualidade.
        </p>

        <div className={`${styles.details} reveal`}>
          {ABOUT_DETAILS.map(({ label, value }) => (
            <div key={label} className={styles.row}>
              <span className={styles.rowLabel}>{label}</span>
              <span className={styles.rowValue}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
