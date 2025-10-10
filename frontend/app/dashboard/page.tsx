"use client"

import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import SendMoneyModal from "@/components/send-money-modal"
import BuyAirtimeModal from "@/components/buy-airtime-modal"
import { TrendingUp, ArrowUpRight, ArrowDownLeft, Target, Shield, Lock, CheckCircle, AlertTriangle } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"

export default function Dashboard() {
  const { t } = useLanguage()
  const [showSendModal, setShowSendModal] = useState(false)
  const [showAirtimeModal, setShowAirtimeModal] = useState(false)

  return (
    <div className="min-h-screen flex" style={{ background: "var(--padi-bg)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-8 rounded-2xl overflow-hidden shadow-lg relative">
            <div className="relative w-full h-64 md:h-80">
              <Image
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop&crop=center"
                alt="PadiMama Dashboard"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <Shield className="w-6 h-6 text-green-400" />
                    <span className="text-sm font-medium bg-green-400/20 px-3 py-1 rounded-full">
                      Fully Protected
                    </span>
                  </div>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2 text-balance">Welcome back, Mama Amina</h1>
                <p className="text-lg opacity-90">Here's what's happening with your money today</p>
              </div>
            </div>
          </div>

          {/* Security Status Bar */}
          <div className="mb-6 p-4 rounded-xl border-2 border-green-200 bg-green-50/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-green-800">Account Fully Protected</div>
                  <div className="text-sm text-green-600">Biometric authentication active • Fraud monitoring enabled</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-700">Secure</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Balance Card */}
            <div className="padi-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-600">Total Balance</h3>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "var(--padi-primary)", color: "white" }}
                >
                  <TrendingUp size={20} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-2">₦12,450.00</div>
              <div className="text-sm text-green-600 flex items-center gap-1">
                <ArrowUpRight size={16} />
                <span>+12% from last month</span>
              </div>
            </div>

            {/* Security Status Card */}
            <div className="padi-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-600">Security Level</h3>
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="text-3xl font-bold mb-2 text-blue-600">Maximum</div>
              <div className="text-sm text-gray-600 mb-3">All security features enabled</div>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
              </div>
            </div>

            {/* Savings Card */}
            <div className="padi-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-600">Savings Goal</h3>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "var(--padi-accent)", color: "white" }}
                >
                  <Target size={20} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-2">₦8,500</div>
              <div className="text-sm text-gray-600 mb-3">of ₦10,000 goal</div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="h-2 rounded-full" style={{ width: "85%", background: "var(--padi-accent)" }} />
              </div>
            </div>
          </div>

          {/* Quick Actions with Security */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <button className="padi-card p-4 text-center hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center bg-green-100 group-hover:bg-green-200 transition-colors">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-medium text-sm">Secure Send</div>
            </button>
            <button
              onClick={() => setShowSendModal(true)}
              className="padi-card p-4 text-center hover:shadow-lg transition-shadow group"
            >
              <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: "var(--padi-primary)", color: "white" }}>
                <ArrowUpRight className="w-6 h-6" />
              </div>
              <div className="font-medium text-sm">{t("sendMoney")}</div>
            </button>
            <button
              onClick={() => setShowAirtimeModal(true)}
              className="padi-card p-4 text-center hover:shadow-lg transition-shadow group"
            >
              <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center bg-blue-100 group-hover:bg-blue-200 transition-colors">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="font-medium text-sm">Buy Airtime</div>
            </button>
            <button className="padi-card p-4 text-center hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center bg-purple-100 group-hover:bg-purple-200 transition-colors">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
              <div className="font-medium text-sm">View Security</div>
            </button>
          </div>

          {/* Recent Transactions */}
          <div className="padi-card p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
            <div className="space-y-4">
              {[
                { name: "Aisha Mohammed", amount: -2000, type: "sent", time: "2 hours ago", secure: true, method: "Voice Verified" },
                { name: "Cooperative Savings", amount: 5000, type: "received", time: "1 day ago", secure: true, method: "Biometric Protected" },
                { name: "MTN Airtime", amount: -500, type: "sent", time: "2 days ago", secure: true, method: "PIN Protected" },
                { name: "Tunde Bakare", amount: 3000, type: "received", time: "3 days ago", secure: true, method: "Voice Verified" },
              ].map((tx, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        background: tx.type === "sent" ? "var(--padi-accent)" : "var(--padi-primary)",
                        color: "white",
                      }}
                    >
                      {tx.type === "sent" ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-medium">{tx.name}</div>
                        {tx.secure && (
                          <div className="flex items-center gap-1">
                            <Shield className="w-3 h-3 text-green-500" />
                            <span className="text-xs text-green-600 font-medium">{tx.method}</span>
                          </div>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">{tx.time}</div>
                    </div>
                  </div>
                  <div className={`font-semibold ${tx.amount > 0 ? "text-green-600" : "text-gray-900"}`}>
                    {tx.amount > 0 ? "+" : ""}₦{Math.abs(tx.amount).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security Alert */}
          <div className="padi-card p-6 mb-6 border-2 border-blue-200 bg-blue-50/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2 text-blue-800">Security Alert</h3>
                <p className="text-blue-700 mb-3">
                  Your account is protected by advanced fraud detection. We've blocked 3 suspicious transactions this week.
                </p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  View Security Details
                </button>
              </div>
            </div>
          </div>

          {/* Financial Tip */}
          <section className="padi-card p-6">
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "var(--padi-accent)", color: "white" }}
              >
                💡
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Financial Tip of the Day</h3>
                <p className="text-gray-600">
                  Small savings every day grows to bigger things. You're only ₦1,500 away from your goal! Save ₦100
                  today and celebrate your success soon. 🎉
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>

      <SendMoneyModal isOpen={showSendModal} onClose={() => setShowSendModal(false)} />
      <BuyAirtimeModal isOpen={showAirtimeModal} onClose={() => setShowAirtimeModal(false)} />
    </div>
  )
}
