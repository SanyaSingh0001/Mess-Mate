import connectDB from "@/lib/mongodb";
import Issue from "@/models/Issues";
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route";




//Post a new issue
export async function POST(request) {
    try {
        await connectDB()

        //Get logged in user's session
        const session = await getServerSession(authOptions)
        if (!session) {
            return Response.json(
                { message: "Not logged in" },
                { status: 401 }
            )
        }

        //Get data sent from the form

        const body = await request.json()
        // Create new issue in database
        const issue = await Issue.create({
            studentId: session.user.id,
            studentName: session.user.name,

            category: body.category,
            foodDetails: body.foodDetails,  // will be empty if not food issue
            description: body.description,
            status: "Pending"
        })

        return Response.json(
            { message: "Issue submitted!", issue },
            { status: 201 }
        )

    } catch (error) {
        return Response.json(
            { message: "Something went wrong", error },
            { status: 500 }
        )
    }
}

// GET → fetch issues (student sees their own, admin sees all)
export async function GET(request) {
    try {
        await connectDB()
        const session = await getServerSession(authOptions)

        if (!session) {
            return Response.json({ message: "Not logged in" }, { status: 401 })
        }

        let issues

        if (session.user.role === "student") {
            // Student only sees their own issues
            issues = await Issue.find({ studentId: session.user.id })
                .sort({ createdAt: -1 })  // newest first
        } else {
            // Warden/mess incharge sees all issues
            issues = await Issue.find({})
                .sort({ createdAt: -1 })
        }

        return Response.json({ issues }, { status: 200 })

    } catch (error) {
        return Response.json({ message: "Error fetching" }, { status: 500 })
    }
}