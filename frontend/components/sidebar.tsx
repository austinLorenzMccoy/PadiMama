"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Home, Send, DollarSign, BookOpen, HelpCircle, Settings, Menu, X } from "lucide-react"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

const SIDEBAR_KEY = "padi_sidebar_collapsed"

const sidebarVariants = {
  open: { width: 240, transition: { type: "spring", stiffness: 260, damping: 25 } },
  closed: { width: 72, transition: { type: "spring", stiffness: 260, damping: 25 } },
}

const labelVariants = {
  visible: { opacity: 1, x: 0, transition: { duration: 0.18 } },
  hidden: { opacity: 0, x: -8, transition: { duration: 0.12 } },
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useLocalStorage<boolean>(SIDEBAR_KEY, false)
  const [isMobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { t } = useLanguage()

  const menu = [
    { href: "/dashboard", icon: Home, label: t("dashboard") },
    { href: "/dashboard/send", icon: Send, label: t("send") },
    { href: "/dashboard/receive", icon: DollarSign, label: t("receive") },
    { href: "/dashboard/save", icon: BookOpen, label: t("save") },
    { href: "/dashboard/support", icon: HelpCircle, label: t("support") },
    { href: "/dashboard/settings", icon: Settings, label: t("settings") },
  ]

  return (
    <>
      {/* Mobile hamburger */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          aria-label={t("openMenu")}
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg bg-white shadow-lg hover:shadow-xl transition-shadow"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-72 h-full bg-white p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <Link href="/" className="flex items-center gap-2">
                  <Image src="/favicon.jpg" alt="" width={32} height={32} className="object-contain" />
                  <span className="text-xl font-bold" style={{ color: "var(--padi-primary)" }}>
                    PadiMama
                  </span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100"
                  aria-label={t("closeMenu")}
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="space-y-1">
                {menu.map((item) => {
                  const Icon = item.icon
                  const isActive = pathname === item.href
                  return (
                    <Link key={item.href} href={item.href}>
                      <div
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-lg transition-colors",
                          isActive ? "bg-[var(--padi-primary)] text-white" : "hover:bg-gray-50",
                        )}
                        onClick={() => setMobileOpen(false)}
                      >
                        <Icon size={20} />
                        <div>{item.label}</div>
                      </div>
                    </Link>
                  )
                })}
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <motion.aside
        initial={false}
        animate={collapsed ? "closed" : "open"}
        variants={sidebarVariants}
        className="hidden md:flex flex-col h-screen border-r bg-white sticky top-0"
      >
        <div className="flex items-center p-4 gap-3 border-b">
          <button
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Menu size={20} />
          </button>
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer overflow-hidden">
              <Image src="/favicon.jpg" alt="" width={28} height={28} className="object-contain flex-shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={labelVariants}
                    className="whitespace-nowrap text-lg font-bold"
                    style={{ color: "var(--padi-primary)" }}
                  >
                    PadiMama
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {menu.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg transition-colors",
                    isActive ? "bg-[var(--padi-primary)] text-white" : "hover:bg-gray-50",
                  )}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={labelVariants}
                        className="whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t">
          <button
            className="w-full px-3 py-2 rounded-lg text-white transition-colors hover:opacity-90"
            style={{ background: "var(--padi-accent)" }}
          >
            {collapsed ? "?" : t("help")}
          </button>
        </div>
      </motion.aside>
    </>
  )
}
