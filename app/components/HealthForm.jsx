"use client";
import { useState } from "react";

const STEPS = ["Personal Info", "Goals & Diet", "Lifestyle"];

const inputClass =
    "w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all duration-200 text-sm";

const labelClass = "block text-sm font-medium text-gray-600 mb-1.5";

export default function HealthForm({ onSubmit, loading }) {
    const [step, setStep] = useState(0);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        age: "", weight: "", height: "", gender: "",
        goal: "", dietType: "", mealsPerDay: "",
        activityLevel: "", allergies: "",
    });

    const update = (field, value) =>
        setFormData((prev) => ({ ...prev, [field]: value }));

    const handleNext = () => {
        setError("");
        if (step === 0) {
            if (!formData.age || !formData.weight || !formData.height || !formData.gender) {
                setError("Please fill in all fields before continuing.");
                return;
            }
        }
        if (step === 1) {
            if (!formData.goal || !formData.dietType) {
                setError("Please select your goal and diet type.");
                return;
            }
        }
        setStep((s) => s + 1);
    };

    const handleSubmit = () => {
        setError("");
        if (!formData.activityLevel || !formData.mealsPerDay) {
            setError("Please fill in all lifestyle fields.");
            return;
        }
        onSubmit(formData);
    };

    return (
        <div className="w-full">
            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-2 mb-8">
                {STEPS.map((s, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <div className="flex flex-col items-center">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${i < step
                                        ? "bg-green-500 text-white"
                                        : i === step
                                            ? "bg-green-50 border-2 border-green-500 text-green-600"
                                            : "bg-gray-100 border border-gray-200 text-gray-400"
                                    }`}
                            >
                                {i < step ? "✓" : i + 1}
                            </div>
                            <span className={`text-xs mt-1 font-medium ${i === step ? "text-green-600" : "text-gray-400"}`}>
                                {s}
                            </span>
                        </div>
                        {i < STEPS.length - 1 && (
                            <div className={`w-10 h-0.5 mb-4 rounded-full transition-all duration-300 ${i < step ? "bg-green-500" : "bg-gray-200"}`} />
                        )}
                    </div>
                ))}
            </div>

            {/* Error */}
            {error && (
                <div className="mb-5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                    ⚠️ {error}
                </div>
            )}

            {/* Step 0 — Personal Info */}
            {step === 0 && (
                <div className="space-y-4">
                    <h2 className="text-base font-semibold text-gray-700 mb-4">Personal Information</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Age (years)</label>
                            <input type="number" placeholder="e.g. 20" value={formData.age}
                                onChange={(e) => update("age", e.target.value)} className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Gender</label>
                            <select value={formData.gender} onChange={(e) => update("gender", e.target.value)} className={inputClass}>
                                <option value="">Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Weight (kg)</label>
                            <input type="number" placeholder="e.g. 65" value={formData.weight}
                                onChange={(e) => update("weight", e.target.value)} className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>Height (cm)</label>
                            <input type="number" placeholder="e.g. 170" value={formData.height}
                                onChange={(e) => update("height", e.target.value)} className={inputClass} />
                        </div>
                    </div>
                </div>
            )}

            {/* Step 1 — Goals & Diet */}
            {step === 1 && (
                <div className="space-y-5">
                    <h2 className="text-base font-semibold text-gray-700 mb-4">Goals & Diet</h2>
                    <div>
                        <label className={labelClass}>Health Goal</label>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { value: "weight-loss", label: "🔥 Weight Loss", desc: "Calorie deficit" },
                                { value: "muscle-gain", label: "💪 Muscle Gain", desc: "High protein" },
                                { value: "balanced", label: "⚖️ Balanced", desc: "Maintain weight" },
                                { value: "endurance", label: "🏃 Endurance", desc: "Energy focus" },
                            ].map((g) => (
                                <button key={g.value} onClick={() => update("goal", g.value)}
                                    className={`flex flex-col items-start px-4 py-3 rounded-xl border text-left transition-all duration-200 ${formData.goal === g.value
                                            ? "border-green-500 bg-green-50 text-green-700"
                                            : "border-gray-200 bg-white text-gray-600 hover:border-green-300"
                                        }`}>
                                    <span className="font-medium text-sm">{g.label}</span>
                                    <span className="text-xs text-gray-400 mt-0.5">{g.desc}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Diet Type</label>
                        <select value={formData.dietType} onChange={(e) => update("dietType", e.target.value)} className={inputClass}>
                            <option value="">Select diet type</option>
                            <option value="vegetarian">Vegetarian</option>
                            <option value="vegan">Vegan</option>
                            <option value="non-vegetarian">Non-Vegetarian</option>
                            <option value="eggetarian">Eggetarian</option>
                            <option value="jain">Jain</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Step 2 — Lifestyle */}
            {step === 2 && (
                <div className="space-y-5">
                    <h2 className="text-base font-semibold text-gray-700 mb-4">Lifestyle Details</h2>
                    <div>
                        <label className={labelClass}>Activity Level</label>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { value: "sedentary", label: "🛋️ Sedentary", desc: "Little exercise" },
                                { value: "light", label: "🚶 Light", desc: "1–3 days/week" },
                                { value: "moderate", label: "🏋️ Moderate", desc: "3–5 days/week" },
                                { value: "active", label: "⚡ Very Active", desc: "6–7 days/week" },
                            ].map((a) => (
                                <button key={a.value} onClick={() => update("activityLevel", a.value)}
                                    className={`flex flex-col items-start px-4 py-3 rounded-xl border text-left transition-all duration-200 ${formData.activityLevel === a.value
                                            ? "border-green-500 bg-green-50 text-green-700"
                                            : "border-gray-200 bg-white text-gray-600 hover:border-green-300"
                                        }`}>
                                    <span className="font-medium text-sm">{a.label}</span>
                                    <span className="text-xs text-gray-400 mt-0.5">{a.desc}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Meals per Day</label>
                        <select value={formData.mealsPerDay} onChange={(e) => update("mealsPerDay", e.target.value)} className={inputClass}>
                            <option value="">Select</option>
                            <option value="2">2 meals</option>
                            <option value="3">3 meals</option>
                            <option value="4">4 meals</option>
                            <option value="5">5+ meals</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Allergies / Restrictions <span className="text-gray-400 font-normal">(optional)</span></label>
                        <input type="text" placeholder="e.g. peanuts, gluten, dairy" value={formData.allergies}
                            onChange={(e) => update("allergies", e.target.value)} className={inputClass} />
                    </div>
                </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8">
                {step > 0 ? (
                    <button onClick={() => { setError(""); setStep((s) => s - 1); }}
                        className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-all text-sm font-medium">
                        ← Back
                    </button>
                ) : <div />}

                {step < STEPS.length - 1 ? (
                    <button onClick={handleNext}
                        className="px-6 py-2.5 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-all text-sm shadow-sm shadow-green-200">
                        Next →
                    </button>
                ) : (
                    <button onClick={handleSubmit} disabled={loading}
                        className="px-6 py-2.5 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-all text-sm shadow-sm shadow-green-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                        {loading ? (
                            <>
                                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                </svg>
                                Analyzing...
                            </>
                        ) : "Analyze My Health ✨"}
                    </button>
                )}
            </div>
        </div>
    );
}