"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function VideoPage() {
  // 戻りフラグ判定（クエリパラメータで判定）
  const [fromPractice, setFromPractice] = useState(false)
  const [fromComplete, setFromComplete] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('from') === 'practice') {
      setFromPractice(true)
      setFromComplete(false)
    } else if (params.get('from') === 'complete') {
      setFromPractice(false)
      setFromComplete(false)
    } else {
      setFromPractice(false)
      setFromComplete(false)
    }
  }, [])
  const [userName, setUserName] = useState("")
  const [videoEnded, setVideoEnded] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Get user name from sessionStorage
    const storedName = sessionStorage.getItem("userName")
    if (!storedName) {
      router.push("/")
    } else {
      setUserName(storedName)
      setLoading(false)
    }
  }, [router])

  const handleKnown = () => {
    router.push("/complete")
  }

  const handleUnknown = () => {
    router.push("/practice/day1")
  }

  if (!userName) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      {loading && (
        <div className="flex items-center justify-center h-screen">
          <span>読み込み中...</span>
        </div>
      )}
      {/* Header */}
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

      {/* 次のページに進むボタン（fromPractice時のみ、ヘッダー下） */}
      {fromPractice && (
        <div className="max-w-7xl mx-auto px-6 mt-4 flex justify-end">
          <Button
            onClick={() => router.push('/practice')}
            className="h-10 px-6 text-base font-bold bg-gradient-to-r from-orange-300 to-amber-400 text-white rounded-lg shadow-md hover:from-orange-400 hover:to-amber-500 transition-all duration-200"
          >
            次のページに進む →
          </Button>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* ...existing code... */}
        <Card className="shadow-2xl border-0 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CardContent className="p-8 space-y-6">
            {/* Video Title with Badge */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-3 px-7 py-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 text-white text-2xl font-extrabold shadow-lg">
                <svg className="w-8 h-8 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="white" />
                  <path d="M8 12l2 2 4-4" stroke="orange" strokeWidth="2" fill="none" />
                </svg>
                今日のスキル
              </div>
                <div className="mt-4">
                  <h2 className="text-2xl font-bold text-gray-800">Windows + V でクリップボード履歴</h2>
                </div>
            </div>

            {/* Video Player */}
              <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://drive.google.com/file/d/1lU6GsXUODy_-AtCyK90SyJZ4CqIZkgQl/preview"
                  allow="autoplay"
                  className="absolute inset-0 w-full h-full rounded-xl border-0"
                  style={{ background: "#222" }}
                  title="動画プレイヤー"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>

            {/* ...existing code... */}

            {/* Action Buttons: 条件で表示切替 */}
            {(!fromPractice) && (
              <div className="flex flex-col md:flex-row gap-4 pt-2">
                <Button
                  onClick={handleKnown}
                  className="md:w-27/55 w-full h-16 text-lg font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  知っていた
                </Button>
                <Button
                  onClick={handleUnknown}
                  className="md:w-27/55 w-full h-16 text-lg font-semibold bg-gradient-to-r from-green-400 to-green-700 hover:from-green-500 hover:to-green-800 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  知らなかった
                </Button>
              </div>
            )}

            {/* 次のページに進むボタン（fromPractice時のみ、動画下部分） */}
            {fromPractice && (
              <div className="flex justify-end pt-6">
                <Button
                  onClick={() => router.push('/practice')}
                  className="h-10 px-6 text-base font-bold bg-gradient-to-r from-orange-300 to-amber-400 text-white rounded-lg shadow-md hover:from-orange-400 hover:to-amber-500 transition-all duration-200"
                >
                  次のページに進む →
                </Button>
              </div>
            )}

            {/* Tips */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 space-y-2">
              <div className="flex items-start gap-2">
                <svg className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-orange-900">今日のポイント</p>
                  <p className="text-sm text-orange-800">
                    Windowsキー + V を押すと、過去にコピーした内容（クリップボード履歴）を一覧表示できます。<br />
                    何度もコピー＆ペーストする作業が劇的に効率化します！<br />
                    <span className="font-bold">※初回は機能を有効化する必要があります。</span>
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
