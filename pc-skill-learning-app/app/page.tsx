"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export default function LoginPage() {
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && password) {
      sessionStorage.setItem("userName", name.trim())
      sessionStorage.setItem("userPassword", password)
  
      // 出勤記録を取得
      const res = await fetch("/api/progress")
      const data = await res.json()
      const userRecords = data.users?.[name.trim()] ?? []
  
      // 今日の日付
      const today = new Date()
      const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
  
      // 今日の出勤記録があるか判定
      const hasClockedIn = userRecords.some((r: any) =>
        (typeof r === "string" && r === todayStr) ||
        (typeof r === "object" && r.date === todayStr && r.clockIn)
      )
  
      if (hasClockedIn) {
        router.push("/complete")
      } else {
        router.push("/video")
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-orange-100 to-amber-50 p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 animate-in fade-in duration-700">
        <CardHeader className="space-y-3 text-center pb-6">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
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
                className="h-12 text-base border-2 focus:border-orange-400 transition-colors"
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
                className="h-12 text-base border-2 focus:border-orange-400 transition-colors"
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
