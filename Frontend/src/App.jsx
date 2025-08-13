import './App.css'
import Login from './Authentication/Login'
import Signup from './Authentication/Signup'
import Home from './Pages/Home'
import About from './Pages/About'
import Appointment from './Pages/Appointment'
import Contact from './Pages/Contact'
import { Route,Router,Routes } from 'react-router-dom'
import Layout from './Component/Layout'
import Timeavailable from './Component/Timeavailable'
import ProfilePage from './Pages/Profilepage'
import DoctorsData from './Pages/DoctorsData'
function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout/>}>
          <Route path = '/' element = {<Home/>} />
          <Route path = '/contact' element = {<Contact/>}/>
          <Route path = '/profile' element = {<ProfilePage/>}/>
          <Route path = '/about' element ={<About/>} />
          <Route path = '/appointment' element={<Appointment/>}/>
          <Route path = '/timeavailable' element={<Timeavailable/>}/>
          <Route path='/doctordata/:id' element={<DoctorsData/>}/>
        </Route>
        <Route path = '/login' element = {<Login/>}/>
        <Route path='/signup' element = {<Signup/>}/>
      </Routes>
    </>
  )
}

export default App
