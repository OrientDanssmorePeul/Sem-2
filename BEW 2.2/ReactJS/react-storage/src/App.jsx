import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import GetSession from './components/GetSession'
import SetSession from './components/SetSession'

function App() {
  const [count, setCount] = useState(0)

  const fruits = ["Apple", "Banana", "Grape"]

  // This will result in "Apple,Banana,Grape"
  // localStorage.setItem('fruits', fruits)
  
  // This will result in ["Apple", "Banana", "Grape"] as a String
  localStorage.setItem('fruits', JSON.stringify(fruits))

  // This will clear the localStorage's item called fruits and everything under will become null
  // localStorage.removeItem('fruits')
  
  // This will clear EVERYTHUNG from localStorage
  // localStorage.clear()

  // This will result in ["Apple", "Banana", "Grape"] as a String
  console.log(localStorage.getItem('fruits'))
  const fruitsAsString = localStorage.getItem('fruits')

  // This will result in ["Apple", "Banana", "Grape"] as the Array
  console.log(JSON.parse(localStorage.getItem('fruits')))
  const fruitsAsArray = JSON.parse(localStorage.getItem('fruits'))

  console.log(fruitsAsString[1])
  console.log(fruitsAsArray[0])

  return (
    <>
      <Router>
        <Routes>
          <Route path="/get" element={<GetSession/>}/>
          <Route path="/set" element={<SetSession/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
