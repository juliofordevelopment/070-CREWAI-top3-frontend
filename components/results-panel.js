import styles from '../styles/results-panel.module.css'

export default function ResultsPanel(props) {
  const { results } = props

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>
        Results for {results.ticket_id}
      </h2>

      {/* Section 1: Architecture Plan */}
      {results.architecture && (
        <div className={styles.section}>
          <h3>Architecture Plan</h3>
          <p><strong>Function:</strong> {results.architecture.function_name}</p>
          <p><strong>Signature:</strong></p>
          <pre className={styles.codeBlock}>{results.architecture.function_signature}</pre>
          <p><strong>Logic:</strong> {results.architecture.logic_description}</p>
          <p><strong>Edge Cases:</strong></p>
          <ul>
            {results.architecture.edge_cases.map((ec, i) => (
              <li key={i}>{ec}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Section 2: Implementation Code */}
      {results.code && (
        <div className={styles.section}>
          <h3>Implementation Code</h3>
          <p><strong>File:</strong> {results.code.filename}</p>
          <pre className={styles.codeBlock}>{results.code.code}</pre>
          <p><strong>Explanation:</strong> {results.code.explanation}</p>
        </div>
      )}

      {/* Section 3: Code Review */}
      {results.review && (
        <div className={styles.section}>
          <h3>Code Review</h3>
          <p><strong>Quality Rating:</strong> {results.review.quality_rating}</p>
          <p><strong>Standards Compliance:</strong> {results.review.standards_compliance}</p>
          {results.review.issues_found.length > 0 && (
            <>
              <p><strong>Issues Found:</strong></p>
              <ul>
                {results.review.issues_found.map((issue, i) => (
                  <li key={i}>{issue}</li>
                ))}
              </ul>
            </>
          )}
          {results.review.suggestions.length > 0 && (
            <>
              <p><strong>Suggestions:</strong></p>
              <ul>
                {results.review.suggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {/* Section 4: Unit Tests */}
      {results.tests && (
        <div className={styles.section}>
          <h3>Unit Tests</h3>
          <p><strong>File:</strong> {results.tests.test_filename}</p>
          <p><strong>Test Count:</strong> {results.tests.test_count}</p>
          <p><strong>Coverage:</strong> {results.tests.coverage_summary}</p>
          <pre className={styles.codeBlock}>{results.tests.test_code}</pre>
        </div>
      )}
    </div>
  )
}
