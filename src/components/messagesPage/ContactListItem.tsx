// components/ContactListItem.tsx
import React from "react";
import Image from "next/image";
import { Contact } from "./types";

interface Props {
  contact: Contact;
  isSelected: boolean;
  onClick: () => void;
}

const ContactListItem: React.FC<Props> = React.memo(
  ({ contact, isSelected, onClick }) => (
    <div
      onClick={onClick}
      className={`
        flex items-center p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100
        ${isSelected ? "bg-blue-50 border-blue-200" : ""}
      `}
    >
      <div className="relative">
        <Image
          src={contact.avatar}
          alt={contact.name}
          height={48}
          width={48}
          className="w-12 h-12 rounded-full object-cover mr-3"
        />
        {contact.online && (
          <div className="absolute bottom-0 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-medium text-gray-900 truncate">
            {contact.name}
          </h3>
          <span className="text-xs text-gray-500 ml-2">{contact.time}</span>
        </div>
        <p className="text-sm text-gray-600 truncate">{contact.message}</p>
      </div>

      {contact.unread && contact.unread > 0 && (
        <div className="ml-2 flex-shrink-0 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {contact.unread}
        </div>
      )}
    </div>
  )
);

ContactListItem.displayName = "ContactListItem";
export default ContactListItem;
