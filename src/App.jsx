import {BrowserRouter, Routes, Route} from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import LandingPage from './pages/LandingPage'
import NoPage from './pages/NoPage'
import Services from './pages/Services'
import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Donate from './pages/Donate'
import Programs from './pages/Programs'
import Gallery from './pages/Gallery'
import SuccessPage from './pages/Success'
import CancelPage from './pages/Cancel'
import NotFoundPage from './pages/NoPage'


function App() {

  return (
    <>
    <div className='App'>


      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route index element={<LandingPage/>} />
          <Route path='/home' element={<LandingPage/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/services' element={<Services/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/programs' element={<Programs />} />
          <Route path='/donate' element={<Donate />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/success' element={<SuccessPage />} />
          <Route path='/cancel' element={<CancelPage />} />
          <Route path='*' element={<NotFoundPage/>} />
        </Routes>
        <Footer />
      </BrowserRouter>

    </div>
    </>
  )
}

export default App
