"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export default function VideoPage() {
  const [userName, setUserName] = useState("")
<<<<<<< HEAD
  const [videoEnded, setVideoEnded] = useState(false)
  const [userProgress, setUserProgress] = useState<number>(0)
  const [loading, setLoading] = useState(true)
=======
>>>>>>> 5ce4cc188b72058a0a32be35c11ca0ef0bd03e74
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

  const [videoEnded, setVideoEnded] = useState(false)

<<<<<<< HEAD
  // 動画を見終わった後のボタン
  // 進捗データ保存関数
  // 進捗データ保存関数（API経由）
  const saveProgress = async (id: string, progress: number) => {
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: id, progress })
    })
  }

  const handleKnown = () => {
    // 進捗を+1して保存
    saveProgress(userName, userProgress + 1).then(() => {
      router.push("/complete")
    })
  }

  const handleUnknown = () => {
    // 進捗はそのまま
    saveProgress(userName, userProgress).then(() => {
      router.push("/practice")
    })
=======
  const handleKnown = () => {
    // 何もしない（そのまま終了）
  }

  const handleUnknown = () => {
    // 実践ページに遷移
    router.push("/practice")
>>>>>>> 5ce4cc188b72058a0a32be35c11ca0ef0bd03e74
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
      {/* ...existing code... */}

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="outline"
            className="flex items-center gap-2 text-sm px-4 py-2"
            onClick={() => router.back()}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            前のページに戻る
          </Button>
        </div>
        <Card className="shadow-2xl border-0 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CardContent className="p-8 space-y-6">
            {/* Video Title */}
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-gray-800">今日のスキル: Ctrl + A で全選択</h2>
              <p className="text-sm text-muted-foreground">所要時間: 約90秒</p>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-lg">
              <video
                className="w-full h-full"
                controls
                poster="/pc-keyboard-shortcuts-tutorial-thumbnail.jpg"
                onEnded={() => setVideoEnded(true)}
              >
                <source src="/videos/today.mp4" type="video/mp4" />
                お使いのブラウザは動画タグをサポートしていません。
              </video>
            </div>

            {/* Progress Section - Calendar Style (Weekdays Only, Larger) */}
            <div className="space-y-4 pt-6">
              <div className="flex items-center justify-between text-base mb-3">
                <span className="font-semibold text-gray-700">学習進捗</span>
                <span className="text-sm text-muted-foreground">今週の達成状況</span>
              </div>
              <div className="flex justify-center gap-6 mb-2">
                {/* 月〜金のみ、丸と文字を大きく。進捗に応じてチェック */}
                {['月','火','水','木','金'].map((day, idx) => (
                  <div key={day} className="flex flex-col items-center">
                    <span className="text-base text-gray-600 mb-2 font-bold">{day}</span>
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl font-extrabold shadow-lg transition-all duration-300 ${idx < userProgress ? 'bg-gradient-to-br from-orange-400 to-amber-400 text-white' : 'bg-gray-200 text-gray-400'}`}
                    >
                      {idx < userProgress ? '✓' : ''}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground text-center">あと{5-userProgress}日で今週の目標達成！</p>
            </div>

            {/* Action Buttons: Known / Unknown */}
            <div className="flex flex-col md:flex-row gap-4 pt-2">
              <Button
                onClick={handleKnown}
                className="md:w-1/2 w-full h-14 text-lg font-semibold bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 shadow-lg hover:shadow-xl transition-all duration-200"
                disabled={!videoEnded}
              >
                知っていた
              </Button>
              <Button
                onClick={handleUnknown}
                className="md:w-1/2 w-full h-14 text-lg font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200"
                disabled={!videoEnded}
              >
                知らなかった
              </Button>
            </div>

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
                    Ctrl+C（コピー）、Ctrl+V（貼り付け）を使うだけで、作業時間が30%短縮できます！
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
