import { useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:8000'

function App() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const calculate = async (operation) => {
    setError(null)
    try {
      const response = await fetch(`${API_URL}/${operation}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: parseFloat(a), b: parseFloat(b) }),
      })
      if (!response.ok) throw new Error('Invalid input')
      const data = await response.json()
      setResult(data.result)
    } catch {
      setError('Помилка обчислення')
    }
  }

  return (
    <div className="calculator">
      <h1>Калькулятор</h1>
      <input
        type="number"
        value={a}
        onChange={(e) => setA(e.target.value)}
        placeholder="Число A"
        aria-label="Число A"
      />
      <input
        type="number"
        value={b}
        onChange={(e) => setB(e.target.value)}
        placeholder="Число B"
        aria-label="Число B"
      />
      <div className="buttons">
        <button onClick={() => calculate('add')}>Додати</button>
        <button onClick={() => calculate('subtract')}>Відняти</button>
      </div>
      {result !== null && (
        <div data-testid="result">Результат: {result}</div>
      )}
      {error && <div data-testid="error">{error}</div>}
    </div>
  )
}

export default App
