"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function PracticePage() {
  const [userName, setUserName] = useState("")
  const [userProgress, setUserProgress] = useState<number>(0)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Get user name from sessionStorage
    const storedName = sessionStorage.getItem("userName")
    if (!storedName) {
      router.push("/")
    } else {
      setUserName(storedName)
      // 進捗データ取得（API経由）
      fetch("/api/progress")
        .then(res => res.json())
        .then(data => {
          setUserProgress(data.users?.[storedName] ?? 0)
        })
        .finally(() => setLoading(false))
    }
  }, [router])

  const handleComplete = () => {
    // 進捗を+1して保存
    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: userName, progress: userProgress + 1 })
    }).then(() => {
      router.push("/complete")
    })
  }

  if (!userName) {
  return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      {loading && (
        <div className="flex items-center justify-center h-screen">
          <span>進捗データを読み込み中...</span>
        </div>
      )}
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
      <main className="max-w-4xl mx-auto px-6 py-12">
        <Card className="shadow-2xl border-0 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CardContent className="p-10 space-y-8">
            {/* Title */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl shadow-lg mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">実践してみよう！</h2>
              <p className="text-base text-muted-foreground">学んだスキルを実際に試してみましょう</p>
            </div>

            {/* Instructions */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 rounded-2xl p-8 space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-orange-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full text-sm font-bold">
                    1
                  </span>
                  フォルダを開いてみよう
                </h3>
                <p className="text-gray-700 leading-relaxed pl-10">
                  デスクトップにある「マイドキュメント」フォルダをダブルクリックして開いてください。
                </p>
              </div>

              <div className="border-t border-orange-200 pt-6 space-y-4">
                <h3 className="text-xl font-bold text-orange-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full text-sm font-bold">
                    2
                  </span>
                  テキストファイルを作成しよう
                </h3>
                <p className="text-gray-700 leading-relaxed pl-10">
                  フォルダ内で右クリック → 「新規作成」 → 「テキストドキュメント」を選択してください。
                </p>
              </div>

              <div className="border-t border-orange-200 pt-6 space-y-4">
                <h3 className="text-xl font-bold text-orange-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full text-sm font-bold">
                    3
                  </span>
                  ショートカットキーを試そう
                </h3>
                <p className="text-gray-700 leading-relaxed pl-10">
                  テキストファイルを開いて、「こんにちは」と入力してください。
                  <br />
                  その後、
                  <kbd className="px-2 py-1 bg-white border border-orange-300 rounded shadow-sm font-mono text-sm">
                    Ctrl
                  </kbd>{" "}
                  +{" "}
                  <kbd className="px-2 py-1 bg-white border border-orange-300 rounded shadow-sm font-mono text-sm">
                    C
                  </kbd>{" "}
                  でコピーし、
                  <kbd className="px-2 py-1 bg-white border border-orange-300 rounded shadow-sm font-mono text-sm">
                    Ctrl
                  </kbd>{" "}
                  +{" "}
                  <kbd className="px-2 py-1 bg-white border border-orange-300 rounded shadow-sm font-mono text-sm">
                    V
                  </kbd>{" "}
                  で貼り付けてみましょう！
                </p>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-blue-900">ヒント</p>
                  <p className="text-sm text-blue-800">
                    うまくいかない場合は、もう一度動画を見返してみましょう。焦らず、ゆっくり試してみてください！
                  </p>
                </div>
              </div>
            </div>

            {/* Complete Button */}
            <Button
              onClick={handleComplete}
              className="w-full h-16 text-xl font-bold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              できた！✓
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
