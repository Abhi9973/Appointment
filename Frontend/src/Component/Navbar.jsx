import { useState } from "react";
import { Link , useNavigate } from "react-router-dom";
import { ToastContainer , toast } from 'react-toastify';
import { FiMenu } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import LogoutBut from "../UniverseCom/LogoutBut";


const Navbar = () => {
    const Navigate = useNavigate();
    const NavigateToLogin=()=>{
        Navigate('/login')
    }
    const ClickLogout=()=>{
        localStorage.removeItem('token');
        toast.success("Logout Success");
        setTimeout(() => {
            NavigateToLogin();
        }, 1000);
    }
    const [style , setStyle] = useState("hidden");
    const wrapNavbar=()=>{
        if(style === "block"){
            setStyle("hidden");
        }
        else{
            setStyle("block");
        }
    }
    return (
        <div>
            <nav className="fixed right-0 z-50">
                {/* hidden  */}
                <div className={`bg-gray-700 h-[100vh] w-[80vw] opacity-70 ${style}`}>
                    <ul className="flex flex-col h-[60vh] w-[80vw]">
                        <li 
                            className="flex text-3xl justify-end pr-5 items-center h-[5rem] w-full bg-white"
                            onClick={wrapNavbar}
                        >
                            <IoMdClose/>
                        </li>
                        <li 
                            className={`flex text-3xl justify-center items-center h-[5rem] w-full font-bold bg-black hover:bg-green hover:bg-gradient-to-l from-black to-gray-300`}
                        >
                            <Link to='/' className="text-white hover:text-blue-200 transition">
                                Home
                            </Link>
                        </li>
                        <li className="flex text-3xl justify-center items-center h-[5rem] w-full font-bold  bg-black hover:bg-green hover:bg-gradient-to-l from-black to-gray-300">
                            <Link to='/appointment' className="text-white hover:text-blue-200 transition">
                                Appointments
                            </Link>
                        </li>
                        <li className="flex text-3xl justify-center items-center h-[5rem] w-full font-bold  bg-black hover:bg-green hover:bg-gradient-to-l from-black to-gray-300">
                            <Link to='/about' className="text-white hover:text-blue-200 transition">
                                About
                            </Link>
                        </li>
                        <li className="flex text-3xl justify-center items-center h-[5rem] w-full font-bold  bg-black hover:bg-green hover:bg-gradient-to-l from-black to-gray-300">
                            <Link to='/contact' className="text-white hover:text-blue-200 transition">
                                Contact
                            </Link>
                        </li>
                        <li className="flex text-3xl justify-center items-center h-[5rem] w-full font-bold bg-black">
                            <div className="text-white hover:text-blue-200 transition">
                                <button
                                    className="bg-blue-400 cursor-pointer rounded-[4px] h-10 w-30"
                                    onClick={ClickLogout}
                                    > Logout
                                </button>
                                
                            </div>
                        </li>
                    </ul>
                </div>
            </nav>




            <nav className="fixed bg-blue-600 flex h-[10vh] justify-between items-center shadow-md pl-20 pr-20 max-sm:pl-5 max-sm:pr-5 w-full">

                <div className="relative top-7 text-white font-bold text-xl items-center justify-start">
                    {/* Doc Appointment */}
                    <button className="button" data-text="Awesome">
                        <span className="actual-text">&nbsp;Apointix&nbsp;</span>
                        <span aria-hidden="true" className="hover-text">&nbsp;Apointix&nbsp;</span>
                    </button>
                </div>
                <div 
                    className={`sm:hidden max-sm:${style === 'hidden' ? 'flex' : 'hidden'} 
                    justify-end items-center text-3xl`}
                    onClick={wrapNavbar}
                >
                    <FiMenu/>
                </div>


                <ul className="flex space-x-6 items-center max-sm:hidden">
                    <li>
                        <Link to='/' className="text-white hover:text-blue-200 transition">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to='/appointment' className="text-white hover:text-blue-200 transition">
                            Appointments
                        </Link>
                    </li>
                    <li>
                        <Link to='/about' className="text-white hover:text-blue-200 transition">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link to='/contact' className="text-white hover:text-blue-200 transition">
                            Contact
                        </Link>
                    </li>
                    <li>
                        <Link to='/profile' className="text-white hover:text-blue-200 transition">
                            profile
                        </Link>
                    </li>
                    <li>
                        <div>
                            <LogoutBut ClickLogout = {ClickLogout} />
                        </div>
                    </li>
                </ul>
            </nav>
            <ToastContainer/>
        </div>
    );
};

export default Navbar;