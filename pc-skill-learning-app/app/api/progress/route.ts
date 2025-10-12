import { type NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

interface AttendanceRecord {
  date: string
  clockIn?: string
  clockOut?: string
}

interface ProgressData {
  users: {
    [userName: string]: AttendanceRecord[]
  }
}

const DATA_FILE_PATH = path.join(process.cwd(), "data", "progress.json")

async function readProgressData(): Promise<ProgressData> {
  try {
    // データディレクトリが存在しない場合は作成
    const dataDir = path.dirname(DATA_FILE_PATH)
    try {
      await fs.access(dataDir)
    } catch {
      await fs.mkdir(dataDir, { recursive: true })
    }

    // ファイルが存在するか確認
    try {
      await fs.access(DATA_FILE_PATH)
      const fileContent = await fs.readFile(DATA_FILE_PATH, "utf-8")
      return JSON.parse(fileContent)
    } catch {
      // ファイルが存在しない場合は初期データを返す
      const initialData: ProgressData = { users: {} }
      await fs.writeFile(DATA_FILE_PATH, JSON.stringify(initialData, null, 2), "utf-8")
      return initialData
    }
  } catch (error) {
    console.error("[v0] Error reading progress data:", error)
    return { users: {} }
  }
}

async function writeProgressData(data: ProgressData): Promise<void> {
  try {
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(data, null, 2), "utf-8")
  } catch (error) {
    console.error("[v0] Error writing progress data:", error)
    throw error
  }
}

export async function GET() {
  const progressData = await readProgressData()
  return NextResponse.json(progressData)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, date, clockIn, clockOut } = body

    if (!userId || !date) {
      return NextResponse.json({ error: "userId and date are required" }, { status: 400 })
    }

    const progressData = await readProgressData()

    // ユーザーの記録を初期化
    if (!progressData.users[userId]) {
      progressData.users[userId] = []
    }

    // 既存の記録を検索
    const existingRecordIndex = progressData.users[userId].findIndex((record) => record.date === date)

    if (existingRecordIndex !== -1) {
      if (clockIn) {
        progressData.users[userId][existingRecordIndex].clockIn = clockIn
      }
      if (clockOut) {
        progressData.users[userId][existingRecordIndex].clockOut = clockOut
      }
    } else {
      progressData.users[userId].push({
        date,
        clockIn,
        clockOut,
      })
    }

    await writeProgressData(progressData)

    return NextResponse.json({ success: true, data: progressData.users[userId] })
  } catch (error) {
    console.error("[v0] Error saving progress:", error)
    return NextResponse.json({ error: "Failed to save progress" }, { status: 500 })
  }
}
