import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSendMessageMutation } from "../redux/api/chatApiSlice";
import {
  addMessage,
  setLoading,
  setError,
} from "../redux/features/chat/chatSlice";
import { FiX, FiSend, FiMessageSquare } from "react-icons/fi";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [sendMessage] = useSendMessageMutation();
  const dispatch = useDispatch();
  const { messages, isLoading } = useSelector((state) => state.chat);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Add user message to chat
    dispatch(
      addMessage({
        id: Date.now(),
        type: "user",
        text: inputValue,
      })
    );

    setInputValue("");
    dispatch(setLoading(true));

    try {
      const response = await sendMessage(inputValue).unwrap();
      dispatch(
        addMessage({
          id: Date.now() + 1,
          type: "bot",
          text: response.message,
        })
      );
    } catch (error) {
      const errorMsg = error?.data?.message || error?.message || "Failed to send message";
      console.error("Chat error:", error);
      dispatch(
        setError(errorMsg)
      );
      dispatch(
        addMessage({
          id: Date.now() + 1,
          type: "bot",
          text: `Sorry, I encountered an error: ${errorMsg}`,
        })
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition z-40"
      >
        {isOpen ? (
          <FiX size={24} />
        ) : (
          <FiMessageSquare size={24} />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-lg shadow-2xl flex flex-col z-50 h-96 max-h-96">
          {/* Header */}
          <div className="bg-gradient-to-r from-pink-500 to-orange-500 text-white p-4 rounded-t-lg">
            <h3 className="text-lg font-semibold">E-Commerce Assistant</h3>
            <p className="text-sm opacity-90">
              Ask me anything about our store!
            </p>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-gray-400 mt-8">
                <p className="text-sm">
                  Hi! How can I help you today? Ask me about products,
                  orders, or anything else!
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.type === "user"
                        ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-br-none"
                        : "bg-gray-200 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSendMessage}
            className="border-t p-4 flex gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition disabled:opacity-50"
            >
              <FiSend size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
