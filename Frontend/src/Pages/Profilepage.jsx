import React, { useEffect, useState } from "react";
import axios from 'axios';
import {toast , ToastContainer} from 'react-toastify';


const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("account");
  const [reload , setReload] = useState(0);
  const [firstName , setFirstName] = useState("");
  const [lastName , setLastName] = useState("");
  const [phoneNumber , setPhoneNumber] = useState("");
  const [emailId , setEmailId] = useState("");
  const [country , setCountry] = useState("");
  const [city , setCity] = useState("");


  const [firstN , setFirstN] = useState("");
  const [lastN , setLastN] = useState("");
  const [emailD , setEmailD] = useState("");

  const [isReadOnly,setIsReadOnly] = useState(true);

  const [booked , setBooked] = useState(0);
  const [approved , setApproved] = useState(0);
  const [denied , setDenied] = useState(0);

  const UpdateInfo=()=>{
    setFirstN(firstName);
    setLastN(lastName);
    setEmailD(emailId);
    setIsReadOnly(true);
  }
  const [image , setImage] = useState(null);
  const onImageChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setImage(URL.createObjectURL(event.target.files[0]));
    }
  }


  const formData = {
    firstName : firstName,
    lastName : lastName,
    emailId : emailId,
    phoneNumber : phoneNumber,
    city : city,
    country : country,
    booked : booked,
    approved : approved,
    denied : denied,
    image : image
  }
  const fetchData = async() =>{
    const res = await axios.get("http://localhost:5000/profile");
    const fetchDB = res.data.user[0];
    setFirstName(fetchDB.firstName);
    setLastName(fetchDB.lastName);
    setPhoneNumber(fetchDB.phoneNumber);
    setEmailId(fetchDB.emailId);
    setCountry(fetchDB.country);
    setCity(fetchDB.city);
    setImage(fetchDB.image);
    setFirstN(fetchDB.firstName);
    setLastN(fetchDB.lastName);
    setEmailD(fetchDB.emailId);
  }
  useEffect(() => {
    fetchData();
  },[])
  
  
  const sendData = async ()=>{
    const res = await axios.put("http://localhost:5000/profile" , formData);
    const message = res.data.message;
    const success = res.data.success;
    const user = res.data.user;
    if(success){
      toast.success(message);
    }
    else{
      toast.error(message);
    }
  }

  return (
    <div className="min-h-screen bg-white pt-30">

      <div>
        <button 
          className={`absolute right-0 bg-blue-500 rounded-2xl h-8 w-30 mr-[2vw] ${isReadOnly == true ? "bg-blue-600" : "bg-gray-400"} text-white`}
          onClick={()=>{
            setIsReadOnly(!isReadOnly);
          }}
        >
        Set Cover
        </button>
      </div>
      

      {/* Main content container */}
      <main className="max-w-6xl mx-auto py-10 px-5 md:px-10 -mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left panel */}
        <section className="bg-white rounded-lg shadow p-8 flex flex-col items-center gap-6">
          <div className="w-40 h-40 rounded-full border-[1px] border-black flex flex-col justify-center items-center">
            <label htmlFor="imageINN" className="z-50">Upload-Pic</label>
            <input id="imageINN" type="file" accept=".jpg" className="invisible absolute rounded-full w-40 h-40 border-[1px] border-black" onChange={onImageChange} disabled={isReadOnly}/>

            <img src={image} className="absolute w-40 h-40 rounded-full"/>
            
          </div>
          <div className="text-center">
            <h2 className="font-semibold text-lg">{firstN} {lastN}</h2>
            <p className="text-sm text-gray-400">{emailD}</p>
          </div>

          <div className="w-full border border-gray-100 rounded-md divide-y divide-gray-100 shadow-inner">
            <div className="flex justify-between px-6 py-3">
              <span className="text-gray-600">Appointment Booked</span>
              <span className="text-orange-500 font-semibold">{booked}</span>
            </div>
            <div className="flex justify-between px-6 py-3">
              <span className="text-gray-600">Appointment Approved</span>
              <span className="text-green-600 font-semibold">{approved}</span>
            </div>
            <div className="flex justify-between px-6 py-3">
              <span className="text-gray-600">Appointment Denied</span>
              <span className="text-gray-400 font-semibold">{denied}</span>
            </div>
          </div>

          

          
        </section>

        {/* Right panel */}
        <section className="md:col-span-2 bg-white rounded-lg shadow p-8">
          {/* Tabs */}
          <nav className="mb-4 border-b border-gray-200 flex gap-10" aria-label="Settings Tabs">
            <button
              type="button"
              onClick={() => setActiveTab("account")}
              className={`pb-3 text-sm font-semibold ${
                activeTab === "account"
                  ? "border-b-2 border-blue-600 text-gray-900"
                  : "text-gray-400 hover:text-gray-500"
              }`}
              aria-current={activeTab === "account" ? "page" : undefined}
            >
              Account Settings
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("company")}
              className={`pb-3 text-sm font-semibold ${
                activeTab === "company"
                  ? "border-b-2 border-blue-600 text-gray-900"
                  : "text-gray-400 hover:text-gray-500"
              }`}
              aria-current={activeTab === "company" ? "page" : undefined}
            >
              Company Settings
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("notifications")}
              className={`pb-3 text-sm font-semibold ${
                activeTab === "notifications"
                  ? "border-b-2 border-blue-600 text-gray-900"
                  : "text-gray-400 hover:text-gray-500"
              }`}
              aria-current={activeTab === "notifications" ? "page" : undefined}
            >
              Notifications
            </button>
          </nav>

          {/* Account Settings Form (only implementation for Account Settings per screenshot) */}
          {activeTab === "account" && (
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    onChange={(e)=>{
                      setFirstName(e.target.value);
                    }}
                    value= {firstName}
                    className="mt-1 block w-full rounded-md border border-gray-200 bg-white py-2 px-3 text-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                    readOnly={isReadOnly}

                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    onChange={(e)=>{
                      setLastName(e.target.value);
                    }}
                    value={lastName}
                    className="mt-1 block w-full rounded-md border border-gray-200 bg-white py-2 px-3 text-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                    readOnly={isReadOnly}
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    onChange={(e)=>{
                      setPhoneNumber(e.target.value);
                    }}
                    value= {phoneNumber}
                    className="mt-1 block w-full rounded-md border border-gray-200 bg-white py-2 px-3 text-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                    readOnly={isReadOnly}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    onChange={(e)=>{
                      setEmailId(e.target.value);
                    }}
                    value= {emailId}
                    className="mt-1 block w-full rounded-md border border-gray-200 bg-white py-2 px-3 text-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                    readOnly={isReadOnly}
                  />
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-gray-700"
                  >
                    City
                  </label>
                  <select
                    id="city"
                    className="mt-1 block w-full rounded-md border border-gray-200 bg-white py-2 px-3 text-gray-800 focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                    disabled={isReadOnly}
                    onChange={(e)=>{
                      setCity(e.target.value);
                    }}
                    value={city}
                  >
                    <option value="New York">New York</option>
                    <option value="Katihar">Katihar</option>
                    <option value="San Francisco">San Francisco</option>
                    <option value="Seattle">Seattle</option>
                    <option value="Chicago">Chicago</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="country"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Country
                  </label>
                  <select
                    id="country"
                    defaultValue="America"
                    className="mt-1 block w-full rounded-md border border-gray-200 bg-white py-2 px-3 text-gray-800 focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                    disabled={isReadOnly}
                    onChange={(e)=>{
                      setCountry(e.target.value);
                    }}
                    value={country}
                  >
                    <option value="America">America</option>
                    <option value="India">India</option>
                    <option value="Canada">Canada</option>
                    <option value="UK">UK</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <button
                  onClick={() => {UpdateInfo() ; sendData()}}
                  className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-6 py-2 text-white text-sm font-semibold shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400"
                  disabled={isReadOnly}
                >
                  Update
                </button>
              </div>
            </form>
          )}

          {/* Placeholder content for other tabs */}
          {activeTab === "company" && (
            <p className="text-gray-500 italic">Company Settings panel content here.</p>
          )}

          {activeTab === "notifications" && (
            <p className="text-gray-500 italic">Notifications panel content here.</p>
          )}
        </section>
      </main>
      <ToastContainer/>
    </div>
  );
};

export default ProfilePage;

