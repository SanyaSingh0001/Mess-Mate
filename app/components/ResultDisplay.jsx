"use client";

function getMacroPercentages(macros) {
    const p = macros.protein * 4;
    const c = macros.carbs * 4;
    const f = macros.fat * 9;
    const total = p + c + f;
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
    const macroPercentages = getMacroPercentages(result.macros);
    const bmiColor = getBMIColor(result.bmiCategory);

    return (
        <div className="w-full space-y-5">

            {/* Summary Banner */}
            <div className="bg-green-50 border border-green-200 rounded-2xl px-5 py-4">
                <div className="flex items-start gap-3">
                    <span className="text-2xl">🥗</span>
                    <p className="text-sm text-green-800 leading-relaxed">{result.summary}</p>
                </div>
            </div>

            {/* BMI + Calories */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-gray-100 rounded-2xl p-5 text-center shadow-sm">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-medium">BMI</p>
                    <p className={`text-4xl font-bold ${bmiColor}`}>{result.bmi}</p>
                    <p className={`text-xs mt-1.5 font-semibold ${bmiColor}`}>{result.bmiCategory}</p>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl p-5 text-center shadow-sm">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-medium">Daily Calories</p>
                    <p className="text-4xl font-bold text-green-500">{result.dailyCalories}</p>
                    <p className="text-xs mt-1.5 text-gray-400 font-medium">kcal / day</p>
                </div>
            </div>

            {/* Macros */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Macro Breakdown</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                    {[
                        { label: "Protein", value: result.macros.protein, color: "#22c55e", pct: macroPercentages.proteinPct },
                        { label: "Carbs", value: result.macros.carbs, color: "#3b82f6", pct: macroPercentages.carbsPct },
                        { label: "Fat", value: result.macros.fat, color: "#f59e0b", pct: macroPercentages.fatPct },
                    ].map((m) => (
                        <div key={m.label} className="text-center">
                            <p className="text-2xl font-bold" style={{ color: m.color }}>
                                {m.value}<span className="text-xs font-normal text-gray-400 ml-0.5">g</span>
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{m.label}</p>
                            <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full rounded-full" style={{ width: `${m.pct}%`, backgroundColor: m.color }} />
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
                        <p className="text-xs text-blue-500">{result.hydration}</p>
                    </div>
                </div>
            </div>

            {/* Meal Plan */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Recommended Mess Meal Plan</h3>
                <div className="space-y-3">
                    {result.mealPlan.map((meal, i) => (
                        <div key={i} className="flex items-start justify-between bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                            <div>
                                <p className="font-semibold text-gray-800 text-sm">{meal.meal}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{meal.items.join(", ")}</p>
                            </div>
                            <span className="text-xs font-semibold text-green-600 bg-green-50 border border-green-100 px-2.5 py-1 rounded-lg whitespace-nowrap ml-3">
                                {meal.calories} kcal
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Micronutrients */}
            {result.micronutrients?.length > 0 && (
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Micronutrient Tips</h3>
                    <div className="space-y-3">
                        {result.micronutrients.map((m, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <span className="text-green-400 font-bold mt-0.5">●</span>
                                <p className="text-sm text-gray-600">
                                    <span className="font-semibold text-gray-800">{m.name}: </span>
                                    {m.recommendation}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Health Tips */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Health Tips</h3>
                <div className="space-y-2.5">
                    {result.healthTips.map((tip, i) => (
                        <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                            <span className="text-green-500 font-bold text-sm">{i + 1}.</span>
                            <p className="text-sm text-gray-600">{tip}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Warnings */}
            {result.warnings?.length > 0 && (
                <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                    <h3 className="text-xs font-semibold text-red-400 uppercase tracking-widest mb-3">⚠️ Warnings</h3>
                    <div className="space-y-2">
                        {result.warnings.map((w, i) => (
                            <p key={i} className="text-sm text-red-600">• {w}</p>
                        ))}
                    </div>
                </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pb-4">
                <button onClick={onReanalyze}
                    className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-all text-sm font-medium">
                    ← Analyze Again
                </button>
                <button onClick={() => window.print()}
                    className="flex-1 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-all text-sm shadow-sm shadow-green-200">
                    Save Report 📄
                </button>
            </div>

        </div>
    );
}