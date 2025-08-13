import Chatbot from "../Component/chatbot"
import background from "../images/background1.jpg";

const Home = () => {
  return (
    <div 
      className="pt-[12vh] bg-cover bg-center h-[100vh] overflow-y-hidden"
      style={{ backgroundImage: `url(${background})` }}
    >
      <Chatbot/>
    </div>
  )
}

export default Home