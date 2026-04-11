"use client"   
// This line is IMPORTANT — tells Next.js this is a 
// client component (uses useState, onClick etc)
// Without this line, hooks won't work

import { useState } from "react"
import toast from "react-hot-toast"

export default function IssuesPage() {
  const [category, setCategory] = useState("")
  const [loading, setLoading] = useState(false)
  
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
    setLoading(true)
    
    try {
      const response = await fetch("/api/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      
      if (response.ok) {
        toast.success("Issue submitted successfully!")
        // Reset form
        setFormData({
           category: "", description: "",
          foodDetails: { day: "", mealTime: "", foodIssueType: "" }
        })
        setCategory("")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error("Something went wrong")
    }
    
    setLoading(false)
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Report an Issue</h1>
      
     
      
      {/* Category Dropdown */}
      <select
        className="w-full border p-3 rounded mb-4"
        value={formData.category}
        onChange={(e) => {
          setCategory(e.target.value)
          setFormData({...formData, category: e.target.value})
        }}
      >

        
        <option value="">Select Category</option>
        <option value="Food">Food</option>
        <option value="Hygiene">Hygiene</option>
        <option value="Staff">Staff</option>
        <option value="Infrastructure">Infrastructure</option>
        <option value="Other">Other</option>
      </select>
      
      {/* Food Details — only shows when Food is selected */}
      {category === "Food" && (
        <div className="bg-orange-50 p-4 rounded mb-4">
          <p className="font-medium mb-3">Food Issue Details</p>
          
          <select
            className="w-full border p-3 rounded mb-3"
            value={formData.foodDetails.day}
            onChange={(e) => setFormData({
              ...formData, 
              foodDetails: {...formData.foodDetails, day: e.target.value}
            })}
          >
            <option value="">Which Day?</option>
            {["Monday","Tuesday","Wednesday","Thursday",
              "Friday","Saturday","Sunday"].map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
          
          <select
            className="w-full border p-3 rounded mb-3"
            value={formData.foodDetails.mealTime}
            onChange={(e) => setFormData({
              ...formData,
              foodDetails: {...formData.foodDetails, mealTime: e.target.value}
            })}
          >
            <option value="">Which Meal?</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
          </select>
          
          <select
            className="w-full border p-3 rounded"
            value={formData.foodDetails.foodIssueType}
            onChange={(e) => setFormData({
              ...formData,
              foodDetails: {...formData.foodDetails, foodIssueType: e.target.value}
            })}
          >

            
            <option value="">Type of Food Issue?</option>
            <option value="Poor Quality">Poor Quality</option>
            <option value="Less Quantity">Less Quantity</option>
            <option value="Not Hygienic">Not Hygienic</option>
            <option value="Wrong Item Served">Wrong Item Served</option>
            <option value="Other">Other</option>
          </select>
        </div>
      )}
      
      {/* Description */}
      <textarea
        className="w-full border p-3 rounded mb-4 h-32"
        placeholder="Describe your issue in detail..."
        value={formData.description}
        onChange={(e) => setFormData({...formData, description: e.target.value})}
      />
      
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-600 text-white p-3 rounded font-medium
                   hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Issue"}
      </button>
    </div>
  )
}


if(typeof IssuesPage ==="undefined"){
    console.log("IssuesPage is undefined");
}