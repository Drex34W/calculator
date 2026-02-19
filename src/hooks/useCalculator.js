import { useState, useEffect, useCallback } from "react"
import { evaluateExpression } from "../utils/evaluateExpression"
import { keyboardMap } from "../utils/constants"

export function useCalculator() {
  const [expression, setExpression] = useState("")
  const [result, setResult] = useState("")
  const [error, setError] = useState("")

  const handleInput = useCallback((value) => {
    setError("")
    setExpression(prev => prev + value)
  }, [])

  const clear = useCallback(() => {
    setExpression("")
    setResult("")
    setError("")
  }, [])

  const deleteLast = useCallback(() => {
    setError("")
    setExpression(prev => prev.slice(0, -1))
  }, [])

  const evaluate = useCallback(() => {
    if (!expression.trim()) {
      setError("Empty expression")
      return
    }

    try {
      const evalResult = evaluateExpression(expression)
      if (evalResult === "Error") {
        setError("Invalid expression")
        setResult("")
      } else {
        setResult(evalResult)
        setError("")
      }
    } catch (err) {
      setError("Calculation error")
      setResult("")
    }
  }, [expression])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key in keyboardMap || ['Enter', 'Escape', 'Backspace', 'Delete'].includes(e.key)) {
        e.preventDefault()
      }
      
      const key = e.key
      
      if (e.ctrlKey || e.altKey || e.metaKey) return
      
      if (key in keyboardMap) {
        const mappedValue = keyboardMap[key]
        
        if (mappedValue === 'AC') {
          clear()
        } else if (mappedValue === 'DEL') {
          deleteLast()
        } else if (mappedValue === '=') {
          evaluate()
        } else {
          handleInput(mappedValue)
        }
        return
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleInput, clear, deleteLast, evaluate])

  return {
    expression,
    result,
    error,
    handleInput,
    clear,
    deleteLast,
    evaluate
  }
}
