import styles from './Footer.module.css'
import { FOOTER_LINKS } from '../data'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>© 2025 Scents — Todos os direitos reservados</p>

      <ul className={styles.links}>
        {FOOTER_LINKS.map(({ label, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
