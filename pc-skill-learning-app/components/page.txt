"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function CompletePage() {
  const [userName, setUserName] = useState("")
  const router = useRouter()

  useEffect(() => {
    // Get user name from sessionStorage
    const storedName = sessionStorage.getItem("userName")
    if (!storedName) {
      router.push("/")
    } else {
      setUserName(storedName)
    }
  }, [router])

  const handleFinish = () => {
    // Open attendance system in new tab
    window.open("https://intranet.company.local/attendance", "_blank")
  }

  if (!userName) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-orange-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              今日のパソコン知識！
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-300 to-amber-400 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-gray-700">{userName}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-6 py-16">
        <Card className="shadow-2xl border-0 overflow-hidden animate-in fade-in zoom-in-95 duration-700">
          <CardContent className="p-12 space-y-8">
            {/* Success Icon */}
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full shadow-2xl animate-in zoom-in-50 duration-500">
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              {/* Congratulations Message */}
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-gray-800">今日のスキルは完了！</h2>
                <p className="text-2xl font-semibold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  今日も一日頑張りましょう！
                </p>
              </div>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-3 gap-4 py-6">
              <div className="text-center space-y-2 p-4 bg-orange-50 rounded-xl border border-orange-200">
                <div className="text-3xl font-bold text-orange-600">+1</div>
                <div className="text-xs text-muted-foreground font-medium">スキル習得</div>
              </div>
              <div className="text-center space-y-2 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <div className="text-3xl font-bold text-amber-600">90秒</div>
                <div className="text-xs text-muted-foreground font-medium">学習時間</div>
              </div>
              <div className="text-center space-y-2 p-4 bg-green-50 rounded-xl border border-green-200">
                <div className="text-3xl font-bold text-green-600">100%</div>
                <div className="text-xs text-muted-foreground font-medium">達成率</div>
              </div>
            </div>

            {/* Motivational Message */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 rounded-2xl p-6 space-y-3">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <p className="text-base font-bold text-orange-900">素晴らしいです、{userName}さん！</p>
                  <p className="text-sm text-orange-800 leading-relaxed">
                    今日学んだショートカットキーを使えば、日々の業務がもっと効率的になります。明日も新しいスキルを一緒に学びましょう！
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <Button
              onClick={handleFinish}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              勤怠システムへ進む →
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
