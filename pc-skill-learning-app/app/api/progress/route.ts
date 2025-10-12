import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"


type ProgressData = {
  users: { [key: string]: string[] }
}

const progressFile = path.join(process.cwd(), "public", "progress.json")

export async function POST(req: NextRequest) {
  const { userId, date } = await req.json()

  let data: ProgressData = { users: {} }

  try {
    const file = await fs.readFile(progressFile, "utf-8")
    data = JSON.parse(file)
    if (!data.users) data.users = {}
  } catch (e) {
    // ファイルがない場合は初期化
    data = { users: {} }
  }

  // ユーザーがいなければ新規追加
  if (!data.users[userId]) {
    data.users[userId] = []
  }

  // 重複がなければ日付を追加
  if (!data.users[userId].includes(date)) {
    data.users[userId].push(date)
  }

  // 保存
  await fs.writeFile(progressFile, JSON.stringify(data, null, 2), "utf-8")

  return NextResponse.json({ success: true })
}


export async function GET() {
  try {
    const file = await fs.readFile(progressFile, "utf-8")
    const data = JSON.parse(file)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ users: {} })
  }
}
