"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const statusColors = {
  "Pending": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "In Progress": "bg-blue-100 text-blue-700 border-blue-200",
  "Resolved": "bg-green-100 text-green-700 border-green-200"
}

export default function WardenIssuesPage() {
  const [issues, setIssues] = useState([])
  const [analytics, setAnalytics] = useState(null) // New state for overview
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("All")

  const fetchIssues = async () => {
    try {
      const res = await fetch("/api/issues")
      const data = await res.json()
      setIssues(data.issues || [])
      setAnalytics(data.analytics || null) // Capture analytics from API
    } catch (error) {
      console.error("Fetch error:", error)
    } finally {
      setLoading(false)
    }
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
      // Refresh issues to update analytics totals simultaneously
      fetchIssues()
    } else {
      toast.error("Failed to update")
    }
  }

  const deleteIssue = async (issueId) => {
    const res = await fetch(`/api/issues/${issueId}`, {
      method: "DELETE"
    })

    if (res.ok) {
      toast.success("Issue removed!")
      fetchIssues()
    } else {
      toast.error("Failed to delete")
    }
  }

  const filtered = filter === "All"
    ? issues
    : issues.filter(i => i.status === filter)

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    )
  }

  // Inside WardenIssuesPage.js

  const handleBulkAction = async (categoryName, actionType) => {
    // categoryName here will be "Food" or "Hygiene"
    const confirmLabel = actionType === "PATCH" ? "resolve all" : "delete all";
    if (!confirm(`Are you sure you want to ${confirmLabel} all ${categoryName} issues?`)) return;

    try {
      const res = await fetch("/api/issues/bulk", {
        method: actionType,
        headers: { "Content-Type": "application/json" },
        // We send the category name to the server
        body: JSON.stringify({ category: categoryName })
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message);
        // This single call will refresh the whole list
        fetchIssues();
      } else {
        toast.error(data.message || "Bulk action failed");
      }
    } catch (error) {
      toast.error("Error connecting to server");
    }
  };

  // ... inside your return () section, update the Distribution list:



  return (
    <div className="pb-10">
      {/* --- OVERVIEW ANALYTICS SECTION --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {/* Highlight Card: Most Raised Issue */}
        <div className="bg-emerald-950 rounded-[2rem] p-6 text-white shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl italic font-black group-hover:scale-110 transition-transform select-none">!</div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-2">Trend Analysis</p>
          <h3 className="text-lg font-bold">Top Complaint</h3>
          <p className="text-3xl font-black mt-3 text-emerald-400">
            {analytics?.topCategory || "None"}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <p className="text-xs text-emerald-100/50 font-medium">
              {analytics?.topCount || 0} students reported this
            </p>
          </div>
        </div>

        {/* Total Overview Card */}
        <div className="bg-white border-2 border-emerald-50 rounded-[2rem] p-6 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 mb-2">System Load</p>
          <h3 className="text-lg font-bold text-emerald-950">Active Issues</h3>
          <p className="text-5xl font-black mt-2 text-emerald-950">{analytics?.total || 0}</p>
          <p className="text-[10px] font-bold text-emerald-800/40 uppercase mt-4 tracking-widest">Across all categories</p>
        </div>

        {/* Mini breakdown list */}

        <div className="bg-emerald-50/50 border border-emerald-100 rounded-[2rem] p-6 flex flex-col justify-center">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-800/40 mb-3">Resolve by Category</p>
          <div className="space-y-4">
            {analytics?.breakdown?.map((item) => (
              <div key={item._id} className="flex flex-col gap-2 border-b border-emerald-100 pb-3 last:border-0">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-emerald-900">{item._id}</span>
                  <span className="font-black text-emerald-600 text-sm">{item.count}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleBulkAction(item._id, "PATCH")}
                    className="flex-1 text-[10px] font-black uppercase bg-emerald-600 text-white py-2 rounded-xl active:scale-95 transition-all shadow-md shadow-emerald-200"
                  >
                    Resolve All
                  </button>
                  <button
                    onClick={() => handleBulkAction(item._id, "DELETE")}
                    className="flex-1 text-[10px] font-black uppercase bg-red-100 text-red-600 py-2 rounded-xl active:scale-95 transition-all"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-emerald-950 tracking-tight">Manage Issues</h1>
          <p className="text-emerald-800/50 text-xs font-medium uppercase tracking-widest mt-1">
            Real-time Monitoring
          </p>
        </div>
        <div className="flex gap-2">
          {["All", "Pending", "In Progress", "Resolved"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all
                          ${filter === f
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200"
                  : "bg-white border border-emerald-100 text-emerald-800/40 hover:bg-emerald-50"
                }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-emerald-100 rounded-[2.5rem] py-20 text-center">
          <p className="text-5xl mb-4">✨</p>
          <p className="text-emerald-950 font-bold">All clear!</p>
          <p className="text-emerald-800/40 text-sm">No {filter !== "All" ? filter.toLowerCase() : ""} issues to display.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((issue) => (
            <div key={issue._id}
              className="bg-white border-2 border-emerald-50 rounded-[2rem] p-6 transition-all hover:shadow-xl hover:shadow-emerald-900/5 group">

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-lg">
                    {issue.category === "Food" ? "🍱" : "🛠️"}
                  </div>
                  <div>
                    <p className="font-black text-emerald-950 tracking-tight">{issue.studentName}</p>
                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em]">{issue.category}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border-2 ${statusColors[issue.status]}`}>
                  {issue.status}
                </span>
              </div>

              {issue.category === "Food" && issue.foodDetails?.day && (
                <div className="bg-orange-50/50 rounded-xl p-3 mb-4 flex gap-4 text-[10px] font-black text-orange-700 uppercase tracking-widest">
                  <span>📅 {issue.foodDetails.day}</span>
                  <span>⏰ {issue.foodDetails.mealTime}</span>
                  <span>⚠️ {issue.foodDetails.foodIssueType}</span>
                </div>
              )}

              <p className="text-emerald-800/70 text-sm font-medium leading-relaxed mb-6 italic">
                "{issue.description}"
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-emerald-50">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-emerald-800/30 uppercase tracking-widest">Action:</span>
                  <select
                    value={issue.status}
                    onChange={(e) => updateStatus(issue._id, e.target.value)}
                    className="text-xs font-bold bg-emerald-50 border-none rounded-lg px-3 py-2 outline-none text-emerald-900 cursor-pointer focus:ring-2 focus:ring-emerald-200"
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black text-emerald-800/20">
                    {new Date(issue.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric", month: "short"
                    })}
                  </span>
                  {issue.status === "Resolved" && (
                    <button
                      onClick={() => deleteIssue(issue._id)}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}