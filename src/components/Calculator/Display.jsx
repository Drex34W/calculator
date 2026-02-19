export default function Display({ expression, result, error }) {
  return (
    <div className="display">
      <div className="expression">{expression || "0"}</div>
      {error ? (
        <div className="result error">{error}</div>
      ) : (
        <div className="result">{result}</div>
      )}
    </div>
  )
}
