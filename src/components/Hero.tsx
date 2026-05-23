import styles from './Hero.module.css'

export function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.hero} id="home">
      {/* Decorative grid lines */}
      <div className={styles.gridLine} />
      <div className={styles.gridLine} />
      <div className={styles.gridLine} />
      <div className={styles.gridLine} />

      <p className={styles.label}>Tecnologia · Design · Automação</p>

      <h1 className={styles.title}>
        Criamos experiências<br />
        <em>digitais</em> que<br />
        marcam presença.
      </h1>

      <p className={styles.description}>
        Desenvolvemos sites personalizados, identidades visuais e soluções de
        automação para empresas que querem se destacar no mundo digital.
      </p>

      <div className={styles.cta}>
        <button
          className={styles.btnPrimary}
          onClick={() => scrollTo('#servicos')}
        >
          Ver serviços <span className={styles.arrow}>→</span>
        </button>
        <button
          className={styles.btnLink}
          onClick={() => scrollTo('#contato')}
        >
          Falar conosco
        </button>
      </div>

      <div className={styles.scroll}>
        <div className={styles.scrollLine} />
        <span>scroll</span>
      </div>
    </section>
  )
}
