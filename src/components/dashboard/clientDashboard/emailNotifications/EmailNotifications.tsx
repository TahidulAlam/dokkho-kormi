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

const EmailNotifications = () => {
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
      <h1 className="text-gray-500 p-2">
        Manage your email notification preference.
      </h1>
      <div className="border border-strok p-4 rounded-lg ">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Email Settings
        </h1>

        {/* Two-Factor Authentication Section */}
        <div className="mb-10">
          <h2 className="text-base font-semibold text-secondary mb-4">
            Manage your email notification preference.
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-4  border-y border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">Task Request</h3>
                <p className="text-sm text-gray-500">
                  Receive email for task request.
                </p>
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  isOn={smsTextMessage}
                  onToggle={() => setSmsTextMessage(!smsTextMessage)}
                />
              </div>
            </div>
            <div className="flex items-center justify-between py-4  border-b border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">
                  Payment & Credit Notifications
                </h3>
                <p className="text-sm text-gray-500">
                  Receive notifications about transactions, credits, and payment
                  updates.
                </p>
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  isOn={smsTextMessage}
                  onToggle={() => setSmsTextMessage(!smsTextMessage)}
                />
              </div>
            </div>
            <div className="flex items-center justify-between py-4  border-b border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">
                  Promotions & Updates
                </h3>
                <p className="text-sm text-gray-500">
                  Stay informed about the latest offers and platform updates.
                </p>
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  isOn={smsTextMessage}
                  onToggle={() => setSmsTextMessage(!smsTextMessage)}
                />
              </div>
            </div>
            <div className="flex items-center justify-between py-4  border-b border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">Appeal Report</h3>
                <p className="text-sm text-gray-500">
                  Get email for appeal report.
                </p>
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  isOn={smsTextMessage}
                  onToggle={() => setSmsTextMessage(!smsTextMessage)}
                />
              </div>
            </div>
            <div className="flex items-center justify-between py-4  border-b border-gray-200">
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
            <div className="flex items-center justify-between py-4  border-b border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">Reminder Time</h3>
                <p className="text-sm text-gray-500">
                  Set when you want to be reminded after receiving a message.
                </p>
              </div>
              <div className="flex items-center">
                <Button className="flex items-center justify-between gap-2 !bg-white !border border-gray-300 !text-gray-800 !text-sm">
                  5 min <Timer className="h-5 w-5" />{" "}
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between py-4   border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">Reminder Count</h3>
                <p className="text-sm text-gray-500">
                  Choose how many times the reminder will repeat.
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

export default EmailNotifications;
