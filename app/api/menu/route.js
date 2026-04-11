import connectDB from "@/lib/mongodb"
import Menu from "@/models/Menu"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

// GET = anyone can fetch menu
export async function GET() {
  try {
    await connectDB()
    const menu = await Menu.find({})
    return Response.json({ menu }, { status: 200 })
  } catch (error) {
    console.log("Menu GET error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}

// POST = add single item to a day+meal
export async function POST(request) {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)

    if (!session || session.user.role === "student") {
      return Response.json({ message: "Not authorized" }, { status: 403 })
    }

    const body = await request.json()
    const { day, mealTime, itemName } = body

    console.log("Adding menu item:", { day, mealTime, itemName })

    if (!day || !mealTime || !itemName?.trim()) {
      return Response.json(
        { message: "day, mealTime and itemName all required" },
        { status: 400 }
      )
    }

    let menu = await Menu.findOne({ day, mealTime })

    if (menu) {
      menu.items.push({ name: itemName.trim() })
      menu.updatedAt = new Date()
      await menu.save()
    } else {
      menu = await Menu.create({
        day,
        mealTime,
        items: [{ name: itemName.trim() }]
      })
    }

    return Response.json({ message: "Item added!", menu }, { status: 201 })

  } catch (error) {
    console.log("Menu POST error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}

// DELETE = remove single item by itemId from a day+meal
export async function DELETE(request) {
  try {
    await connectDB()
    const session = await getServerSession(authOptions)

    if (!session || session.user.role === "student") {
      return Response.json({ message: "Not authorized" }, { status: 403 })
    }

    const body = await request.json()
    const { day, mealTime, itemId } = body

    console.log("Deleting item:", { day, mealTime, itemId })

    await Menu.findOneAndUpdate(
      { day, mealTime },
      { $pull: { items: { _id: itemId } } }
    )

    return Response.json({ message: "Item removed!" }, { status: 200 })

  } catch (error) {
    console.log("Menu DELETE error:", error)
    return Response.json({ message: error.message }, { status: 500 })
  }
}