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
const {id} = await context.params;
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


if(!status){
    return Response.json({
        message: "Status is required"
    }, {status: 400
    })
}

console.log("Received status update for issue", id, "to", status);

        // Find issue by ID and update its status
        const issue = await Issue.findByIdAndUpdate(
            id,
            { status :status },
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
        console.log("PATCH error:", error)
        return Response.json(
            { message: "Error updating" },
            { status: 500 }
        )
    }
}




export async function DELETE(request, context) {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)
    const { id } = await context.params  // ← await params

    if (!session || session.user.role !== "warden") {
      return Response.json({ message: "Not authorized" }, { status: 403 })
    }

    await Issue.findByIdAndDelete(id)
    return Response.json({ message: "Deleted!" }, { status: 200 })

  } catch (error) {
    console.log("DELETE error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}