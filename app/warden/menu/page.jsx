"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const days = ["Monday","Tuesday","Wednesday",
              "Thursday","Friday","Saturday","Sunday"]
const meals = ["Breakfast", "Lunch", "Dinner"]

export default function WardenMenuPage() {
  const [menuData, setMenuData] = useState([])
  const [selectedDay, setSelectedDay] = useState("Monday")
  const [selectedMeal, setSelectedMeal] = useState("Breakfast")
  const [itemsInput, setItemsInput] = useState("")
  const [loading, setLoading] = useState(false)

  const fetchMenu = async () => {
    const res = await fetch("/api/menu")
    const data = await res.json()
    setMenuData(data.menu || [])
  }

  useEffect(() => { fetchMenu() }, [])

  // Find menu for currently selected day+meal
  const currentMenu = menuData.find(
    m => m.day === selectedDay && m.mealTime === selectedMeal
  )

  const handleSave = async () => {
    if (!itemsInput.trim()) {
      toast.error("Please enter menu items")
      return
    }

    setLoading(true)

    // Split by comma to get array of items
    // "Poha, Chai, Banana" → ["Poha", "Chai", "Banana"]
    const items = itemsInput.split(",")
                            .map(i => i.trim())
                            .filter(i => i !== "")

    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        day: selectedDay,
        mealTime: selectedMeal,
        items
      })
    })

    if (res.ok) {
      toast.success("Menu saved!")
      setItemsInput("")
      fetchMenu()
    } else {
      toast.error("Failed to save")
    }

    setLoading(false)
  }

  const handleDelete = async () => {
    const res = await fetch("/api/menu", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        day: selectedDay,
        mealTime: selectedMeal
      })
    })

    if (res.ok) {
      toast.success("Menu deleted!")
      fetchMenu()
    } else {
      toast.error("Failed to delete")
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Manage Menu</h1>
      <p className="text-gray-500 text-sm mb-6">
        Add or update weekly mess menu
      </p>

      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-3 py-2 rounded-xl text-sm font-medium
                        whitespace-nowrap transition-colors
                        ${selectedDay === day
                          ? "bg-blue-600 text-white"
                          : "bg-white border border-gray-200 text-gray-600"
                        }`}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Meal selector */}
      <div className="flex gap-2 mb-6">
        {meals.map(meal => (
          <button
            key={meal}
            onClick={() => setSelectedMeal(meal)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium
                        transition-colors
                        ${selectedMeal === meal
                          ? "bg-blue-600 text-white"
                          : "bg-white border border-gray-200 text-gray-600"
                        }`}
          >
            {meal}
          </button>
        ))}
      </div>

      {/* Current menu display */}
      {currentMenu ? (
        <div className="bg-green-50 border-2 border-green-200
                        rounded-2xl p-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="font-semibold text-green-800">
              Current Menu
            </p>
            <button
              onClick={handleDelete}
              className="text-xs text-red-500 border border-red-200
                         px-2 py-1 rounded-lg hover:bg-red-50"
            >
              Delete
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {currentMenu.items.map((item, i) => (
              <span key={i}
                className="bg-white border border-green-200
                           text-green-700 text-sm px-3 py-1 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 border-2 border-dashed border-gray-200
                        rounded-2xl p-4 mb-4 text-center text-gray-400">
          No menu set for {selectedDay} {selectedMeal}
        </div>
      )}

      {/* Add menu input */}
      <div className="bg-white border-2 border-gray-100 rounded-2xl p-4">
        <p className="font-medium text-gray-700 mb-2">
          {currentMenu ? "Update Menu" : "Add Menu"}
        </p>
        <p className="text-xs text-gray-400 mb-3">
          Enter items separated by commas
        </p>
        <textarea
          className="w-full border-2 border-gray-200 rounded-xl p-3
                     outline-none focus:border-blue-400 text-sm h-24"
          placeholder="eg. Poha, Chai, Banana, Boiled Eggs"
          value={itemsInput}
          onChange={(e) => setItemsInput(e.target.value)}
        />
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-xl
                     font-medium mt-3 hover:bg-blue-700
                     disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Menu"}
        </button>
      </div>
    </div>
  )
}