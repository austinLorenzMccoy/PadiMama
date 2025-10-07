import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { Copy, QrCode, Share2 } from "lucide-react"

export default function ReceivePage() {
  const accountNumber = "1234567890"
  const bankName = "PadiMama Bank"

  return (
    <div className="min-h-screen flex" style={{ background: "var(--padi-bg)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold mb-2">Receive Money</h2>
            <p className="text-gray-600">Share your account details to receive payments</p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Account Details Card */}
            <div className="padi-card p-8 mb-6 text-center">
              <div
                className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ background: "var(--padi-primary)", color: "white" }}
              >
                <QrCode size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-6">Your Account Details</h3>

              <div className="space-y-4 mb-6">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Account Number</div>
                  <div className="text-2xl font-bold">{accountNumber}</div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Bank Name</div>
                  <div className="text-lg font-semibold">{bankName}</div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Account Name</div>
                  <div className="text-lg font-semibold">Amina Ibrahim</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  className="flex-1 px-6 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  style={{ background: "var(--padi-primary)" }}
                >
                  <Copy size={20} />
                  Copy Details
                </button>
                <button className="flex-1 px-6 py-3 rounded-lg border border-gray-300 font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <Share2 size={20} />
                  Share
                </button>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="padi-card p-8 text-center">
              <h3 className="text-lg font-semibold mb-4">Scan to Pay</h3>
              <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <QrCode size={120} className="text-gray-400" />
              </div>
              <p className="text-sm text-gray-600">Ask the sender to scan this QR code to send you money instantly</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
