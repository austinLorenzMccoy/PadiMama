import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { MessageCircle, Phone, Mail, HelpCircle } from "lucide-react"

export default function SupportPage() {
  return (
    <div className="min-h-screen flex" style={{ background: "var(--padi-bg)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold mb-2">Support</h2>
            <p className="text-gray-600">We're here to help you with any questions or issues</p>
          </div>

          <div className="max-w-4xl">
            {/* Contact Options */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <button className="padi-card p-6 text-center hover:shadow-lg transition-shadow">
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ background: "var(--padi-primary)", color: "white" }}
                >
                  <MessageCircle size={32} />
                </div>
                <h3 className="font-semibold mb-2">Live Chat</h3>
                <p className="text-sm text-gray-600">Chat with our support team</p>
              </button>

              <button className="padi-card p-6 text-center hover:shadow-lg transition-shadow">
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ background: "var(--padi-accent)", color: "white" }}
                >
                  <Phone size={32} />
                </div>
                <h3 className="font-semibold mb-2">Call Us</h3>
                <p className="text-sm text-gray-600">+234 800 PADIMAMA</p>
              </button>

              <button className="padi-card p-6 text-center hover:shadow-lg transition-shadow">
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ background: "var(--padi-primary)", color: "white" }}
                >
                  <Mail size={32} />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-sm text-gray-600">support@padimama.com</p>
              </button>
            </div>

            {/* FAQ Section */}
            <div className="padi-card p-6 mb-6">
              <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  {
                    question: "How do I send money using voice?",
                    answer:
                      "Simply tap the microphone button and say 'Send [amount] to [name]'. Our system will guide you through the rest.",
                  },
                  {
                    question: "Is my money safe with PadiMama?",
                    answer:
                      "Yes! We use bank-level encryption and voice verification to keep your money secure. Your funds are also insured.",
                  },
                  {
                    question: "What languages are supported?",
                    answer:
                      "PadiMama supports English, Yoruba, Pidgin, Hausa, and Igbo. You can switch languages anytime in settings.",
                  },
                  {
                    question: "How do I set up a savings goal?",
                    answer:
                      "Go to the Savings page and click 'New Goal'. Enter your target amount and we'll help you track your progress.",
                  },
                ].map((faq, i) => (
                  <details key={i} className="group">
                    <summary className="flex items-center justify-between cursor-pointer p-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <span className="font-medium">{faq.question}</span>
                      <HelpCircle size={20} className="text-gray-400 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="padi-card p-6">
              <h3 className="text-xl font-semibold mb-4">Send us a message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    placeholder="What do you need help with?"
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    placeholder="Describe your issue or question"
                    rows={5}
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": "var(--padi-primary)" } as any}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
                  style={{ background: "var(--padi-primary)" }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
