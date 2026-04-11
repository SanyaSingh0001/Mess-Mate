"use client";

// FIX 1: Add a guard to handle undefined macros
function getMacroPercentages(macros) {
    if (!macros) return { proteinPct: 0, carbsPct: 0, fatPct: 0 };
    
    // Use || 0 to prevent NaN if a specific property is missing
    const p = (macros.protein || 0) * 4;
    const c = (macros.carbs || 0) * 4;
    const f = (macros.fat || 0) * 9;
    const total = p + c + f;
    
    if (total === 0) return { proteinPct: 0, carbsPct: 0, fatPct: 0 };
    
    return {
        proteinPct: Math.round((p / total) * 100),
        carbsPct: Math.round((c / total) * 100),
        fatPct: Math.round((f / total) * 100),
    };
}

function getBMIColor(category) {
    const map = {
        "Underweight": "text-blue-500",
        "Normal weight": "text-green-500",
        "Overweight": "text-yellow-500",
        "Obese": "text-red-500",
    };
    return map[category] || "text-gray-500";
}

export default function ResultDisplay({ result, onReanalyze }) {
    // FIX 2: Prevent the entire component from crashing if result is null
    if (!result) return <div className="p-5 text-center text-gray-500">No data available...</div>;

    const macroPercentages = getMacroPercentages(result.macros);
    const bmiColor = getBMIColor(result.bmiCategory);

    return (
        <div className="w-full space-y-5">

            {/* Summary Banner */}
            <div className="bg-green-50 border border-green-200 rounded-2xl px-5 py-4">
                <div className="flex items-start gap-3">
                    <span className="text-2xl">🥗</span>
                    <p className="text-sm text-green-800 leading-relaxed">{result.summary || "Analysis complete."}</p>
                </div>
            </div>

            {/* BMI + Calories */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-gray-100 rounded-2xl p-5 text-center shadow-sm">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-medium">BMI</p>
                    <p className={`text-4xl font-bold ${bmiColor}`}>{result.bmi || "0"}</p>
                    <p className={`text-xs mt-1.5 font-semibold ${bmiColor}`}>{result.bmiCategory || "Unknown"}</p>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl p-5 text-center shadow-sm">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-medium">Daily Calories</p>
                    <p className="text-4xl font-bold text-green-500">{result.dailyCalories || 0}</p>
                    <p className="text-xs mt-1.5 text-gray-400 font-medium">kcal / day</p>
                </div>
            </div>

            {/* Macros */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Macro Breakdown</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                    {[
                        { label: "Protein", value: result.macros?.protein || 0, color: "#22c55e", pct: macroPercentages.proteinPct },
                        { label: "Carbs", value: result.macros?.carbs || 0, color: "#3b82f6", pct: macroPercentages.carbsPct },
                        { label: "Fat", value: result.macros?.fat || 0, color: "#f59e0b", pct: macroPercentages.fatPct },
                    ].map((m) => (
                        <div key={m.label} className="text-center">
                            <p className="text-2xl font-bold" style={{ color: m.color }}>
                                {m.value}<span className="text-xs font-normal text-gray-400 ml-0.5">g</span>
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{m.label}</p>
                            <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${m.pct}%`, backgroundColor: m.color }} />
                            </div>
                            <p className="text-xs text-gray-400 mt-1">{m.pct}%</p>
                        </div>
                    ))}
                </div>

                {/* Hydration */}
                <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                    <span className="text-xl">💧</span>
                    <div>
                        <p className="text-sm font-semibold text-blue-700">Daily Hydration</p>
                        <p className="text-xs text-blue-500">{result.hydration || "2-3 Liters"}</p>
                    </div>
                </div>
            </div>

            {/* Meal Plan */}
            {result.mealPlan && (
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Recommended Mess Meal Plan</h3>
                    <div className="space-y-3">
                        {result.mealPlan.map((meal, i) => (
                            <div key={i} className="flex items-start justify-between bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                                <div>
                                    <p className="font-semibold text-gray-800 text-sm">{meal.meal}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">{meal.items?.join(", ") || "Balanced diet"}</p>
                                </div>
                                <span className="text-xs font-semibold text-green-600 bg-green-50 border border-green-100 px-2.5 py-1 rounded-lg whitespace-nowrap ml-3">
                                    {meal.calories} kcal
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ... Rest of your component (Micronutrients, Tips, etc.) ... */}
            {/* Just ensure you keep using result.property?.length > 0 checks! */}
        </div>
    );
}