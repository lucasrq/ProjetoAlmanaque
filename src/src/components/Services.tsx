import styles from './Services.module.css'
import { SERVICES } from '../data'

export function Services() {
  return (
    <section className={styles.section} id="servicos">
      <p className={`${styles.label} reveal`}>01 — Serviços</p>
      <h2 className={`${styles.title} reveal`}>
        O que <em>fazemos</em>
      </h2>

      <div className={styles.grid}>
        {SERVICES.map((service, i) => (
          <div
            key={service.number}
            className={`${styles.card} service-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
          >
            <p className={styles.number}>{service.number}</p>
            <div className={styles.accent} />
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <p className={styles.description}>{service.description}</p>
            <div className={styles.tags}>
              {service.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
