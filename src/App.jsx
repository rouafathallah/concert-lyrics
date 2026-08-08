import { Routes, Route } from 'react-router-dom'
import Home from './pages/home.jsx'
import Lycris from './pages/lycris.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lycris/:id" element={<Lycris />} />
    </Routes>
  )
}
