"use client"

import { useState } from "react"
import toast from "react-hot-toast"

export default function IssuesPage() {
  const [category, setCategory] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    category: "",
    description: "",
    foodDetails: {
      day: "",
      mealTime: "",
      foodIssueType: ""
    }
  })

 const handleSubmit = async () => {
  // Basic validation
  if (!formData.category) {
    toast.error("Please select a category")
    return
  }
  if (!formData.description.trim()) {
    toast.error("Please describe your issue")
    return
  }
  if (formData.category === "Food") {
    if (!formData.foodDetails.day || 
        !formData.foodDetails.mealTime || 
        !formData.foodDetails.foodIssueType) {
      toast.error("Please fill all food issue details")
      return
    }
  }

  setLoading(true)

  try {
    // Build payload dynamically
    const payload = {
      category: formData.category,
      description: formData.description
    }

    if (formData.category === "Food") {
      payload.foodDetails = formData.foodDetails
    }

    const response = await fetch("/api/issues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })

    const data = await response.json()
    console.log("Issue submit response:", data)

    if (response.ok) {
      toast.success("Issue submitted successfully!")
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          category: "",
          description: "",
          foodDetails: { day: "", mealTime: "", foodIssueType: "" }
        })
        setCategory("")
      }, 2000)
    } else {
      toast.error(data.message || "Something went wrong")
    }
  } catch (error) {
    console.log("Submit error:", error)
    toast.error("Network error — check console")
  }

  setLoading(false)
}


  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="text-5xl mb-4">✅</p>
        <p className="text-xl font-bold text-green-600">Issue Submitted!</p>
        <p className="text-gray-500 text-sm mt-2">
          Warden will review your complaint
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Report Issue</h1>
      <p className="text-gray-500 text-sm mb-6">
        Raise a complaint to the warden
      </p>

      <div className="space-y-4">

        {/* Room Number */}
       {/* <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Room Number
          </label>
          <input
            placeholder="eg. A-101"
            className="w-full border-2 border-gray-200 p-3 rounded-xl
                       outline-none focus:border-orange-400"
            value={formData.roomNumber}
            onChange={(e) =>
              setFormData({ ...formData, roomNumber: e.target.value })}
          />
        </div>
*/}
        {/* Category */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Issue Category
          </label>
          <select
            className="w-full border-2 border-gray-200 p-3 rounded-xl
                       outline-none focus:border-orange-400 bg-white"
            value={formData.category}
            onChange={(e) => {
              setCategory(e.target.value)
              setFormData({ ...formData, category: e.target.value })
            }}
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Hygiene">Hygiene</option>
            <option value="Staff">Staff</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Food Details */}
        {category === "Food" && (
          <div className="bg-orange-50 border-2 border-orange-100
                          p-4 rounded-2xl space-y-3">
            <p className="font-medium text-orange-700">Food Issue Details</p>

            <select
              className="w-full border-2 border-orange-200 p-3 rounded-xl
                         outline-none focus:border-orange-400 bg-white"
              value={formData.foodDetails.day}
              onChange={(e) => setFormData({
                ...formData,
                foodDetails: { ...formData.foodDetails, day: e.target.value }
              })}
            >
              <option value="">Which Day?</option>
              {["Monday","Tuesday","Wednesday","Thursday",
                "Friday","Saturday","Sunday"].map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>

            <select
              className="w-full border-2 border-orange-200 p-3 rounded-xl
                         outline-none focus:border-orange-400 bg-white"
              value={formData.foodDetails.mealTime}
              onChange={(e) => setFormData({
                ...formData,
                foodDetails: { ...formData.foodDetails, mealTime: e.target.value }
              })}
            >
              <option value="">Which Meal?</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
            </select>

            <select
              className="w-full border-2 border-orange-200 p-3 rounded-xl
                         outline-none focus:border-orange-400 bg-white"
              value={formData.foodDetails.foodIssueType}
              onChange={(e) => setFormData({
                ...formData,
                foodDetails: { ...formData.foodDetails, foodIssueType: e.target.value }
              })}
            >
              <option value="">Type of Issue?</option>
              <option value="Poor Quality">Poor Quality</option>
              <option value="Less Quantity">Less Quantity</option>
              <option value="Not Hygienic">Not Hygienic</option>
              <option value="Wrong Item Served">Wrong Item Served</option>
              <option value="Other">Other</option>
            </select>
          </div>
        )}

        {/* Description */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Description
          </label>
          <textarea
            className="w-full border-2 border-gray-200 p-3 rounded-xl
                       outline-none focus:border-orange-400 h-32"
            placeholder="Describe your issue clearly..."
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white
                     p-3 rounded-xl font-semibold transition-colors
                     disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Issue"}
        </button>
      </div>
    </div>
  )
}