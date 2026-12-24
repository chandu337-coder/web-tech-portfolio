import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Display from './components/Display'
import Student from './components/Student'
import './App.css'
import Counter from './components/Counter'
import StudentArray from './components/StudentArray'
import StudentForm from './components/StudentForm'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
function App() {
  return (
    <>
     <div>
          <BrowserRouter>
            <h1>React Router Example</h1>
            <nav>
                <Link to="/">Home</Link> | 
                <Link to="/Counter">Counter</Link> | 
                <Link to="/StudentArray">StudentArray</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Display />} />
                <Route path="/Counter" element={<Counter />} />
                <Route path="/StudentArray" element={<StudentArray />} />
            </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
