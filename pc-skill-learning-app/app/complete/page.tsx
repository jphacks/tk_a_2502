"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

function StampIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer circle */}
      <circle cx="16" cy="16" r="15" stroke="#ec4899" strokeWidth="2" fill="#fce7f3" />
      {/* Star */}
      <path
        d="M16 6L18.472 13.236L26 13.528L19.764 18.236L22.236 26L16 21.292L9.764 26L12.236 18.236L6 13.528L13.528 13.236L16 6Z"
        fill="#ec4899"
      />
    </svg>
  )
}

export default function CompletePage() {
  const [userName, setUserName] = useState("")
  const [clockOutDates, setClockOutDates] = useState<Set<string>>(new Set())
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const router = useRouter()
  const [fromPractice, setFromPractice] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('from') === 'practice') {
      setFromPractice(true)
    }
  }, [])

  useEffect(() => {
    // Get user name from sessionStorage
    const storedName = sessionStorage.getItem("userName")

    if (!storedName) {
      router.push("/")
      return
    }

    setUserName(storedName)

    // Load clock-out dates from API (instead of localStorage)
    fetch("/api/progress")
      .then((res) => res.json())
      .then((data) => {
        const userDates = data.users?.[storedName] ?? []
        setClockOutDates(new Set(userDates))
      })
      .catch((error) => {
        console.error("進捗データの取得に失敗しました", error)
        setClockOutDates(new Set()) // エラー時は空セットを使用
      })
  }, [router])

  const today = new Date()
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
  const isTodayStamped = clockOutDates.has(todayStr)

  const handleDateClick = async (dateStr: string) => {
    const today = new Date()
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`

    // Only allow clicking today's date
    if (dateStr === todayStr) {
      if (clockOutDates.has(dateStr)) {
        return // Already stamped, do nothing
      }

      // Add date
      const newDates = new Set(clockOutDates)
      newDates.add(dateStr)

      // Save to API
      try {
        await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: userName,
            date: todayStr,
          }),
        })
      } catch (error) {
        console.error("日付の保存に失敗しました", error)
      }

      setClockOutDates(newDates)
    }
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, year, month }
  }

  const renderCalendar = () => {
    const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth)
    const days = []
    const today = new Date()
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square" />)
    }

    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
      const isToday = dateStr === todayStr
      const isClockedOut = clockOutDates.has(dateStr)

      days.push(
        <button
          key={day}
          onClick={() => handleDateClick(dateStr)}
          disabled={!isToday}
          className={`
            aspect-square rounded-lg flex flex-col items-center justify-center gap-1 transition-all duration-200
            ${isToday ? "bg-gradient-to-br from-orange-400 to-amber-500 text-white shadow-lg ring-4 ring-orange-200 hover:scale-105 cursor-pointer" : "bg-white hover:bg-orange-50"}
            ${!isToday && "cursor-default"}
            ${isClockedOut && !isToday ? "bg-pink-50" : ""}
          `}
        >
          <span className={`text-sm font-semibold ${isToday ? "text-white" : "text-gray-700"}`}>{day}</span>
          {isClockedOut && (
            <div className="animate-in zoom-in-50 duration-300">
              <StampIcon />
            </div>
          )}
        </button>,
      )
    }

    return days
  }

  if (!userName) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-orange-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-16 h-12 flex items-center justify-center">
              <img src="/shift-logo.png" alt="Shift Logo" className="w-full h-full object-contain" />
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

      {/* 前のページに戻るボタン（fromPracticeでない場合のみ表示） */}
      {!fromPractice && (
        <div className="max-w-7xl mx-auto px-6 mt-4">
          <Button
            onClick={() => {
              router.push('/video?from=complete')
            }}
            className="h-10 px-6 text-base font-bold bg-gradient-to-r from-orange-300 to-amber-400 text-white rounded-lg shadow-md hover:from-orange-400 hover:to-amber-500 transition-all duration-200"
          >
            ← 前のページに戻る
          </Button>
        </div>
      )}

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

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 text-center">学習記録カレンダー</h3>

              {/* Calendar Header */}
              <div className="flex items-center justify-between px-4 py-2">
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                  className="p-2 hover:bg-orange-100 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="text-lg font-semibold text-gray-700">
                  {currentMonth.getFullYear()}年 {currentMonth.getMonth() + 1}月
                </span>
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                  className="p-2 hover:bg-orange-100 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Day Labels */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {["日", "月", "火", "水", "木", "金", "土"].map((day) => (
                  <div key={day} className="text-center text-sm font-semibold text-gray-600">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">{renderCalendar()}</div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-6 pt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-orange-400 to-amber-500 rounded shadow-md" />
                  <span className="text-gray-600">今日</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="scale-75">
                    <StampIcon />
                  </div>
                  <span className="text-gray-600">学習済み</span>
                </div>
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

            {/* Googleフォームおすすめショートカットキーリンク */}
            <div className="space-y-2 text-center mb-4">
              <p className="text-base font-semibold text-orange-700">おすすめのショートカットキーを教えてください！</p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdkQWZFqWlT99uhuM2I1O0GCboZFlY353-9KtnxGd6lKmDyew/viewform" // ←ここを本物のGoogleフォームURLに変更してください
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-bold shadow-lg hover:from-green-500 hover:to-green-700 transition-all duration-200"
              >
                Googleフォームで送信する
              </a>
            </div>

            {/* Action Button */}
            <Button
              onClick={() => router.push("/")}
              disabled={!isTodayStamped}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:from-gray-400 disabled:to-gray-400"
            >
              学習記録を閉じる
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
