import { useEffect, useState } from "react";
import axios from 'axios';
import { RingLoader } from "react-spinners";
import chatbot_image from '../images/chatbot_image.png';
import { useRef } from "react";
import VoltageBut from "../UniverseCom/VoltageBut";


const Chatbot = () => {
  const URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=";
  const API_KEY = "AIzaSyDpyq8W8Lcdc5fiCV_GFzFhBNmfQjWdx0w";

  const initialPrompt = `You are a helpful and friendly chatbot for a doctor's office appointment system. 
Your primary goal is to book appointments for patients. Your task is to ask the user for the following information in a clear and conversational manner, one question at a time:
1. Name: "First, could you please tell me your full name?"
2. Age: "Thank you, [Name]. What is your age?"
3. Location: "Thank you [Name]. where you are Currently in?"
4. Issue/Reason for Appointment: "And finally, could you please briefly describe the issue or reason for your appointment today?"
Once you have all three pieces of information, confirm the details with the user and offer to book the appointment.
Suggest him the Doctor as per the issues.
1. Dr. Shuddhatam Jain : General & Laparoscopic Surgeon Clinics: SPES Super Speciality Hospital + one more
2. Dr. Amit Jaiswal : Cardiologist Location: Apollo Spectra, NSG Chowk
3. Dr. Anuj Arora : Urologist Location: Apollo Spectra, NSG Chowk
4. Dr. S. K. Sahoo : Internal Medicine
5. Dr. Sharat Kumar Garg : Neurology & Neurosurgery Location: Apollo Spectra, NSG Chowk
6. Dr. Abhijeet Singh : Pulmonologist / Chest Medicine Location: Sharda Care, Knowledge Park III
7. Dr. Arvind Govil, Dr. Sunil Sharma : Ophthalmologists Location: At Sharma Medicare Super Speciality, Delta II
8. Dr. Parag Agarwal : Internal Medicine Location: From Numed Superspeciality Hospital Delhi (Prominent Specialists)
9. Dr. Deepak Agrawal : Neurosurgeon
10. Dr. Atul Kumar : Vitreoretinal Ophthalmologist
11. Dr. Naresh Trehan : Cardiovascular & Cardiothoracic Surgeon
12. Dr Amit Suri : Head of Respiratory, RML Hospital, Delhi
13. Dr. Kshitij Bhatnagar : ENT specialist in Noida/Greater Noida West`;

  const End = useRef(null);
  const upKey = useRef(null);
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: "user", text: initialPrompt }
  ]);



  // Send the initial prompt on mount
  // useEffect(() => {
  //   sendToAI([{ role: "user", text: initialPrompt }]);
  // }, []);

  const sendToAI = (history) => {
    setLoading(true);

    const payload = {
      contents: [
        {
          parts: history.map(item => ({
            text: `${item.role === "user" ? "user" : "bot"} : ${item.text}`
          }))
        }
      ]
    };

    axios.post(`${URL}${API_KEY}`, payload)
      .then(res => {
        const botReply = res.data.candidates[0].content.parts[0].text;
        const updatedHistory = [...history, { role: "bot", text: botReply }];
        setChatHistory(updatedHistory);
        setLoading(false);
        setQuestion("");
      })
      .catch(err => {
        console.error("Error from API:", err);
        setLoading(false);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (question.trim() === "") return;

    const updatedHistory = [...chatHistory, { role: "user", text: question }];
    setChatHistory(updatedHistory);
    // sendToAI(updatedHistory);
  };

  // Scroll at bottom
  const scrolltoEnd =()=>{
    End.current?.scrollIntoView({behavior : "smooth" });
  }
  useEffect(() => {
    scrolltoEnd();
  }, [chatHistory])


    const handleFocus=()=>{
      setTimeout(() => {
        upKey.current?.scrollIntoView({
          behavior:"smooth",
          block: "center"
        })
      },300);
    }

  return (
    <div 
        className={`flex flex-col items-center max-sm:w-[100vw]`}
      >
      <form onSubmit={(e)=>{
        handleSubmit(e);
      }}
      className="max-sm:w-[100vw]"
      
      >
        <div className="flex flex-col h-105 w-[520px] border border-white mt-1 justify-start items-center rounded-2xl p-4 max-h-[400px] relative bg-black shadow-2xl shadow-amber-700 max-sm:w-[100vw]">
          <img src={chatbot_image} alt="Chatbot" className="sticky left-0 w-14 h-14" />
          {loading && (
            <div className="absolute flex justify-center items-center w-full mt-4">
              <RingLoader loading={loading} size={40} />
            </div>
          )}
          <div className="w-full space-y-2 overflow-y-auto">
            {chatHistory.map((msg, idx) => (
              <div key={idx} className={`${msg.text === initialPrompt ? "hidden" : "block"} w-full flex justify-${msg.role == "bot" ? "start" : "end"}`}>
                <div className={`text-[10px] ${msg.role === "bot" ? "bg-gradient-to-r from-orange-500 to-red-600" : "bg-gradient-to-l from-violet-700 to-blue-600"}   rounded-2xl w-50 p-3 ml-2 mr-2 text-black`}>
                  <strong>{msg.text != initialPrompt ? (msg.role === "bot" ? "Bot: " : "You: ") : ""}</strong>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={End}></div>
          </div>
        </div>

        <div className="border border-white mt-3 w-[520px] rounded-2xl relative bg-black text-white max-sm:w-[100vw]">
          <textarea
            ref={upKey}
            onFocus={handleFocus}
            placeholder="Ask anything..."
            className="w-full h-20 p-3 rounded-2xl resize-none focus:outline-none"
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            value={question}
            disabled={loading}
            
          />
          <VoltageBut loading={loading}/>
        </div>
      </form>
    </div>
  );
};

export default Chatbot;
