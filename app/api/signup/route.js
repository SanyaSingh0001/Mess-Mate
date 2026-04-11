import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import bcrypt from "bcryptjs"

export async function POST(req) {
    try {
        await connectDB()
        const body = await req.json()
        const { name, email, password, role } = body

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return new Response(JSON.stringify({ message: "User already exists" }), { status: 400 })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({ name, email, password: hashedPassword, role })
        await newUser.save()

        return new Response(JSON.stringify({ message: "User created successfully" }), { status: 201 })
    } catch (error) {
        console.error(error)
        return new Response(JSON.stringify({ message: "Internal Server Error" }), { status: 500 })
    }
}