"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import Link from "next/link"

interface VideoProgress {
  completedDays: string[]
  currentDay: string
}

interface UserData {
  attendance: Array<{ date: string; clockIn?: string; clockOut?: string }>
  videoProgress?: VideoProgress
}

export default function LoginPage() {
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && password) {
      sessionStorage.setItem("userName", name.trim())
      sessionStorage.setItem("userPassword", password)

      try {
        const res = await fetch("/api/progress")

        if (!res.ok) {
          throw new Error("Failed to fetch progress data")
        }

        const data = await res.json()
        const rawUserData = data.users?.[name.trim()]

        let userData: UserData
        if (!rawUserData) {
          // ユーザーデータがない場合
          userData = {
            attendance: [],
            videoProgress: {
              completedDays: [],
              currentDay: "day1",
            },
          }
        } else if (typeof rawUserData === "object" && "attendance" in rawUserData) {
          // 新しい形式の場合
          userData = {
            attendance: rawUserData.attendance || [],
            videoProgress: rawUserData.videoProgress || {
              completedDays: [],
              currentDay: "day1",
            },
          }
        } else if (Array.isArray(rawUserData)) {
          // 古い形式（配列のみ）の場合
          userData = {
            attendance: rawUserData,
            videoProgress: {
              completedDays: [],
              currentDay: "day1",
            },
          }
        } else {
          // 予期しない形式の場合
          userData = {
            attendance: [],
            videoProgress: {
              completedDays: [],
              currentDay: "day1",
            },
          }
        }

        // 今日の日付
        const today = new Date()
        const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`

        const hasClockedIn = userData.attendance.some((r) => r.date === todayStr && r.clockIn)

        if (hasClockedIn) {
          router.push("/complete")
        } else {
          const nextDay = userData.videoProgress?.currentDay || "day1"

          await fetch("/api/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId: name.trim(),
              completedDay: nextDay,
            }),
          })

          router.push(`/video/${nextDay}`)
        }
      } catch (error) {
        console.error("[v0] ログイン処理でエラーが発生しました:", error)
        // エラーが発生してもday1に遷移
        router.push("/video/day1")
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-orange-100 to-amber-50 p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 animate-in fade-in duration-700">
        <CardHeader className="space-y-3 text-center pb-6">
          <div className="mx-auto w-24 h-16 flex items-center justify-center">
            <img src="/shift-logo.png" alt="Shift Logo" className="w-24 h-24 object-contain" />
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            今日のパソコン知識！
          </CardTitle>
          <CardDescription className="text-base text-muted-foreground">1日1分、出社時に学ぶ業務効率化</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                社員ID
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="社員IDを入力"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-12 px-3 py-0 text-base border-2 leading-none focus:border-orange-400 transition-colors"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                パスワード
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="パスワードを入力"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 px-3 py-0 text-base border-2 leading-none focus:border-orange-400 transition-colors"
                required
              />
              <div className="text-right mt-2">
                <Link href="/forgot-password" className="text-sm text-orange-600 hover:underline">
                  パスワードを忘れた方はこちら
                </Link>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              ログイン
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
