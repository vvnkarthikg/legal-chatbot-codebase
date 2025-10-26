import { useEffect, useRef, useState } from "react";
import { suggestions } from "../data";
import Starter from "./Starter";
import "./main.css";

const Main = () => {
  const ref = useRef();
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!prompt.trim()) return; // Optional: skip empty queries
  
    setLoading(true);
    try {
      const text = prompt;
      setPrompt("");
  
      // Add user message
      setMessages(prev => [
        ...prev,
        { text: text, isUser: true },
      ]);
  
      // Make API call
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/query`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: text }),
      });
  
      if (!response.ok) throw new Error("Failed to fetch response");
  
      const data = await response.json();
  
      const res = data?.answer || "No response received."; // Adjust based on actual API shape
  
      // Add bot response
      setMessages(prev => [
        ...prev,
        { text: res, isUser: false },
      ]);
  
      setLoading(false);
    } catch (err) {
      setLoading(false);
      alert("An error occurred. Please try again.");
      console.error(err);
    }
  };
  
  

  useEffect(() => {
    setTimeout(() => ref.current.scrollIntoView({ behavior: "smooth" }), 1000);
  }, [messages]);

  return (
    <div className="bg-[#212121] h-screen flex flex-col justify-between">
      <div>
        <div className="flex items-center space-x-1 p-3">
        <img className="h-8 w-8" src = "/images/asset 0.png"></img>
        <h1 className="font-medium text-md text-white p-4">
          Legal Awareness ChatBot
        </h1>
        </div>
        {/* <Starter/> */}
        {/* messages */}
        {messages.length === 0 ? (
          <Starter />
        ) : (
          <div className="overflow-y-scroll h-[70vh] md:h-[75vh] w-full md:w-[70%] mx-auto md:p-0 p-4 flex flex-col">
            {/* message */}
            {messages.map((m, index) => (
              <div key={index} className="flex items-start space-x-4 my-2 p-2">
                <img
                  className="h-8 w-8 rounded-full"
                  src={m.isUser ? "/images/asset 0.png" : "/images/logo.png"}
                  alt="user"
                />
                <div className="flex flex-col items-start">
                  <p className="text-[#ececf1] font-bold">
                    {m.isUser ? "You" : "LawBot"}
                  </p>
                  <p className="text-[#ececf1] whitespace-pre-wrap">{m.text}</p>
                </div>
              </div>
            ))}
            <div ref={ref} />
          </div>
        )}
      </div>

      <div>
        {/* suggestions */}
        {messages.length === 0 && (
          <div className="my-8 md:p-0 p-4 mx-auto w-full md:w-[65%] grid gap-2 grid-cols-2">
            {suggestions.map((s, index) => (
              <div
                onClick={() => setPrompt(s.title + " " + s.desc)}
                key={index}
                style={{
                        animationDelay: `${index * 0.3}s`,
                        animationDuration: '3s'
                      }}
                  className="flex flex-col items-start p-2 rounded-lg border border-gray-50 cursor-pointer 
                    animate-pulse opacity-80 hover:opacity-100 hover:animate-none transition"
                >
                <p className="text-sm text-[#ffffff]">{s.title}</p>
                <p className="text-sm font-bold text-[#585757]">{s.desc}</p>
              </div>
            ))}
          </div>
        )}
        {loading && (
          <p className="text-white text-sm animate-pulse text-center">
            Loading responses...
          </p>
        )}
        {/* input */}
        <div className="w-full flex justify-center items-center flex-col p-4 md:p-0">
          <div className="w-full md:w-[65%] h-[55px] border border-gray-600 flex items-center rounded-lg p-2">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading) {
                e.preventDefault();
                handleClick();
              }
            }}
            className="text-white h-full w-full p-2 outline-none bg-inherit disabled:opacity-50"
            type="text"
            placeholder="Ask your queries on law"
            disabled={loading}
          />

            <button
              onClick={handleClick}
              className="bg-white h-full p-2 rounded-lg disabled:opacity-50 hover:scale-110"
              disabled={loading}
            >
              <img src="/images/asset 10.svg" alt="btn-img" />
            </button>
          </div>
          <p className="text-xs text-white p-2 text-center">
            All the information is based on the data trained from authentic
            legal sites
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
