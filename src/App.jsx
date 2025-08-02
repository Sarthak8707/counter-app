import { useState } from 'react'
import './App.css'

function App() {
  
  const [count, setCount] = useState(0)
  const inc = ()=>{
    setCount(count+1);
  }
  const dec = ()=>{
    setCount(count-1);
  }

  return (
    <div className="app">
      <h1>This is a simple counter application</h1>
      <h2>{count}</h2>
      <div className="buttons">
        <button onClick={inc}>Increment</button>
        <button onClick={dec}>Decrement</button>
      </div>
    </div>
  )
}

export default App
