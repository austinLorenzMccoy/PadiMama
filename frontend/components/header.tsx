"use client"

import Link from "next/link"
import { ChevronDown, Mic, Shield, CheckCircle, Lock } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export default function Header({ onMicClick }: { onMicClick?: () => void }) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b bg-white sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/favicon.jpg" alt="" width={32} height={32} className="object-contain" />
          <span className="text-xl font-bold hidden sm:inline" style={{ color: "var(--padi-primary)" }}>
            PadiMama
          </span>
        </Link>
        <nav className="hidden md:flex gap-4 text-sm text-gray-600">
          <Link href="/">
            <span className="hover:underline cursor-pointer">{t("home")}</span>
          </Link>
          <Link href="/dashboard">
            <span className="hover:underline cursor-pointer">{t("dashboard")}</span>
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {/* Security Status Indicator */}
        <div className="hidden sm:flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-medium text-green-700">Protected</span>
          <Shield className="w-3 h-3 text-green-600" />
        </div>

        <div className="relative">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="appearance-none bg-white border rounded-lg px-3 py-2 pr-8 text-sm cursor-pointer hover:border-gray-400 transition-colors"
          >
            <option value="en">English</option>
            <option value="yo">Yoruba</option>
            <option value="pid">Pidgin</option>
            <option value="ha">Hausa</option>
            <option value="ig">Igbo</option>
          </select>
          <ChevronDown
            size={16}
            className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
          />
        </div>

        <button
          aria-label={t("useVoice")}
          onClick={onMicClick}
          className="p-2 rounded-full bg-white shadow hover:shadow-md transition-shadow"
          style={{ color: "var(--padi-primary)" }}
        >
          <Mic size={20} />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium hidden sm:inline">₦12,450</span>
          <div className="relative">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
              style={{ background: "var(--padi-primary)" }}
            >
              AB
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white flex items-center justify-center">
              <CheckCircle className="w-1.5 h-1.5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
