import React from "react";
import { Bot, User } from "lucide-react";

const ManualPart = ({ messages }) => {
  return (
    <div className="p-6 space-y-5">

      {messages.length === 0 && (
        <div className="text-center mt-24 text-gray-500">
          <Bot size={55} className="mx-auto mb-4 text-blue-500" />
          <h2 className="text-2xl font-semibold">
            Welcome to KBot
          </h2>

          <p>Ask me anything!</p>
        </div>
      )}

      {messages.map((msg, index) => (
        <div
          key={index}
          className={`flex ${
            msg.role === "user"
              ? "justify-end"
              : "justify-start"
          }`}
        >
          <div
            className={`flex gap-3 items-end max-w-[75%] ${
              msg.role === "user"
                ? "flex-row-reverse"
                : ""
            }`}
          >
            <div
              className={`p-2 rounded-full ${
                msg.role === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {msg.role === "user" ? (
                <User size={18} />
              ) : (
                <Bot size={18} />
              )}
            </div>

            <div
              className={`px-5 py-3 rounded-2xl shadow ${
                msg.role === "user"
                  ? "bg-blue-500 text-white rounded-br-sm"
                  : "bg-white text-gray-800 rounded-bl-sm"
              }`}
            >
              {msg.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ManualPart;