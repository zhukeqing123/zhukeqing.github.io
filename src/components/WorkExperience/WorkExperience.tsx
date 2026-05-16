import { experience } from '@/data/portfolio'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import styles from './WorkExperience.module.css'

export default function WorkExperience() {
  const revealRef = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={revealRef}
      className={`container section-reveal ${styles.section}`}
      id="experience"
    >
      <h2 className={styles.heading}>Work Experience</h2>
      <div className={styles.timeline}>
        {experience.map((item) => (
          <article key={item.period} className={styles.item}>
            <time className={styles.period}>{item.period}</time>
            <div className={styles.node} aria-hidden="true" />
            <div className={styles.card}>
              <h3 className={styles.role}>{item.role}</h3>
              <h4 className={styles.company}>{item.company}</h4>
              <ul className={styles.bullets}>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
