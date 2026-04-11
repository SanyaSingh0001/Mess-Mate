import connectDB from "@/lib/mongodb"
import SkipMeal from "@/models/SkipMeal"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route"

// Helper — get today's date as string
const getToday = () => new Date().toISOString().split("T")[0]

// Helper — which meal slot is currently open
const getCurrentMeal = () => {
  const hour = new Date().getHours()
  if (hour >= 5  && hour < 7)  return "Breakfast"
  if (hour >= 9  && hour < 12) return "Lunch"
  if (hour >= 16 && hour < 24) return "Dinner"
  return null   // no meal slot open right now
}

// POST → student marks skip
export async function POST(request) {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return Response.json({ message: "Not logged in" }, { status: 401 })
    }
    
    const currentMeal = getCurrentMeal()
    if (!currentMeal) {
      return Response.json({ message: "No meal slot open right now" }, { status: 400 })
    }
    
    const today = getToday()
    
    try {
      const skip = await SkipMeal.create({
        studentId: session.user.id,
        studentName: session.user.name,
        date: today,
        mealTime: currentMeal
      })
      return Response.json({ message: "Marked as skip!", skip }, { status: 201 })
    } catch (error) {
      if (error.code === 11000) {
        return Response.json({ message: "Already marked for this meal" }, { status: 400 })
      }
      throw error
    }
  } catch (error) {
    console.error("❌ Error in POST /api/skip-meal:", error)
    return Response.json({ message: "Error" }, { status: 500 })
  }
}

// GET → get skip count for today's current meal
export async function GET() {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)

    const today = getToday()
    const currentMeal = getCurrentMeal()

    // Count of students skipping current meal
    const count = await SkipMeal.countDocuments({
      date: today,
      mealTime: currentMeal
    })

    // Check if THIS student already skipped
    let alreadySkipped = false
    if (session) {
      const existing = await SkipMeal.findOne({
        studentId: session.user.id,
        date: today,
        mealTime: currentMeal
      })
      alreadySkipped = !!existing
    }

    // For mess incharge — get all meal skips today
    const todayAllSkips = await SkipMeal.aggregate([
      { $match: { date: today } },
      { $group: { _id: "$mealTime", count: { $sum: 1 } } }
    ])

    return Response.json({
      count,
      currentMeal,
      alreadySkipped,
      todayAllSkips   // mess incharge uses this
    }, { status: 200 })

  } catch (error) {
    return Response.json({ message: "Error" }, { status: 500 })
  }
}