// This is the most important page for mess incharge
// Shows how many students skipping each meal TODAY
// Also shows breakdown by meal
// Polls every 30 seconds so data stays fresh

"use client"

import { useEffect, useState } from "react"

const MEAL_TIMES = {
  Breakfast: "7:00 AM – 9:00 AM",
  Lunch:     "12:00 PM – 2:00 PM",
  Dinner:    "7:00 PM – 9:00 PM"
}

// Hardcode total students
// Later warden can set this from settings
const TOTAL_STUDENTS = 300

export default function SkipDataPage() {
  const [skipData, setSkipData] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    const res = await fetch("/api/skip-meal")
    const data = await res.json()
    setSkipData(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Loading skip data...</p>
      </div>
    )
  }

  const todaySkips = skipData?.todayAllSkips || []

  // Build a map: { Breakfast: 12, Lunch: 45, Dinner: 0 }
  const skipMap = {}
  todaySkips.forEach(s => {
    skipMap[s._id] = s.count
  })

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        Skip Meal Data
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        Today's meal attendance — updates every 30s
      </p>

      {/* Current active meal highlight */}
      {skipData?.currentMeal ? (
        <div className="bg-orange-500 text-white rounded-2xl p-5 mb-6">
          <p className="text-orange-100 text-sm">Currently Active Slot</p>
          <p className="text-3xl font-bold mt-1">{skipData.currentMeal}</p>
          <div className="flex gap-6 mt-3">
            <div>
              <p className="text-orange-100 text-xs">Skipping</p>
              <p className="text-2xl font-bold">{skipData.count}</p>
            </div>
            <div>
              <p className="text-orange-100 text-xs">Eating</p>
              <p className="text-2xl font-bold">
                {TOTAL_STUDENTS - skipData.count}
              </p>
            </div>
            <div>
              <p className="text-orange-100 text-xs">Total</p>
              <p className="text-2xl font-bold">{TOTAL_STUDENTS}</p>
            </div>
          </div>
          <p className="text-orange-200 text-xs mt-3">
            ⚠️ Prepare food for approximately{" "}
            <strong className="text-white">
              {TOTAL_STUDENTS - skipData.count} students
            </strong>
          </p>
        </div>
      ) : (
        <div className="bg-gray-100 rounded-2xl p-4 mb-6 text-center">
          <p className="text-gray-500">No active meal slot right now</p>
        </div>
      )}

      {/* All 3 meals today */}
      <h2 className="font-semibold text-gray-700 mb-3">Today's Summary</h2>
      <div className="space-y-3">
        {["Breakfast", "Lunch", "Dinner"].map((meal) => {
          const skipping = skipMap[meal] || 0
          const eating = TOTAL_STUDENTS - skipping
          const percent = Math.round((skipping / TOTAL_STUDENTS) * 100)

          return (
            <div key={meal}
              className="bg-white border-2 border-gray-100 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-gray-800">{meal}</p>
                  <p className="text-xs text-gray-400">{MEAL_TIMES[meal]}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-orange-600">
                    {skipping} skipping
                  </p>
                  <p className="text-sm text-green-600">{eating} eating</p>
                </div>
              </div>

              {/* Progress bar showing skip percentage */}
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="bg-orange-400 h-2 rounded-full transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {percent}% students skipping
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}