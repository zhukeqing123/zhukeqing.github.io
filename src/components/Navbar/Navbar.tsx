import { navLinks } from '@/data/portfolio'
import { useActiveSection } from '@/hooks/useActiveSection'
import styles from './Navbar.module.css'

const sectionIds = navLinks.map((l) => l.id)

export default function Navbar() {
  const activeId = useActiveSection(sectionIds)

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <div className={`container ${styles.inner}`}>
        <a href="#about" className={styles.logo}>
          ZK
        </a>

        <ul className={styles.links}>
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={activeId === id ? styles.linkActive : styles.link}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button type="button" className={styles.menuBtn} aria-label="Menu">
          <span className={styles.menuIcon} />
        </button>
      </div>
    </nav>
  )
}
