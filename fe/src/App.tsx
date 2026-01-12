import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Login } from './components/Login'
import { Signup } from './components/Signup'
import { Dashboard } from './components/Dashboard'
import { CreateArticle } from './components/CreateArticle'

function App() {  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path='/create-article' element={<CreateArticle />} />
        </Routes>
      </BrowserRouter>
    <div>

    </div>
    </>
  )
}

export default App
