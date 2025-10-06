"use client";
import Button from "@/components/shared/ui/button/Button";
import ToggleSwitch from "@/components/shared/ui/toggleSwitch/ToggleSwitch";
import React, { useState } from "react";

interface LoginActivity {
  device: string;
  location: string;
  timestamp: string;
}

const AccountSecuritySettings = () => {
  const [smsTextMessage, setSmsTextMessage] = useState<boolean>(false);
  const [loginAlert, setLoginAlert] = useState<boolean>(true);

  // ✅ Login activity data (can be replaced with API data)
  const loginActivities: LoginActivity[] = [
    {
      device: "Chrome on macOS",
      location: "New York",
      timestamp: "2 hours ago",
    },
    {
      device: "Safari on iPhone",
      location: "Los Angeles",
      timestamp: "1 day ago",
    },
    {
      device: "Firefox on Windows",
      location: "Chicago",
      timestamp: "3 days ago",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto py-4 bg-white rounded-lg">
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
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">Authenticator App</h3>
                <p className="text-sm text-gray-500">
                  Use an authenticator app to generate verification codes
                </p>
              </div>
              <div className="flex items-center">
                <Button>Set up</Button>
              </div>
            </div>

            {/* SMS Text Message Option */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div>
                <h3 className="font-medium text-gray-800">SMS Text Message</h3>
                <p className="text-sm text-gray-500">
                  Receive verification codes via text message
                </p>
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  isOn={smsTextMessage}
                  onToggle={() => setSmsTextMessage(!smsTextMessage)}
                />
                <span
                  className={`ml-3 text-sm font-medium ${
                    smsTextMessage ? "text-green-600" : "text-gray-500"
                  }`}
                >
                  {smsTextMessage ? "On" : "Off"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login Activity Section */}
      <div className="border border-strok p-4 rounded-lg mb-10">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Login Activity
        </h2>

        {/* Get Login Alert Option */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 mb-6">
          <div>
            <h3 className="font-medium text-gray-800">Get login alert</h3>
            <p className="text-sm text-gray-500">
              Receive notifications for new login activity
            </p>
          </div>
          <div className="flex items-center">
            <ToggleSwitch
              isOn={loginAlert}
              onToggle={() => setLoginAlert(!loginAlert)}
            />
            <span
              className={`ml-3 text-sm font-medium ${
                loginAlert ? "text-green-600" : "text-gray-500"
              }`}
            >
              {loginAlert ? "On" : "Off"}
            </span>
          </div>
        </div>

        {/* Login Activity Table */}
        <div className="overflow-hidden border border-gray-200 rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Device
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timestamp
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loginActivities.map((activity, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {activity.device}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {activity.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {activity.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AccountSecuritySettings;
