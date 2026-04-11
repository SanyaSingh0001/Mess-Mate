"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import HealthForm from "../components/HealthForm";

export default function HealthAnalyzerPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (formData) => {
        setError("");
        setLoading(true);
        try {
            const res = await fetch("/api/health-analyzer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || "Something went wrong.");
            }

            const result = await res.json();

            // Save to sessionStorage and navigate to result page
            sessionStorage.setItem("healthResult", JSON.stringify(result));
            router.push("/health-analyzer/result");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">

            {/* Page Header */}
            <div className="mb-8 text-center">
                <span className="inline-block bg-green-50 border border-green-200 text-green-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
                    AI-Powered · Gemini
                </span>
                <h1 className="text-3xl font-bold text-gray-900">
                    Health <span className="text-green-500">Analyzer</span>
                </h1>
                <p className="text-gray-500 mt-2 text-sm">
                    Get a personalized nutrition plan based on your mess meals
                </p>
            </div>

            {/* Card */}
            <div className="w-full max-w-lg bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">

                {/* API error from server */}
                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                        ⚠️ {error}
                    </div>
                )}

                <HealthForm onSubmit={handleSubmit} loading={loading} />
            </div>

            <p className="text-xs text-gray-400 mt-6 text-center max-w-sm">
                Your data is used only to generate your health analysis and is not stored anywhere.
            </p>
        </div>
    );
}