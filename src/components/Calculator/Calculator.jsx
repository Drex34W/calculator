import { useCalculator } from "../../hooks/useCalculator"
import Display from "./Display"
import Keypad from "./Keypad"
import "../../styles/calculator.css"

export default function Calculator() {
  const {
    expression,
    result,
    error,
    handleInput,
    clear,
    deleteLast,
    evaluate
  } = useCalculator()

  return (
    <div className="calculator-wrapper">
      <div className="calculator">
        <Display 
          expression={expression} 
          result={result} 
          error={error} 
        />
        <Keypad
          onInput={handleInput}
          onClear={clear}
          onDelete={deleteLast}
          onEqual={evaluate}
        />
      </div>
    </div>
  )
}
