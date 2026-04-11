import connectDB from "@/lib/mongodb"
import Notification from "@/models/Notification"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

// GET = all users fetch notifications
export async function GET() {
    try {
        await connectDB()
        const notifications = await Notification.find({})
            .sort({ createdAt: -1 })
            .limit(20)
        return Response.json({ notifications }, { status: 200 })
    } catch (error) {
        return Response.json({ message: "Error" }, { status: 500 })
    }
}

// POST = warden sends new notification
export async function POST(request) {
    try {
        await connectDB()
        const session = await getServerSession(authOptions)

        if (!session || session.user.role === "student") {
            return Response.json(
                { message: "Not authorized" },
                { status: 403 }
            )
        }

        const body = await request.json()
        const { title, message } = body

        if (!title || !message) {
            return Response.json(
                { message: "Title and message required" },
                { status: 400 }
            )
        }

        const notification = await Notification.create({
            title,
            message,
            createdBy: session.user.name
        })

        return Response.json(
            { message: "Notification sent!", notification },
            { status: 201 }
        )
    } catch (error) {
        return Response.json({ message: "Error" }, { status: 500 })
    }
}

// DELETE = warden deletes a notification
export async function DELETE(request) {
    try {
        await connectDB()
        const session = await getServerSession(authOptions)

        if (!session || session.user.role === "student") {
            return Response.json(
                { message: "Not authorized" },
                { status: 403 }
            )
        }

        const body = await request.json()
        await Notification.findByIdAndDelete(body.id)

        return Response.json(
            { message: "Deleted!" },
            { status: 200 }
        )
    } catch (error) {
        return Response.json({ message: "Error" }, { status: 500 })
    }
}