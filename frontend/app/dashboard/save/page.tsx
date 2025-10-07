import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import { Plus, TrendingUp } from "lucide-react"

export default function SavePage() {
  return (
    <div className="min-h-screen flex" style={{ background: "var(--padi-bg)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h2 className="text-3xl font-semibold mb-2">Savings</h2>
            <p className="text-gray-600">Track your savings goals and watch your money grow</p>
          </div>

          {/* Total Savings */}
          <div className="padi-card p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Total Savings</h3>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "var(--padi-accent)", color: "white" }}
              >
                <TrendingUp size={20} />
              </div>
            </div>
            <div className="text-4xl font-bold mb-2">₦8,500.00</div>
            <div className="text-sm text-green-600">+₦500 this week</div>
          </div>

          {/* Savings Goals */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Your Goals</h3>
              <button
                className="px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                style={{ background: "var(--padi-primary)" }}
              >
                <Plus size={20} />
                New Goal
              </button>
            </div>

            <div className="grid gap-4">
              {[
                {
                  name: "Emergency Fund",
                  current: 8500,
                  target: 10000,
                  color: "var(--padi-primary)",
                  icon: "🏥",
                },
                {
                  name: "New Shop Equipment",
                  current: 15000,
                  target: 50000,
                  color: "var(--padi-accent)",
                  icon: "🏪",
                },
                {
                  name: "Children's School Fees",
                  current: 25000,
                  target: 100000,
                  color: "var(--padi-primary)",
                  icon: "📚",
                },
              ].map((goal, i) => {
                const progress = (goal.current / goal.target) * 100
                return (
                  <div key={i} className="padi-card p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                          style={{ background: `${goal.color}20` }}
                        >
                          {goal.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg">{goal.name}</h4>
                          <p className="text-sm text-gray-600">
                            ₦{goal.current.toLocaleString()} of ₦{goal.target.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{progress.toFixed(0)}%</div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                      <div
                        className="h-3 rounded-full transition-all"
                        style={{ width: `${progress}%`, background: goal.color }}
                      />
                    </div>
                    <button
                      className="w-full px-4 py-2 rounded-lg border font-medium hover:bg-gray-50 transition-colors"
                      style={{ borderColor: goal.color, color: goal.color }}
                    >
                      Add Money
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Savings Tips */}
          <div className="padi-card p-6">
            <h3 className="text-lg font-semibold mb-4">Savings Tips</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="text-2xl">💰</div>
                <div>
                  <div className="font-medium">Save automatically</div>
                  <div className="text-sm text-gray-600">Set up automatic transfers to reach your goals faster</div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="text-2xl">🎯</div>
                <div>
                  <div className="font-medium">Start small</div>
                  <div className="text-sm text-gray-600">Even ₦100 a day adds up to ₦36,500 in a year</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
