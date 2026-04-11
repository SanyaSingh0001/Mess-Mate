// Warden sees ALL student issues here
// Can update status in real time
// Uses polling every 10 seconds to stay updated

"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const statusOptions = ["Pending", "In Progress", "Resolved"]

const statusColors = {
  "Pending":     "bg-yellow-100 text-yellow-700 border-yellow-200",
  "In Progress": "bg-blue-100 text-blue-700 border-blue-200",
  "Resolved":    "bg-green-100 text-green-700 border-green-200"
}

export default function WardenIssuesPage() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("All")

  const fetchIssues = async () => {
    const res = await fetch("/api/issues")
    const data = await res.json()
    setIssues(data.issues || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchIssues()

    // Poll every 10 seconds for real time updates
    // This means if mess incharge updates something
    // warden sees it within 10 seconds automatically
    const interval = setInterval(fetchIssues, 10000)
    return () => clearInterval(interval)  // cleanup on unmount
  }, [])

  const updateStatus = async (issueId, newStatus) => {
    try {
      const res = await fetch(`/api/issues/${issueId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      })

      if (res.ok) {
        toast.success("Status updated!")
        // Update locally so UI changes immediately
        // without waiting for next poll
        setIssues(prev =>
          prev.map(issue =>
            issue._id === issueId
              ? { ...issue, status: newStatus }
              : issue
          )
        )
      }
    } catch (error) {
      toast.error("Failed to update")
    }
  }

  const filtered = filter === "All"
    ? issues
    : issues.filter(i => i.status === filter)

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Loading issues...</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        Student Issues
      </h1>
      <p className="text-gray-500 text-sm mb-4">
        {issues.length} total complaints
      </p>

      {/* Filter buttons */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {["All", "Pending", "In Progress", "Resolved"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium
                        whitespace-nowrap transition-colors
                        ${filter === f
                          ? "bg-blue-600 text-white"
                          : "bg-white border border-gray-200 text-gray-600"
                        }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p>No issues found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((issue) => (
            <div
              key={issue._id}
              className="bg-white border-2 border-gray-100 rounded-2xl p-4"
            >
              {/* Student info */}
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-gray-800">
                    {issue.studentName}
                  </p>
                  <p className="text-xs text-gray-400">
                    Room {issue.roomNumber} • {issue.category}
                  </p>
                </div>
                <span className={`text-xs font-medium px-2 py-1
                                  rounded-full border
                                  ${statusColors[issue.status]}`}>
                  {issue.status}
                </span>
              </div>

              {/* Food details */}
              {issue.category === "Food" && issue.foodDetails?.day && (
                <p className="text-xs text-orange-600 mb-2">
                  {issue.foodDetails.day} • {issue.foodDetails.mealTime} • {issue.foodDetails.foodIssueType}
                </p>
              )}

              {/* Description */}
              <p className="text-gray-600 text-sm mb-3">
                {issue.description}
              </p>

              {/* Status update dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Update status:</span>
                <select
                  value={issue.status}
                  onChange={(e) => updateStatus(issue._id, e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg
                             px-2 py-1 outline-none focus:border-blue-400"
                >
                  {statusOptions.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <p className="text-xs text-gray-400 mt-2">
                {new Date(issue.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric", month: "short", year: "numeric"
                })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}