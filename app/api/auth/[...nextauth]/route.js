import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import bcrypt from "bcryptjs"

const authOptions = {
    providers: [
        CredentialsProvider({
            // This is the login form handler
            name: "credentials",

            async authorize(credentials) {
                // credentials.email and credentials.password 
                // come from your login form

                await connectDB()

                // Find user in database
                const user = await User.findOne({ email: credentials.email })

                if (!user) {
                    throw new Error("No user found")
                }

                // Check if password matches
                const passwordMatch = await bcrypt.compare(
                    credentials.password,
                    user.password
                )

                if (!passwordMatch) {
                    throw new Error("Wrong password")
                }

                // Return user info — this gets stored in session
                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role      // IMPORTANT — role goes into session
                }
            }
        })
    ],

    callbacks: {
        // jwt callback runs when token is created
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role    // add role to token
                token.id = user.id
            }
            return token
        },

        // session callback runs when session is checked
        async session({ session, token }) {
            if (token) {
                session.user.role = token.role   // add role to session
                session.user.id = token.id
            }
            return session
        }
    },

    pages: {
        signIn: "/login"    // redirect to your custom login page
    },

    session: {
        strategy: "jwt"     // store session in token, not database
    },

    secret: process.env.NEXTAUTH_SECRET
}

const handler = NextAuth(authOptions)

// Next.js App Router needs both GET and POST exported
export { handler as GET, handler as POST, authOptions }