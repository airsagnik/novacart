import { Route, Routes } from 'react-router'
import './App.css'
import AppBar from './features/uikit/components/AppBar/AppBar.tsx'
import HomePage from './features/homepage/pages/Homepage.tsx'

function App() {
  return (
    <div>
      <AppBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
      </Routes>
    </div>
  )
}

export default App
