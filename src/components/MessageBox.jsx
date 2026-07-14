// import React, { useEffect, useState } from "react";
// import ManualPart from "./ManualPart";

// const MessageBox = ({ setMessages }) => {
//   const [input, setInput] = useState("");

//   const sendMsg = async () => {
//     if (!input.trim()) return;

//     const userMessage = {
//       role: "user",
//       content: input,
//     };

//     // Show user's message immediately
//     setMessages((prev) => [...prev, userMessage]);

//     setInput("");

//     // Call AI
//     const aiReply = await getAIResponse(input);

//     // Add AI reply
//     setMessages((prev) => [
//       ...prev,
//       {
//         role: "assistant",
//         content: aiReply,
//       },
//     ]);
//   };

//   const getAIResponse = async(input) => {
//      try {
//         const response = await fetch(
//           "https://openrouter.ai/api/v1/chat/completions",
//           {
//             method: "POST",
//             headers: {
//               Authorization:
//                 "Bearer ",
//               "HTTP-Referer": "http://localhost:5173",
//               "X-Title": "Kbot",
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               model: "openrouter/free",
//               messages: [
//                 {
//                   role: "ai",
//                   content: input,
//                 },
//               ],
//             }),
//           },
//         );
//         const data = await response.json();
//         return data.choices[0].message.content;
//       } catch (err) {
//         console.error(err.message);
//         return "Sorry, something went wrong.";
//       }
//     };
//   }


//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="Type the message here"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         className="border-2 m-1 rounded-xl px-4 py-2"
//       />
//       <button
//         className="border-1 px-4 py-2 rounded-xl bg-green-400 text-white cursor-pointer"
//         onClick={sendMsg}
//       >
//         Send
//       </button>
//     </div>
//   );


// export default MessageBox;


import React, { useState } from "react";

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

const MessageBox = ({ messages, setMessages }) => {
  const [input, setInput] = useState("");

  const getAIResponse = async (conversation) => {
    try {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${API_KEY}`,
            "HTTP-Referer": "http://localhost:5173",
            "X-Title": "Kbot",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "openrouter/free",
            messages: conversation,
          }),
        }
      );

      const data = await response.json();

      return data.choices[0].message.content;
    } catch (err) {
      console.error(err);
      return "Sorry, I couldn't generate a response.";
    }
  };

  const sendMsg = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    // Updated conversation
    const updatedMessages = [...messages, userMessage];

    // Show user message immediately
    setMessages(updatedMessages);

    // Clear input
    setInput("");

    // Get AI response
    const aiReply = await getAIResponse(updatedMessages);

    // Add AI message
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: aiReply,
      },
    ]);
  };

  return (
  <div className="flex gap-3">

    <input
      type="text"
      value={input}
      placeholder="Ask KBot anything..."
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && sendMsg()}
      className="flex-1 border border-gray-300 rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button
      onClick={sendMsg}
      className="bg-blue-600 hover:bg-blue-700 transition text-white rounded-full px-8 py-4 font-semibold shadow-lg"
    >
      Send
    </button>

  </div>
);
};

export default MessageBox;