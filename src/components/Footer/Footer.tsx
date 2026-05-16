import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.logo}>ZK</div>
        <p className={styles.copy}>
          © {year} Zhu Keqing. Built with professional authority.
        </p>
        <ul className={styles.links}>
          <li>
            <a href="#">Privacy</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
          <li>
            <a href="#">LinkedIn</a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
