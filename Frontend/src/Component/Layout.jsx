import Navbar from './Navbar'
import { Outlet , useNavigate} from 'react-router-dom'
import { useEffect } from 'react'
const Layout = () => {
    const token = localStorage.getItem('token')
    const Navigate = useNavigate();
    const NoToken=()=>{
        if(!token){
            useEffect(() => {
                Navigate('/login')
            })
        }
    }
    NoToken();

  return (
    <>
        <Navbar/>
        <div>
            <Outlet/>
        </div>
    </>
  )
}

export default Layout