import React, { useState } from "react";
import { Bot } from "lucide-react";
import ManualPart from "./components/ManualPart";
import MessageBox from "./components/MessageBox";

const App = () => {
  const [messages, setMessages] = useState([]);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex justify-center items-center p-5">
      <div className="w-full max-w-5xl h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">

        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-5 flex items-center gap-3">
          <Bot size={32} />
          <div>
            <h1 className="text-2xl font-bold">KBot</h1>
            <p className="text-sm text-blue-100">
              Your AI Assistant
            </p>
          </div>
        </header>

        {/* Chat */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <ManualPart messages={messages} />
        </div>

        {/* Input */}
        <div className="border-t bg-white p-5">
          <MessageBox
            messages={messages}
            setMessages={setMessages}
          />
        </div>
      </div>
    </div>
  );
};

export default App;