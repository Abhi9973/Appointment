import { useState } from "react"
import { useNavigate , Link } from "react-router-dom";
import doctor_image from '../images/doctor_image.png'
import { useRef } from "react";
import UniverseButton from "../Component/UniverseButton";
import {toast , ToastContainer} from "react-toastify";
import axios from "axios";
const Contact = () => {
  const[name, setName] = useState("");
  const[email, setEmail] = useState("");
  const[subject, setSubject] = useState("");
  const[category, setCategory] = useState("");
  const[message, setMessage] = useState("");
  const formData = {
    name : name,
    email : email,
    subject : subject,
    category : category,
    message : message
  };
  const submitHandler= async(e)=>{
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/messagePage" , formData);
    const message  = res.data.message;
    const success = res.data.success;
    if(success){
      toast.success(message);
    }
    else{
      toast.error(message);
    }
    setName("");
    setEmail("");
    setSubject("");
    setCategory("");
    setMessage("");
  }
  const navigate = useNavigate();
  const NavigateToAppointment = ()=>{
    navigate('/appointment')
  }
  const formRef = useRef();
  const scrollToForm = () => {
    formRef.current.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="pt-15">

      {/* Get Started */}
      <div className="flex flex-col w-full h-85 bg-gradient-to-b from-blue-600 to-green-500 justify-center items-center text-white">
        <div className="text-4xl font-bold mt-1 mb-1 max-sm:text-[4vh]">Doctor Appointment System</div>
        <div className="flex justify-evenly text-[18px] font-bold mt-1 mb-1">
          <div className="ml-3 mr-3 max-sm:text-[1.2vh] max-sm:ml-1 max-sm:mr-1">24*7 booking</div>
          <div className="ml-3 mr-3 max-sm:text-[1.2vh] max-sm:ml-1 max-sm:mr-1 ">Organise your schedule</div>
          <div className="ml-3 mr-3 max-sm:text-[1.2vh] max-sm:ml-1 max-sm:mr-1">Health is Wealth</div>
          <div className="ml-3 mr-3 max-sm:text-[1.2vh] max-sm:ml-1 max-sm:mr-1">Anytime Anywhere</div>
        </div>
        {/* <UniverseButton navigateTo = {NavigateToAppointment} message={"Get Started"}/> */}
        <div className="text-[13px] mt-1 mb-1">Free Trial for all. No Credit Card Required.</div>
      </div>

      {/* get in touch */}
      <div ref={formRef} className="flex flex-col w-full pl-[4vw] pr-[4vw]">
          <div className="text-2xl font-bold mt-20">Get in Touch</div>
          <div className="mt-5 mb-5">If you have any questions or need, please fill out the form below. We do our best to respond within 1 business day.</div>
          <form 
            onSubmit={submitHandler}
            className="flex flex-col h-140 justify-evenly">
            <input 
              type="text"
              placeholder="Enter your full name..."
              value = {name}
              onChange={(e)=>{
                setName(e.target.value)
              }}
              required
              className="h-13 w-160 border-2 border-gray-300 rounded-[8px] pl-4 pr-4 max-sm:w-full"
            />
            <input
              type="email"
              value={email}
              onChange={(e)=>{
                setEmail(e.target.value)
              }}
              required
              placeholder="Enter your email address..."
              className="h-13 w-160 border-2 border-gray-300 rounded-[8px] pl-4 pr-4 max-sm:w-full"
            />
            <input
              type="text" 
              placeholder="Enter a Subject..."
              value={subject}
              onChange={(e)=>{
                setSubject(e.target.value)
              }}
              required
              className="h-13 w-160 border-2 border-gray-300 rounded-[8px] pl-4 pr-4 max-sm:w-full"
            />
            <select
              onChange={(e)=>{
                setCategory(e.target.value)
              }}
              required
              className="h-13 w-160 border-2 border-gray-300 rounded-[8px] pl-4 pr-4 max-sm:w-full"
            >
              <option value="" selected className="text-gray-300">Enter a category...</option>
              <option value="General Physician">General Physician</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Dentist">Dentist</option>
              <option value="Pediatrician">Pediatrician</option>
              <option value="Cardiologist">Cardiologist</option>
              <option value="Others">Others</option>
            </select>
            <textarea
              placeholder="Enter your message..."
              value={message}
              onChange={(e)=>{
                setMessage(e.target.value)
              }}
              required
              className="h-40 w-160 border-2 border-gray-300 rounded-[8px] p-4 max-sm:w-full"
            />
            <UniverseButton message={"Send message"} Style = {"h-10 w-160 max-sm:w-full"} submit={"submit"}/>
          </form>
      </div>

      {/*support*/}
      <div className="flex flex-col w-full">
        <div className="text-5xl mt-10 mb-10 ml-5 max-sm:text-4xl max-sm:mt-5 max-sm:mb-5">We,re Here for You - 24/7 Support</div>
        
        <div className="flex justify-evenly mt-10 mb-10 w-full">
          <div className="flex flex-col bg-blue-200 justify-evenly p-7 w-1/3">
            <div>
              <img src={doctor_image} alt = "NO_Image" className="size-[40px] mb-2"/>
              <div className="font-bold text-2xl mt-2 mb-2">Talk to Ai</div>
              <div className="mt-2">Talk to our intelligent AI assistant now and get quick, reliable answers to all your questions.</div>
            </div>
            <Link to='/' className="underline text-blue-500">Go to Home page</Link>
          </div>

          <div className="flex flex-col bg-blue-200 justify-evenly p-7 w-1/3">
            <div>
              <img src={doctor_image} alt = "NO_Image" className="size-[40px] mb-2"/>
              <div className="font-bold text-2xl mt-2 mb-2">Help Center</div>
              <div className="mt-2">Our expert team is available 24/7 via live chat and email.Get a fast response, any time.</div>
            </div>
            <div onClick={scrollToForm} className="underline text-blue-500 cursor-pointer">Go to Help Center</div>
          </div>

          <div className="flex flex-col bg-blue-200 justify-evenly p-7 w-1/3">
            <div>
              <img src={doctor_image} alt = "NO_Image" className="size-[40px] mb-2"/>
              <div className="font-bold text-2xl mt-2 mb-2">Book a Doctor</div>
              <div className="mt-2">Book an appointment now to secure your spot and get the service.</div>
            </div>
            <Link to='/appointment' className="underline text-blue-500">Go to Appointments</Link>
          </div>

        </div>
      </div>
      <ToastContainer/>

    </div>
  )
}

export default Contact