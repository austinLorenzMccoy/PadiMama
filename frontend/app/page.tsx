import Link from "next/link"
import { ArrowRight, Shield, Globe, Zap } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="landing-hero min-h-screen flex items-center">
        <div className="container mx-auto px-6 py-24">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl font-bold leading-tight mb-4">Banking that speaks your language</h1>
            <p className="text-xl opacity-90 mb-8">
              A simple, voice-first money app for market women and local traders. Send money, save, and grow your
              business — all in your own language.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/dashboard">
                <button
                  className="px-8 py-4 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                  style={{ background: "var(--padi-primary)" }}
                >
                  Get started
                  <ArrowRight size={20} />
                </button>
              </Link>
              <a href="#features">
                <button className="px-8 py-4 rounded-lg bg-white/20 backdrop-blur-sm text-white font-semibold hover:bg-white/30 transition-colors">
                  Learn more
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Built for you</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              PadiMama understands your needs and speaks your language
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="padi-card p-8 text-center">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ background: "var(--padi-primary)", color: "white" }}
              >
                <Globe size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Multilingual</h3>
              <p className="text-gray-600">Use voice or text in English, Yoruba, Pidgin, Hausa, and more</p>
            </div>

            <div className="padi-card p-8 text-center">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ background: "var(--padi-accent)", color: "white" }}
              >
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Safe & Secure</h3>
              <p className="text-gray-600">Voice verification and smart fraud detection keep your money safe</p>
            </div>

            <div className="padi-card p-8 text-center">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ background: "var(--padi-primary)", color: "white" }}
              >
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fast & Simple</h3>
              <p className="text-gray-600">Send money with just your voice. No complicated forms or menus</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20" style={{ background: "var(--padi-bg)" }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Trusted by thousands of traders</h2>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
            <div className="text-2xl font-semibold">Flutterwave</div>
            <div className="text-2xl font-semibold">Moniepoint</div>
            <div className="text-2xl font-semibold">MTN</div>
            <div className="text-2xl font-semibold">Airtel</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/favicon.jpg" alt="" width={36} height={36} className="object-contain" />
              <span className="text-2xl font-bold" style={{ color: "var(--padi-primary)" }}>
                PadiMama
              </span>
            </Link>
            <div className="text-sm text-gray-600">© 2025 PadiMama. Banking for everyone.</div>
          </div>
        </div>
      </footer>
    </main>
  )
}
