// This handles updating a SINGLE issue by its ID
// [id] in folder name = dynamic route
// whatever ID comes in URL, Next.js puts it in params.id

import connectDB from "@/lib/mongodb"
import Issue from "@/models/Issues"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function PATCH(request, { params }) {
    try {
        await connectDB()
        const session = await getServerSession(authOptions)

        if (!session) {
            return Response.json(
                { message: "Not logged in" },
                { status: 401 }
            )
        }

        // Only warden and mess_incharge can update status
        if (session.user.role === "student") {
            return Response.json(
                { message: "Not authorized" },
                { status: 403 }
            )
        }

        const body = await request.json()
        const { status } = body

        // Find issue by ID and update its status
        const issue = await Issue.findByIdAndUpdate(
            params.id,
            { status },
            { new: true }  // returns updated document
        )

        if (!issue) {
            return Response.json(
                { message: "Issue not found" },
                { status: 404 }
            )
        }

        return Response.json(
            { message: "Status updated!", issue },
            { status: 200 }
        )

    } catch (error) {
        return Response.json(
            { message: "Error updating" },
            { status: 500 }
        )
    }
}