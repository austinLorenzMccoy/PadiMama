"use client"

import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { useState } from "react"
import { Shield, Globe, Bell, Smartphone } from "lucide-react"

export default function SettingsPage() {
  const [language, setLanguage] = useState("yo")
  const [nightSafe, setNightSafe] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(true)

  return (
    <div className="min-h-screen flex" style={{ background: "var(--padi-bg)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold mb-2">Settings</h2>
            <p className="text-gray-600">Manage your account preferences and security</p>
          </div>

          {/* Language Settings */}
          <section className="padi-card p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "var(--padi-primary)", color: "white" }}
              >
                <Globe size={20} />
              </div>
              <h3 className="text-xl font-semibold">Language Preferences</h3>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Preferred language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full md:w-auto px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
              >
                <option value="en">English</option>
                <option value="yo">Yoruba</option>
                <option value="pid">Pidgin</option>
                <option value="ha">Hausa</option>
                <option value="ig">Igbo</option>
              </select>
              <p className="text-sm text-gray-500 mt-2">
                All messages and voice responses will be in your preferred language
              </p>
            </div>
          </section>

          {/* Security Settings */}
          <section className="padi-card p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "var(--padi-accent)", color: "white" }}
              >
                <Shield size={20} />
              </div>
              <h3 className="text-xl font-semibold">Security</h3>
            </div>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={nightSafe}
                  onChange={() => setNightSafe((s) => !s)}
                  className="w-5 h-5 rounded"
                  style={{ accentColor: "var(--padi-primary)" }}
                />
                <div>
                  <div className="font-medium">Night-safe mode</div>
                  <div className="text-sm text-gray-500">
                    Require face verification for transactions between 10PM - 5AM
                  </div>
                </div>
              </label>

              <div className="pt-4 border-t">
                <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
                  Manage Voice Profile
                </button>
              </div>
            </div>
          </section>

          {/* Trusted Devices */}
          <section className="padi-card p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "var(--padi-primary)", color: "white" }}
              >
                <Smartphone size={20} />
              </div>
              <h3 className="text-xl font-semibold">Trusted Devices</h3>
            </div>
            <div className="space-y-3">
              {[
                { name: "iPhone 12", lastSeen: "Active now", trusted: true },
                { name: "Samsung Galaxy A52", lastSeen: "2 days ago", trusted: true },
              ].map((device, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div>
                    <div className="font-medium">{device.name}</div>
                    <div className="text-sm text-gray-500">{device.lastSeen}</div>
                  </div>
                  <button className="text-sm text-red-600 hover:underline">Remove</button>
                </div>
              ))}
            </div>
          </section>

          {/* Notification Settings */}
          <section className="padi-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "var(--padi-accent)", color: "white" }}
              >
                <Bell size={20} />
              </div>
              <h3 className="text-xl font-semibold">Notifications</h3>
            </div>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pushNotifications}
                  onChange={() => setPushNotifications((s) => !s)}
                  className="w-5 h-5 rounded"
                  style={{ accentColor: "var(--padi-primary)" }}
                />
                <div>
                  <div className="font-medium">Push notifications</div>
                  <div className="text-sm text-gray-500">
                    Get instant alerts for transactions and savings milestones
                  </div>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={smsNotifications}
                  onChange={() => setSmsNotifications((s) => !s)}
                  className="w-5 h-5 rounded"
                  style={{ accentColor: "var(--padi-primary)" }}
                />
                <div>
                  <div className="font-medium">SMS notifications</div>
                  <div className="text-sm text-gray-500">Receive text messages for important account activity</div>
                </div>
              </label>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
