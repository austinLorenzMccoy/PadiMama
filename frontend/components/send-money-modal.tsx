"use client"

import type React from "react"

import { useState } from "react"
import { X, Send, User, Phone, DollarSign } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface SendMoneyModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SendMoneyModal({ isOpen, onClose }: SendMoneyModalProps) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    recipient: "",
    phone: "",
    amount: "",
    note: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setSuccess(true)
    setIsSubmitting(false)

    // Reset and close after showing success
    setTimeout(() => {
      setSuccess(false)
      setFormData({ recipient: "", phone: "", amount: "", note: "" })
      onClose()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">{t("sendMoney")}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {success ? (
          <div className="p-8 text-center">
            <div
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ background: "var(--padi-primary)", color: "white" }}
            >
              <Send size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Money Sent!</h3>
            <p className="text-gray-600">
              ₦{Number(formData.amount).toLocaleString()} sent to {formData.recipient}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">{t("recipientName")}</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  required
                  value={formData.recipient}
                  onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                  placeholder="Enter name"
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
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 text-xl font-semibold"
                  style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
                />
              </div>
              <div className="text-sm text-gray-500 mt-2">Available: ₦12,450.00</div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">{t("note")}</label>
              <textarea
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                placeholder="Add a message (optional)"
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
        )}
      </div>
    </div>
  )
}
