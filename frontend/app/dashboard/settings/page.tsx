"use client"

import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { useState } from "react"
import { Shield, Globe, Bell, Smartphone, Fingerprint, Eye, Lock, CheckCircle, AlertTriangle, Zap } from "lucide-react"

export default function SettingsPage() {
  const [language, setLanguage] = useState("yo")
  const [nightSafe, setNightSafe] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(true)
  const [biometricEnabled, setBiometricEnabled] = useState(true)
  const [fraudProtection, setFraudProtection] = useState(true)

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

          {/* Security Overview */}
          <section className="padi-card p-6 mb-6 border-2 border-green-200 bg-green-50/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-800">Security Status: Maximum Protection</h3>
                <p className="text-green-700">All security features are active and protecting your account</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="text-center">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-sm font-medium text-green-800">Biometric</div>
                <div className="text-xs text-green-600">Active</div>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-sm font-medium text-green-800">Voice Auth</div>
                <div className="text-xs text-green-600">Active</div>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-sm font-medium text-green-800">Fraud Shield</div>
                <div className="text-xs text-green-600">Active</div>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-sm font-medium text-green-800">Night Safe</div>
                <div className="text-xs text-green-600">Active</div>
              </div>
            </div>
          </section>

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

          {/* Advanced Security Settings */}
          <section className="padi-card p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "var(--padi-accent)", color: "white" }}
              >
                <Lock size={20} />
              </div>
              <h3 className="text-xl font-semibold">Advanced Security</h3>
            </div>
            <div className="space-y-6">
              {/* Biometric Authentication */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Fingerprint className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium">Biometric Authentication</div>
                    <div className="text-sm text-gray-500">Use fingerprint or face recognition</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={biometricEnabled}
                    onChange={() => setBiometricEnabled(!biometricEnabled)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {/* Fraud Protection */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <div className="font-medium">Advanced Fraud Protection</div>
                    <div className="text-sm text-gray-500">AI-powered transaction monitoring</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fraudProtection}
                    onChange={() => setFraudProtection(!fraudProtection)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                </label>
              </div>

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

              <div className="pt-4 border-t space-y-3">
                <button className="w-full px-4 py-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center gap-2 justify-center">
                  <Eye size={16} />
                  Manage Voice Profile
                </button>
                <button className="w-full px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2 justify-center">
                  <Zap size={16} />
                  Run Security Scan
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
                { name: "iPhone 12", lastSeen: "Active now", trusted: true, protected: true },
                { name: "Samsung Galaxy A52", lastSeen: "2 days ago", trusted: true, protected: true },
              ].map((device, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="font-medium">{device.name}</div>
                      <div className="text-sm text-gray-500">{device.lastSeen}</div>
                    </div>
                    {device.protected && (
                      <div className="flex items-center gap-1">
                        <Shield className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-green-600">Protected</span>
                      </div>
                    )}
                  </div>
                  <button className="text-sm text-red-600 hover:underline">Remove</button>
                </div>
              ))}
            </div>
          </section>

          {/* Security Alerts */}
          <section className="padi-card p-6 mb-6 border-2 border-blue-200 bg-blue-50/30">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Recent Security Activity</h3>
                <div className="space-y-2 text-sm text-blue-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Blocked 3 suspicious transactions this week</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>New device login approved from trusted location</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Biometric authentication updated successfully</span>
                  </div>
                </div>
              </div>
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
