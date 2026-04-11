// Mess incharge sees all issues
// Can update status (In Progress / Resolved)
// Polls every 10 seconds

"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const statusColors = {
  "Pending":     "bg-yellow-100 text-yellow-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Resolved":    "bg-green-100 text-green-700"
}

export default function MessIssuesPage() {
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
    const interval = setInterval(fetchIssues, 10000)
    return () => clearInterval(interval)
  }, [])

  const updateStatus = async (issueId, newStatus) => {
    const res = await fetch(`/api/issues/${issueId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    })

    if (res.ok) {
      toast.success("Status updated!")
      setIssues(prev =>
        prev.map(i => i._id === issueId ? { ...i, status: newStatus } : i)
      )
    } else {
      toast.error("Failed to update")
    }
  }

  const filtered = filter === "All"
    ? issues
    : issues.filter(i => i.status === filter)

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        Student Issues
      </h1>
      <p className="text-gray-500 text-sm mb-4">
        {issues.length} total • auto-updates every 10s
      </p>

      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {["All", "Pending", "In Progress", "Resolved"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium
                        whitespace-nowrap
                        ${filter === f
                          ? "bg-green-600 text-white"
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
            <div key={issue._id}
              className="bg-white border-2 border-gray-100 rounded-2xl p-4">

              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold text-gray-800">
                    {issue.studentName}
                  </p>
                  <p className="text-xs text-gray-400">
                    {issue.category}
                  </p>
                </div>
                <span className={`text-xs font-medium px-2 py-1
                                  rounded-full ${statusColors[issue.status]}`}>
                  {issue.status}
                </span>
              </div>

              {issue.category === "Food" && issue.foodDetails?.day && (
                <p className="text-xs text-orange-600 mb-2">
                  {issue.foodDetails.day} • {issue.foodDetails.mealTime} • {issue.foodDetails.foodIssueType}
                </p>
              )}

              <p className="text-gray-600 text-sm mb-3">
                {issue.description}
              </p>

              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Update:</span>
                <select
                  value={issue.status}
                  onChange={(e) => updateStatus(issue._id, e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg
                             px-2 py-1 outline-none"
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}