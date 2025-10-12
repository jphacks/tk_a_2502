"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      // In a real app, this would send a password reset email
      setIsSubmitted(true)
      // Redirect to home (login) after 3 seconds
      setTimeout(() => {
        router.push("/")
      }, 3000)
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
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
              />
            </svg>
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            パスワードをリセット
          </CardTitle>
          <CardDescription className="text-base text-muted-foreground">
            {isSubmitted ? "リセットリンクを送信しました" : "登録されているメールアドレスを入力してください"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSubmitted ? (
            <div className="space-y-4 text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-muted-foreground">
                パスワードリセット用のリンクを
                <br />
                <span className="font-semibold text-foreground">{email}</span>
                <br />
                に送信しました。
              </p>
              <p className="text-sm text-muted-foreground">メールをご確認ください。</p>
              <Button
                onClick={() => router.push("/")}
                variant="outline"
                className="w-full h-12 text-base font-semibold border-2 border-orange-400 text-orange-600 hover:bg-orange-50"
              >
                ログインページに戻る
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  メールアドレス
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 text-base border-2 focus:border-orange-400 transition-colors"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                送信
              </Button>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => router.push("/")}
                  className="text-sm text-orange-600 hover:underline"
                >
                  ログインページに戻る
                </button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
