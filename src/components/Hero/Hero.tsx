import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="about">
      <div className={styles.frame} aria-hidden="true" />
      <div className={`container ${styles.content}`}>
        <div className={styles.layout}>
          <div className={styles.text}>
            <h1 className={styles.title}>
              Hi, I am
              <br />
              Zhu Keqing
              <br />
              <span className={styles.titleCn}>我是祝可晴</span>
            </h1>
            <p className={styles.subtitle}>AIPM · AI Product Manager</p>
            <a className={styles.cta} href="#experience">
              <span>View my work</span>
              <span className={styles.ctaIcon} aria-hidden="true">
                ↓
              </span>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
