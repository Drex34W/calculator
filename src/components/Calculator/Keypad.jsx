import Button from "./Button"
import { buttons } from "../../utils/constants"

const operators = ["+", "-", "*", "/", "^"]
const functions = ["sin(", "cos(", "tan(", "log(", "ln(", "√(", "π", "e"]

export default function Keypad({ onInput, onClear, onDelete, onEqual }) {
  const getButtonClass = (btn) => {
    if (btn === "AC") return "clear-btn"
    if (btn === "DEL") return "delete-btn"
    if (btn === "=") return "equals-btn"
    if (operators.includes(btn)) return "operator"
    if (functions.includes(btn)) return "function-btn"
    return ""
  }

  return (
    <div className="keypad">
      {buttons.map((btn, index) => {
        if (btn === "AC") {
          return <Button key={index} label={btn} onClick={onClear} className="clear-btn" />
        }

        if (btn === "DEL") {
          return <Button key={index} label={btn} onClick={onDelete} className="delete-btn" />
        }

        if (btn === "=") {
          return <Button key={index} label={btn} onClick={onEqual} className="equals-btn" />
        }

        return (
          <Button
            key={index}
            label={btn}
            className={getButtonClass(btn)}
            onClick={() => onInput(btn)}
          />
        )
      })}
    </div>
  )
}
