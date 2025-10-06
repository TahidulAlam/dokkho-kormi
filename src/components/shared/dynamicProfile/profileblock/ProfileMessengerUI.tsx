import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface Contact {
  id: number;
  name: string;
  subtitle: string;
  time: string;
  image: string;
}

const MessengerUI: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const contacts: Contact[] = [
    {
      id: 1,
      name: "dhaker kormi",
      subtitle: ": আপনি কি কাজের জন্য...",
      time: "২ ঘন্টা আগে",
      image: "/images/profileImage/profileImg.png",
    },
    {
      id: 2,
      name: "janatar kormi",
      subtitle: ": আপনি কি কাজের জন্য...",
      time: "২ ঘন্টা আগে",
      image: "/images/profileImage/profileImg.png",
    },
    {
      id: 3,
      name: "kormi bondhu",
      subtitle: ": আপনি কি কাজের জন্য...",
      time: "৫ ঘন্টা আগে",
      image: "/images/profileImage/profileImg.png",
    },
  ];

  // Debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      contact.subtitle.includes(debouncedQuery)
  );

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
    },
    []
  );

  return (
    <div className="max-w-md mx-auto bg-card  rounded-xl  p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3 flex-1">
          <input
            type="text"
            placeholder="search..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="flex-1 bg-white/60 backdrop-blur-sm rounded-lg px-3 py-1.5 text-sm text-gray-800 placeholder-gray-500 focus:outline-none "
            autoFocus
          />
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-white">
            <Image
              src="/images/profileImage/profileImg.png"
              alt="Profile"
              //   fill
              height={48}
              width={48}
              className="object-cover"
              sizes="48px"
            />
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-base text-gray-800">মেসেজ বক্স (১)</h1>
        <h1 className="text-base text-gray-800 underline">Active Now</h1>
      </div>
      {/* Contact List */}
      <div className="space-y-2">
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-3.5 flex items-center gap-3.5"
            >
              {/* Avatar */}
              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 relative">
                <Image
                  src={contact.image}
                  alt={contact.name}
                  height={64}
                  width={64}
                  className="object-cover"
                  sizes="64px"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-base mb-0.5">
                  {contact.name}
                </h3>
                <p className="text-sm text-gray-600">{contact.subtitle}</p>
              </div>

              {/* Time */}
              <div className="text-sm text-gray-600 flex-shrink-0">
                {contact.time}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500 text-sm">কোনো ফলাফল পাওয়া যায়নি</p>
            <p className="text-gray-400 text-xs mt-1">অন্য কিছু খুঁজে দেখুন</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessengerUI;
