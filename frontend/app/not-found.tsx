"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Home, LayoutDashboard } from "lucide-react"

export default function NotFound() {
  const router = useRouter()
  const [countdown, setCountdown] = useState(4)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          router.push("/dashboard")
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--padi-bg)" }}>
      <div className="text-center max-w-md px-6">
        <div
          className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl"
          style={{ background: "var(--padi-primary)", color: "white" }}
        >
          404
        </div>
        <h1 className="text-3xl font-bold mb-3">Page not found</h1>
        <p className="text-gray-600 mb-6">
          We couldn't find the page you're looking for. Redirecting you to your dashboard in {countdown} seconds...
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <button
              className="px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity flex items-center gap-2 justify-center w-full sm:w-auto"
              style={{ background: "var(--padi-primary)" }}
            >
              <Home size={20} />
              Go home
            </button>
          </Link>
          <Link href="/dashboard">
            <button className="px-6 py-3 rounded-lg border border-gray-300 font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 justify-center w-full sm:w-auto">
              <LayoutDashboard size={20} />
              Open Dashboard
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
