import styles from '../styles/layout.module.css'

export default function Layout(props) {
  return (
    <div className={styles.layout}>
      <h1 className={styles.title}>AI Code Generation Crew</h1>
      <p className={styles.subtitle}>
        Select a feature request and let the AI development team
        generate architecture, code, review, and tests.
      </p>
      {props.children}
    </div>
  )
}
