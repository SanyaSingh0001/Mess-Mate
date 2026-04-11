// This page fetches and shows all issues submitted by THIS student
// Student can track status of each complaint

"use client"

import { useEffect, useState } from "react"

const statusColors = {
  "Pending":     "bg-yellow-100 text-yellow-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Resolved":    "bg-green-100 text-green-700"
}

export default function MyIssuesPage() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch issues when page loads
    fetch("/api/issues")
      .then(res => res.json())
      .then(data => {
        setIssues(data.issues || [])
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Loading your issues...</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">My Issues</h1>
      <p className="text-gray-500 text-sm mb-6">
        Track status of your submitted complaints
      </p>

      {issues.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p>No issues submitted yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {issues.map((issue) => (
            <div
              key={issue._id}
              className="bg-white border-2 border-gray-100 
                         rounded-2xl p-4"
            >
              {/* Top row: category + status badge */}
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-800">
                  {issue.category}
                </span>
                <span className={`text-xs font-medium px-2 py-1 
                                  rounded-full ${statusColors[issue.status]}`}>
                  {issue.status}
                </span>
              </div>

              {/* Food details if food issue */}
              {issue.category === "Food" && issue.foodDetails?.day && (
                <p className="text-xs text-orange-600 mb-1">
                  {issue.foodDetails.day} • {issue.foodDetails.mealTime} • {issue.foodDetails.foodIssueType}
                </p>
              )}

              {/* Description */}
              <p className="text-gray-600 text-sm">{issue.description}</p>

              {/* Date */}
              <p className="text-xs text-gray-400 mt-2">
                {new Date(issue.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}