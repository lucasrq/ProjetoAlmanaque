import styles from './Process.module.css'
import { PROCESS_STEPS } from '../data'

export function Process() {
  return (
    <section className={styles.section} id="processo">
      <p className={`${styles.label} reveal`}>02 — Processo</p>
      <h2 className={`${styles.title} reveal`}>
        Como <em>trabalhamos</em>
      </h2>

      <div className={styles.steps}>
        {PROCESS_STEPS.map((step, i) => (
          <div
            key={step.number}
            className={`${styles.step} reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
          >
            <div className={styles.num}>{step.number}</div>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.description}>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
