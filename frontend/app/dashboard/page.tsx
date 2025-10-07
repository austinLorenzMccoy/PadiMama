"use client"

import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import SendMoneyModal from "@/components/send-money-modal"
import BuyAirtimeModal from "@/components/buy-airtime-modal"
import { TrendingUp, ArrowUpRight, ArrowDownLeft, Target } from "lucide-react"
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
                src="/images/dashboard-hero.jpg"
                alt="PadiMama Dashboard"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                <h1 className="text-3xl md:text-4xl font-bold mb-2 text-balance">Welcome back, Mama Amina</h1>
                <p className="text-lg opacity-90">Here's what's happening with your money today</p>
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

            {/* Quick Send Card */}
            <div className="padi-card p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-4">Quick Send</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowSendModal(true)}
                  className="w-full px-4 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                  style={{ background: "var(--padi-primary)" }}
                >
                  {t("sendMoney")}
                </button>
                <button
                  onClick={() => setShowAirtimeModal(true)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 font-medium hover:bg-gray-50 transition-colors"
                >
                  Buy Airtime
                </button>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="padi-card p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
            <div className="space-y-4">
              {[
                { name: "Aisha Mohammed", amount: -2000, type: "sent", time: "2 hours ago" },
                { name: "Cooperative Savings", amount: 5000, type: "received", time: "1 day ago" },
                { name: "MTN Airtime", amount: -500, type: "sent", time: "2 days ago" },
                { name: "Tunde Bakare", amount: 3000, type: "received", time: "3 days ago" },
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
                    <div>
                      <div className="font-medium">{tx.name}</div>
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
