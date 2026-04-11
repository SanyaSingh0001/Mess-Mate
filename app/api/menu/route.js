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
    return Response.json({ message: "Error" }, { status: 500 })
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

    const { day, mealTime, itemName } = await request.json()

    if (!itemName?.trim()) {
      return Response.json({ message: "Item name required" }, { status: 400 })
    }

    // Find existing menu for this day+meal
    // If exists, push new item to items array
    // If not exists, create new document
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
    return Response.json({ message: "Error" }, { status: 500 })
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

    const { day, mealTime, itemId } = await request.json()

    // $pull removes item with matching _id from items array
    await Menu.findOneAndUpdate(
      { day, mealTime },
      { $pull: { items: { _id: itemId } } }
    )

    return Response.json({ message: "Item removed!" }, { status: 200 })

  } catch (error) {
    return Response.json({ message: "Error" }, { status: 500 })
  }
}