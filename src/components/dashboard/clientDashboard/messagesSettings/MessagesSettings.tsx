"use client";
import Button from "@/components/shared/ui/button/Button";
import Dropdown, {
  DropdownItem,
} from "@/components/shared/ui/dropdown/Dropdown";
import Title from "@/components/shared/ui/title/Title";
import ToggleSwitch from "@/components/shared/ui/toggleSwitch/ToggleSwitch";
import { Timer } from "lucide-react";
import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa";

const MessagesSettings = () => {
  const [selected, setSelected] = useState("01 Times");
  const [smsTextMessage, setSmsTextMessage] = useState<boolean>(false);
  const items: DropdownItem[] = [
    {
      id: "1",
      label: "01 Time",
      onClick: () => setSelected("01 Time"),
    },
    {
      id: "2",
      label: "02 Time",
      onClick: () => setSelected("02 Times"),
    },
    {
      id: "3",
      label: "03 Time",
      onClick: () => setSelected("03 Times"),
    },
  ];

  return (
    <div>
      <Title className="text-start p-2">Messages Settings</Title>
      <div className="border border-strok p-4 rounded-lg mb-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">
          Account Security
        </h1>

        {/* Two-Factor Authentication Section */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Two-Factor Authentication
          </h2>

          <div className="space-y-4">
            {/* Authenticator App Option */}
            <div className="flex items-center justify-between p-4  border-y border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">
                  Notify for Message
                </h3>
                <p className="text-sm text-gray-500">
                  Receive notifications for new messages.
                </p>
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  isOn={smsTextMessage}
                  onToggle={() => setSmsTextMessage(!smsTextMessage)}
                />
              </div>
            </div>

            {/* SMS Text Message Option */}
            <div className="flex items-center justify-between p-4  border-b border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">
                  Notify by Email for Message
                </h3>
                <p className="text-sm text-gray-500">
                  Get email alerts for new messages.
                </p>
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  isOn={smsTextMessage}
                  onToggle={() => setSmsTextMessage(!smsTextMessage)}
                />
              </div>
            </div>
            <div className="flex items-center justify-between p-4  border-b border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">Haptic Alerts</h3>
                <p className="text-sm text-gray-500">
                  Enable or disable haptic for new messages.
                </p>
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  isOn={smsTextMessage}
                  onToggle={() => setSmsTextMessage(!smsTextMessage)}
                />
              </div>
            </div>
            <div className="flex items-center justify-between p-4  border-b border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">Haptic Alerts</h3>
                <p className="text-sm text-gray-500">
                  Enable or disable haptic for new messages.
                </p>
              </div>
              <div className="flex items-center">
                <Button className="flex items-center justify-between gap-2 !bg-white !border border-gray-300 !text-gray-800 !text-sm">
                  5 min <Timer className="h-5 w-5" />{" "}
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between p-4  border-b border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">Haptic Alerts</h3>
                <p className="text-sm text-gray-500">
                  Enable or disable haptic for new messages.
                </p>
              </div>
              <div className="flex items-center">
                <Dropdown
                  label={
                    <span className="p-2 flex items-center justify-between gap-2  !text-gray-800 !text-sm">
                      {selected} <FaAngleDown />{" "}
                    </span>
                  }
                  menuItems={items}
                  position="bottom-right"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesSettings;
