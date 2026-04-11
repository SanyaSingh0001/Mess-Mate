"use client"

import { useEffect, useState } from "react"

const days = ["Monday","Tuesday","Wednesday",
              "Thursday","Friday","Saturday","Sunday"]
const meals = ["Breakfast", "Lunch", "Dinner"]

export default function MenuPage() {
  const [selectedDay, setSelectedDay] = useState("Monday")
  const [selectedMeal, setSelectedMeal] = useState("Breakfast")
  const [menuData, setMenuData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/menu")
      .then(res => res.json())
      .then(data => {
        setMenuData(data.menu || [])
        setLoading(false)
      })
  }, [])

  const filtered = menuData.find(
    m => m.day === selectedDay && m.mealTime === selectedMeal
  )

  // This safely gets item name whether it's a string or object
  // Handles both old data {string} and new data {name, _id}
  const getItemName = (item) => {
    if (typeof item === "string") return item
    if (typeof item === "object" && item.name) return item.name
    return ""
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Weekly Menu</h1>
      <p className="text-gray-500 text-sm mb-6">See what's being served</p>

      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-3 py-2 rounded-xl text-sm font-medium
                        whitespace-nowrap transition-colors
                        ${selectedDay === day
                          ? "bg-orange-500 text-white"
                          : "bg-white text-gray-600 border border-gray-200"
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
                          ? "bg-orange-500 text-white"
                          : "bg-white text-gray-600 border border-gray-200"
                        }`}
          >
            {meal}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-gray-400 py-10">Loading menu...</p>
      ) : filtered && filtered.items?.length > 0 ? (
        <div className="bg-white border-2 border-orange-100 rounded-2xl p-5">
          <h3 className="font-semibold text-orange-600 mb-3">
            {selectedDay} — {selectedMeal}
          </h3>
          <div className="space-y-2">
            {filtered.items.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-700">
                <span className="text-orange-400">•</span>
                {/* getItemName handles both string and object */}
                <span>{getItemName(item)}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🍽️</p>
          <p>No menu added for {selectedDay} {selectedMeal} yet</p>
        </div>
      )}
    </div>
  )
}