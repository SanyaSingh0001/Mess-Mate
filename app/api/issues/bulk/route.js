// app/api/issues/bulk/route.js
import connectDB from "@/lib/mongodb"
import Issue from "@/models/Issues"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function PATCH(request) {
    try {
        await connectDB()
        const session = await getServerSession(authOptions)

        // Check if warden
        if (!session || session.user.role !== "warden") {
            return Response.json({ message: "Not authorized" }, { status: 403 })
        }

        const { category } = await request.json()

        // The Magic: updateMany resolves all matching issues in one go
        const result = await Issue.updateMany(
            { category, status: { $ne: "Resolved" } }, 
            { $set: { status: "Resolved" } }
        )

        return Response.json({ 
            message: `Successfully resolved ${result.modifiedCount} ${category} issues.` 
        }, { status: 200 })

    } catch (error) {
        return Response.json({ message: "Server error" }, { status: 500 })
    }
}

export async function DELETE(request) {
    try {
        await connectDB()
        const session = await getServerSession(authOptions)

        if (!session || session.user.role !== "warden") {
            return Response.json({ message: "Not authorized" }, { status: 403 })
        }

        const { category } = await request.json()

        // deleteMany removes all matching issues in one go
        const result = await Issue.deleteMany({ category })

        return Response.json({ 
            message: `Permanently deleted ${result.deletedCount} ${category} issues.` 
        }, { status: 200 })

    } catch (error) {
        return Response.json({ message: "Server error" }, { status: 500 })
    }
}