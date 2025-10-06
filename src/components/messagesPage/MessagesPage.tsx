"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import { Search, Settings, ArrowLeft } from "lucide-react";

import ContactListItem from "./ContactListItem";
import ChatWindow from "./ChatWindow";
import WelcomeScreen from "./WelcomeScreen";
import { Contact } from "./types";
import Container from "../shared/container/Container";

const contacts: Contact[] = [
  {
    id: 1,
    name: "Nurul Haque Nur",
    message: "হ্যালো কেমন আছেন...",
    time: "১ ঘণ্টা",
    avatar: "/images/profileImage/profileImg.png",
    online: true,
    unread: 2,
    messages: [
      {
        id: 1,
        text: "আসসালামু আলাইকুম, কেমন আছেন?",
        sender: "them",
        time: "২:৩০ PM",
      },
      {
        id: 2,
        text: "ওয়ালাইকুম আসসালাম, ভাল আছি আলহামদুলিল্লাহ",
        sender: "me",
        time: "২:৩২ PM",
      },
      {
        id: 3,
        text: "অনুগ্রহ করে আমাকে, কেবল পাঠানো তথ্যটি পাঠান",
        sender: "them",
        time: "২:৩৫ PM",
      },
      {
        id: 4,
        text: "অবশ্যই, একটু অপেক্ষা করুন",
        sender: "me",
        time: "২:৩৬ PM",
      },
    ],
  },
  {
    id: 2,
    name: "Sheikh Hasina",
    message: "আপনি কি কাজ করতে পারবেন?",
    time: "১২ ঘণ্টা",
    avatar: "/images/profileImage/profileImg.png",
    online: false,
    messages: [
      {
        id: 1,
        text: "গুরুত্বপূর্ণ একটি বিষয় নিয়ে কথা বলতে চাই",
        sender: "them",
        time: "৮:১৫ AM",
      },
      { id: 2, text: "জি বলুন, আমি শুনছি", sender: "me", time: "৮:২০ AM" },
      {
        id: 3,
        text: "নতুন কাজ নিয়ে",
        sender: "them",
        time: "৮:২৫ AM",
      },
    ],
  },
];

export default function MessagesPage() {
  const [selectedContactId, setSelectedContactId] = useState<number | null>(
    null
  );
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [showContactList, setShowContactList] = useState(true);

  // responsive handling
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024 && selectedContactId) {
        setShowContactList(false);
      }
    };
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, [selectedContactId]);

  const filteredContacts = useMemo(() => {
    if (!searchQuery) return contacts;
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.message.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const selectedContact = useMemo(
    () => contacts.find((c) => c.id === selectedContactId),
    [selectedContactId]
  );

  const handleSendMessage = useCallback(() => {
    if (messageInput.trim() && selectedContact) {
      // TODO: push to backend / state
      setMessageInput("");
    }
  }, [messageInput, selectedContact]);

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    },
    [handleSendMessage]
  );

  const handleContactSelect = (id: number) => {
    setSelectedContactId(id);
    if (isMobile) setShowContactList(false);
  };

  const handleBackToContacts = () => {
    setShowContactList(true);
    setSelectedContactId(null);
  };

  const toggleContactList = () => setShowContactList(!showContactList);

  return (
    <div className=" bg-gray-50">
      <Container className="flex h-screen overflow-y-hidden ">
        <div
          className={`
          lg:w-80 w-full bg-white border lg:m-5 m-0 lg:rounded-xl border-gray-200 flex flex-col transition-transform duration-300
          absolute lg:relative z-10 h-full ${
            showContactList
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h1 className="text-lg font-medium text-gray-900">Messages</h1>
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-gray-500 cursor-pointer" />
              {isMobile && (
                <button
                  onClick={() => setShowContactList(false)}
                  className="p-1 rounded-md hover:bg-gray-100"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-500" />
                </button>
              )}
            </div>
          </div>

          {/* Search */}
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search messages"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Contact list */}
          <div className="flex-1 overflow-y-auto">
            {filteredContacts.map((c) => (
              <ContactListItem
                key={c.id}
                contact={c}
                isSelected={selectedContactId === c.id}
                onClick={() => handleContactSelect(c.id)}
              />
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div
          className={`
          flex-1 flex flex-col bg-white h-full ml-0 lg:m-5 lg:ml-0 m-0 border border-gray-300 lg:rounded-xl ${
            !showContactList ? "flex" : "hidden lg:flex"
          }
        `}
        >
          {selectedContact ? (
            <ChatWindow
              contact={selectedContact}
              messageInput={messageInput}
              setMessageInput={setMessageInput}
              onSendMessage={handleSendMessage}
              onKeyPress={handleKeyPress}
              onBack={isMobile ? handleBackToContacts : undefined}
            />
          ) : (
            <WelcomeScreen />
          )}
        </div>

        {/* Mobile toggle button */}
        {isMobile && !showContactList && (
          <button
            onClick={toggleContactList}
            className="lg:hidden fixed top-16 mt-3  left-2 z-20 p-2 "
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
        )}
      </Container>
    </div>
  );
}
