import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [anotherCount, setAnotherCount] = useState(0)

  useEffect(()=>{
    document.title = `Component has rendered ${count} times`
  }, [count])
    // useEffect 3 types

    // Undefined Dependency Array (The empty square brackets [] at the end of useEffect, does not exist)
    // -> Triggers every time your UI is re-rendered due to state updates
    // ========================== SAMPLE CODE ==========================

    // useEffect(() => {
    //   document.title = `Component has rendered ${count} times`
    //   console.log("useEffect called")
    // }) <----- Undefined Dependency Array

    // ========================== SAMPLE CODE ==========================

    // Empty Dependency Array, EMPTY but not undefined.
    // -> Triggers ONLY ONCE when page first loads.

    // ========================== SAMPLE CODE ==========================
    
    // useEffect(() => {
    //   document.title = `Component has rendered ${count} times`
    //   console.log("useEffect called")
    // }, []) <----- Empty Dependency Array

    // ========================== SAMPLE CODE ==========================

    // Defined Dependency Array with react state variable
    // -> Triggers every time the react state variable is updated
    
    // ========================== SAMPLE CODE ==========================
    
    // useEffect(() => {
    //   document.title = `Component has rendered ${count} times`
    //   console.log("useEffect called")
    // }, [count]) <----- Dependency Array

    // ========================== SAMPLE CODE ==========================
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
