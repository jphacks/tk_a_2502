"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function PracticeDay1Page() {
  const [userName, setUserName] = useState("")
  const [hasUsedClipboard, setHasUsedClipboard] = useState(false)
  const [textCopied, setTextCopied] = useState(false)
  const [pastedText, setPastedText] = useState("")
  const router = useRouter()

  useEffect(() => {
    const storedName = sessionStorage.getItem("userName")
    if (!storedName) {
      router.push("/")
    } else {
      setUserName(storedName)
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "v" && (e.metaKey || e.ctrlKey)) {
        setHasUsedClipboard(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [router])

  const handleCopyText = async () => {
    const textToCopy = "おはようございます\nこんにちは\nこんばんは"
    try {
      await navigator.clipboard.writeText(textToCopy)
      setTextCopied(true)
    } catch (err) {
      console.error("Failed to copy text:", err)
    }
  }

  const handleComplete = () => {
    router.push("/complete")
  }

  if (!userName) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      <header className="bg-white/80 backdrop-blur-sm border-b border-orange-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-16 h-12 flex items-center justify-center">
              <img src="/shift-logo.png" alt="Shift Logo" className="h-12 object-contain" />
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

        {/* 前のページに戻るボタン */}
      <div className="max-w-7xl mx-auto px-6 mt-4">
        <Button
          onClick={() => router.push('/video/day1')}
          className="h-10 px-6 text-base font-bold bg-gradient-to-r from-orange-300 to-amber-400 text-white rounded-lg shadow-md hover:from-orange-400 hover:to-amber-500 transition-all duration-200"
        >
          ← 前のページに戻る
        </Button>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <Card className="shadow-2xl border-0 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CardContent className="p-10 space-y-8">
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

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 rounded-2xl p-8 space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-orange-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full text-sm font-bold">
                    1
                  </span>
                  下の文章をコピーしよう
                </h3>
                <div className="pl-10 space-y-3">
                  <p className="text-gray-700 leading-relaxed">下のボックス内の文章を選択して、コピーしてください。</p>
                  <div className="bg-white border-2 border-orange-300 rounded-xl p-6 space-y-2 relative">
                    <p className="text-gray-800 leading-relaxed font-medium">おはようございます</p>
                    <p className="text-gray-800 leading-relaxed font-medium">こんにちは</p>
                    <p className="text-gray-800 leading-relaxed font-medium">こんばんは</p>
                    <Button
                      onClick={handleCopyText}
                      variant="outline"
                      size="sm"
                      className="absolute top-3 right-3 border-orange-300 hover:bg-orange-50 bg-transparent"
                    >
                      {textCopied ? "コピーしました！" : "コピー"}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="border-t border-orange-200 pt-6 space-y-4">
                <h3 className="text-xl font-bold text-orange-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full text-sm font-bold">
                    2
                  </span>
                  Windows + V を押してペーストしてみよう！
                </h3>
                <div className="pl-10 space-y-3">
                  <p className="text-gray-700 leading-relaxed">
                    キーボードで{" "}
                    <kbd className="px-3 py-1.5 bg-white border-2 border-orange-300 rounded-lg shadow-sm font-mono text-sm font-bold">
                      Windows
                    </kbd>{" "}
                    +{" "}
                    <kbd className="px-3 py-1.5 bg-white border-2 border-orange-300 rounded-lg shadow-sm font-mono text-sm font-bold">
                      V
                    </kbd>{" "}
                    を押してください。
                  </p>
                  <p className="text-gray-700 leading-relaxed">クリップボード履歴が表示されます！</p>

                  <div className="bg-white border-2 border-orange-300 rounded-xl p-6">
                    <textarea
                      value={pastedText}
                      onChange={(e) => setPastedText(e.target.value)}
                      placeholder="ここにペーストしてください..."
                      className="w-full min-h-[100px] p-3 border-2 border-orange-400 rounded-lg focus:border-orange-400 focus:outline-none resize-none"
                    />
                  </div>

                  {hasUsedClipboard && (
                    <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-500">
                      <p className="text-green-800 font-semibold flex items-center gap-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        成功！クリップボードからペーストしました！
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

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
                    Windows + V
                    を押すと、過去にコピーした内容の履歴が表示されます。便利な機能なので、ぜひ覚えておきましょう！
                  </p>
                </div>
              </div>
            </div>

            <Button
              onClick={handleComplete}
              disabled={!hasUsedClipboard}
              className={`w-full h-16 text-xl font-bold shadow-lg transition-all duration-200 ${
                hasUsedClipboard
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 hover:shadow-xl"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {hasUsedClipboard ? "できた！✓" : "Windows + V を押してください"}
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
