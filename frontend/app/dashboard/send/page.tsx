"use client"

import type React from "react"

import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { Send, User, Phone, DollarSign, CheckCircle } from "lucide-react"
import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"

export default function SendPage() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    recipient: "",
    phone: "",
    amount: "",
    note: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setSuccess(true)
    setIsSubmitting(false)

    // Reset form after 3 seconds
    setTimeout(() => {
      setSuccess(false)
      setFormData({ recipient: "", phone: "", amount: "", note: "" })
    }, 3000)
  }

  return (
    <div className="min-h-screen flex" style={{ background: "var(--padi-bg)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold mb-2">{t("sendMoney")}</h2>
            <p className="text-gray-600">Transfer money to friends, family, or businesses</p>
          </div>

          <div className="max-w-2xl">
            {success && (
              <div className="padi-card p-6 mb-6 bg-green-50 border-2 border-green-500">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={32} />
                  <div>
                    <h3 className="text-xl font-bold text-green-900">Money Sent Successfully!</h3>
                    <p className="text-green-700">
                      ₦{Number(formData.amount).toLocaleString()} sent to {formData.recipient}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Send Form */}
            <div className="padi-card p-6 mb-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">{t("recipientName")}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      required
                      value={formData.recipient}
                      onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                      placeholder="Enter name or phone number"
                      className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">{t("phoneNumber")}</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+234 800 000 0000"
                      className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">{t("amount")}</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="number"
                      required
                      min="100"
                      max="12450"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="0.00"
                      className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 text-2xl font-semibold"
                      style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
                    />
                  </div>
                  <div className="text-sm text-gray-500 mt-2">Available balance: ₦12,450.00</div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">{t("note")}</label>
                  <textarea
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    placeholder="Add a message"
                    rows={3}
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                  style={{ background: "var(--padi-primary)" }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      {t("sendNow")}
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Recent Recipients */}
            <div className="padi-card p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Recipients</h3>
              <div className="space-y-3">
                {[
                  { name: "Aisha Mohammed", phone: "+234 801 234 5678" },
                  { name: "Tunde Bakare", phone: "+234 802 345 6789" },
                  { name: "Chioma Okafor", phone: "+234 803 456 7890" },
                ].map((recipient, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                      style={{ background: "var(--padi-primary)" }}
                    >
                      {recipient.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium">{recipient.name}</div>
                      <div className="text-sm text-gray-500">{recipient.phone}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
