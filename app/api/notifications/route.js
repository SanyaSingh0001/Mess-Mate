import connectDB from "@/lib/mongodb"
import Notification from "@/models/Notification"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function GET() {
  try {
    await connectDB()
    const notifications = await Notification.find({})
                                            .sort({ createdAt: -1 })
                                            .limit(20)
    return Response.json({ notifications }, { status: 200 })
  } catch (error) {
    console.log("Notifications GET error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)

    console.log("Notification POST session:", session?.user)

    if (!session) {
      return Response.json({ message: "Not logged in" }, { status: 401 })
    }

    if (session.user.role === "student") {
      return Response.json({ message: "Not authorized" }, { status: 403 })
    }

    const body = await request.json()
    const { title, message } = body

    console.log("Sending notification:", { title, message })

    if (!title?.trim() || !message?.trim()) {
      return Response.json(
        { message: "Title and message are required" },
        { status: 400 }
      )
    }

    const notification = await Notification.create({
      title: title.trim(),
      message: message.trim(),
      createdBy: session.user.name
    })

    return Response.json(
      { message: "Sent!", notification },
      { status: 201 }
    )

  } catch (error) {
    console.log("Notifications POST error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}

export async function DELETE(request) {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)

    if (!session || session.user.role === "student") {
      return Response.json({ message: "Not authorized" }, { status: 403 })
    }

    const body = await request.json()
    await Notification.findByIdAndDelete(body.id)

    return Response.json({ message: "Deleted!" }, { status: 200 })

  } catch (error) {
    console.log("Notifications DELETE error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}