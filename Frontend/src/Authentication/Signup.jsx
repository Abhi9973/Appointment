import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast , ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom';
const Signup = () => {
    const [name, setName] = useState("");
    const [mail, setMail] = useState("");
    const [password, setpassword] = useState("")
    const Navigate = useNavigate();
    const NavigateToLogin =()=>{
        setTimeout(() => {
            Navigate('/')
        }, 1000);
    }
    const formData = {
        name : name,
        mail : mail,
        password : password
    }
    const submitHandler = async (e) =>{
        e.preventDefault();
        const res = await axios.post("http://localhost:5000/register",formData);
        const message = res.data.message;
        const success = res.data.success;
        if(success){
            toast.success(message);
            NavigateToLogin();
        }
        else{
            toast.error(message);
        }
        
        setName("")
        setMail("")
        setpassword("")
    }

return (
    
    <>
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Signup</h2>
                <form onSubmit={submitHandler}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-gray-700 mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            onChange={(e) =>{
                                setName(e.target.value)
                            }}
                            value={name}
                            required
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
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
                        Signup
                    </button>
                </form>
                <div className="mt-4 text-center">
                    <Link to="/login" className="text-blue-600 hover:underline">
                        Already have an account? Login
                    </Link>
                </div>
            </div>
        </div>
        <ToastContainer/>
    </>
)
}

export default Signup