"use client"

import type React from "react"

import { useState } from "react"
import { X, Smartphone, Phone } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface BuyAirtimeModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function BuyAirtimeModal({ isOpen, onClose }: BuyAirtimeModalProps) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    phone: "",
    network: "MTN",
    amount: "",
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
      setFormData({ phone: "", network: "MTN", amount: "" })
      onClose()
    }, 2000)
  }

  const quickAmounts = [100, 200, 500, 1000, 2000, 5000]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Buy Airtime</h2>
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
              style={{ background: "var(--padi-accent)", color: "white" }}
            >
              <Smartphone size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Airtime Purchased!</h3>
            <p className="text-gray-600">
              ₦{Number(formData.amount).toLocaleString()} {formData.network} airtime sent to {formData.phone}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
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
              <label className="block text-sm font-medium mb-2">Network</label>
              <div className="grid grid-cols-4 gap-2">
                {["MTN", "Airtel", "Glo", "9mobile"].map((network) => (
                  <button
                    key={network}
                    type="button"
                    onClick={() => setFormData({ ...formData, network })}
                    className={`py-3 px-2 rounded-lg border-2 font-medium transition-all ${
                      formData.network === network
                        ? "border-[var(--padi-primary)] bg-[var(--padi-primary)] text-white"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {network}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">{t("amount")}</label>
              <input
                type="number"
                required
                min="50"
                max="12450"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="Enter amount"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 text-xl font-semibold"
                style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
              />
              <div className="text-sm text-gray-500 mt-2">Available: ₦12,450.00</div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Quick Select</label>
              <div className="grid grid-cols-3 gap-2">
                {quickAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setFormData({ ...formData, amount: amt.toString() })}
                    className="py-2 px-4 rounded-lg border hover:border-[var(--padi-primary)] hover:bg-[var(--padi-primary)] hover:text-white transition-all font-medium"
                  >
                    ₦{amt}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-4 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
              style={{ background: "var(--padi-accent)" }}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Smartphone size={20} />
                  Buy Airtime
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
