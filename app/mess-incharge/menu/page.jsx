// Mess incharge can VIEW menu and ADD items
// No delete option (only warden can delete)

"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const days = ["Monday","Tuesday","Wednesday",
              "Thursday","Friday","Saturday","Sunday"]
const meals = ["Breakfast", "Lunch", "Dinner"]

export default function MessMenuPage() {
  const [menuData, setMenuData] = useState([])
  const [selectedDay, setSelectedDay] = useState("Monday")
  const [selectedMeal, setSelectedMeal] = useState("Breakfast")
  const [newItem, setNewItem] = useState("")
  const [loading, setLoading] = useState(false)

  const fetchMenu = async () => {
    const res = await fetch("/api/menu")
    const data = await res.json()
    setMenuData(data.menu || [])
  }

  useEffect(() => { fetchMenu() }, [])

  const currentMenu = menuData.find(
    m => m.day === selectedDay && m.mealTime === selectedMeal
  )

  const handleAddItem = async () => {
    if (!newItem.trim()) {
      toast.error("Enter an item name")
      return
    }

    setLoading(true)

    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        day: selectedDay,
        mealTime: selectedMeal,
        itemName: newItem.trim()
      })
    })

    if (res.ok) {
      toast.success(`${newItem} added!`)
      setNewItem("")
      fetchMenu()
    } else {
      toast.error("Failed to add")
    }

    setLoading(false)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Weekly Menu</h1>
      <p className="text-gray-500 text-sm mb-6">
        View and add menu items
      </p>

      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-3 py-2 rounded-xl text-sm font-medium
                        whitespace-nowrap
                        ${selectedDay === day
                          ? "bg-green-600 text-white"
                          : "bg-white border border-gray-200 text-gray-600"
                        }`}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Meal selector */}
      <div className="flex gap-2 mb-5">
        {meals.map(meal => (
          <button
            key={meal}
            onClick={() => setSelectedMeal(meal)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium
                        ${selectedMeal === meal
                          ? "bg-green-600 text-white"
                          : "bg-white border border-gray-200 text-gray-600"
                        }`}
          >
            {meal}
          </button>
        ))}
      </div>

      {/* Current items */}
      <div className="bg-white border-2 border-gray-100 rounded-2xl p-4 mb-4">
        <p className="font-semibold text-gray-700 mb-3">
          {selectedDay} — {selectedMeal}
          <span className="text-gray-400 font-normal ml-2 text-sm">
            ({currentMenu?.items?.length || 0} items)
          </span>
        </p>

       {currentMenu?.items?.length > 0 ? (
  <div className="flex flex-wrap gap-2">
    {currentMenu?.items?.map((item, i) => (
      <span key={item._id || i}
        className="bg-green-50 border border-green-200
                   text-green-700 text-sm px-3 py-1 rounded-full">
        {/* Same fix — handles both string and object */}
        {typeof item === "string" ? item : item.name}
      </span>
    ))}
  </div>
) : (
  <p className="text-gray-400 text-sm text-center py-4">
    No items yet
  </p>
)}
      </div>

      {/* Add item */}
      <div className="flex gap-2">
        <input
          placeholder="Add item eg. Dal Chawal"
          className="flex-1 border-2 border-gray-200 rounded-xl p-3
                     outline-none focus:border-green-400 text-sm"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
        />
        <button
          onClick={handleAddItem}
          disabled={loading}
          className="bg-green-600 text-white px-5 rounded-xl
                     font-medium hover:bg-green-700 disabled:opacity-50"
        >
          Add
        </button>
      </div>
    </div>
  )
}