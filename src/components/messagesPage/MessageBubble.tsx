// components/MessageBubble.tsx
import React from "react";
import Image from "next/image";
import { Message } from "./types";

interface Props {
  message: Message;
  avatar: string;
}

const MessageBubble: React.FC<Props> = React.memo(({ message, avatar }) => (
  <div
    className={`flex ${
      message.sender === "me" ? "justify-end" : "justify-start"
    }`}
  >
    {message.sender === "them" && (
      <Image
        src={avatar}
        alt="Sender"
        width={32}
        height={32}
        className="w-8 h-8 rounded-full object-cover mr-2 mt-auto flex-shrink-0"
      />
    )}

    <div
      className={`
        flex flex-col ${
          message.sender === "me" ? "items-end" : "items-start"
        } max-w-[70%]
      `}
    >
      <div
        className={`
          px-4 py-3 rounded-2xl
          ${
            message.sender === "me"
              ? "bg-primary text-white rounded-br-md"
              : "bg-white text-gray-900 rounded-bl-md border border-gray-200"
          }
        `}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
      </div>

      <span
        className={`
          text-xs mt-1 px-2 ${
            message.sender === "me" ? "text-gray-500" : "text-gray-400"
          }
        `}
      >
        {message.time}
      </span>
    </div>
  </div>
));

MessageBubble.displayName = "MessageBubble";
export default MessageBubble;
