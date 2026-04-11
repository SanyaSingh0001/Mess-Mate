// PATCH = update status
// DELETE = remove issue (warden only)

import connectDB from "@/lib/mongodb"
import Issue from "@/models/Issues"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function PATCH(request, { params }) {
    try {
        await connectDB()
        const session = await getServerSession(authOptions)

        if (!session || session.user.role === "student") {
            return Response.json({ message: "Not authorized" }, { status: 403 })
        }

        const { status } = await request.json()

        const issue = await Issue.findByIdAndUpdate(
            params.id,
            { status },
            { new: true }
        )

        if (!issue) {
            return Response.json({ message: "Issue not found" }, { status: 404 })
        }

        return Response.json({ message: "Updated!", issue }, { status: 200 })

    } catch (error) {
        return Response.json({ message: "Error" }, { status: 500 })
    }
}

export async function DELETE(request, { params }) {
    try {
        await connectDB()
        const session = await getServerSession(authOptions)

        // Only warden can delete issues
        if (!session || session.user.role !== "warden") {
            return Response.json({ message: "Not authorized" }, { status: 403 })
        }

        await Issue.findByIdAndDelete(params.id)

        return Response.json({ message: "Issue deleted!" }, { status: 200 })

    } catch (error) {
        return Response.json({ message: "Error" }, { status: 500 })
    }
}