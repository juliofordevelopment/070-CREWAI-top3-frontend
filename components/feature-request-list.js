import styles from '../styles/feature-request-list.module.css'
import { useState, useEffect, useRef } from 'react'
import FeatureRequest from './feature-request'
import ResultsPanel from './results-panel'

export default function FeatureRequestList() {
  const [features, setFeatures] = useState(null)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const didFetchRef = useRef(false)

  // Fetch the list of feature requests when the page loads.
  // This is the same pattern as fetchTodos() in the LangChain frontend.
  useEffect(() => {
    if (didFetchRef.current === false) {
      didFetchRef.current = true
      fetchFeatures()
    }
  }, [])

  async function fetchFeatures() {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/feature-requests')
    const json = await res.json()
    setFeatures(json)
  }

  // This is our equivalent of generatePoem(id) in the LangChain frontend.
  // Instead of generating a poem, we run the entire CrewAI crew.
  async function processFeature(ticketId) {
    setLoading(true)
    setResults(null)

    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/process-feature/${ticketId}`,
      { method: 'POST' }
    )

    if (res.ok) {
      const json = await res.json()
      setResults(json)
    }

    setLoading(false)
  }

  return (
    <div className={styles.container}>
      {!features && <div className={styles.loading}>Loading feature requests...</div>}

      {features && features.map((feat) => (
        <FeatureRequest
          key={feat.ticket_id}
          feature={feat}
          onProcess={processFeature}
          loading={loading}
        />
      ))}

      {loading && (
        <div className={styles.processingMessage}>
          The AI crew is working... This may take a minute or two.
        </div>
      )}

      {results && (
        <ResultsPanel results={results} />
      )}
    </div>
  )
}
