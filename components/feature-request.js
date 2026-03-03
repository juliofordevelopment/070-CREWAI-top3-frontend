import styles from '../styles/feature-request.module.css'

export default function FeatureRequest(props) {
  const { feature, onProcess, loading } = props

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.ticketId}>{feature.ticket_id}</span>
        <span className={`${styles.priority} ${styles[feature.priority.toLowerCase()]}`}>
          {feature.priority}
        </span>
      </div>
      <h3 className={styles.title}>{feature.title}</h3>
      <p className={styles.description}>{feature.description}</p>
      <button
        className={styles.processBtn}
        onClick={() => onProcess(feature.ticket_id)}
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Process with AI Crew'}
      </button>
    </div>
  )
}
