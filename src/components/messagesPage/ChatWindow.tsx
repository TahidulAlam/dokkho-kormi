// components/ChatWindow.tsx
import React from "react";
import { ArrowLeft, Phone, Video, Send } from "lucide-react";
import Image from "next/image";
import { Contact } from "./types";
import MessageBubble from "./MessageBubble";

interface Props {
  contact: Contact;
  messageInput: string;
  setMessageInput: (value: string) => void;
  onSendMessage: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  onBack?: () => void;
}

const ChatWindow: React.FC<Props> = React.memo(
  ({
    contact,
    messageInput,
    setMessageInput,
    onSendMessage,
    onKeyPress,
    onBack,
  }) => (
    <>
      <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky rounded-xl top-0 z-10">
        <div className="flex items-center">
          {onBack && (
            <button onClick={onBack} className="mr-2 lg:hidden">
              <ArrowLeft className="w-5 h-5 text-gray-500 opacity-0" />
            </button>
          )}
          <Image
            src={contact.avatar}
            alt={contact.name}
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover mr-3"
          />
          <div>
            <h2 className="text-lg font-medium text-gray-900">
              {contact.name}
            </h2>
            <p
              className={`text-xs ${
                contact.online ? "text-green-500" : "text-gray-500"
              }`}
            >
              {contact.online ? "অনলাইন" : "অফলাইন"}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Phone className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" />
          <Video className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" />
          {/* <MoreVertical className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" /> */}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        <div className=" mx-auto space-y-4">
          {contact.messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} avatar={contact.avatar} />
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-white sticky bottom-0">
        <div className="flex items-center space-x-3 bg-strok rounded-2xl">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder="একটি বার্তা লিখুন..."
            className="flex-1 px-4 py-3 text-black border-y border-l border-gray-300 rounded-l-2xl focus:outline-none "
            onKeyDown={onKeyPress}
          />
          <button
            onClick={onSendMessage}
            disabled={!messageInput.trim()}
            className="p-2 bg-primary text-primary rounded-2xl hover:bg-primary disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors mr-2"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </>
  )
);

ChatWindow.displayName = "ChatWindow";
export default ChatWindow;
