"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ResultDisplay from "../../components/ResultDisplay";

export default function ResultPage() {
    const [result, setResult] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const data = sessionStorage.getItem("healthResult");
        if (!data) {
            // No result found — send back to form
            router.push("/health-analyzer");
        } else {
            setResult(JSON.parse(data));
        }
    }, []);

    const handleReanalyze = () => {
        sessionStorage.removeItem("healthResult");
        router.push("/health-analyzer");
    };

    if (!result) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
                <svg className="animate-spin h-8 w-8 text-green-500" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                <p className="text-gray-400 text-sm">Loading your report...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-12">
            <div className="max-w-lg mx-auto">

                {/* Header */}
                <div className="text-center mb-8">
                    <span className="inline-block bg-green-50 border border-green-200 text-green-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
                        Analysis Complete
                    </span>
                    <h1 className="text-3xl font-bold text-gray-900">Your Health Report</h1>
                </div>

                <ResultDisplay result={result} onReanalyze={handleReanalyze} />

            </div>
        </div>
    );
}