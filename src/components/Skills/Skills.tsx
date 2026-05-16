import { skillCategories } from '@/data/portfolio'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import styles from './Skills.module.css'

export default function Skills() {
  const revealRef = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={revealRef}
      className={`section-reveal ${styles.section}`}
      id="skills"
    >
      <div className="container">
        <h2 className={styles.heading}>Skills & Strengths</h2>
        <div className={styles.grid}>
          {skillCategories.map((category) => (
            <div key={category.title} className={styles.category}>
              <h3 className={styles.categoryTitle}>{category.title}</h3>
              <div className={styles.tags}>
                {category.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
