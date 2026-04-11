// GET = fetch all menu items
// POST = add new menu item (warden only)
// DELETE = remove menu item (warden only)

import connectDB from "@/lib/mongodb"
import Menu from "@/models/Menu"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function GET() {
    try {
        await connectDB()
        const menu = await Menu.find({})
        return Response.json({ menu }, { status: 200 })
    } catch (error) {
        return Response.json({ message: "Error" }, { status: 500 })
    }
}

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
        const { day, mealTime, items } = body

        // Check if menu for this day+meal already exists
        // If yes, update it. If no, create new
        const menu = await Menu.findOneAndUpdate(
            { day, mealTime },
            { day, mealTime, items, updatedAt: new Date() },
            { upsert: true, new: true }
            // upsert: true = create if doesn't exist
        )

        return Response.json(
            { message: "Menu saved!", menu },
            { status: 201 }
        )
    } catch (error) {
        return Response.json({ message: "Error" }, { status: 500 })
    }
}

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
        const { day, mealTime } = body

        await Menu.findOneAndDelete({ day, mealTime })

        return Response.json(
            { message: "Menu deleted!" },
            { status: 200 }
        )
    } catch (error) {
        return Response.json({ message: "Error" }, { status: 500 })
    }
}