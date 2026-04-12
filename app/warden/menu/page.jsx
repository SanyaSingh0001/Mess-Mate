"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const meals = ["Breakfast", "Lunch", "Dinner"]

export default function WardenMenuPage() {
    const [menuData, setMenuData] = useState([])
    const [selectedDay, setSelectedDay] = useState("Monday")
    const [selectedMeal, setSelectedMeal] = useState("Breakfast")
    const [newItem, setNewItem] = useState("")
    const [loading, setLoading] = useState(false)

    const fetchMenu = async () => {
        const res = await fetch("/api/menu")
        const data = await res.json()
        setMenuData(data.menu || [])
    }

    useEffect(() => { fetchMenu() }, [])

    const currentMenu = menuData.find(m => m.day === selectedDay && m.mealTime === selectedMeal)

    const handleAddItem = async () => {
        if (!newItem.trim()) return toast.error("Enter item name")
        setLoading(true)
        const res = await fetch("/api/menu", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ day: selectedDay, mealTime: selectedMeal, itemName: newItem })
        })
        if (res.ok) {
            toast.success("Added!")
            setNewItem("")
            fetchMenu()
        }
        setLoading(false)
    }

    const handleDeleteItem = async (itemId) => {
        const res = await fetch("/api/menu", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ day: selectedDay, mealTime: selectedMeal, itemId })
        })
        if (res.ok) {
            toast.success("Removed")
            fetchMenu()
        }
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-emerald-900 rounded-[2rem] p-6 text-white mb-6 shadow-xl shadow-emerald-200">
                <h1 className="text-2xl font-black tracking-tight">Manage Menu 📅</h1>
                <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest mt-1">Warden Control Panel</p>
            </div>

            {/* Day Selector - Emerald Pill Style */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4 no-scrollbar">
                {days.map(day => (
                    <button key={day} onClick={() => setSelectedDay(day)}
                        className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all
                        ${selectedDay === day ? "bg-emerald-500 text-white shadow-lg shadow-emerald-100" : "bg-emerald-50 text-emerald-700"}`}>
                        {day.slice(0, 3)}
                    </button>
                ))}
            </div>

            {/* Meal Selector - Tab Style */}
            <div className="flex bg-gray-50 p-1.5 rounded-2xl mb-6">
                {meals.map(meal => (
                    <button key={meal} onClick={() => setSelectedMeal(meal)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all
                        ${selectedMeal === meal ? "bg-white text-emerald-600 shadow-sm" : "text-gray-400"}`}>
                        {meal}
                    </button>
                ))}
            </div>

            {/* List Section */}
            <div className="bg-[#F2FBF7] border-2 border-emerald-50 rounded-[2rem] p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-black text-gray-800 uppercase tracking-tighter">Current Menu</h3>
                    <span className="bg-white px-3 py-1 rounded-full text-[10px] font-bold text-emerald-600">
                        {/* Added optional chaining here */}
                        {currentMenu?.items?.length || 0} ITEMS
                    </span>
                </div>

                <div className="space-y-3">
                    {/* FIX: Added ?. and fallback to empty array [] */}
                    {(currentMenu?.items || []).map((item) => (
                        <div key={item._id} className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-emerald-50/50 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <span className="text-sm font-bold text-gray-700">{item.name}</span>
                            <button
                                onClick={() => handleDeleteItem(item._id)}
                                className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all active:scale-90"
                            >
                                ✕
                            </button>
                        </div>
                    ))}

                    {/* Improved conditional rendering for empty states */}
                    {(!currentMenu || !currentMenu.items || currentMenu.items.length === 0) && (
                        <div className="text-center py-10">
                            <p className="text-gray-400 text-xs font-medium uppercase tracking-widest">
                                No items scheduled
                            </p>
                            <p className="text-[10px] text-gray-300 mt-1">
                                Select a different meal or add a new item below
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Input Section */}
            {/* Inline Add Section */}
            <div className="bg-white border-2 border-emerald-100 rounded-[2rem] p-5 mb-28">
                <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Add Item</h3>
                <div className="flex gap-3">
                    <input
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
                        placeholder={`e.g. Paneer for ${selectedDay} ${selectedMeal}`}
                        className="flex-1 px-5 py-3 rounded-2xl outline-none text-sm font-medium text-black bg-gray-50 border border-gray-100 focus:border-emerald-300 focus:bg-white transition-all"
                    />
                    <button
                        onClick={handleAddItem}
                        disabled={loading}
                        className="bg-emerald-500 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-emerald-600 active:scale-95 transition-all disabled:opacity-50 shadow-lg shadow-emerald-100"
                    >
                        {loading ? "..." : "+ Add"}
                    </button>
                </div>
            </div>

            {/* Fixed Bottom Bar — keep or remove this if you prefer only the inline one */}
            <div className="fixed bottom-6 left-6 right-6 max-w-lg mx-auto">
                <div className="flex gap-3 bg-white p-2 rounded-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border border-gray-100">
                    <input value={newItem} onChange={(e) => setNewItem(e.target.value)}
                        placeholder="Add new item (e.g. Paneer)"
                        className="flex-1 px-5 py-3 rounded-2xl outline-none text-sm font-medium text-black bg-gray-50 focus:bg-white transition-all" />
                    <button onClick={handleAddItem} disabled={loading}
                        className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-emerald-600 transition-all disabled:opacity-50">
                        {loading ? "..." : "Add"}
                    </button>
                </div>
            </div>
        </div>
    )
}