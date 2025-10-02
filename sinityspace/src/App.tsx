import { HashRouter, Routes} from 'react-router-dom'
// import { HashRouter, Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
// import AddStory from './pages/AddStory'
// import DetailStory from './pages/DetailStory'
// import Login from './pages/Login'
// import Register from './pages/Register'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddStory />} />
        <Route path="/detail/:id" element={<DetailStory />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> */}
      </Routes>
    </HashRouter>
  )
}
