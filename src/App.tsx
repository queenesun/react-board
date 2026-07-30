import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import PostListPage from './pages/PostListPage'
import PostCreatePage from './pages/PostCreatePage'
import PostDetailPage from './pages/postDetailPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <nav>
          <Link to='/'>목록</Link>
          <Link to='/create'>작성</Link>
        </nav>

        <Routes>
          <Route path='/' element={<PostListPage />} />
          <Route path='/post/:id' element={<PostDetailPage />} />
          <Route path='/create' element={<PostCreatePage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
