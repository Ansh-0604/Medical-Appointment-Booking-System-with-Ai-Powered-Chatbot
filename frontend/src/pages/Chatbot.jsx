import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";  // Import Navbar

const Chatbot = () => {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [typing, setTyping] = useState(false);  // Track typing state for the response

  const handleAsk = async () => {
    if (query.trim() === "") return; // Don't send empty queries

    setTyping(true); // Start typing effect
    try {
      const res = await axios.post("http://localhost:5000/api/chatbot/ask", { query });
      const data = res.data.reply;
      let i = 0;

      // Clear previous response
      setResponse("");

      // Typing effect: progressively show the response
      const interval = setInterval(() => {
        setResponse((prev) => prev + data[i]);
        i += 1;
        if (i === data.length) {
          clearInterval(interval);
          setTyping(false); // Stop typing effect when done
        }
      }, 50); // Adjust speed of typing effect (in ms)
    } catch (error) {
      console.error("Error fetching response:", error);
      setResponse("An error occurred. Please try again.");
      setTyping(false);
    }
  };

  return (
    <motion.div
      initial={{ x: -200, opacity: 0 }} // Start from the left
      animate={{ x: 0, opacity: 1 }} // Move to center
      transition={{ duration: 1.2, ease: "easeOut" }} // Smooth transition
      className="bg-white dark:bg-gray-900 min-h-screen pb-7"
    >
      <Navbar /> {/* Add Navbar */}

      <section className="flex items-center justify-center min-h-screen px-4 py-8 mx-auto lg:grid-cols-12">
        {/* Centered Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center space-y-6">
          <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl dark:text-white text-center">
            AI Healthcare Assistant
          </h1>
          <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400 text-center">
            Ask any health-related question and get reliable medical advice instantly.
          </p>

          {/* Chatbox */}
          <div className="w-full flex items-center justify-center space-x-4">
            {/* Textarea */}
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a question..."
              className="w-full p-4 mb-4 border rounded-lg text-gray-900 dark:bg-gray-800 dark:text-white"
            />

            {/* Ask Button */}
            <button
              onClick={handleAsk}
              className="px-5 py-3 text-base font-medium text-center text-white rounded-lg bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
            >
              Ask
            </button>
          </div>

          {response && (
            <p className="mt-4 text-lg font-medium text-gray-700 dark:text-gray-300">{response}</p>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Chatbot;
