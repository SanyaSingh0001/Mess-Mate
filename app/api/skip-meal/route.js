import connectDB from "@/lib/mongodb"
import SkipMeal from "@/models/SkipMeal"
import User from "@/models/User"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

const getToday = () => {
  return new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata"
  }) // returns "2025-04-09" format
}

const getCurrentMeal = () => {
  const now = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Kolkata"
  })
  const hour = new Date(now).getHours()
  if (hour >= 5  && hour < 7)  return "Breakfast"
  if (hour >= 9  && hour < 12) return "Lunch"
  if (hour >= 16 && hour < 19) return "Dinner"
  return null
}

export async function POST(request) {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)

    if (!session) {
      return Response.json({ message: "Not logged in" }, { status: 401 })
    }

    const currentMeal = getCurrentMeal()

    if (!currentMeal) {
      return Response.json(
        { message: "No meal slot open right now" },
        { status: 400 }
      )
    }

    const today = getToday()

    await SkipMeal.create({
      studentId: session.user.id,
      studentName: session.user.name,
      date: today,
      mealTime: currentMeal
    })

    return Response.json(
      { message: "Marked skip!", meal: currentMeal },
      { status: 201 }
    )

  } catch (error) {
    if (error.code === 11000) {
      return Response.json(
        { message: "Already marked for this meal" },
        { status: 400 }
      )
    }
    console.log("Skip POST error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}

export async function GET() {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)

    const today = getToday()
    const currentMeal = getCurrentMeal()

    // Get REAL total students count from DB — no hardcoding
    const totalStudents = await User.countDocuments({ role: "student" })

    // Count skips for current meal
    const currentSkipCount = currentMeal
      ? await SkipMeal.countDocuments({ date: today, mealTime: currentMeal })
      : 0

    // Check if THIS student already skipped current meal
    let alreadySkipped = false
    if (session && currentMeal) {
      const existing = await SkipMeal.findOne({
        studentId: session.user.id,
        date: today,
        mealTime: currentMeal
      })
      alreadySkipped = !!existing
    }

    // Get skip counts for ALL 3 meals today
    const todayAllSkips = await SkipMeal.aggregate([
      { $match: { date: today } },
      { $group: { _id: "$mealTime", count: { $sum: 1 } } }
    ])

    // Get list of students who skipped current meal (for mess incharge)
    const skipList = currentMeal
      ? await SkipMeal.find({ date: today, mealTime: currentMeal })
                      .select("studentName submittedAt")
      : []

    return Response.json({
      totalStudents,       // real count from DB
      currentMeal,
      count: currentSkipCount,
      alreadySkipped,
      todayAllSkips,       // [{_id: "Breakfast", count: 12}, ...]
      skipList,            // names of students who skipped
      today
    }, { status: 200 })

  } catch (error) {
    console.log("Skip GET error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}