import connectDB from "@/lib/mongodb"
import Issue from "@/models/Issues"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"






export async function POST(request) {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)
    if (!session) return Response.json({ message: "Not logged in" }, { status: 401 })

    const body = await request.json()

    // Create the issue document
    const issue = await Issue.create({
      studentId: session.user.id,
      studentName: session.user.name,
      category: body.category,
      description: body.description,
      // We store the dynamic details here
      categoryDetails: body.details, 
      status: "Pending"
    })

    return Response.json({ message: "Issue submitted!", issue }, { status: 201 })
  } catch (error) {
    return Response.json({ message: "Server error" }, { status: 500 })
  }
}

export async function GET() {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)

    if (!session) {
      return Response.json({ message: "Not logged in" }, { status: 401 })
    }

    let issues

    if (session.user.role === "student") {
      issues = await Issue.find({ studentId: session.user.id })
                          .sort({ createdAt: -1 })
    } else {
      issues = await Issue.find({})
                          .sort({ createdAt: -1 })
    }

    return Response.json({ issues }, { status: 200 })

  } catch (error) {
    console.log("GET error:", error)
    return Response.json({ message: "Server error" }, { status: 500 })
  }
}









