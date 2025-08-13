import React, { useState } from "react";
import {toast , ToastContainer} from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Appointment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    issue: "",
    category: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/appointment", formData);
    const message = res.data.message;
    const success = res.data.success;
    if(success){
      toast.success(message);
      setTimeout(() => {
        navigate(`/doctordata/${formData.category}`);
      }, 1000);
    }
    else{
      toast.error(message);
    }
  };


  const [prescription , setPrescription] = useState(null);
  const uploadPres =(event)=>{
    if (event.target.files && event.target.files[0]) {
      setPrescription(URL.createObjectURL(event.target.files[0]));
    }
  }



  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-xl">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Book an Appointment
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold mb-1">Full Name</label>
            <input 
              type="text"
              name="name"
              className="w-full border p-2 rounded-lg"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              className="w-full border p-2 rounded-lg"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              className="w-full border p-2 rounded-lg"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Issue</label>
            <textarea
              name="issue"
              rows="3"
              className="w-full border p-2 rounded-lg"
              placeholder="Describe your issue"
              value={formData.issue}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="pres" className="flex justify-center bg-blue-500 font-semibold mb-1 border-[1px] border-black w-40 rounded-2xl">Upload Priscription</label>
            <input
              id = "pres"
              type="file"
              onChange={uploadPres}
              className=" bg-blue-500 h-10 w-30 rounded-lg hidden"
            />
            <img src={prescription} alt="#" className="h-20 w-20"/>
          </div>
          <div>
            <label className="block font-semibold mb-1">Category</label>
            <select
              name="category"
              className="w-full border p-2 rounded-lg"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Doctor.....</option>
              <option value="Dr. Shakti Bhan Khanna">Dr. Shakti Bhan Khanna</option>
              <option value="Dr. P L Dhingra">Dr. P L Dhingra</option>
              <option value="Dr. J M Dua">Dr. J M Dua</option>
              <option value="Dr. Abhinav Singhal">Dr. Abhinav Singhal</option>
              <option value="Dr. Shuddhatam Jain">Dr. Shuddhatam Jain</option>
              <option value="Dr. Rishangi">Dr. Rishangi</option>
              <option value="Dr. Harsh Vij">Dr. Harsh Vij</option>
              <option value="Dr. Anil Prasad Bhatt">Dr. Anil Prasad Bhatt</option>
              
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            onClick={handleSubmit}
            

          >
            Book Appointment
          </button>
        </form>
      </div>
      <ToastContainer/>
    </div>
  );
};

export default Appointment;
