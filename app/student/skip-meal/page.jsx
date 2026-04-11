"use client"

import { useState, useEffect } from "react"
import toast from "react-hot-toast"

// Meal timings for display
const MEAL_SCHEDULE = {
  Breakfast: { open: "8:00 AM", close: "10:00 AM" },
  Lunch:     { open: "12:30 PM", close: "2:30 PM" },
  Dinner:    { open: "8:00 PM", close: "10:00 PM" }
}

// Helper — which meal slot is currently open
const getCurrentMeal = () => {
  const hour = new Date().getHours()
  if (hour >= 5  && hour < 7)  return "Breakfast"
  if (hour >= 9  && hour < 12) return "Lunch"
  if (hour >= 16 && hour < 24) return "Dinner"
  return null
}

export default function SkipMealPage() {
  const [currentMeal, setCurrentMeal] = useState(null)
  const [alreadySkipped, setAlreadySkipped] = useState(false)
  const [loading, setLoading] = useState(false)
  const [skipCount, setSkipCount] = useState(0)

  // Load current meal + skip status from server
  useEffect(() => {
    const meal = getCurrentMeal()
    setCurrentMeal(meal)

    if (meal) {
      fetch("/api/skip-meal")
        .then(r => r.json())
        .then(data => {
          setSkipCount(data.count)
          setAlreadySkipped(data.alreadySkipped)   // ✅ server decides
        })
        .catch(() => toast.error("Failed to load skip data"))
    }
  }, [])

  const handleSkip = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/skip-meal", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      })

      const data = await response.json()

      if (response.ok) {
        setAlreadySkipped(true)
        setSkipCount(prev => prev + 1)
        toast.success(`Marked as skipping ${currentMeal}!`)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error("Something went wrong")
    }
    setLoading(false)
  }

  return (
    <div className="max-w-md mx-auto p-6 text-center">
      <h1 className="text-2xl font-bold mb-2">Skip Meal</h1>
      <p className="text-gray-500 mb-8">
        Let the mess know if you won't be eating
      </p>

      {/* Show all 3 meal timings */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {Object.entries(MEAL_SCHEDULE).map(([meal, time]) => (
          <div 
            key={meal}
            className={`p-3 rounded-lg border-2 
              ${currentMeal === meal 
                ? "border-blue-500 bg-blue-50" 
                : "border-gray-200"}`}
          >
            <p className="font-medium">{meal}</p>
            <p className="text-xs text-gray-500">{time.open} - {time.close}</p>
            {currentMeal === meal && (
              <span className="text-xs text-blue-600 font-bold">OPEN NOW</span>
            )}
          </div>
        ))}
      </div>

      {/* Main Skip Button */}
      {currentMeal ? (
        <div>
          <p className="text-lg mb-4">
            Current slot: <strong>{currentMeal}</strong>
          </p>
          
          {alreadySkipped ? (
            <div className="bg-green-100 text-green-700 p-4 rounded-lg">
              ✅ You have marked skip for {currentMeal}
            </div>
          ) : (
            <button
              onClick={handleSkip}
              disabled={loading}
              className="w-full bg-red-500 text-white p-4 rounded-lg 
                         font-bold text-lg hover:bg-red-600 
                         disabled:opacity-50"
            >
              {loading ? "Marking..." : `Skip ${currentMeal}`}
            </button>
          )}
          
          <p className="mt-4 text-gray-500 text-sm">
            {skipCount} students skipping {currentMeal} today
          </p>
        </div>
      ) : (
        <div className="bg-gray-100 p-6 rounded-lg">
          <p className="text-gray-600">
            No meal slot open right now.
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Next slot opens based on meal schedule above
          </p>
        </div>
      )}
    </div>
  )
}
