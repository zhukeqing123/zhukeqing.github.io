import { learningItems } from '@/data/portfolio'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import styles from './Learning.module.css'

const icons = {
  school: '◆',
  code: '◇',
} as const

export default function Learning() {
  const revealRef = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={revealRef}
      className={`container section-reveal ${styles.section}`}
      id="learning"
    >
      <h2 className={styles.heading}>Learning & Exploration</h2>
      <div className={styles.grid}>
        {learningItems.map((item) => (
          <article key={item.title} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.badge}>{item.type}</span>
              <span className={styles.icon} aria-hidden="true">
                {icons[item.icon]}
              </span>
            </div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardDesc}>{item.description}</p>
            <button type="button" className={styles.cta}>
              {item.cta}
              <span aria-hidden="true">→</span>
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
