import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { toast , ToastContainer } from 'react-toastify';
const Login = () => {
    const Navigate = useNavigate();
    const [mail, setMail] = useState("");
    const [password, setpassword] = useState("")
    const NavigateToHome =()=>{
        setTimeout(() => {
            Navigate('/')
        }, 1000);
    }
    const generateToken=()=>{
        return crypto.randomUUID();
    }
    const formData = {
        mail : mail,
        password : password
    }
    const submitHandler = async(e) =>{
        e.preventDefault()

        const res = await axios.post("http://localhost:5000/login" , formData);
        const message = res.data.message;
        const success = res.data.success;
        if(success){
            localStorage.setItem('token' , generateToken());
            toast.success(message);
            NavigateToHome();
        }
        else{
            toast.error(message);
        }
        setMail("")
        setpassword("")
    }
return (
    
    <>
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
                <form onSubmit={submitHandler}>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-gray-700 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            onChange={(e) =>{
                                setMail(e.target.value)
                            }}
                            value={mail}
                            required
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="password" className="block text-gray-700 mb-2">
                            Password
                        </label>
                        <input
                            onChange={(e)=>{
                                setpassword(e.target.value);
                            }}
                            type="password"
                            id="password"
                            name="password"
                            value = {password}
                            required
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                    >
                        Login
                    </button>
                </form>
                <div className="mt-4 text-center">
                    <Link to="/signup" className="text-blue-600 hover:underline">
                        Don't have an account? Register
                    </Link>
                </div>
            </div>
        </div>
        <ToastContainer/>
    </>
)
}

export default Login