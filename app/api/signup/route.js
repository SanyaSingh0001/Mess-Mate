import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import bcrypt from "bcryptjs"

// app/api/register/route.js
export async function POST(req) {
    try {
        await connectDB();
        const { name, email, password, role } = await req.json();

        // 1. Regex for standard email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return new Response(JSON.stringify({ message: "Invalid email format" }), { status: 400 });
        }

        // 2. OPTIONAL: Restrict to University Domain (e.g., NIT Patna)
        if (!email.endsWith("@nitp.ac.in")) {
            return new Response(JSON.stringify({
                message: "Please use your official university email (@nitp.ac.in)"
            }), { status: 400 });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return new Response(JSON.stringify({ message: "User already exists" }), { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword, role });
        await newUser.save();

        return new Response(JSON.stringify({ message: "User created successfully" }), { status: 201 });
    } catch (error) {
        return new Response(JSON.stringify({ message: "Internal Server Error" }), { status: 500 });
    }
}