import { useState } from 'react'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  function generate() {
  const random= Math.floor(Math.random() * 100);
      setCount(random);
}
  return (
    <>
    <div>
      <p> {count}</p>
      <button onClick={generate}>Generate Random Number</button>
      </div>
    </>
  )
}

export default App
