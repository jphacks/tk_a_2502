import { type NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

interface AttendanceRecord {
  date: string
  clockIn?: string
  clockOut?: string
}

interface VideoProgress {
  completedDays: string[] // 完了した動画のリスト (例: ["day1", "day2"])
  currentDay: string // 次に見るべき動画 (例: "day3")
}

interface UserData {
  attendance: AttendanceRecord[]
  videoProgress?: VideoProgress
}

interface ProgressData {
  users: {
    [userName: string]: AttendanceRecord[] | UserData
  }
}

const DATA_FILE_PATH = path.join(process.cwd(), "data", "progress.json")

function normalizeUserData(data: AttendanceRecord[] | UserData): UserData {
  if (Array.isArray(data)) {
    // 古い形式（配列のみ）の場合は新しい形式に変換
    return {
      attendance: data,
      videoProgress: {
        completedDays: [],
        currentDay: "day1",
      },
    }
  }
  // 新しい形式の場合はそのまま返す（videoProgressがない場合は初期化）
  return {
    attendance: data.attendance || [],
    videoProgress: data.videoProgress || {
      completedDays: [],
      currentDay: "day1",
    },
  }
}

async function readProgressData(): Promise<ProgressData> {
  try {
    const dataDir = path.dirname(DATA_FILE_PATH)
    try {
      await fs.access(dataDir)
    } catch {
      await fs.mkdir(dataDir, { recursive: true })
    }

    try {
      await fs.access(DATA_FILE_PATH)
      const fileContent = await fs.readFile(DATA_FILE_PATH, "utf-8")
      return JSON.parse(fileContent)
    } catch {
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
    const { userId, date, clockIn, clockOut, completedDay } = body

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 })
    }

    const progressData = await readProgressData()

    const userData = progressData.users[userId]
      ? normalizeUserData(progressData.users[userId])
      : {
          attendance: [],
          videoProgress: {
            completedDays: [],
            currentDay: "day1",
          },
        }

    if (completedDay) {
      // 完了した動画をリストに追加（重複チェック）
      if (!userData.videoProgress!.completedDays.includes(completedDay)) {
        userData.videoProgress!.completedDays.push(completedDay)
      }

      // 次の動画を計算
      const dayNumber = Number.parseInt(completedDay.replace("day", ""))
      userData.videoProgress!.currentDay = `day${dayNumber + 1}`

      progressData.users[userId] = userData
      await writeProgressData(progressData)

      return NextResponse.json({
        success: true,
        videoProgress: userData.videoProgress,
      })
    }

    if (date) {
      const existingRecordIndex = userData.attendance.findIndex((record) => record.date === date)

      if (existingRecordIndex !== -1) {
        if (clockIn) {
          userData.attendance[existingRecordIndex].clockIn = clockIn
        }
        if (clockOut) {
          userData.attendance[existingRecordIndex].clockOut = clockOut
        }
      } else {
        userData.attendance.push({
          date,
          clockIn,
          clockOut,
        })
      }

      progressData.users[userId] = userData
      await writeProgressData(progressData)

      return NextResponse.json({ success: true, data: userData.attendance })
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  } catch (error) {
    console.error("[v0] Error saving progress:", error)
    return NextResponse.json({ error: "Failed to save progress" }, { status: 500 })
  }
}
