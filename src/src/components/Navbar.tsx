import styles from './Navbar.module.css'
import { NAV_LINKS } from '../data'

export function Navbar() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={styles.nav}>
      <a href="#home" className={styles.logo} onClick={(e) => handleClick(e, '#home')}>
        Scents
      </a>

      <ul className={styles.links}>
        {NAV_LINKS.map(({ label, href }) => (
          <li key={href}>
            <a href={href} onClick={(e) => handleClick(e, href)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
