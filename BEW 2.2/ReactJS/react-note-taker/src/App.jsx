// import { useState } from 'react'
// import { BrowserRouter as Router, Routes, Route } from 'react-router'
// import './App.css'
// import HomePage from "./components/HomePage"
// import EditNotePage from "./components/EditNotePage"
// import Categories from "./components/Categories"
// import Navigation from './components/Navigation'
// import AddNote from './components/AddNote'

// function App() {

//   return (
//     <Router>
//       <Navigation/>
//         <Routes>
//           <Route path="/" element={<HomePage/>}/>
//           <Route path="/addnote" element={<AddNote/>}/>
//           <Route path="/n/:id" element={<EditNotePage/>}/>
//           <Route path="/categories" element={<Categories/>}/>
//         </Routes>
//     </Router>
//   )
// }

// export default App
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Navigation from './componentsTwo/Navigation'
import Home from './componentsTwo/Home'
import AddNote from './componentsTwo/AddNote'
import Categories from './componentsTwo/Categories'
import EditNote from './componentsTwo/EditNote'

function App() {

  return (
    <BrowserRouter>
      <Navigation/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/add-note' element={<AddNote/>}/>
        <Route path='/category' element={<Categories/>}/>
        <Route path='/edit-note/:id' element={<EditNote/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
